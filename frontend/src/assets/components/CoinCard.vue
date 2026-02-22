<template>
  <div
    class="group bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/5 transition-all duration-300"
    :class="{ 'ring-2 ring-red-500 animate-pulse': isAlerting }"
  >
    <div class="flex justify-between items-start mb-6">
      <div class="flex items-center gap-4">
        <div
          class="w-12 h-12 bg-indigo-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100 font-black text-xs uppercase"
        >
          {{ coin.symbol[0] }}
        </div>
        <div>
          <h2 class="text-xl font-black text-slate-800">{{ coin.symbol }}</h2>
          <p
            class="text-[9px] text-slate-400 font-bold uppercase tracking-widest"
          >
            Market Status
          </p>
        </div>
      </div>
      <div class="text-right">
        <div
          :class="
            parseFloat(coin.premium) > 0
              ? 'text-rose-500 bg-rose-50'
              : 'text-blue-500 bg-blue-50'
          "
          class="inline-block px-3 py-1 rounded-full text-xs font-black mb-1"
        >
          {{ coin.premium }}%
        </div>
        <p class="text-[9px] text-slate-300 font-bold uppercase">
          Kimchi Prem.
        </p>
      </div>
    </div>

    <div class="space-y-3">
      <div
        class="p-4 bg-slate-50 rounded-2xl border border-transparent group-hover:bg-white group-hover:border-slate-100 transition-all"
      >
        <div class="flex justify-between items-center mb-1">
          <span class="text-[11px] font-bold text-slate-400 uppercase"
            >Upbit</span
          >
          <span class="text-[10px] font-bold text-rose-400">KRW</span>
        </div>
        <div
          class="text-2xl font-mono font-black text-slate-700 tracking-tighter"
        >
          ₩{{ formatNumber(coin.upbit) }}
        </div>
      </div>

      <div
        class="p-4 bg-slate-50 rounded-2xl border border-transparent group-hover:bg-white group-hover:border-slate-100 transition-all"
      >
        <div class="flex justify-between items-center mb-1">
          <span class="text-[11px] font-bold text-slate-400 uppercase"
            >Binance</span
          >
          <span class="text-[10px] font-bold text-blue-400">USDT</span>
        </div>
        <div
          class="text-lg font-mono font-bold text-slate-500 tracking-tighter"
        >
          ${{ formatNumber(coin.binance) }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
// 외부 formatter 참조
import { formatNumber } from "../utils/formatter";
defineProps(["coin", "isAlerting"]);
</script>
