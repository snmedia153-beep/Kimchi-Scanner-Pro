<template>
  <div class="min-h-screen bg-slate-50 p-4 md:p-6 font-sans text-slate-800">
    <header class="max-w-7xl mx-auto mb-6 flex justify-between items-center">
      <h1 class="text-2xl font-bold text-indigo-600">Crypto Premium Dash</h1>
      <div class="flex gap-4 items-center">
        <button
          @click="requestNotificationPermission"
          class="text-xs px-3 py-1.5 rounded-full font-bold transition-all"
          :class="
            notificationPermission === 'granted'
              ? 'bg-green-100 text-green-600'
              : 'bg-amber-100 text-amber-600'
          "
        >
          {{
            notificationPermission === "granted"
              ? "🔔 알림 켜짐"
              : "🔕 알림 권한 필요"
          }}
        </button>
        <div
          class="bg-white px-4 py-2 rounded-lg shadow-sm border border-slate-200"
        >
          <span class="text-xs text-slate-500">실시간 환율: </span>
          <span class="font-bold text-indigo-600 ml-1"
            >₩{{ currentExchangeRate.toLocaleString() }}</span
          >
        </div>
      </div>
    </header>

    <div class="max-w-7xl mx-auto">
      <section class="mb-8 bg-indigo-600 p-6 rounded-2xl shadow-lg text-white">
        <h3 class="font-bold mb-4 flex items-center gap-2">
          <span class="text-xl">🚀</span> 실시간 가격 및 김프 알람 설정
        </h3>
        <div class="grid gap-4 md:grid-cols-4 items-end">
          <div>
            <label class="block text-[10px] font-bold mb-1 opacity-80"
              >코인 선택</label
            >
            <select
              v-model="alertConfig.symbol"
              class="w-full bg-indigo-700 border-none rounded-lg p-2 text-sm focus:ring-2 focus:ring-white"
            >
              <option
                v-for="coin in coinData"
                :key="coin.symbol"
                :value="coin.symbol"
              >
                {{ coin.symbol }}
              </option>
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-bold mb-1 opacity-80"
              >조건</label
            >
            <select
              v-model="alertConfig.type"
              class="w-full bg-indigo-700 border-none rounded-lg p-2 text-sm"
            >
              <option value="upbit_price_above">업비트 가격 (₩) 이상</option>
              <option value="upbit_price_below">업비트 가격 (₩) 이하</option>
              <option value="binance_price_above">
                바이낸스 가격 ($) 이상
              </option>
              <option value="binance_price_below">
                바이낸스 가격 ($) 이하
              </option>
              <option value="premium_above">김치 프리미엄 (%) 이상</option>
              <option value="premium_below">김치 프리미엄 (%) 이하</option>
            </select>
          </div>
          <div>
            <label class="block text-[10px] font-bold mb-1 opacity-80"
              >목표 수치</label
            >
            <input
              v-model.number="alertConfig.target"
              type="number"
              class="w-full bg-indigo-700 border-none rounded-lg p-2 text-sm placeholder-indigo-400"
              placeholder="숫자 입력"
            />
          </div>
          <button
            @click="addAlert"
            class="bg-white text-indigo-600 font-bold py-2 rounded-lg hover:bg-indigo-50 transition-colors"
          >
            알람 추가
          </button>
        </div>

        <div v-if="activeAlerts.length > 0" class="mt-5 flex flex-wrap gap-2">
          <div
            v-for="(alert, index) in activeAlerts"
            :key="index"
            class="flex items-center gap-2 bg-indigo-500/30 border border-indigo-400/50 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-sm transition-all hover:bg-indigo-500/40"
          >
            <span
              class="font-black text-[10px] bg-white text-indigo-600 px-1.5 py-0.5 rounded-md shadow-sm"
            >
              {{ alert.symbol }}
            </span>

            <span class="text-[11px] font-medium tracking-tight text-indigo-50">
              {{ getAlertText(alert) }}
            </span>

            <button
              @click="activeAlerts.splice(index, 1)"
              class="ml-1 w-4 h-4 flex items-center justify-center rounded-full bg-indigo-400/30 hover:bg-rose-500 hover:text-white transition-colors text-[10px]"
            >
              ✕
            </button>
          </div>
        </div>
      </section>
      <section class="grid gap-6 md:grid-cols-2 mb-8">
        <div
          v-for="symbol in ['BTCUSDT', 'ETHUSDT']"
          :key="symbol"
          class="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 min-w-0"
        >
          <div class="flex justify-between items-center mb-3 px-1">
            <div class="flex flex-wrap items-center gap-2 md:gap-3">
              <h3 class="font-bold text-slate-700 text-sm md:text-lg">
                {{ symbol.replace("USDT", "") }} / USDT
              </h3>
              <div class="flex bg-slate-100 p-0.5 rounded-lg gap-0.5">
                <button
                  v-for="itv in ['1m', '15m', '30m', '1h']"
                  :key="itv"
                  @click="changeInterval(symbol, itv)"
                  :class="
                    currentInterval[symbol] === itv
                      ? 'bg-white shadow-sm text-indigo-600'
                      : 'text-slate-500'
                  "
                  class="text-[10px] md:text-xs px-2 py-0.5 rounded-md font-bold transition-all"
                >
                  {{ itv }}
                </button>
              </div>
            </div>
            <span
              class="text-[10px] text-red-500 font-bold animate-pulse whitespace-nowrap"
              >● LIVE</span
            >
          </div>
          <div
            :id="'chart-' + symbol"
            class="w-full h-[250px] md:h-[300px]"
          ></div>
        </div>
      </section>

      <section class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <div
          v-for="coin in coinData"
          :key="coin.symbol"
          class="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all"
        >
          <div class="flex justify-between items-start mb-4">
            <div class="flex items-center gap-2">
              <div
                class="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 font-bold text-xs"
              >
                {{ coin.symbol[0] }}
              </div>
              <h2 class="text-lg font-bold">{{ coin.symbol }}</h2>
            </div>
            <span
              :class="
                parseFloat(coin.premium) > 0
                  ? 'text-red-500 bg-red-50'
                  : 'text-blue-500 bg-blue-50'
              "
              class="text-[11px] font-bold px-2 py-1 rounded-md"
            >
              김프 {{ coin.premium }}%
            </span>
          </div>

          <div class="space-y-3">
            <div class="flex justify-between items-center">
              <span class="text-xs text-slate-500 uppercase font-semibold"
                >Upbit</span
              >
              <span class="font-mono font-bold text-slate-700"
                >₩{{ formatNumber(coin.upbit) }}</span
              >
            </div>
            <div
              class="flex justify-between items-center border-t border-slate-50 pt-2"
            >
              <span class="text-xs text-slate-500 uppercase font-semibold"
                >Binance</span
              >
              <span class="font-mono font-semibold text-slate-400"
                >${{ formatNumber(coin.binance) }}</span
              >
            </div>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive, nextTick, onUnmounted } from "vue";
import { io } from "socket.io-client";
import { createChart, CandlestickSeries } from "lightweight-charts";
import axios from "axios";

const currentExchangeRate = ref(1350); // 초기값
const coinData = ref([]);
const socket = io("http://localhost:3000");
const charts = {};
const series = {};
const sockets = {};
const resizeObservers = {};
const currentInterval = reactive({ BTCUSDT: "1m", ETHUSDT: "1m" });
const notificationPermission = ref(Notification.permission);

// 알람 관련 상태
const alertConfig = reactive({
  symbol: "BTC",
  type: "premium_above",
  target: null,
});
const activeAlerts = ref([]);
const alertingCoins = ref([]); // 현재 알람이 울리고 있는 코인 목록

// 알람 소리 (브라우저 기본 알림음 또는 외부 링크 사용 가능)
const alarmSound = new Audio(
  "https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3",
);

// 1. 알림 권한 요청
const requestNotificationPermission = async () => {
  const permission = await Notification.requestPermission();
  notificationPermission.value = permission;
};

// 2. 알람 추가
const addAlert = () => {
  if (!alertConfig.target) return alert("목표 수치를 입력하세요.");
  activeAlerts.value.push({ ...alertConfig });
  alertConfig.target = null;
  if (notificationPermission.value !== "granted")
    requestNotificationPermission();
};

// 3. 알람 조건 체크 로직
const checkAlerts = (data) => {
  alertingCoins.value = [];

  data.forEach((coin) => {
    // 배열을 뒤에서부터 검사하여 삭제 시 인덱스 문제를 방지합니다.
    for (let i = activeAlerts.value.length - 1; i >= 0; i--) {
      const alert = activeAlerts.value[i];
      if (coin.symbol === alert.symbol) {
        let triggered = false;

        // 조건 판별
        switch (alert.type) {
          case "upbit_price_above":
            if (coin.upbit >= alert.target) triggered = true;
            break;
          case "upbit_price_below":
            if (coin.upbit <= alert.target) triggered = true;
            break;
          case "binance_price_above":
            if (coin.binance >= alert.target) triggered = true;
            break;
          case "binance_price_below":
            if (coin.binance <= alert.target) triggered = true;
            break;
          case "premium_above":
            if (parseFloat(coin.premium) >= alert.target) triggered = true;
            break;
          case "premium_below":
            if (parseFloat(coin.premium) <= alert.target) triggered = true;
            break;
        }

        if (triggered) {
          // 알림 실행 (소리 + 푸시)
          sendNotification(coin, alert);

          // 2. 시각적 강조를 위해 리스트에 추가
          alertingCoins.value.push(coin.symbol);

          // 3. 핵심: 한 번 트리거된 알람은 리스트에서 즉시 제거 (반복 알람 방지)
          activeAlerts.value.splice(i, 1);

          // 4. 시각적 피드백 유지 (3초 후 강조 효과 제거)
          setTimeout(() => {
            alertingCoins.value = alertingCoins.value.filter(
              (s) => s !== coin.symbol,
            );
          }, 3000);
        }
      }
    }
    activeAlerts.value.forEach((alert, index) => {
      if (coin.symbol === alert.symbol) {
        let triggered = false;

        if (alert.type === "upbit_price" && coin.upbit >= alert.target)
          triggered = true;
        else if (
          alert.type === "premium_above" &&
          parseFloat(coin.premium) >= alert.target
        )
          triggered = true;
        else if (
          alert.type === "premium_below" &&
          parseFloat(coin.premium) <= alert.target
        )
          triggered = true;

        if (triggered) {
          sendNotification(coin, alert);
          alertingCoins.value.push(coin.symbol);
          // 알람이 한 번 울리면 삭제 (선택 사항)
          // activeAlerts.value.splice(index, 1);
        }
      }
    });
  });
};

const sendNotification = (coin, alert) => {
  // 소리 재생
  alarmSound
    .play()
    .catch((e) => console.log("자동 재생 제한으로 소리가 차단됨"));

  if (notificationPermission.value === "granted") {
    // 조건별 한글 메시지 맵핑
    const typeNames = {
      upbit_price_above: "업비트 가격 이상",
      upbit_price_below: "업비트 가격 이하",
      binance_price_above: "바이낸스 가격 이상",
      binance_price_below: "바이낸스 가격 이하",
      premium_above: "김프 이상",
      premium_below: "김프 이하",
    };

    new Notification(`[${coin.symbol}] 알람 도달!`, {
      body: `${typeNames[alert.type]} 조건(${alert.target}) 충족\n현재가: ₩${coin.upbit.toLocaleString()} / $${coin.binance.toLocaleString()}`,
      icon: "/favicon.ico",
    });
  }
};

const initChart = async (symbol, containerId) => {
  await nextTick();
  const container = document.getElementById(containerId);
  if (!container) return;

  // 1. 차트 생성 (중복 제거 및 반응형 설정)
  const chart = createChart(container, {
    layout: { background: { color: "transparent" }, textColor: "#64748b" },
    grid: { vertLines: { color: "#f1f5f9" }, horzLines: { color: "#f1f5f9" } },
    width: container.clientWidth,
    height: container.clientHeight || 300, // 높이가 0일 경우 대비
    timeScale: { borderColor: "#f1f5f9", timeVisible: true },
  });

  const candlestickSeries = chart.addSeries(CandlestickSeries, {
    upColor: "#ef4444",
    downColor: "#3b82f6",
    borderVisible: false,
    wickUpColor: "#ef4444",
    wickDownColor: "#3b82f6",
  });

  charts[symbol] = chart;
  series[symbol] = candlestickSeries;

  // 2. 중요: ResizeObserver를 통한 크기 자동 조절
  const ro = new ResizeObserver((entries) => {
    for (let entry of entries) {
      const { width, height } = entry.contentRect;
      chart.applyOptions({ width, height });
    }
  });
  ro.observe(container);
  resizeObservers[symbol] = ro;

  // 3. 데이터 로드 및 소켓 연결
  await loadHistoryAndConnect(symbol, currentInterval[symbol]);
};

const loadHistoryAndConnect = async (symbol, interval) => {
  if (sockets[symbol]) sockets[symbol].close();

  try {
    const res = await axios.get(`https://api.binance.com/api/v3/klines`, {
      params: { symbol: symbol, interval: interval, limit: 100 },
    });
    const historyData = res.data.map((d) => ({
      time: d[0] / 1000,
      open: parseFloat(d[1]),
      high: parseFloat(d[2]),
      low: parseFloat(d[3]),
      close: parseFloat(d[4]),
    }));
    series[symbol].setData(historyData);
  } catch (err) {
    console.error("History fetch error:", err);
  }

  const ws = new WebSocket(
    `wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@kline_${interval}`,
  );
  ws.onmessage = (event) => {
    const data = JSON.parse(event.data);
    const candle = data.k;
    if (series[symbol]) {
      series[symbol].update({
        time: candle.t / 1000,
        open: parseFloat(candle.o),
        high: parseFloat(candle.h),
        low: parseFloat(candle.l),
        close: parseFloat(candle.c),
      });
    }
  };
  sockets[symbol] = ws;
};

const changeInterval = (symbol, interval) => {
  currentInterval[symbol] = interval;
  loadHistoryAndConnect(symbol, interval);
};

onMounted(() => {
  // 1. 소켓을 통해 최신 시세 및 김프 수신
  socket.on("ticker", (data) => {
    coinData.value = data;
    // 데이터 묶음에 포함된 환율로 상단 UI 업데이트 (옵션)
    if (data.length > 0) {
      currentExchangeRate.value = data[0].exchangeRate;
      checkAlerts(data); // 데이터 수신 시마다 알람 체크
    }
  });

  // 2. 별도의 환율 업데이트 이벤트 수신
  socket.on("exchangeRateUpdate", (rate) => {
    currentExchangeRate.value = rate;
  });
  socket.on("ticker", (data) => {
    coinData.value = data;
  });
  initChart("BTCUSDT", "chart-BTCUSDT");
  initChart("ETHUSDT", "chart-ETHUSDT");
});

// 페이지를 떠날 때 리소스 해제
onUnmounted(() => {
  Object.values(resizeObservers).forEach((ro) => ro.disconnect());
  Object.values(sockets).forEach((ws) => ws.close());
});

const formatNumber = (val) => new Intl.NumberFormat().format(val);

// script setup 내부에 추가
const getAlertText = (alert) => {
  const typeMap = {
    upbit_price_above: { label: "UPBIT", dir: "▲", unit: "₩" },
    upbit_price_below: { label: "UPBIT", dir: "▼", unit: "₩" },
    binance_price_above: { label: "BINANCE", dir: "▲", unit: "$" },
    binance_price_below: { label: "BINANCE", dir: "▼", unit: "$" },
    premium_above: { label: "PREMIUM", dir: "▲", unit: "%" },
    premium_below: { label: "PREMIUM", dir: "▼", unit: "%" },
  };

  const config = typeMap[alert.type];
  return `${config.label} ${config.dir} ${config.unit}${alert.target.toLocaleString()}`;
};
</script>

<style>
/* CSS 충돌 방지를 위해 Tailwind만 로드 */
@import "https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css";

/* 차트가 부모의 너비를 100% 채우도록 보장 */
canvas {
  max-width: 100%;
}
</style>
