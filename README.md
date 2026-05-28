# Modular Code Marketplace (MCS)

MCS는 스마트 컨트랙트 보안 분석과 Code NFT Minting을 연결한 Web3 개발자 플랫폼입니다.

개발자가 스마트 컨트랙트를 업로드하면 AI 에이전트(MCS Agent)가 취약점을 분석해주고, 
분석이 완료된 코드를 NFT로 민팅하여 포트폴리오나 학습 자료로 활용할 수 있게 해줍니다.

## 주요 기능

- **AI 기반 스마트 컨트랙트 분석**: Re-entrancy, Missing Events 등 주요 취약점 자동 탐지
- **Code NFT Minting**: 분석된 컨트랙트를 NFT로 민팅 (교육/포트폴리오 목적)
- **모듈 탐색 (Explore)**: AI, DeFi, Wallet, Privacy 카테고리별 모듈 탐색
- **MCS Agent 채팅**: 자연어로 분석 요청 및 민팅 유도

## Tech Stack

- Next.js 15 (App Router)
- TypeScript + Tailwind CSS + shadcn/ui
- React 19
- Lucide-react 아이콘

## 프로젝트 상태

현재는 프로토타입/MVP 단계이며, 실제 스마트 컨트랙트 분석은 시뮬레이션 형태로 동작합니다.
향후 실제 정적 분석 엔진(예: Slither, Mythril) 연동을 목표로 합니다.

## Roadmap (예정)

- [ ] 실제 스마트 컨트랙트 정적 분석 엔진 연동
- [ ] 민팅된 NFT를 온체인에 기록하는 기능
- [ ] 사용자별 분석 히스토리 및 포트폴리오 페이지
- [ ] 다국어 지원 (한국어/영어)

## License

MIT
