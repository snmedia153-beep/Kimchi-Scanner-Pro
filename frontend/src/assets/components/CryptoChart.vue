<template>
  <div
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
            @click="changeInterval(itv)"
            :class="
              currentInterval === itv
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
      >
        ● LIVE
      </span>
    </div>
    <div :id="'chart-' + symbol" class="w-full h-[250px] md:h-[300px]"></div>
  </div>
</template>

<script setup>
import { ref } from "vue";

// 부모로부터 단일 문자열 symbol을 받음
const props = defineProps({
  symbol: {
    type: String,
    required: true,
  },
});

// 인터벌 상태 관리
const currentInterval = ref("1m", "15m", "30m", "1h");

// 인터벌 변경 함수 (부모에게 알리거나 직접 처리)
const emit = defineEmits(["change-interval"]);
const changeInterval = (itv) => {
  currentInterval.value = itv;
  emit("change-interval", { symbol: props.symbol, interval: itv });
};
</script>
