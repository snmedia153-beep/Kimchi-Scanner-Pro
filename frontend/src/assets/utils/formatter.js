// 숫자 및 텍스트 포맷 관련 유틸리티
export const formatNumber = (val) => new Intl.NumberFormat().format(val);

export const getAlertText = (alert) => {
  const typeMap = {
    upbit_price_above:   { label: "UPBIT", dir: "▲", unit: "₩" },
    upbit_price_below:   { label: "UPBIT", dir: "▼", unit: "₩" },
    binance_price_above: { label: "BINANCE", dir: "▲", unit: "$" },
    binance_price_below: { label: "BINANCE", dir: "▼", unit: "$" },
    premium_above:       { label: "PREMIUM", dir: "▲", unit: "%" },
    premium_below:       { label: "PREMIUM", dir: "▼", unit: "%" },
  };

  const config = typeMap[alert.type];
  if (!config) return alert.target;
  return `${config.label} ${config.dir} ${config.unit}${alert.target.toLocaleString()}`;
};