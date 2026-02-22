<template>
  <section class="mb-8 bg-indigo-600 p-6 rounded-2xl shadow-lg text-white">
    <h3 class="font-bold mb-4 flex items-center gap-2 text-lg">
      <span>🚀</span> 실시간 가격 및 김프 알람 설정
    </h3>
    <div class="grid gap-4 md:grid-cols-4 items-end">
      <div>
        <label class="block text-[10px] font-bold mb-1 opacity-80 uppercase"
          >코인 선택</label
        >
        <select
          v-model="localConfig.symbol"
          class="w-full bg-indigo-700 border-none rounded-lg p-2 text-sm focus:ring-2 focus:ring-white"
        >
          <option v-for="coin in coins" :key="coin.symbol" :value="coin.symbol">
            {{ coin.symbol }}
          </option>
        </select>
      </div>
      <div>
        <label class="block text-[10px] font-bold mb-1 opacity-80 uppercase"
          >조건</label
        >
        <select
          v-model="localConfig.type"
          class="w-full bg-indigo-700 border-none rounded-lg p-2 text-sm focus:ring-2 focus:ring-white"
        >
          <option value="upbit_price_above">업비트 가격 이상</option>
          <option value="upbit_price_below">업비트 가격 이하</option>
          <option value="binance_price_above">바이낸스 가격 이상</option>
          <option value="binance_price_below">바이낸스 가격 이하</option>
          <option value="premium_above">김프 이상 (%)</option>
          <option value="premium_below">김프 이하 (%)</option>
        </select>
      </div>
      <div>
        <label class="block text-[10px] font-bold mb-1 opacity-80 uppercase"
          >목표 수치</label
        >
        <input
          v-model.number="localConfig.target"
          type="number"
          class="w-full bg-indigo-700 border-none rounded-lg p-2 text-sm placeholder-indigo-400"
          placeholder="숫자 입력"
        />
      </div>
      <button
        @click="handleAdd"
        class="bg-white text-indigo-600 font-bold py-2 rounded-lg hover:bg-indigo-50 transition-colors shadow-md"
      >
        알람 추가
      </button>
    </div>
    <div v-if="activeAlerts?.length > 0" class="mt-5 flex flex-wrap gap-2">
      <div
        v-for="(alert, index) in activeAlerts"
        :key="index"
        class="flex items-center gap-2 bg-indigo-500/30 border border-indigo-400/50 backdrop-blur-sm px-3 py-1.5 rounded-xl shadow-sm"
      >
        <span
          class="font-black text-[10px] bg-white text-indigo-600 px-1.5 py-0.5 rounded-md"
          >{{ alert.symbol }}</span
        >
        <span class="text-[11px] font-medium">{{ getAlertText(alert) }}</span>
        <button
          @click="$emit('remove-alert', index)"
          class="ml-1 hover:text-rose-300 font-bold text-lg leading-none"
        >
          ×
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { reactive } from "vue";

const props = defineProps(["coins", "activeAlerts"]);
const emit = defineEmits(["add-alert", "remove-alert"]);

const localConfig = reactive({
  symbol: "BTC",
  type: "premium_above",
  target: null,
});

const handleAdd = () => {
  if (!localConfig.target) return alert("목표 수치를 입력하세요.");
  emit("add-alert", { ...localConfig });
  localConfig.target = null;
};

const getAlertText = (alert) => {
  const map = {
    upbit_price_above: "UPBIT ▲ ₩",
    upbit_price_below: "UPBIT ▼ ₩",
    binance_price_above: "BINANCE ▲ $",
    binance_price_below: "BINANCE ▼ $",
    premium_above: "PREMIUM ▲ %",
    premium_below: "PREMIUM ▼ %",
  };
  return `${map[alert.type]}${alert.target.toLocaleString()}`;
};
</script>
