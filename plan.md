# 해아림한의원 불면증 클리닉 웹사이트 구축 및 운영 계획서 (plan.md)

> **문서 버전:** v2.0.0 (2026-12-06 불면증 클리닉 전면 개편 반영)  
> **대상 도메인:** `https://healim-insomnia.com`  
> **프로젝트 폴더:** `d:\insomnia`  
> **적용 기술:** Hugo (`v0.165+`) + HugoBlox Kit + Tailwind CSS + 독립 SSOT 커뮤니티 엔진 (`Zero-Revert Architecture`) + SEO/AEO/GEO 구조화 데이터

---

## 1. 프로젝트 개요 및 기획 배경

### 1.1 프로젝트 정의
본 문서는 **16여 년의 임상 노하우**와 **전국 16개 네트워크**를 보유한 **해아림한의원 불면증 클리닉(`https://healim-insomnia.com`)** 공식 웹사이트의 설계, 콘텐츠, 자동발행 엔진, 무되돌림(Zero-Revert) 데이터 동기화 및 운영 기준을 정의한 종합 명세서입니다.

잠들기 어려운 입면장애, 밤사이 자주 깨는 수면유지장애, 새벽 3~4시 조기각성, 자고 나도 개운하지 않은 비회복성 수면(다몽·천면), 갱년기 불면증, 그리고 수면제 장기 복용에 따른 내성·의존 고민을 겪는 환자들에게 **뇌 과각성(Hyperarousal)·자율신경 전환 장애·생체시계(일주기 리듬)** 관점의 객관적 검사와 1:1 맞춤 한방 치료 및 인지행동치료(CBT-I) 정보를 제공합니다.

### 1.2 핵심 타깃 페르소나
- **타깃 A (3040 직장인·전문직 — 입면장애·대뇌 과각성형):**
  - 낮에는 극심한 피로와 커피로 버티지만, 막상 침대에 누우면 생각이 꼬리를 물고 심장이 두근거리며 1~2시간 이상 잠들지 못하는 상태.
- **타깃 B (5060 중장년·갱년기 — 수면유지장애·조기각성형):**
  - 초저녁에는 잠들어도 새벽 2~4시마다 깨어 다시 잠들지 못하거나, 갱년기 야간 상열감·홍조·식은땀과 잦은 꿈으로 아침 피로가 누적된 상태.
- **타깃 C (만성 불면·수면제 장기 복용군 — 병행·단계적 감약 고민형):**
  - 수면제를 오래 복용하며 약효 저하나 잔여 몽롱함을 느끼지만, 임의 단약 시 반동성 불면이 두려워 자연 수면력 회복과 안전한 단계적 조절을 원하는 계층.

### 1.3 4대 핵심 구축 목표
1. **의학적 신뢰성 및 의료광고법 준수:** 16여 년 임상 노하우, 한방신경정신과 전문의·한의학 박사·석사 의료진, 전국 16개 네트워크를 알기 쉽게 전달하되 금지 표현(`완치`, `근본치료`, `근원치료`, `전문병원`, `부작용 없는`, `재발 없는`, `반드시` 등)을 원천 배제.
2. **뇌 과각성·수면-각성 메커니즘 시각화:** "몸은 피곤한데 왜 침대에만 누우면 잠이 안 올까?"에 대해 교감·부교감신경 전환, 뇌파(QEEG), 3P 만성화 모델을 환자 눈높이로 설명.
3. **SEO / AEO / GEO 최적화:** Google, Naver 및 생성형 AI 검색(Gemini, ChatGPT, Perplexity) 인용을 위한 단일 통합 JSON-LD(`MedicalClinic`, `MedicalCondition [ICD-10 G47.0 / KCD-8 F51.0]`, `FAQPage`, `ItemList`, `VideoObject`, `Physician`)와 동적 `sitemap.xml` / `rss.xml` / `robots.txt` 구축.
4. **카테고리 독립 무되돌림(Zero-Revert) 커뮤니티 운영:** FAQ·칼럼·치료후기·유튜브 중 한 카테고리를 수정하거나 발행해도 다른 카테고리가 직전 상태로 되돌아가지 않는 독립 SSOT 파이프라인 구축.

---

## 2. 웹사이트 정보 구조(IA) 및 사이트맵

```mermaid
graph TD
    Home["P1. 메인 (/)<br>• 16년 불면증 클리닉 Hero & 4대 Trust 지표<br>• 불면증 6대 검사 / 6대 치료 요약<br>• 논문·뇌파·HRV 자료 & 유형별 메쉬 링크"]

    Home --> Clinic["P2. 클리닉 소개 (/insomnia-clinic/)<br>• 자연 수면력 회복 4단계 시스템<br>• 3대 신뢰 기준 & 전담 진료팀"]
    Home --> Overview["P3. 불면증이란? (/insomnia-overview/)<br>• 각성→이완 스위치 & 3P 만성화 모델<br>• 6대 신체·정신 변화 & 감별 수면장애<br>• 자가점검 질문 & 대표 유형 사례"]
    Home --> Symptoms["P4. 불면증 증상과 유형 (/insomnia-symptoms/)<br>• 4대 유형 (입면·유지·조기각성·비회복성)<br>• 5대 심층 앵커 (#onset/#maintenance/#early-wake/#menopause/#tapering)"]
    Home --> Diagnosis["P5. 원인 검사/진단 (/insomnia-diagnosis/)<br>• 불면증 8대 원인 & 3대 진단 관점<br>• 6대 정밀 수면·뇌기능 검사 (HRV·QEEG·ISI 등)"]
    Home --> Treatment["P6. 치료방법/생활관리 (/insomnia-treatment/)<br>• 7대 통합 접근 & 5단계 회복 로드맵<br>• 6대 치료 솔루션 (안신 한약·HRV/뇌파·CST·추나·전침·CBT-I)<br>• 8대 수면 위생 수칙 & 3대 실천 원칙"]
    Home --> Community["P7. 커뮤니티 (/community/ → 독립 게시판)"]

    Community --> Faq["FAQ 불면증 치료 정보 (/faq/)<br>• 39편 시드 + 주 2~3회 자동발행"]
    Community --> Reviews["불면증 치료후기 (/reviews/)<br>• 65편 시드 + 4개월당 2~6회 자동발행<br>• 의료법 제56조 로그인 게이트"]
    Community --> Youtube["불면증 유튜브 (/youtube/)<br>• @healimtv 불면증 15편 + 매일 00:00 자동연동"]
    Community --> Columns["불면증 치료 칼럼 (/columns/)<br>• 78편 시드 + 주 4~5회 자동발행 + 제목설정발행"]

    Home --> CommonBottom["전 페이지 공통 하단 섹션<br>• 도서 안내 → FAQ(5) → 치료후기(6) → 칼럼(3) → 유튜브(3)<br>• 해아림 네트워크 배너 & 전국 16개 지점 Footer"]
```

---

## 3. SEO / AEO / GEO 및 시맨틱 아키텍처

### 3.1 메타데이터 및 캐노니컬 규격 (`config/_default/hugo.yaml`, `params.yaml`, `seo_schema.html`)
- **Base URL / Canonical:** `https://healim-insomnia.com/` (각 서브페이지별 고유 Canonical 지정)
- **Main Title:** `불면증 치료 | 해아림한의원`
- **Site Name:** `해아림한의원 불면증클리닉`
- **Meta Description:** 입면장애, 수면유지장애, 조기각성, 만성 불면증, 갱년기 불면증, 수면제 의존 고민 등 다양한 수면장애를 진료합니다. 뇌 과각성과 자율신경 불균형 관점에서 체계적인 한방 불면증 진료를 찾는다면, 한방신경정신과 전문의·박사·석사 의료진의 해아림한의원 불면증클리닉이 있습니다.
- **Core Keywords:** 불면증, 불면증한의원, 불면증치료, 만성불면증, 입면장애, 수면유지장애, 조기각성, 새벽각성, 수면제감약, 수면장애한의원, 갱년기불면증, 교감신경항진 불면증, 불면증 인지행동치료, 수면클리닉, 해아림한의원

### 3.2 구조화 데이터(JSON-LD) 통합 그래프 (`layouts/partials/hooks/head-end/seo_schema.html` & `layouts/_partials/...`)
- `WebSite` (`https://healim-insomnia.com/#website`)
- `WebPage` / `MedicalWebPage` + `BreadcrumbList`
- `MedicalClinic` / `MedicalBusiness` / `Organization` (`https://healim-insomnia.com/#clinic`, 전국 16개 네트워크 연계, `@healimtv` 연결)
- `Physician` (`https://healim-insomnia.com/#physician`, 한방신경정신과 전문의 / 한의학 박사 / 한의사)
- `MedicalCondition` (`https://healim-insomnia.com/insomnia-overview/#condition`):
  - **질환명:** `불면증 (Insomnia Disorder)`
  - **국제표준코드:** `ICD-10: G47.0`, `KCD-8: F51.0`
  - **주요 증상:** 입면장애, 수면유지장애, 조기각성, 비회복성 수면·다몽, 취침 전 두근거림·예기불안, 주간 브레인포그, 갱년기 야간 열감, 수면제 내성·의존 고민
- `FAQPage` (`hugo.Data.healim_community_hub.faq` 39편 자동 반영)
- `ItemList` — 임상 치료 칼럼 78편, 유튜브 `VideoObject` 15편, 치료후기 메타 정보
- **크롤러 정책 (`layouts/robots.txt`, `layouts/sitemap.xml`, `layouts/rss.xml`, `layouts/index.xml`):**
  - `/admin/`, `/login/`, `/register/`, `/site_join_type_choice/`는 `noindex, nofollow` 및 `Disallow` 처리
  - 기존 정적 `static/rss.xml` 제거 → Hugo 빌드 시 최신 불면증 콘텐츠로 자동 생성

---

## 4. UI/UX 디자인 시스템 및 레이아웃 명세

### 4.1 컬러 팔레트 (`healim-tic` 시그니처 톤)
- **Deep Spruce (Dark Brand):** `#0d3a42` — 신뢰 배너, 푸터, 강조 타이포그래피
- **Primary Teal:** `#1c6e78` — 주요 버튼, 체크 배지, 카드 보더, 링크
- **Accent Warm Amber:** `#c16e1f` — 핵심 CTA(`가까운 16개 지점 찾기 >`), 네트워크 배지
- **Soft Tint Surface:** `#eaf3f4` / `#f2f6f7` / `#fafcfc` — 눈의 피로를 줄이는 차분한 배경
- **Typography:** `Pretendard` (Dynamic Subset CDN)

### 4.2 헤더·모바일 UI 및 전 페이지 공통 하단 섹션
- **상단 GNB (`layouts/partials/components/headers/navbar.html` & `_partials` 미러):**
  - 6개 메인 메뉴: `해아림 불면증 치료 클리닉 소개`, `불면증이란?`, `불면증 증상과 유형`, `불면증 원인 검사/진단`, `불면증 치료방법/생활관리`, `커뮤니티`
  - 커뮤니티 드롭다운: `FAQ 불면증 치료 정보`, `불면증 치료후기`, `불면증 유튜브`, `불면증 치료 칼럼`, `한약과 비용고시`
  - 모바일: 정중앙 확대 로고, 컴팩트 우측 인증 칩, 서랍 메뉴 우측 하단 하위 메뉴 배치 및 터치 시 자동 닫힘
- **모바일 하단 플로팅 바 (`floating_cta.html`):** 단일 와이드 버튼 `전국 지점 안내 Click` (`/#branches` 정밀 스크롤 + 지점 수 자동 동기화)
- **전 페이지 공통 하단 섹션 (`common_bottom_sections.html`):**
  - 로그인·회원가입 페이지를 제외한 **모든 페이지 하단**에 아래 순서로 고정 노출:
    1. 해아림 원장단 도서 출간 안내 (`토닥토닥 틱장애` / `걱정마 공황장애`)
    2. **불면증에 대해 자주 묻는 질문들 FAQ** (최신 5개, `<!-- HEALIM_BOTTOM_FAQ_START ~ END -->`)
    3. **불면증 치료후기** (최신 6개, 의료법 제56조 흐림처리, `<!-- HEALIM_BOTTOM_REVIEWS_START ~ END -->`)
    4. **불면증 치료 칼럼** (최신 3개, `<!-- HEALIM_BOTTOM_COLUMNS_START ~ END -->`)
    5. **불면증 유튜브** (최신 3개, `<!-- HEALIM_BOTTOM_YOUTUBE_START ~ END -->`)
    6. `HEALIM NETWORK OFFICIAL` 바로가기 배너 & 전국 16개 지점 Footer

> **주의 (Hugo 이중 Partial 구조):** `d:\insomnia\layouts\`에는 `layouts/partials/`와 `layouts/_partials/`가 공존하며 Hugo v0.165는 `layouts/_partials/`를 우선 참조합니다. 모든 레이아웃 수정 시 두 디렉토리를 반드시 동일하게 동기화합니다.

---

## 5. 페이지별 상세 콘텐츠 명세 (P1 ~ P10)

| 페이지 ID | URL Path | 대표 타이틀 (H1 / Title) | 핵심 구성 요소 |
|---|---|---|---|
| **P1. 메인** | `/` | 16년 이상 불면증·수면장애를 집중적으로 다뤄온 해아림한의원 불면증클리닉 | • 히어로 & 신뢰 배너 & 과잉진료 방지 철학<br>• 불면증 6대 검사 / 6대 치료 카드<br>• 저서·임상 논문·뇌파/HRV 검사 갤러리<br>• FAQ 와이드 버튼 & 4대 신뢰 지표<br>• 5대 불면 유형 메쉬 링크 (입면·유지·조기각성·갱년기·수면제 감약) |
| **P2. 클리닉 소개** | `/insomnia-clinic/` | 16여 년의 축적된 노하우, 해아림 불면증 클리닉 | • 자연 수면력 회복 4단계 시스템<br>• 3가지 신뢰 기준 (원인 중심·유형별 맞춤·수면 위생 코칭)<br>• 불면증·신경정신 전담 진료팀 배너 |
| **P3. 질환 설명** | `/insomnia-overview/` | 불면증이란 무엇인가요? | • 각성→이완 스위치 전환 원리<br>• 3P 만성화 모델(소인·유발·지속요인)<br>• 6대 야간·주간 신체·정신 변화 & 감별 수면장애<br>• 자가점검 질문 6문항 & 3040/5060 대표 유형 사례 |
| **P4. 증상과 유형** | `/insomnia-symptoms/` | 불면증 증상과 유형 특징 | • 4대 불면 유형 카드 (입면장애·수면유지장애·조기각성·비회복성 수면/다몽)<br>• 5대 심층 앵커 (`#onset`, `#maintenance`, `#early-wake`, `#menopause`, `#tapering`) |
| **P5. 원인·검사** | `/insomnia-diagnosis/` | 불면증 원인검사와 진단 | • 불면증 8대 원인 & 3가지 핵심 진단 관점 & 악순환 고리<br>• 6대 정밀 수면·뇌기능 검사 (HRV·QEEG 뇌파·ISI 척도·스트레스 저항도·좌우뇌/인지·체질 맥진·복진) |
| **P6. 치료·관리** | `/insomnia-treatment/` | 불면증 치료 방법과 생활관리 | • 7대 통합 접근 체계 & 5단계 수면 회복 로드맵<br>• 6대 솔루션 (체질 맞춤 안신 한약·HRV/Neurofeedback·CST·경추추나·전침/약침·CBT-I)<br>• 수면제 안전 병행·단계적 감약 안내 & 8대 수면 위생 수칙 |
| **P7. FAQ** | `/faq/` | 불면증 치료 FAQ (자주 묻는 질문) | • 불면증 FAQ 39편 사전 렌더링 + 주 2~3회 자동발행 + 15개/P 페이지네이션 |
| **P8. 치료 칼럼** | `/columns/` | 불면증 임상 치료 칼럼 | • 불면증 칼럼 78편 사전 렌더링 + 주 4~5회 자동발행 + `제목설정발행` + 15개/P 페이지네이션 |
| **P9. 치료후기** | `/reviews/` | 불면증 치료후기 (의료법 제56조 준수) | • 불면증 후기 65편 사전 렌더링 + 4개월당 2~6회 자동발행 + 로그인 게이트 + 10개/P 페이지네이션 |
| **P10. 유튜브** | `/youtube/` | 불면증 유튜브 의학 영상 | • `@healimtv` 불면증 영상 15편 + 매일 00:00 자동 연동 + 9개/P 페이지네이션 |

---

## 6. 전국 16개 네트워크 지점 및 Footer 명세 (100% HTML Text)

| 권역 | 지점명 | 상세 주소 (HTML Text) | 대표 전화번호 (`tel:`) |
|---|---|---|---|
| **대구/경북** | **대구본점** | 대구시 수성구 범어동 179번지 두산위브더제니스 상가 3층 | `053-751-0071` |
| **서울 권역** | **잠실점** | 서울시 송파구 올림픽로 102 서일빌딩 3층 2호 | `02-6954-7575` |
| | **목동점** | 서울시 양천구 오목로 340 협성빌딩 A동 3층 | `02-2642-7075` |
| | **신촌점** | 서울시 서대문구 신촌로 127, 402호·403호 | `02-6956-5075` |
| | **노원점** | 서울시 노원구 상계로 64 (상계동 617) 4층 | `02-932-9975` |
| **인천 권역** | **인천송도점** | 인천광역시 연수구 신송로 153 더마란츠타워 5층 | `032-832-7510` |
| | **인천부평점** | 인천광역시 부평구 경원대로 1412, 2층 (타이콘스빌딩) | `032-719-3472` |
| **경기 권역** | **수원점** | 경기도 수원시 팔달구 권광로 181, 304호 | `031-223-7575` |
| | **분당점** | 경기도 성남시 분당구 성남대로331번길 3-3 젤존타워3차 405호 | `031-716-8575` |
| | **안양점** | 경기도 안양시 동안구 동안로 120, 309호 | `031-382-8885` |
| | **일산점** | 경기도 고양시 일산동구 중앙로 1167, 502호 | `031-994-7175` |
| **충청 권역** | **대전점** | 대전시 서구 문정로 70 J&S빌딩 4층 | `042-485-8879` |
| **울산 권역** | **울산점** | 울산시 남구 삼산로 266, 11층 | `052-700-1953` |
| **부산/경남** | **부산센텀점** | 부산시 해운대구 센텀2로 24 센텀다이아몬드빌딩 202호 | `051-731-1075` |
| | **부산서면점** | 부산시 부산진구 서면로 51, 9층 | `051-807-1075` |
| **제주 권역** | **제주점** | 제주특별자치도 제주시 1100로 3324, 201호 | `064-805-3338` |

- **대표진료 표기:** `불면증, 입면장애, 수면유지장애, 조기각성, 갱년기 불면증, 수면장애`
- **의료광고법 고지:** 본 웹사이트의 모든 콘텐츠 및 치료 사례는 환자분들의 이해를 돕기 위한 정보 제공용이며, 치료 효과는 개인의 체질, 병력, 생활습관에 따라 차이가 있을 수 있습니다.

---

## 7. 커뮤니티 콘텐츠 및 자동발행 엔진 명세

### 7.1 단일 진실 원천(SSOT) 허브 데이터 현황 (`data/healim_community_hub.json` & `static/data/healim_community_hub.json`)
| 카테고리 | 현재 편수 | 발행일자 분포 | 품질 및 의료법 준수 기준 |
|---|---:|---|---|
| **FAQ** | **39편** | `2011.11.03 ~ 2026.12.05` | 100% 불면증 고유 질문·답변, 제목 내 불필요한 `'상담'` 반복 제거, 하단 CTA 링크 (`healim-insomnia.com/insomnia-diagnosis`, `/insomnia-treatment`, `healim.com`) |
| **치료 칼럼** | **78편** | `2011.11.06 ~ 2026.12.04` | 100% 불면증·수면장애 임상 칼럼 (통계·기전·사례 중심), 중복 0건, 금지어 0건 |
| **치료후기** | **65편** | `2011.11.09 ~ 2026.12.03` | 100% 불면증 실제 유형 후기, 편당 300~700자, **치료 언급 비율 정확히 20.0% (13/65편)**, 금지어 0건 |
| **유튜브** | **15편** | 최신순 정렬 | 해아림TV(`@healimtv`) 실제 검증된 불면증 영상 15편 탑재 |
| **날짜 고유성** | **182/182** | `2011.11 ~ 2026.12.05` | FAQ + 칼럼 + 치료후기 182편 전체 **100% 서로 다른 발행일** |

### 7.2 자동발행 엔진 3종 및 유튜브 자동연동 규격
1. **불면증 FAQ 자동발행 (`static/js/auto_faq_engine.js`):**
   - **발행 주기:** 주 2~3회, 오전 08:00~11:00 랜덤 시각 (기준일 epoch: `2026-12-06`)
   - **콘텐츠 풀:** 18편 신규 불면증 FAQ 풀 + 6개 동적 확장 토픽 (기존 39편과 중복 0건, 제목에 `'상담'` 단어 반복 금지)
   - **관리자 제어:** `healim0071` 로그인 시 `⚡ 즉시 1편 발행` 버튼 지원 (`isManualInstantPublish: true`)
2. **불면증 치료칼럼 자동발행 (`static/js/auto_column_engine.js`):**
   - **발행 주기:** 주 4~5회, 오전 08:00~11:00 랜덤 시각 (기준일 epoch: `2026-12-06`)
   - **콘텐츠 풀:** 20편 신규 불면증 임상 칼럼 풀 (기존 78편과 중복 0건) + 정부·학술 통계, 1:1 체질 변증, 치료사례 재구성 및 필수 링크 포함
   - **제목설정발행:** 관리자가 제목을 직접 입력하면 불면증·뇌 과각성 기전 기반의 맞춤 칼럼 초안을 자동 생성하고 수정 후 즉시 포스팅
3. **불면증 치료후기 자동발행 (`static/js/auto_review_engine.js`):**
   - **발행 주기:** 4개월당 2~6회 랜덤 일시 (기준일 epoch: `2026-12-06`)
   - **콘텐츠 풀:** 30편 신규 불면증 후기 풀 (300~700자, **치료 언급 비율 정확히 20.0% = 6/30편**, 기존 65편과 중복 0건)
   - **즉시발행 보장:** `⚡ 즉시 1편 발행` 클릭 시 `isManualInstantPublish: true` 마킹 및 즉시 영구 저장 → PC·모바일 목록 최상단(1번)에 즉시 반영되며 새로고침 후에도 유지
4. **해아림TV(`@healimtv`) 유튜브 매일 00:00 자동 연동 (`static/js/healim_community_engine.js`):**
   - 유튜브 공식 채널(`UC-l-0L4_y3eKtne5sbLD59w`) 피드를 매일 00:00 1회 검사
   - `INSOMNIA_KEYWORDS` 및 `isInsomniaRelated()` 필터로 불면증·수면장애·입면장애·조기각성·수면제·멜라토닌·숙면·가위눌림 관련 신규 영상만 자동 추가
   - 관리자가 삭제한 영상 ID(`healim_insomnia_deleted_yt_ids`)는 재등록 영구 차단

---

## 8. 카테고리 간 무되돌림(Zero-Revert) 독립 SSOT 아키텍처

과거 한 카테고리(예: FAQ)를 수정하고 전체 동기화를 돌리거나 브라우저의 영구저장소(IndexedDB/localStorage)가 일괄 복원되면서 다른 카테고리(예: 칼럼·치료후기)의 최종 작업이 직전으로 되돌아가는 문제를 구조적으로 원천 차단했습니다.

1. **카테고리 독립 동기화 스크립트 (`scripts/sync_insomnia_hub.js`):**
   - 사용법: `node scripts/sync_insomnia_hub.js --only=faq | columns | reviews | youtube | all`
   - 지정된 카테고리의 시드 배열(`healim_community_engine.js`), 독립 페이지(`content/{category}/_index.md`), 공통 하단 마커(`HEALIM_BOTTOM_{CATEGORY}_START ~ END`)만 선택 갱신하며, 지정하지 않은 카테고리는 단 1바이트도 건드리지 않음.
   - 기존 `scripts/generate_independent_community_pages.js`의 구형 경로(`D:/autonerve`)를 제거하고 `sync_insomnia_hub.js`로 위임 통일.
2. **카테고리별 해시 버전(`board_versions`) 정밀 캐시 무효화:**
   - 허브 JSON에 `board_versions: { faq, columns, reviews, youtube }` SHA-256 해시를 각각 저장.
   - 브라우저가 접속 시 변경된 카테고리의 해시만 비교해 해당 게시판 캐시만 갱신하고, 변경되지 않은 카테고리의 캐시·수동 발행글·수정 내역은 그대로 보존.
3. **스토리지 네임스페이스 완전 격리 & 수동적 IndexedDB 전환:**
   - 모든 브라우저 키를 `healim_insomnia_*`로, IndexedDB를 `HealimInsomniaDB`로 격리하여 이전 사이트(`autonerve` / `panic` / `daegu`) 캐시와 간섭 0%.
   - 기존에 기동 시 다른 카테고리를 덮어쓰던 공격적 IndexedDB 자동 복원(`HealimPermanentDB.restoreVault`)을 비활성화하고, 명시적 수정·삭제·즉시발행 기록만 안전하게 유지.

---

## 9. 최고관리자 운영, 인증 및 에디터 규격

### 9.1 최고관리자 및 회원 인증
- **최고관리자 계정:** ID `healim0071` / 전용 대시보드 `/admin/`
- **독점 권한:** FAQ·칼럼·치료후기·유튜브 등록·수정·영구 삭제, 작성일자/조회수 임의 지정, 자동발행 상태 확인 및 `즉시 1편 발행`, `제목설정발행`, 카테고리별 `최신 동기화`
- **네이버 아이디 로그인 (`content/login/_index.md`, `content/site_join_type_choice/_index.md`):**
  - 서비스 URL: `https://healim-insomnia.com`
  - Callback URL(고정): `https://healim-insomnia.com/login/`
  - 의료법 제56조 준수: 비로그인 시 치료후기 본문 잠금 게이트 노출, 회원 로그인 후 원본 열람 허용

### 9.2 WYSIWYG 글쓰기 에디터 (`scripts/community_modals.html`)
- `healim-tic` 1:1 규격 글쓰기 모달 (데스크톱 900px / 모바일 96vw)
- 대표 이미지 첨부 및 본문 중간 인라인 사진 삽입(툴바·클립보드 `Ctrl+V`·드래그앤드롭 지원, HTML5 Canvas 자동 리사이즈·압축)
- 작성자 기본값 `해아림한의원`, 수정·삭제·즉시발행 시 `BroadcastChannel('healim_insomnia_realtime_bus')`를 통해 전 탭 및 하단 공통 섹션 실시간 동기화

---

## 10. 완료 마일스톤 및 품질 검증 체크리스트 (2026-12-06 기준)

- [x] **마일스톤 1 — 커뮤니티 불면증 전면 교체 & Zero-Revert SSOT 구축**
  - [x] 불면증 FAQ 39편, 치료 칼럼 78편, 치료후기 65편(치료언급 20.0%), `@healimtv` 유튜브 15편 탑재 및 182개 고유 날짜(`2011.11 ~ 2026.12.05`) 검증
  - [x] 자동발행 엔진 3종(`auto_faq_engine.js`, `auto_column_engine.js`, `auto_review_engine.js`) 불면증 전면 교체 및 기존 발행 조건 100% 보존
  - [x] `sync_insomnia_hub.js --only=...`, `board_versions` 해시, `healim_insomnia_*` 격리 및 `isManualInstantPublish` 즉시발행 영구 반영 검증
- [x] **마일스톤 2 — 홈페이지 전체 불면증 클리닉 전면 전환**
  - [x] `hugo.yaml`, `params.yaml`, `menus.yaml`, `navbar.html`, `site_footer.html`, `seo_schema.html`, `robots.txt`, `rss.xml`, `index.xml` 불면증·`healim-insomnia.com` 적용
  - [x] 메인(`/`) 및 5대 핵심 클리닉 페이지(`/insomnia-clinic/`, `/insomnia-overview/`, `/insomnia-symptoms/`, `/insomnia-diagnosis/`, `/insomnia-treatment/`) 불면증 전면 재작성
  - [x] 구 자율신경 전용 폴더 23개 및 구형 정적 `static/rss.xml` 완전 정리
  - [x] 로그인·회원가입·관리자·글쓰기 모달 내 구 도메인 및 문구 전면 수정
- [x] **마일스톤 3 — 전 페이지 공통 하단 4대 섹션 복구 및 마커 안전화**
  - [x] `common_bottom_sections.html`에 전용 마커(`HEALIM_BOTTOM_FAQ/REVIEWS/COLUMNS/YOUTUBE_START~END`) 도입
  - [x] 모든 페이지 하단에서 **FAQ(5) → 불면증 치료후기(6) → 불면증 치료 칼럼(3) → 불면증 유튜브(3)** 순서대로 정상 출력 검증
- [x] **최종 빌드 및 무결성 QA**
  - [x] `hugo --minify` 34페이지 클린 빌드 0 errors
  - [x] `public/` 전체에서 구 도메인(`healim-autonomic.com`), 구 경로(`/autonomic-*`), 의료광고법 금지 표현 **0건** 확인
  - [x] 자동화 E2E 검증(`verify_insomnia_complete.js`) 6개 항목 100% 통과
