# AIDODO Job — job.aidodo.kr

글로벌 AI 고용·체류 사례 & 실시간 경험 리뷰 허브 (AIDODO 13번째 사이트, 주식회사 케이알시스).

- 라이브(예정 도메인): `https://job.aidodo.kr/` · GitHub Pages: `https://bitcard1-art.github.io/job-aidodo/`
- API: `https://api.aidodo.kr/v1/job/*` (서울 Lightsail `b2b-aidodo-api`)
- 5개국어: KO / EN / VI / JA / ZH

## 단계별 오픈 원칙

| 단계 | 상태 | 범위 |
|---|---|---|
| 1단계 | **지금 라이브** | 사례 DB + 공식 창구 안내(1345·1350·각국 이민국) + 실시간 경험 리뷰 보드 + 1.13억 기업 DB 단순 탐색(조회만) |
| 2단계 | **오픈 예정 🔒** | 기업-구직자 직접 연결 · 오픈 연결 신청서(`POST /v1/job/connect`) — 직업알선 법률 검토 완료 후 개시 (`JOB_STAGE2_ENABLED=false` 기본 → 403 `stage2_locked`) |
| 3단계 | 예정 | 판크 사전면접·신원확인·서류·비용 합의·도착 첫 주·출발 후·중단 시까지 10단계 프로세스 전 범위 |

원칙: 회원은 하나(cloud 통합회원, 역할 전환: 사장님/근로자/고객), 입구는 둘(캄프=매장·고객, job=고용·체류). AI는 안내·번역·조율·기록, 법률 판단·현장 책임은 사람(Pro 전문가·지역 파트너·대표 PPR).

## 보안·법적 안전 5대 원칙
1. 개인정보 자동 차단(PII Zero) — 여권·외국인등록·주민번호·계좌·전화·이메일·카드 패턴은 저장 거부, 기록에는 마스킹만
2. 불법 브로커 광고·비방 자동 필터
3. 법률 자문·유료 직업알선 회피 — 사례·공식 기관·Pro 전문가(공인노무사·변호사·행정사·세무사) 연결만, 수수료 0
4. 통합회원 기반 쓰기 · Rate Limit · XSS·인젝션 방어 · TRACE
5. 모든 사례에 확인 기준일(2026-12-20)·공식 기관 링크 병기

## 구조
- `index.html` — 단일 페이지 (hero·OAuth 스트립·사례 DB·리뷰 보드·Pay/Pro 연결·기업 탐색·로드맵/10단계·5대 원칙)
- `assets/job.css` · `assets/job.js` · `assets/job-i18n.js`
- `terms.html` · `privacy.html` · `404.html` · `robots.txt` · `sitemap.xml` · `llms.txt`
