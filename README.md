# Kimchi-Scanner-Pro

🚀 Crypto Premium Live Dashboard
실시간 업비트-바이낸스 가격 비교 및 김치 프리미엄 알림 대시보드

### 📖 프로젝트 소개

이 프로젝트는 국내 거래소(Upbit)와 해외 거래소(Binance)의 실시간 가격 차이를 분석하여 김치 프리미엄을 한눈에 시각화하고, 사용자가 설정한 특정 조건(가격/프리미엄) 도달 시 브라우저 푸시 알림 및 사운드를 제공하는 트레이딩 보조 도구입니다.

### ✨ 주요 기능

실시간 차트: Lightweight Charts를 활용한 BTC, ETH 실시간 캔들 차트 (1m, 15m, 1h 간격 선택 가능).

6대 주요 코인 실시간 트래킹: 시가총액 상위 6종 코인의 업비트/바이낸스 시세 비교.

정교한 김프 알람: \* 업비트/바이낸스 가격 (이상/이하)

김치 프리미엄 수치 (이상/이하)

중복 알람 방지 및 스마트 로직 적용.

실시간 환율 연동: 외부 API를 통한 실시간 USD/KRW 환율 자동 반영.

반응형 UI/UX: Tailwind CSS를 활용한 현대적이고 깔끔한 대시보드 디자인.

### 🛠 기술 스택

Frontend: Vue 3 (Composition API), Vite, Tailwind CSS

Backend: Node.js, Express, Socket.io

Charts: Lightweight Charts (by TradingView)

Data Source: Upbit WebSocket, Binance WebSocket API

### 🚀 시작하기

Repository 클론:

Bash
git clone https://github.com/사용자이름/Crypto-Premium-Live.git
의존성 설치:

Bash

# Backend

cd server && npm install

# Frontend

cd .. && npm install
서버 실행:

Bash

# 서버 실행 (Port 3000)

node server.js

# 프론트엔드 실행

npm run dev 3. GitHub 업로드 시 팁 (Best Practices)
.gitignore 확인: node_modules 폴더가 커밋되지 않도록 반드시 체크하세요.

스크린샷 추가: README 상단에 현재 완성된 대시보드 스크린샷을 하나 찍어서 올리면 별점이 훨씬 잘 올라갑니다.

라이선스 추가: MIT License를 선택하면 누구나 자유롭게 사용할 수 있는 오픈소스 프로젝트가 됩니다.
