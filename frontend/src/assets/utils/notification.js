// 알림 사운드 설정
export const alarmSound = new Audio(
    "https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3"
  );
  
  // 브라우저 푸시 알림 발송
  export const sendPushNotification = (coin, alert, permission) => {
    alarmSound.play().catch(() => console.log("소리 재생 차단됨"));
  
    if (permission === "granted") {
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