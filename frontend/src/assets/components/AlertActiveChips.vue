<template>
  <div v-if="alerts.length > 0" class="mt-5 mb-6 flex flex-wrap gap-2">
    <div
      v-for="(alert, index) in alerts"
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
        @click="$emit('remove', index)"
        class="ml-1 w-4 h-4 flex items-center justify-center rounded-full bg-indigo-400/30 hover:bg-rose-500 hover:text-white transition-colors text-[10px]"
      >
        ✕
      </button>
    </div>
  </div>
</template>

<script setup>
import { getAlertText } from "../utils/formatter";

defineProps({
  alerts: { type: Array, default: () => [] },
});
defineEmits(["remove"]);
</script>
