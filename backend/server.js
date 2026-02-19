// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const WebSocket = require('ws');
const axios = require('axios');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

let exchangeRate = 1350; // 기본 환율 (실제 서비스 시 환율 API 연동 권장)

// 환율 업데이트 함수 
async function updateExchangeRate() {
    try {
      // ExchangeRate-API (무료 키 없이 사용 가능한 예시 경로)
      const response = await axios.get('https://open.er-api.com/v6/latest/USD');
      if (response.data && response.data.rates && response.data.rates.KRW) {
        exchangeRate = response.data.rates.KRW;
        console.log(`[Update] 현재 환율: 1 USD = ${exchangeRate} KRW`);
        // 클라이언트에 새로운 환율 전송
        io.emit('exchangeRateUpdate', exchangeRate);
      }
    } catch (error) {
      console.error("환율 정보를 가져오는데 실패했습니다:", error.message);
    }
  }
// 1시간마다 환율 갱신
setInterval(updateExchangeRate, 1000 * 60 * 60);
updateExchangeRate(); // 서버 시작 시 즉시 실행

// 1. 실시간 시세 저장 객체
let prices = {
    upbit: { BTC: 0, ETH: 0, SOL: 0, XRP: 0, ADA: 0, DOGE: 0 },
    binance: { BTC: 0, ETH: 0, SOL: 0, XRP: 0, ADA: 0, DOGE: 0 }
  };

// 2. 업비트 소켓 연결 (KRW-BTC, KRW-ETH)
const upbitWs = new WebSocket('wss://api.upbit.com/websocket/v1');
upbitWs.on('open', () => {
  const upbitSymbols = ["KRW-BTC", "KRW-ETH", "KRW-SOL", "KRW-XRP", "KRW-ADA", "KRW-DOGE"]; 
  const query = [{ ticket: "test" }, { type: "ticker", codes: upbitSymbols }];
  upbitWs.send(JSON.stringify(query));
});
upbitWs.on('message', (data) => {
  const msg = JSON.parse(data.toString());
  const symbol = msg.code.split('-')[1];
  prices.upbit[symbol] = msg.trade_price;
  broadcastData();
});

// 3. 바이낸스 소켓 연결 (btcusdt, ethusdt)
const binanceWs = new WebSocket('wss://stream.binance.com:9443/stream?streams=btcusdt@kline_1m/ethusdt@kline_1m/solusdt@kline_1m/xrpusdt@kline_1m/adausdt@kline_1m/dogeusdt@kline_1m');

binanceWs.onmessage = (event) => {
    const response = JSON.parse(event.data);
    
    // 중요: /stream?streams= 형식을 쓰면 데이터가 { stream: "...", data: "..." } 구조로 옵니다.
    const msg = response.data; 
    const candle = msg.k;
    const symbol = msg.s.replace('USDT', ''); // 예: "BTCUSDT"
  
    console.log(`${symbol} 현재가: ${candle.c}`);
    
    prices.binance[symbol] = parseFloat(candle.c);
    broadcastData();
  };

// 4. 데이터 계산 및 전송
function broadcastData() {
  const result = Object.keys(prices.upbit).map(symbol => {
    const upbitPrice = prices.upbit[symbol];
    const binanceUsdtPrice = prices.binance[symbol];
    // 계산식: (국내가격 / (해외가격 * 환율) - 1) * 100
    const globalPriceInKRW = binanceUsdtPrice * exchangeRate;
    let premium = 0;
 
    if (globalPriceInKRW > 0) {
      premium = ((upbitPrice - globalPriceInKRW) / globalPriceInKRW) * 100;
    }
    return {
        symbol,
        upbit: upbitPrice,
        binance: binanceUsdtPrice,
        premium: premium.toFixed(2),
        exchangeRate: exchangeRate // 현재 계산에 사용된 환율 포함
      };
  });
  io.emit('ticker', result);
}

server.listen(3000, () => console.log('Server running on port 3000'));