import { createChart, CandlestickSeries } from "lightweight-charts";
import axios from "axios";

export const charts = {};
export const series = {};
export const sockets = {};
export const resizeObservers = {};

// 1. 차트 초기화
export const initChartInstance = async (symbol, containerId, interval) => {
  const container = document.getElementById(containerId);
  if (!container) return;

  const chart = createChart(container, {
    layout: { background: { color: "transparent" }, textColor: "#64748b" },
    grid: { vertLines: { color: "#f1f5f9" }, horzLines: { color: "#f1f5f9" } },
    width: container.clientWidth,
    height: container.clientHeight || 300,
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

  // 반응형 리사이즈 설정
  const ro = new ResizeObserver((entries) => {
    for (let entry of entries) {
      const { width, height } = entry.contentRect;
      chart.applyOptions({ width, height });
    }
  });
  ro.observe(container);
  resizeObservers[symbol] = ro;

  await loadHistoryAndConnect(symbol, interval);
};

// 2. 과거 데이터 로드 및 웹소켓 연결
export const loadHistoryAndConnect = async (symbol, interval) => {
  if (sockets[symbol]) sockets[symbol].close();

  try {
    const res = await axios.get(`https://api.binance.com/api/v3/klines`, {
      params: { symbol, interval, limit: 100 },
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
    console.error(`${symbol} history fetch error:`, err);
  }

  const ws = new WebSocket(
    `wss://stream.binance.com:9443/ws/${symbol.toLowerCase()}@kline_${interval}`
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

// 3. 리소스 해제
export const disposeCharts = () => {
  Object.values(resizeObservers).forEach((ro) => ro.disconnect());
  Object.values(sockets).forEach((ws) => ws.close());
};