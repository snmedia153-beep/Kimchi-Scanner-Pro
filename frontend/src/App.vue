<template>
  <div class="min-h-screen bg-slate-50 p-4 md:p-6 font-sans text-slate-800">
    <AppHeader
      :rate="currentExchangeRate"
      :permission="notificationPermission"
      @request-permission="requestNotificationPermission"
    />

    <div class="max-w-7xl mx-auto">
      <AlertSetting :coins="coinData" @add-alert="addAlert" />

      <AlertActiveChips :alerts="activeAlerts" @remove="removeAlert" />
      <section class="grid gap-6 md:grid-cols-2 mb-8">
        <CryptoChart
          v-for="ticker in ['BTCUSDT', 'ETHUSDT']"
          :key="ticker"
          :symbol="ticker"
          @change-interval="handleIntervalChange"
        />
      </section>

      <section class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <CoinCard
          v-for="coin in coinData"
          :key="coin.symbol"
          :coin="coin"
          :isAlerting="alertingCoins.includes(coin.symbol)"
        />
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from "vue";
import { io } from "socket.io-client";

// 컴포넌트 & 유틸 로드
import AppHeader from "./assets/components/AppHeader.vue";
import AlertSetting from "./assets/components/AlertSetting.vue";
import CryptoChart from "./assets/components/CryptoChart.vue";
import CoinCard from "./assets/components/CoinCard.vue";
import AlertActiveChips from "./assets/components/AlertActiveChips.vue";
import { sendPushNotification } from "./assets/utils/notification";
import {
  initChartInstance,
  loadHistoryAndConnect,
  disposeCharts,
} from "./assets/utils/chart";

// 상태 변수
const socket = io("http://localhost:3000");
const currentExchangeRate = ref(1350);
const coinData = ref([]);
const notificationPermission = ref(Notification.permission);
const activeAlerts = ref([]);
const alertingCoins = ref([]);

// 알람 로직 (동일)
const requestNotificationPermission = async () => {
  notificationPermission.value = await Notification.requestPermission();
};

const addAlert = (config) => {
  activeAlerts.value.push({ ...config });
  if (notificationPermission.value !== "granted")
    requestNotificationPermission();
};

const removeAlert = (index) => activeAlerts.value.splice(index, 1);

const checkAlerts = (data) => {
  alertingCoins.value = [];
  data.forEach((coin) => {
    for (let i = activeAlerts.value.length - 1; i >= 0; i--) {
      const alert = activeAlerts.value[i];
      if (coin.symbol !== alert.symbol) continue;

      let triggered = false;
      const price = coin.upbit;
      const bPrice = coin.binance;
      const prem = parseFloat(coin.premium);

      if (alert.type === "upbit_price_above" && price >= alert.target)
        triggered = true;
      else if (alert.type === "upbit_price_below" && price <= alert.target)
        triggered = true;
      else if (alert.type === "binance_price_above" && bPrice >= alert.target)
        triggered = true;
      else if (alert.type === "binance_price_below" && bPrice <= alert.target)
        triggered = true;
      else if (alert.type === "premium_above" && prem >= alert.target)
        triggered = true;
      else if (alert.type === "premium_below" && prem <= alert.target)
        triggered = true;

      if (triggered) {
        sendPushNotification(coin, alert, notificationPermission.value);
        alertingCoins.value.push(coin.symbol);
        activeAlerts.value.splice(i, 1);
        setTimeout(() => {
          alertingCoins.value = alertingCoins.value.filter(
            (s) => s !== coin.symbol,
          );
        }, 3000);
      }
    }
  });
};

// 차트 인터벌 변경 핸들러
const handleIntervalChange = ({ symbol, interval }) => {
  loadHistoryAndConnect(symbol, interval);
};

onMounted(async () => {
  // 소켓 연결
  socket.on("ticker", (data) => {
    coinData.value = data;
    if (data.length > 0) {
      currentExchangeRate.value = data[0].exchangeRate;
      checkAlerts(data);
    }
  });

  socket.on("exchangeRateUpdate", (rate) => {
    currentExchangeRate.value = rate;
  });

  // 차트 초기화 (DOM 렌더링 후 실행)
  await nextTick();
  initChartInstance("BTCUSDT", "chart-BTCUSDT", "1m");
  initChartInstance("ETHUSDT", "chart-ETHUSDT", "1m");
});

onUnmounted(() => {
  socket.disconnect();
  disposeCharts(); // 차트 및 소켓 정리
});
</script>
<style>
/* 전역 스타일 설정 */
canvas {
  max-width: 100%;
}
</style>
