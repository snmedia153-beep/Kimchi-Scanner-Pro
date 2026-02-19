# 🚀 Kimchi-Scanner-Pro

> **실시간 가상자산 김치 프리미엄 추적 및 지능형 알림 대시보드**

업비트(Upbit)와 바이낸스(Binance)의 실시간 시세를 비교하여 **김치 프리미엄**을 계산하고, 사용자가 설정한 특정 조건에 도달하면 **브라우저 푸시 알림 및 사운드**로 알려주는 전문 트레이딩 보조 도구입니다.

---

## ✨ 주요 기능

- **📊 실시간 캔들 차트**: TradingView의 `lightweight-charts`를 활용한 BTC, ETH 실시간 차트 제공 (1m, 15m, 30m, 1h 타임프레임 지원).
- **💱 실시간 환율 연동**: USD/KRW 환율 API를 연동하여 김치 프리미엄 계산의 정확도 극대화.
- **🔍 6대 주요 코인 트래킹**: 시장 영향력이 큰 6종 코인(BTC, ETH, SOL, XRP, ADA, DOGE)의 시세 실시간 감시.
- **🔔 지능형 알람 시스템**:
  - **다양한 조건 지원**: 업비트/바이낸스 가격(이상/이하), 김치 프리미엄(이상/이하).
  - **중복 방지 로직**: 알람 트리거 시 목록에서 자동 제거되어 연속적인 중복 알람 방지.
  - **멀티 알림**: 브라우저 푸시 알림(Notification API) + 오디오 경고음.
- **📱 반응형 UI/UX**: Tailwind CSS 기반의 세련된 대시보드와 모바일 환경 대응 레이아웃.

---

## 🛠 기술 스택

| 분류          | 기술                                        |
| ------------- | ------------------------------------------- |
| **Frontend**  | Vue 3 (Composition API), Vite, Tailwind CSS |
| **Backend**   | Node.js, Socket.io                          |
| **Charts**    | Lightweight Charts (TradingView)            |
| **Real-time** | WebSocket (Upbit & Binance API)             |

---

## 🚀 시작하기

### 1. 저장소 클론 (Clone)

```bash
git clone [https://github.com/snmedia153-beep/Kimchi-Scanner-Pro.git](https://github.com/snmedia153-beep/Kimchi-Scanner-Pro.git)
cd Kimchi-Scanner-Pro
```

2. 의존성 설치 (Install)
   Bash
   npm install
3. 실행 (Run)
   이 프로젝트는 백엔드 서버와 프론트엔드 개발 서버를 각각 실행해야 합니다.

터미널 1 (Backend Server)

Bash
node server.js
터미널 2 (Frontend Client)

Bash
npm run dev
⚙️ 설정 가이드
알림 허용: 대시보드 상단의 '알림 권한' 버튼을 눌러 브라우저 권한을 허용해야 푸시 알림을 받을 수 있습니다.

알람 설정: 원하는 코인과 조건을 선택하고 목표 수치를 입력한 후 '알람 추가'를 누르세요. 트리거된 알람은 리스트에서 자동으로 관리됩니다.

📝 라이선스
이 프로젝트는 MIT License에 따라 자유롭게 수정 및 배포가 가능합니다.

👤 제작 및 문의
GitHub: snmedia153-beep

Repository: Kimchi-Scanner-Pro
