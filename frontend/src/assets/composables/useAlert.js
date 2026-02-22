import { ref, reactive } from 'vue';

export function useAlert() {
  const activeAlerts = ref([]);
  const addAlert = (config) => { /* 로직 */ };
  const checkAlerts = (data) => { /* 로직 */ };

  return { activeAlerts, addAlert, checkAlerts };
}