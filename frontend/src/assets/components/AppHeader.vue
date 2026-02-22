<template>
  <header class="mb-6 flex justify-between items-center">
    <h1 class="text-xl md:text-2xl font-bold text-indigo-600">
      Crypto Premium Dash
    </h1>
    <div class="flex gap-4 items-center">
      <button
        @click="$emit('request-permission')"
        class="text-xs px-3 py-1.5 rounded-full font-bold transition-all"
        :class="
          permission === 'granted'
            ? 'bg-green-100 text-green-600'
            : 'bg-amber-100 text-amber-600'
        "
      >
        {{ permission === "granted" ? "🔔 알림 켜짐" : "🔕 알림 권한 필요" }}
      </button>
      <div
        class="bg-white px-3 py-1.5 md:px-4 md:py-2 rounded-lg shadow-sm border border-slate-200 text-xs md:text-sm"
      >
        <span class="text-slate-500">실시간 환율: </span>
        <span class="font-semibold text-indigo-600"
          >₩{{ rate.toLocaleString() }}</span
        >
      </div>
    </div>
  </header>
</template>

<script setup>
defineProps(["rate", "permission"]);
defineEmits(["request-permission"]);
</script>
