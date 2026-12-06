# 해아림한의원 불면증 클리닉 전면 구축 및 검증 워크스루 (2026-12-06)

## 1. 작업 개요
`d:\insomnia` 폴더를 기반으로 **해아림한의원 불면증 클리닉(`https://healim-insomnia.com`)** 전체 웹사이트(메인·5대 핵심 클리닉 페이지·커뮤니티 4대 게시판·자동발행 엔진·공통 하단 4대 섹션·SEO/JSON-LD)를 불면증 콘텐츠로 전면 전환하고, 카테고리 작업 시 타 카테고리가 직전으로 되돌아가지 않는 **무되돌림(Zero-Revert) 독립 SSOT 아키텍처**를 구축·검증했습니다.

---

## 2. 단계별 구현 내역

### Phase 1. 커뮤니티 불면증 콘텐츠 전면 교체 & Zero-Revert SSOT 구축
1. **SSOT 허브 교체 (`data/healim_community_hub.json` ↔ `static/data/healim_community_hub.json`):**
   - **FAQ 39편** (`2011.11.03 ~ 2026.12.05`): 입면장애·수면유지장애·조기각성·수면제 감약·갱년기 불면 등 중복 0건, 금지어 0건, 제목 내 불필요한 `'상담'` 반복 제거, CTA 링크 `healim-insomnia.com/insomnia-diagnosis` 및 `/insomnia-treatment` 적용.
   - **치료 칼럼 78편** (`2011.11.06 ~ 2026.12.04`): 불면증·수면장애 임상 기전·사례 중심, 중복 0건, 금지어 0건.
   - **치료후기 65편** (`2011.11.09 ~ 2026.12.03`): 300~700자 분량, 치료 언급 비율 **정확히 20.0% (13/65편)**, 금지어 0건.
   - **유튜브 15편**: 해아림TV(`@healimtv`) 실제 불면증 영상 15편 반영 + 매일 00:00 `isInsomniaRelated()` 불면증 필터 자동 연동.
   - **발행일 고유성**: FAQ·칼럼·후기 총 **182편 전체 100% 서로 다른 발행일** 검증.
2. **자동발행 엔진 3종 불면증 전면 교체 (기존 조건 100% 유지):**
   - `static/js/auto_faq_engine.js`: 주 2~3회 오전 08~11시, 18편 신규 풀 + 6개 동적 토픽 (`epoch: 2026-12-06`).
   - `static/js/auto_column_engine.js`: 주 4~5회 오전 08~11시, 20편 신규 풀 + 관리자 `제목설정발행` 불면증 본문 생성기.
   - `static/js/auto_review_engine.js`: 4개월당 2~6회, 30편 신규 풀 (치료 언급 6/30 = 20.0%, 300~700자), 즉시발행 시 `isManualInstantPublish: true`로 PC·모바일 목록 1순위 영구 반영.
3. **카테고리 무되돌림(Zero-Revert) 아키텍처:**
   - `scripts/sync_insomnia_hub.js --only=faq|columns|reviews|youtube|all` 도입 (수정 카테고리만 독립 반영).
   - `board_versions` 카테고리별 SHA-256 해시 정밀 갱신.
   - 스토리지 키(`healim_insomnia_*`) 및 IndexedDB(`HealimInsomniaDB`) 완전 격리, 공격적 IndexedDB 기동 복원(`restoreVault`) 비활성화.

### Phase 2. 홈페이지 전체 불면증 클리닉 전면 개편
1. **글로벌 설정·메뉴·헤더·푸터·SEO (`layouts/partials/` & `layouts/_partials/` 동시 동기화):**
   - `config/_default/hugo.yaml`, `params.yaml`, `menus.yaml` 불면증 클리닉 및 `https://healim-insomnia.com` 적용.
   - `navbar.html`, `site_footer.html`, `seo_schema.html` (`Insomnia Disorder / ICD-10 G47.0 / KCD-8 F51.0` JSON-LD), `robots.txt`, `rss.xml`, `index.xml` 개편 및 구형 `static/rss.xml` 제거.
2. **메인 및 5대 핵심 클리닉 페이지 작성:**
   - `content/_index.md` (메인 홈)
   - `content/insomnia-clinic/_index.md` (불면증 클리닉 소개)
   - `content/insomnia-overview/_index.md` (불면증이란? — 각성/이완 스위치, 3P 모델, 6대 변화, 자가점검)
   - `content/insomnia-symptoms/_index.md` (불면증 증상과 유형 — 4대 유형 & 5대 앵커)
   - `content/insomnia-diagnosis/_index.md` (불면증 원인·검사·진단 — 8대 원인 & 6대 정밀 검사)
   - `content/insomnia-treatment/_index.md` (불면증 치료방법/생활관리 — 7대 접근, 6대 솔루션, 수면제 감약, 8대 수면 위생)
3. **레거시 페이지 및 보조 페이지 정리:**
   - 구 자율신경 전용 폴더 23개 삭제.
   - `content/login/_index.md`, `content/site_join_type_choice/_index.md`, `content/admin/_index.md`, `scripts/community_modals.html` 불면증 기준 및 `https://healim-insomnia.com/login/` Callback 반영.

### Phase 3. 전 페이지 공통 하단 4대 섹션 복구 및 마커 안전화
- `layouts/partials/components/common_bottom_sections.html` 및 `layouts/_partials/...`에 4개 전용 마커(`HEALIM_BOTTOM_FAQ/REVIEWS/COLUMNS/YOUTUBE_START~END`)를 도입하고 `sync_insomnia_hub.js`가 각 마커 내부만 안전 치환하도록 개선.
- 모든 페이지 하단에 **FAQ(5) → 불면증 치료후기(6) → 불면증 치료 칼럼(3) → 불면증 유튜브(3)** 순서로 정상 출력됨을 확인.

---

## 3. 최종 검증 결과
- **Hugo 프로덕션 빌드 (`hugo --minify`):** 34페이지, 0 errors 정상 빌드.
- **전수 스캔 (`public/` 전체 `*.html`, `*.xml`, `*.txt`):**
  - 구 도메인(`healim-autonomic.com`), 구 경로(`/autonomic-*`), 자율신경 클리닉 문구, 의료광고법 금지 표현 **0건**.
  - 10개 주요 페이지(`index`, `insomnia-*` 5개, `faq`, `columns`, `reviews`, `youtube`) 모두 `commonBottomFaqList → commonBottomReviewsList → commonBottomColumnsList → commonBottomYoutubeList` 순서 일치 확인.
- **자동화 E2E 테스트 (`verify_insomnia_complete.js`):** 허브 편수·182개 고유 날짜·자동발행 풀 비중복(20% 치료언급)·카테고리 무되돌림 격리·즉시발행 1순위 반영·`@healimtv` 불면증 필터 **6/6 항목 100% 통과**.
- **로컬 미리보기 서버:** `http://localhost:1315/` 정상 가동 중.
