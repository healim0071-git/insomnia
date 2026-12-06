# 해아림한의원 불면증 클리닉 (Healim Insomnia Clinic)

> **16여 년 임상 노하우와 전국 16개 네트워크 해아림한의원 불면증 클리닉 공식 웹사이트 (`https://healim-insomnia.com`)**  
> 입면장애, 수면유지장애, 조기각성, 비회복성 수면(다몽·천면), 갱년기 불면증, 수면제 병행·감약 고민에 대한 정밀 수면·뇌기능 진단 및 1:1 맞춤 한방 치료 안내 플랫폼

[![Hugo Extended](https://img.shields.io/badge/Hugo-v0.165.0+-FF4088?style=flat&logo=hugo&logoColor=white)](https://gohugo.io/)
[![Hugo Blox](https://img.shields.io/badge/Hugo%20Blox-Kit-blue?style=flat)](https://hugoblox.com/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-Proprietary-teal.svg)](#)

---

## 📚 프로젝트 핵심 문서

| 문서 구분 | 파일 경로 | 설명 |
| :--- | :--- | :--- |
| **📋 구축 및 운영 계획서** | [**`plan.md`**](file:///d:/insomnia/plan.md) | 불면증 클리닉 IA, SEO/AEO/GEO(`ICD-10 G47.0 / KCD-8 F51.0`), 16개 지점, 커뮤니티 SSOT·자동발행·무되돌림 아키텍처 종합 명세 |
| **✅ 전환 및 검증 워크스루** | [**`walkthrough.md`**](file:///d:/insomnia/walkthrough.md) | 불면증 클리닉 전면 전환, 카테고리 독립 무되돌림(Zero-Revert) 동기화, 공통 하단 4대 섹션 복구 및 최종 검증 기록 |

---

## 🌟 주요 기능 및 아키텍처 특징

1. **불면증 6대 정밀 수면·뇌기능 검사 체계 (`/insomnia-diagnosis/`)**
   - HRV 자율신경 검사, 뇌기능 뇌파 검사(QEEG), 불면 심각도 척도(ISI & 수면일기), 스트레스 저항도·정서 평가, 좌우뇌 균형·인지기능 검사, 체질 설문·맥진·복진
2. **불면증 6대 통합 치료 솔루션 & 5단계 수면 회복 로드맵 (`/insomnia-treatment/`)**
   - 체질 맞춤 안신(安神) 한약, 생기능 자기조절훈련(HRV/Neurofeedback), CST 두개천골요법, 경추추나·경락 이완, 전침·약침 요법, 불면증 인지행동치료(CBT-I)
   - 수면제 안전한 병행·단계적 감약 안내 및 8대 수면 위생 수칙
3. **불면증 커뮤니티 SSOT 및 자동발행 엔진 (`/faq/`, `/columns/`, `/reviews/`, `/youtube/`)**
   - **단일 원본 허브:** `data/healim_community_hub.json` ↔ `static/data/healim_community_hub.json`
     - FAQ **39편**, 치료 칼럼 **78편**, 치료후기 **65편**(300~700자, 치료 언급 비율 20.0%), `@healimtv` 불면증 유튜브 **15편** (FAQ·칼럼·후기 총 182개 발행일 `2011.11 ~ 2026.12.05` 100% 고유)
   - **자동발행 엔진 3종:** `auto_faq_engine.js` (주 2~3회), `auto_column_engine.js` (주 4~5회 + 제목설정발행), `auto_review_engine.js` (4개월당 2~6회, 즉시발행 영구 반영)
   - **유튜브 자동연동:** 해아림TV(`@healimtv`) 매일 00:00 `isInsomniaRelated()` 불면증 키워드 자동 필터링
4. **카테고리 간 무되돌림(Zero-Revert) 독립 동기화 (`scripts/sync_insomnia_hub.js`)**
   - `--only=faq|columns|reviews|youtube|all` 옵션으로 수정한 카테고리만 독립 동기화 (타 카테고리 미변경)
   - `board_versions` 카테고리별 SHA-256 해시 정밀 캐시 갱신 + `healim_insomnia_*` / `HealimInsomniaDB` 스토리지 완전 격리
   - 전 페이지 공통 하단 섹션(`FAQ 5 → 치료후기 6 → 치료 칼럼 3 → 유튜브 3`) 전용 마커(`HEALIM_BOTTOM_*_START/END`) 기반 안전 치환

---

## 🗂️ 디렉토리 구조

```plaintext
d:\insomnia\
├── assets/                   # 커스텀 CSS (Pretendard, healim-tic 디자인 토큰)
├── config/_default/          # Hugo 설정 (hugo.yaml, params.yaml, menus.yaml)
├── content/
│   ├── _index.md             # 메인 홈 (불면증 클리닉)
│   ├── insomnia-clinic/      # 해아림 불면증 치료 클리닉 소개
│   ├── insomnia-overview/    # 불면증이란? (수면-각성 메커니즘 & 3P 모델)
│   ├── insomnia-symptoms/    # 불면증 증상과 유형 (4대 유형 & 5대 앵커)
│   ├── insomnia-diagnosis/   # 불면증 원인 검사/진단 (6대 정밀 검사)
│   ├── insomnia-treatment/   # 불면증 치료방법/생활관리 (6대 솔루션 & CBT-I)
│   ├── faq/                  # FAQ 불면증 치료 정보 (39편)
│   ├── columns/              # 불면증 치료 칼럼 (78편)
│   ├── reviews/              # 불면증 치료후기 (65편, 의료법 제56조 로그인 게이트)
│   ├── youtube/              # 불면증 유튜브 (@healimtv 15편)
│   ├── community/            # 커뮤니티 통합 진입 및 리다이렉트
│   ├── admin/                # 최고관리자(healim0071) 대시보드
│   └── login/, register/, site_join_type_choice/
├── data/                     # SSOT 허브 원본 (healim_community_hub.json)
├── layouts/
│   ├── partials/ & _partials/# 헤더, 푸터(16개 지점), 공통 하단 4대 섹션, SEO JSON-LD (양쪽 동기화 필수)
│   └── robots.txt, sitemap.xml, rss.xml, index.xml
├── scripts/
│   ├── sync_insomnia_hub.js  # 카테고리 독립 SSOT 동기화 엔진
│   └── community_modals.html # WYSIWYG 글쓰기·제목설정발행·상세 모달
├── static/
│   ├── data/                 # 클라이언트 동기화용 SSOT 허브 사본
│   ├── images/               # 클리닉·논문·뇌파·HRV·FAQ·칼럼·후기 이미지
│   └── js/                   # healim_community_engine.js, healim_cloud_db.js, auto_*_engine.js
├── plan.md                   # 구축 및 운영 계획서
├── walkthrough.md            # 전환 및 검증 워크스루
└── README.md                 # 본 문서
```

---

## 🚀 빠른 실행 가이드

### 1. 로컬 미리보기 서버 실행
```powershell
Set-Location d:\insomnia
hugo server -p 1315 --bind 127.0.0.1 --disableFastRender
```
- 접속 주소: `http://localhost:1315/`

### 2. 커뮤니티 카테고리별 독립 동기화 (무되돌림 보장)
```powershell
Set-Location d:\insomnia
node scripts/sync_insomnia_hub.js --only=faq      # FAQ만 동기화
node scripts/sync_insomnia_hub.js --only=columns  # 치료 칼럼만 동기화
node scripts/sync_insomnia_hub.js --only=reviews  # 치료후기만 동기화
node scripts/sync_insomnia_hub.js --only=youtube  # 유튜브만 동기화
node scripts/sync_insomnia_hub.js --only=all      # 전체 동기화
```

### 3. 프로덕션 정적 빌드
```powershell
Set-Location d:\insomnia
hugo --minify
```
