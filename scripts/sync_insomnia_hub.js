/**
 * scripts/sync_insomnia_hub.js
 * 해아림한의원 불면증 클리닉 카테고리별 독립 SSOT 동기화 엔진 (Zero-Revert Architecture)
 *
 * 핵심 보장 (4번 요구사항):
 * 1. 유일한 원본(SSOT): data/healim_community_hub.json
 * 2. 카테고리 독립 갱신: --only=faq | --only=columns | --only=reviews | --only=youtube | --only=all
 *    -> 특정 카테고리만 수정할 때 다른 카테고리의 데이터·시드·독립 페이지는 단 1바이트도 되돌리지 않음
 * 3. 카테고리별 버전 해시(board_versions): 브라우저가 변경된 카테고리 캐시만 정밀 갱신하여
 *    이전 작업의 영구저장소(localStorage / IndexedDB)가 다른 카테고리를 덮어쓰거나 되돌리는 문제 원천 차단
 *
 * 사용법:
 *   node scripts/sync_insomnia_hub.js --only=all
 *   node scripts/sync_insomnia_hub.js --only=faq
 *   node scripts/sync_insomnia_hub.js --only=columns
 *   node scripts/sync_insomnia_hub.js --only=reviews
 *   node scripts/sync_insomnia_hub.js --only=youtube
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT_DIR = path.join(__dirname, '..');
const DATA_HUB_PATH = path.join(ROOT_DIR, 'data', 'healim_community_hub.json');
const STATIC_HUB_PATH = path.join(ROOT_DIR, 'static', 'data', 'healim_community_hub.json');
const ENGINE_PATH = path.join(ROOT_DIR, 'static', 'js', 'healim_community_engine.js');
const MODALS_PATH = path.join(ROOT_DIR, 'scripts', 'community_modals.html');
const BOTTOM_PATHS = [
  path.join(ROOT_DIR, 'layouts', 'partials', 'components', 'common_bottom_sections.html'),
  path.join(ROOT_DIR, 'layouts', '_partials', 'components', 'common_bottom_sections.html')
];

const SITE_ORIGIN = 'https://healim-insomnia.com';
const ASSET_VER = '20261206_insomnia_v2';
const ALL_BOARDS = ['faq', 'columns', 'reviews', 'youtube'];

function parseTargets(argv) {
  const onlyArg = argv.find(a => a.startsWith('--only='));
  if (!onlyArg) return ALL_BOARDS.slice();
  const raw = onlyArg.slice(7).trim().toLowerCase();
  if (!raw || raw === 'all') return ALL_BOARDS.slice();
  const list = raw.split(',').map(s => s.trim()).filter(s => ALL_BOARDS.includes(s));
  return list.length > 0 ? list : ALL_BOARDS.slice();
}

function sha8(obj) {
  return crypto.createHash('sha256').update(JSON.stringify(obj || [])).digest('hex').slice(0, 10);
}

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function stripMarkdownForPreview(text) {
  return String(text || '')
    .replace(/^>\s*\*\*💡[\s\S]*?\n\n/m, '')
    .replace(/<img[^>]*>/gi, '')
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/<[^>]*>?/gm, ' ')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/__(.*?)__/g, '$1')
    .replace(/^#+\s*/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/---[\s\S]*$/m, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractYoutubeIdSafe(yt) {
  const candidates = [yt.youtube_id, yt.videoEmbed, yt.thumb, yt.thumbnail, yt.youtubeUrl];
  for (const c of candidates) {
    if (!c) continue;
    const s = String(c).trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
    const m = s.match(/(?:embed\/|vi\/|youtu\.be\/|v=|shorts\/)([a-zA-Z0-9_-]{11})/);
    if (m && m[1]) return m[1];
  }
  return '';
}

function replaceSeedVarInEngine(src, varName, nextMarker, items) {
  const startRegex = new RegExp(`var ${varName} = \\[`);
  const startMatch = src.match(startRegex);
  if (!startMatch) {
    throw new Error(`Could not locate "var ${varName} = [" in healim_community_engine.js`);
  }
  const startIdx = startMatch.index;
  const endIdx = src.indexOf(nextMarker, startIdx);
  if (endIdx === -1) {
    throw new Error(`Could not locate end marker "${nextMarker}" after ${varName}`);
  }
  const serialized = JSON.stringify(items || [], null, 10);
  const replacement = `var ${varName} = ${serialized};\n        `;
  return src.slice(0, startIdx) + replacement + src.slice(endIdx);
}

function renderTabs(activeTab) {
  return `        <!-- 5-Tab Community Navigation Bar -->
        <div class="community-tabs-container">
        <ul class="community-tabs-list" id="communityTabList">
        <li>
        <a href="/faq" class="community-tab-btn ${activeTab === 'faq' ? 'active' : ''}" data-tab="faq" style="text-decoration:none;">
        FAQ 불면증 치료 정보
        </a>
        </li>
        <li>
        <a href="/reviews" class="community-tab-btn ${activeTab === 'reviews' ? 'active' : ''}" data-tab="reviews" style="text-decoration:none;">
        불면증 치료후기 <span class="lock-tag">🔒</span>
        </a>
        </li>
        <li>
        <a href="/youtube" class="community-tab-btn ${activeTab === 'youtube' ? 'active' : ''}" data-tab="youtube" style="text-decoration:none;">
        불면증 유튜브
        </a>
        </li>
        <li>
        <a href="/columns" class="community-tab-btn ${activeTab === 'columns' ? 'active' : ''}" data-tab="columns" style="text-decoration:none;">
        불면증 치료 칼럼
        </a>
        </li>
        <li>
        <a href="https://www.healim.com/5-6" target="_blank" rel="noopener noreferrer" class="community-tab-btn" style="text-decoration: none;">
        한약과 비용고시 ↗
        </a>
        </li>
        </ul>
        </div>`;
}

const BOOK_SECTION = `        <!-- ══════════════════════════════════════════════════════════════
        해아림 도서 및 하단 배너
        ══════════════════════════════════════════════════════════════ -->
        <div class="healim-book-section mt-12">
        <div class="max-w-xs mx-auto mb-5">
        <img src="/images/book_panic_disorder.jpg" alt="해아림한의원 네트워크 원장단 저서 - 걱정마 공황장애" class="rounded-xl shadow-lg mx-auto" style="max-height: 280px; object-fit: contain;" loading="lazy" decoding="async">
        </div>
        <p class="healim-book-label">해아림한의원 네트워크 원장단 저서</p>
        <h3 class="healim-book-title">불면증·불안장애·자율신경실조증·공황장애 극복지침서</h3>
        <p class="text-sm text-[#555555] max-w-md mx-auto mb-4 leading-relaxed">
        잠들기 힘든 밤과 반복되는 새벽 각성, 과각성 신경계를 다스리고 깊은 숙면과 온전한 일상을 되찾기 위한 실전 치유 가이드
        </p>
        <div class="text-center">
        <div class="healim-book-badge">걱정마 공황장애</div>
        </div>
        </div>

        <div class="text-center my-10">
        <a href="#branches" class="btn-healim" style="padding: 0.85rem 2.25rem; font-size: 1.05rem;">가까운 16개 지점 찾기 &gt;</a>
        </div>`;

const SCRIPT_TAGS = `        <!-- ══════════════════════════════════════════════════════════════
        COMMUNITY ENGINES & REAL-TIME SYNCHRONIZATION (INSOMNIA SSOT)
        ══════════════════════════════════════════════════════════════ -->
        <script src="/js/auto_faq_engine.js?v=${ASSET_VER}" defer></script>
        <script src="/js/auto_column_engine.js?v=${ASSET_VER}" defer></script>
        <script src="/js/auto_review_engine.js?v=${ASSET_VER}" defer></script>
        <script src="/js/healim_cloud_db.js?v=${ASSET_VER}" defer></script>
        <script src="/js/healim_community_engine.js?v=${ASSET_VER}" defer></script>`;

function buildColumnsPage(columns, modalsBlock) {
  let rowsHtml = '';
  columns.forEach((col, idx) => {
    const num = columns.length - idx;
    const safeTitle = escapeHtml(col.title || '');
    const safeAuthor = escapeHtml(col.author || '해아림한의원');
    const safeDate = escapeHtml(col.date || '');
    const views = col.views || 0;
    const safeId = escapeHtml(col.id || '');
    rowsHtml += `        <tr onclick="openDetailModal('columns', '${safeId}')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">${num}</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">${safeTitle}</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">${safeAuthor}</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">${safeDate}</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">${views}</td>
        </tr>\n`;
  });

  return `---
title: "불면증 임상 치료 칼럼 및 치료사례 | 해아림한의원"
description: "16여 년 임상 노하우를 바탕으로 해아림한의원 원장단이 집필한 불면증 원인, 입면장애·수면유지장애·조기각성 기전, 수면제 감약 및 호전 사례 심층 분석 칼럼입니다."
keywords: ["불면증 칼럼", "불면증 치료사례", "수면장애 치료칼럼", "불면증 한의원", "해아림한의원", "한방신경정신과 칼럼"]
canonical: "${SITE_ORIGIN}/columns/"
type: landing
sections:
  - block: markdown
    content:
      title: ""
      text: |

        <div class="community-page-header text-center md:text-left">
        <span class="inline-block px-3 py-1 bg-[#eaf3f4] text-[#1c6e78] font-bold text-xs rounded-full uppercase tracking-wider mb-2">Clinical Columns &amp; Insights</span>
        <h1 class="text-3xl md:text-4xl font-extrabold text-[#0d3a42] leading-tight mb-3">
        불면증 임상 치료 칼럼
        </h1>
        <p class="text-[#555555] text-base md:text-lg leading-relaxed max-w-none lg:whitespace-nowrap break-keep">
        전국 16개 네트워크 해아림한의원 원장단이 작성한 불면증·수면장애 심층 분석 칼럼입니다.
        </p>
        </div>

${renderTabs('columns')}

        <!-- ══════════════════════════════════════════════════════════════
        치료 칼럼 게시판 본문
        ══════════════════════════════════════════════════════════════ -->
        <div id="tab-pane-columns" class="tab-pane-content">
        <div id="columns" class="scroll-mt-28"></div>
        <div class="board-control-bar" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 0.75rem;">
        <div id="autoColumnStatusBadge" class="flex items-center gap-2 text-xs text-[#0d3a42] bg-[#f0f7f8] border border-[#badfe3] px-3.5 py-2 rounded-lg" style="display: none;">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span><strong>불면증 치료칼럼 자동 발행</strong>: 주 4~5회 (오전 08:00~11:00 랜덤)</span>
          <span class="text-[#888888] mx-1">|</span>
          <span id="autoColumnNextScheduleText" class="text-[#1c6e78] font-semibold">다음 예정: 확인 중...</span>
          <button type="button" id="btnTriggerColumnPublish" onclick="triggerAutoColumnPublishManual()" class="ml-1 text-xs px-2.5 py-1 bg-white border border-[#badfe3] rounded hover:bg-[#eaf3f4] text-[#1c6e78] font-bold transition-colors shadow-2xs" title="스케줄 대기 없이 지금 즉시 1편 자동 발행">⚡ 즉시 1편 발행</button>
          <button type="button" id="btnOpenCustomTitleColumnModal" onclick="openCustomTitleColumnModal()" class="ml-1 text-xs px-2.5 py-1 bg-[#1c6e78] text-white rounded hover:bg-[#0d3a42] font-bold transition-colors shadow-2xs" title="제목을 직접 입력하여 맞춤 임상 칼럼 생성 및 발행">✍️ 제목설정발행</button>
          <button type="button" onclick="forceSyncAllCommunity('columns')" class="ml-1 text-xs px-2.5 py-1 bg-[#1c6e78] text-white rounded hover:bg-[#0d3a42] font-bold transition-colors shadow-2xs" title="칼럼 카테고리 최신 SSOT 즉시 동기화">🔄 최신 동기화</button>
        </div>
        <div class="board-actions" style="margin-left: auto;">
        <button type="button" class="btn-write-post" id="btnWriteColumn" onclick="openWriteModal('columns')" style="display: none;">
        <span>✍️ 칼럼 작성</span>
        </button>
        </div>
        </div>

        <!-- Column Table List (Pre-rendered for AEO/SEO/GEO) -->
        <div class="healim-table-container mb-10">
        <table class="healim-table healim-column-table">
        <thead>
        <tr>
        <th class="col-th-num" style="width: 7%; text-align: center;">번호</th>
        <th class="col-th-title">제목</th>
        <th class="col-desktop-only" style="width: 17%; text-align: center;">작성자</th>
        <th class="col-desktop-only" style="width: 13%; text-align: center;">등록일</th>
        <th class="col-desktop-only" style="width: 8%; text-align: center;">조회</th>
        <th class="col-desktop-only" style="width: 130px; text-align: center; display: none;" id="colManageTh">관리</th>
        </tr>
        </thead>
        <tbody id="columnListContainer">
${rowsHtml}        </tbody>
        </table>
        </div>
        <div class="healim-pagination-wrapper mb-10" id="columnsPaginationContainer"></div>
        </div>

${BOOK_SECTION}

${modalsBlock}

${SCRIPT_TAGS}
---
`;
}

function buildFaqPage(faqs, modalsBlock) {
  let itemsHtml = '';
  faqs.forEach((faq) => {
    const safeTitle = escapeHtml(faq.title || '');
    const safeDate = escapeHtml(faq.date || '');
    const safeSummary = escapeHtml(faq.summary || faq.title || '');
    const safeId = escapeHtml(faq.id || '');
    const safeCat = escapeHtml(faq.category || '불면증FAQ');
    itemsHtml += `        <div class="faq-item bg-white border border-[#e0eaec] rounded-xl p-5 shadow-2xs hover:shadow-xs transition-all cursor-pointer" onclick="openDetailModal('faq', '${safeId}')">
          <div class="flex items-center justify-between gap-3 mb-2">
            <span class="text-xs font-bold text-[#1c6e78] bg-[#eaf3f4] px-2.5 py-0.5 rounded-full">${safeCat}</span>
            <span class="text-xs text-[#888888]">${safeDate}</span>
          </div>
          <h3 class="text-base font-bold text-[#0d3a42] mb-2 leading-snug">${safeTitle}</h3>
          <p class="text-xs text-[#666666] leading-relaxed line-clamp-2">${safeSummary}</p>
        </div>\n`;
  });

  return `---
title: "불면증 치료 FAQ 자주묻는질문 | 해아림한의원"
description: "불면증 검사 방법, 입면장애·수면유지장애·조기각성 원인, 수면제 감약 병용, 한약 복용법, 수면 위생 관리 등 환자분들이 진료실에서 자주 묻는 질문과 답변을 안내합니다."
keywords: ["불면증 FAQ", "불면증 자주묻는질문", "수면장애 FAQ", "불면증 검사방법", "불면증 한약", "수면제 감약", "해아림한의원"]
canonical: "${SITE_ORIGIN}/faq/"
type: landing
sections:
  - block: markdown
    content:
      title: ""
      text: |

        <div class="community-page-header text-center md:text-left">
        <span class="inline-block px-3 py-1 bg-[#eaf3f4] text-[#1c6e78] font-bold text-xs rounded-full uppercase tracking-wider mb-2">Frequently Asked Questions</span>
        <h1 class="text-3xl md:text-4xl font-extrabold text-[#0d3a42] leading-tight mb-3">
        불면증 치료 FAQ (자주 묻는 질문)
        </h1>
        <p class="text-[#555555] text-base md:text-lg leading-relaxed max-w-none lg:whitespace-nowrap break-keep">
        불면증과 수면장애 환자분들이 진료실에서 가장 많이 궁금해하시는 질문과 답을 안내합니다.
        </p>
        </div>

${renderTabs('faq')}

        <!-- ══════════════════════════════════════════════════════════════
        FAQ 본문 영역
        ══════════════════════════════════════════════════════════════ -->
        <div id="tab-pane-faq" class="tab-pane-content">
        <div id="faq" class="scroll-mt-28"></div>
        <!-- Control Bar with Auto-Publishing Status (healim0071 Admin Only) -->
        <div class="board-control-bar" style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1.5rem; flex-wrap: wrap; gap: 0.75rem;">
        <div id="autoFaqStatusBadge" class="flex items-center gap-2 text-xs text-[#0d3a42] bg-[#f0f7f8] border border-[#badfe3] px-3.5 py-2 rounded-lg" style="display: none;">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span><strong>불면증 FAQ 자동 발행</strong>: 주 2~3회 (오전 08:00~11:00 랜덤)</span>
          <span class="text-[#888888] mx-1">|</span>
          <span id="autoFaqNextScheduleText" class="text-[#1c6e78] font-semibold">다음 예정: 확인 중...</span>
          <button type="button" id="btnTriggerFaqPublish" onclick="triggerAutoFaqPublishManual()" class="ml-1 text-xs px-2.5 py-1 bg-white border border-[#badfe3] rounded hover:bg-[#eaf3f4] text-[#1c6e78] font-bold transition-colors shadow-2xs" title="스케줄 대기 없이 지금 즉시 1편 자동 발행">⚡ 즉시 1편 발행</button>
          <button type="button" onclick="forceSyncAllCommunity('faq')" class="ml-1 text-xs px-2.5 py-1 bg-[#1c6e78] text-white rounded hover:bg-[#0d3a42] font-bold transition-colors shadow-2xs" title="FAQ 카테고리 최신 SSOT 즉시 동기화">🔄 최신 동기화</button>
        </div>
        <div class="board-actions" style="margin-left: auto;">
        <button type="button" class="btn-write-post" id="btnWriteFaq" onclick="openWriteModal('faq')" style="display: none;">
        <span>✏️ FAQ작성</span>
        </button>
        </div>
        </div>

        <!-- FAQ Accordion & List (Pre-rendered for AEO/SEO/GEO) -->
        <div id="faqListContainer" class="space-y-3 mb-6">
${itemsHtml}        </div>
        <div class="healim-pagination-wrapper mb-10" id="faqPaginationContainer"></div>
        </div>

${BOOK_SECTION}

${modalsBlock}

${SCRIPT_TAGS}
---
`;
}

function buildReviewsPage(reviews, modalsBlock) {
  let rowsHtml = '';
  reviews.forEach((rev) => {
    const safeTitle = escapeHtml(rev.title || '');
    const safeAuthor = escapeHtml(rev.author || '환자');
    const safeDate = escapeHtml(rev.date || '');
    const safeId = escapeHtml(rev.id || '');
    rowsHtml += `          <div class="review-row-item p-4 border-b border-[#f0f4f5] hover:bg-[#fafcfc] transition-colors flex items-center justify-between cursor-pointer" onclick="openDetailModal('reviews', '${safeId}')">
            <div class="flex items-center gap-3">
              <span class="text-xs px-2 py-0.5 rounded bg-[#f2f6f7] text-[#1c6e78] font-semibold">치료후기</span>
              <h4 class="text-sm font-bold text-[#0d3a42] hover:text-[#1c6e78]">${safeTitle}</h4>
            </div>
            <div class="text-xs text-[#888888] flex items-center gap-2">
              <span>${safeAuthor}</span>
              <span>·</span>
              <span>${safeDate}</span>
            </div>
          </div>\n`;
  });

  return `---
title: "불면증 치료후기 및 호전사례 (의료법 제56조 준수) | 해아림한의원"
description: "해아림한의원에서 만성 불면증, 입면장애, 수면유지장애, 조기각성, 수면제 감약 치료를 받은 환자분들의 진솔한 실제 호전 사례 및 치료후기입니다. 의료법 제56조에 따라 로그인 후 열람하실 수 있습니다."
keywords: ["불면증 치료후기", "불면증 호전사례", "수면장애 치료후기", "수면제 감약 후기", "해아림한의원 불면증 후기"]
canonical: "${SITE_ORIGIN}/reviews/"
type: landing
sections:
  - block: markdown
    content:
      title: ""
      text: |

        <div class="community-page-header text-center md:text-left">
        <span class="inline-block px-3 py-1 bg-[#eaf3f4] text-[#1c6e78] font-bold text-xs rounded-full uppercase tracking-wider mb-2">Patient Reviews &amp; Cases</span>
        <h1 class="text-3xl md:text-4xl font-extrabold text-[#0d3a42] leading-tight mb-3">
        불면증 치료후기 (의료법 제56조 준수)
        </h1>
        <p class="text-[#555555] text-base md:text-lg leading-relaxed max-w-none lg:whitespace-nowrap break-keep">
        의료법 제56조 및 보건복지부 유권해석에 의거하여 로그인한 정회원에게만 공개되는 실제 불면증·수면장애 치료 호전 사례입니다.
        </p>
        </div>

${renderTabs('reviews')}

        <!-- ══════════════════════════════════════════════════════════════
        치료후기 본문 영역 (의료법 제56조 잠금 게이트)
        ══════════════════════════════════════════════════════════════ -->
        <div id="tab-pane-reviews" class="tab-pane-content">
        <div id="reviews" class="scroll-mt-16 md:scroll-mt-24"></div>
        <!-- Control Bar with Auto-Publishing Status (healim0071 Superadmin Only) -->
        <div class="board-control-bar" id="reviewAdminControlBar" style="display: none; justify-content: space-between; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; gap: 0.75rem;">
        <div id="autoReviewStatusBadge" class="flex items-center gap-2 text-xs text-[#0d3a42] bg-[#f0f7f8] border border-[#badfe3] px-3.5 py-2 rounded-lg" style="display: none;">
          <span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span><strong>불면증 치료후기 자동 발행</strong>: 4개월당 2~6회 (랜덤 일시)</span>
          <span class="text-[#888888] mx-1">|</span>
          <span id="autoReviewNextScheduleText" class="text-[#1c6e78] font-semibold">다음 예정: 확인 중...</span>
          <button type="button" id="btnTriggerReviewPublish" onclick="triggerAutoReviewPublishManual()" class="ml-1 text-xs px-2.5 py-1 bg-white border border-[#badfe3] rounded hover:bg-[#eaf3f4] text-[#1c6e78] font-bold transition-colors shadow-2xs" title="스케줄 대기 없이 지금 즉시 1편 자동 발행">⚡ 즉시 1편 발행</button>
          <button type="button" onclick="forceSyncAllCommunity('reviews')" class="ml-1 text-xs px-2.5 py-1 bg-[#1c6e78] text-white rounded hover:bg-[#0d3a42] font-bold transition-colors shadow-2xs" title="치료후기 카테고리 최신 SSOT 즉시 동기화">🔄 최신 동기화</button>
        </div>
        <div class="board-actions" style="margin-left: auto;">
        <button type="button" class="btn-write-post" id="btnWriteReview" onclick="checkAuthAndOpenWrite('reviews')" style="display: none;">
        <span>✏️ 치료후기 작성</span>
        </button>
        </div>
        </div>

        <!-- Review Notice Banner -->
        <div id="reviewNoticeBanner" class="bg-[#f2f7f8] border border-[#cde3e6] p-3.5 rounded-xl mb-4 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-[#0d3a42]" style="display: none;">
        <div class="flex items-center gap-2">
        <span class="font-bold px-2 py-0.5 bg-[#1c6e78] text-white rounded">의료법 제56조 준수</span>
        <span>치료후기는 환자의 개인정보 보호 및 의료법령에 의거하여 정회원 로그인 후 열람이 가능합니다.</span>
        </div>
        </div>

        <!-- Review Content Area (Wrapped with Lock Gate) -->
        <div class="review-lock-wrapper" id="reviewLockWrapper">
        <!-- Gate Overlay (Shown when logged out) -->
        <div class="review-gate-overlay" id="reviewGateOverlay">
        <div class="review-gate-card">
        <div class="lock-icon-circle">🔒</div>
        <h3>의료법 제56조 회원 열람 안내</h3>
        <p>
        의료법 제56조 및 보건복지부 유권해석에 따라, 환자 치료후기 및 전후 호전 사례는 <strong>로그인한 회원에게만 열람이 허용</strong>됩니다.<br>
        간편 로그인 또는 회원가입 후 진솔한 실제 치료후기를 확인하세요.
        </p>
        <div class="gate-actions">
        <a href="/login/?back_url=L3Jldmlld3M=" id="btnGateLogin" class="btn-gate-login">
        🔑 로그인하기
        </a>
        <a href="/site_join_type_choice/?back_url=L3Jldmlld3M=" id="btnGateJoin" class="btn-gate-join">
        회원가입
        </a>
        </div>
        </div>
        </div>

        <!-- Review Rows Table & Pagination (Blurred when locked) -->
        <div class="review-blurred-content bg-white" style="min-height: 480px;">
        <div id="reviewListContainer" class="healim-reviews-table">
${rowsHtml}        </div>
        <div class="healim-pagination-wrapper pt-4 pb-6" id="reviewsPaginationContainer"></div>
        </div>
        </div>
        </div>

${BOOK_SECTION}

${modalsBlock}

${SCRIPT_TAGS}
---
`;
}

function buildYoutubePage(youtubes, modalsBlock) {
  let cardsHtml = '';
  youtubes.forEach((yt) => {
    const safeTitle = escapeHtml(yt.title || '');
    const safeAuthor = escapeHtml(yt.author || '해아림TV 알쓸한상');
    const safeSummary = escapeHtml(yt.summary || yt.content || yt.title || '');
    const vid = extractYoutubeIdSafe(yt);
    const safeYtId = escapeHtml(yt.id || vid);
    const safeVid = escapeHtml(vid);
    const thumb = escapeHtml(yt.thumb || yt.thumbnail || (vid ? `https://img.youtube.com/vi/${vid}/hqdefault.jpg` : ''));
    const fallbackThumb = vid ? `https://img.youtube.com/vi/${safeVid}/hqdefault.jpg` : '';
    cardsHtml += `        <div class="youtube-card bg-white rounded-xl border border-[#e0eaec] overflow-hidden shadow-2xs hover:shadow-md transition-all cursor-pointer flex flex-col group" onclick="openDetailModal('youtube', '${safeYtId}')">
          <div class="relative overflow-hidden h-44 bg-slate-900">
            <img src="${thumb}" alt="${safeTitle}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" decoding="async" onload="if(this.naturalWidth<=120&&!this.dataset.fb){this.dataset.fb='1';this.src='${fallbackThumb}';}" onerror="if(!this.dataset.fb){this.dataset.fb='1';this.src='${fallbackThumb}';}">
            <div class="absolute inset-0 flex items-center justify-center">
              <div class="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <svg class="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              </div>
            </div>
          </div>
          <div class="p-4 flex flex-col flex-grow">
            <span class="text-xs font-bold text-[#1c6e78] mb-1.5">영상</span>
            <h3 class="text-sm font-bold text-[#0d3a42] mb-1.5 line-clamp-2 leading-snug group-hover:text-[#1c6e78] transition-colors">${safeTitle}</h3>
            <p class="text-xs text-[#666666] line-clamp-2 leading-relaxed flex-grow">${safeSummary}</p>
            <div class="pt-3 mt-3 border-t border-[#f0f4f5] flex items-center justify-between text-xs text-[#888888]">
              <span>${safeAuthor}</span>
              <span class="text-[#1c6e78] font-semibold">시청하기 &gt;</span>
            </div>
          </div>
        </div>\n`;
  });

  return `---
title: "불면증·수면장애 전문의 유튜브 영상 칼럼 | 해아림한의원"
description: "해아림한의원 원장단이 직접 전하는 불면증 원인, 인지행동치료(CBT-I), 수면제 감약, 숙면 혈자리 지압 및 생활 수칙 유튜브 영상 모음입니다."
keywords: ["불면증 유튜브", "해아림TV", "불면증 의학영상", "수면장애 극복영상", "수면제 끊는법", "해아림한의원"]
canonical: "${SITE_ORIGIN}/youtube/"
type: landing
sections:
  - block: markdown
    content:
      title: ""
      text: |

        <div class="community-page-header text-center md:text-left">
        <span class="inline-block px-3 py-1 bg-[#eaf3f4] text-[#1c6e78] font-bold text-xs rounded-full uppercase tracking-wider mb-2">Video Insights</span>
        <h1 class="text-3xl md:text-4xl font-extrabold text-[#0d3a42] leading-tight mb-3">
        불면증 유튜브 의학 영상
        </h1>
        <p class="text-[#555555] text-base md:text-lg leading-relaxed max-w-none lg:whitespace-nowrap break-keep">
        해아림한의원 원장단 공식 채널(@healimtv)에서 전하는 불면증·수면장애 원인, 극복법, 숙면 습관 가이드 영상입니다.
        </p>
        </div>

${renderTabs('youtube')}

        <!-- ══════════════════════════════════════════════════════════════
        유튜브 영상 본문 영역
        ══════════════════════════════════════════════════════════════ -->
        <div id="tab-pane-youtube" class="tab-pane-content">
        <div id="youtube" class="scroll-mt-28"></div>
        <div class="board-control-bar" style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 0.75rem; margin-bottom: 1.5rem;">
        <div class="flex items-center gap-2 text-xs text-[#0d3a42] bg-[#f0f7f8] px-3.5 py-2 rounded-lg border border-[#cde3e6]" id="youtubeSyncStatus">
        <span class="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
        <span><strong>해아림TV 공식 채널 (@healimtv)</strong> 불면증 영상 매일 00:00 자동 연동 활성화</span>
        <span class="text-[#888888] mx-1">|</span>
        <a href="https://www.youtube.com/@healimtv" target="_blank" rel="noopener noreferrer" class="text-[#1c6e78] font-bold hover:underline inline-flex items-center gap-1">@healimtv 바로가기 ↗</a>
        <button type="button" onclick="syncHealimtvChannel(true)" class="ml-1 text-xs px-2.5 py-1 bg-white border border-[#badfe3] rounded hover:bg-[#eaf3f4] text-[#1c6e78] transition-colors" title="채널 불면증 최신 영상 즉시 새로고침">🔄 최신 동기화</button>
        </div>
        <div class="board-actions">
        <button type="button" class="btn-write-post" id="btnWriteYoutube" onclick="openWriteModal('youtube')" style="display: none;">
        <span>📹 영상 등록</span>
        </button>
        </div>
        </div>

        <!-- YouTube Card Grid (Pre-rendered for AEO/SEO/GEO) -->
        <div class="youtube-grid mb-8" id="youtubeListContainer">
${cardsHtml}        </div>

        <!-- YouTube Pagination -->
        <div class="healim-pagination-wrapper mb-12" id="youtubePaginationContainer">
        <!-- Dynamic Pagination Buttons rendered by JS -->
        </div>
        </div>

${BOOK_SECTION}

${modalsBlock}

${SCRIPT_TAGS}
---
`;
}

function buildCommunityRedirectPage() {
  return `---
title: "해아림 불면증 커뮤니티 | 해아림한의원"
description: "해아림한의원 불면증 치료칼럼, FAQ, 치료후기, 유튜브 영상 통합 안내."
canonical: "${SITE_ORIGIN}/columns/"
type: landing
sections:
  - block: markdown
    content:
      title: ""
      text: |
        <script>
        (function() {
          var qp = new URLSearchParams(window.location.search);
          var b = qp.get('board') || (window.location.hash || '').replace('#', '');
          var targetId = qp.get('id');
          var targetMap = {
            'faq': '/faq',
            'reviews': '/reviews',
            'columns': '/columns',
            'youtube': '/youtube'
          };
          var dest = targetMap[b] || '/columns';
          if (targetId) dest += '/?id=' + encodeURIComponent(targetId);
          window.location.replace(dest);
        })();
        </script>
        <meta http-equiv="refresh" content="0; url=/columns/">

        <div class="py-12 text-center">
          <h1 class="text-2xl font-bold text-[#0d3a42] mb-4">해아림 불면증 커뮤니티 안내</h1>
          <p class="text-[#555555] mb-8">원하시는 게시판으로 이동 중입니다. 잠시만 기다려주세요...</p>
          <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            <a href="/columns" class="p-6 bg-white rounded-xl border border-[#badfe3] hover:shadow-md transition-all text-[#1c6e78] font-bold">✍️ 불면증 치료 칼럼 &gt;</a>
            <a href="/faq" class="p-6 bg-white rounded-xl border border-[#badfe3] hover:shadow-md transition-all text-[#1c6e78] font-bold">❓ 불면증 FAQ &gt;</a>
            <a href="/reviews" class="p-6 bg-white rounded-xl border border-[#badfe3] hover:shadow-md transition-all text-[#1c6e78] font-bold">🔒 불면증 치료후기 &gt;</a>
            <a href="/youtube" class="p-6 bg-white rounded-xl border border-[#badfe3] hover:shadow-md transition-all text-[#1c6e78] font-bold">📹 불면증 유튜브 영상 &gt;</a>
          </div>
        </div>
---
`;
}

function updateCommonBottomSections(hub, targets) {
  for (const bottomPath of BOTTOM_PATHS) {
    if (!fs.existsSync(bottomPath)) continue;
    let html = fs.readFileSync(bottomPath, 'utf8');

    // Update headings/labels & cache-bust version to insomnia
    html = html
      .replace(/자율신경실조증에 대해 자주 묻는 질문들 FAQ/g, '불면증에 대해 자주 묻는 질문들 FAQ')
      .replace(/자율신경실조증 치료후기/g, '불면증 치료후기')
      .replace(/자율신경실조증 치료 칼럼/g, '불면증 치료 칼럼')
      .replace(/자율신경실조증 유튜브/g, '불면증 유튜브')
      .replace(/https:\/\/healim-autonomic\.com\/autonomic-diagnosis/g, `${SITE_ORIGIN}/insomnia-diagnosis`)
      .replace(/https:\/\/healim-autonomic\.com\/autonomic-treatment/g, `${SITE_ORIGIN}/insomnia-treatment`)
      .replace(/자율신경실조증 검사 알아보기/g, '불면증 검사 알아보기')
      .replace(/자율신경실조증 치료방법 알아보기/g, '불면증 치료방법 알아보기')
      .replace(/v=20261121_opt/g, `v=${ASSET_VER}`)
      .replace(/healim_board_/g, 'healim_insomnia_board_')
      .replace(/healim_vault_all_posts_/g, 'healim_insomnia_vault_')
      .replace(/healim_custom_/g, 'healim_insomnia_custom_')
      .replace(/healim_edited_posts_/g, 'healim_insomnia_edited_')
      .replace(/healim_deleted_posts_/g, 'healim_insomnia_deleted_')
      .replace(/healim_deleted_post_ids/g, 'healim_insomnia_deleted_all')
      .replace(/healim_deleted_titles_/g, 'healim_insomnia_deleted_titles_')
      .replace(/healim_deleted_youtube_ids/g, 'healim_insomnia_deleted_yt_ids')
      .replace(/healim_synced_youtube_posts/g, 'healim_insomnia_synced_yt_posts')
      .replace(/healim_community_realtime_bus/g, 'healim_insomnia_realtime_bus');

    function replaceBetweenMarkers(src, startTag, endTag, innerHtml) {
      const sCount = src.split(startTag).length - 1;
      const eCount = src.split(endTag).length - 1;
      if (sCount !== 1 || eCount !== 1) {
        throw new Error(`Invalid marker count in common_bottom_sections.html: ${startTag}=${sCount}, ${endTag}=${eCount}`);
      }
      const sIdx = src.indexOf(startTag);
      const eIdx = src.indexOf(endTag);
      if (eIdx < sIdx) {
        throw new Error(`End marker precedes start marker: ${startTag}`);
      }
      const afterStart = sIdx + startTag.length;
      return src.slice(0, afterStart) + '\n' + innerHtml.trimEnd() + '\n        ' + src.slice(eIdx);
    }

    // Replace static pre-rendered FAQ top 5 if faq is in targets
    if (targets.includes('faq')) {
      let faqHtml = '';
      (hub.faq || []).slice(0, 5).forEach((item, idx) => {
        const safeId = escapeHtml(item.id);
        const safeTitle = escapeHtml(item.title);
        const preview = escapeHtml(stripMarkdownForPreview(item.content).slice(0, 260) + '...');
        const img = escapeHtml(item.image || '/images/faq/faq_5_sleep.svg');
        faqHtml += `        <!-- Q${idx + 1} (${safeId}) -->
        <details class="faq-item" data-faq-id="${safeId}">
          <summary>
            <span class="flex items-center gap-1.5 text-left">
              <span class="text-sm font-extrabold text-[#1c6e78]">Q.</span>
              <span class="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#f0f7f8] text-[#1c6e78] border border-[#badfe3] ml-1.5">📷 사진</span>
              <span class="font-bold text-[#0d3a42]">${safeTitle}</span>
            </span>
          </summary>
          <div class="faq-answer">
            <div class="my-3.5 rounded-xl overflow-hidden border border-[#badfe3] bg-[#f8fafb] max-w-lg shadow-xs"><img src="${img}" alt="${safeTitle}" class="max-h-80 w-auto object-contain rounded-lg" loading="lazy" decoding="async" /></div>
            <div class="faq-content-body py-1 text-sm text-[#333333] leading-relaxed">
              ${preview}<br><br>
              <a href="${SITE_ORIGIN}/insomnia-diagnosis" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[#1c6e78] font-bold hover:underline py-0.5"><span>불면증 검사 알아보기</span><span class="text-xs">&gt;</span></a><br>
              <a href="${SITE_ORIGIN}/insomnia-treatment" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[#1c6e78] font-bold hover:underline py-0.5"><span>불면증 치료방법 알아보기</span><span class="text-xs">&gt;</span></a>
            </div>
          </div>
        </details>\n\n`;
      });
      html = replaceBetweenMarkers(html, '<!-- HEALIM_BOTTOM_FAQ_START -->', '<!-- HEALIM_BOTTOM_FAQ_END -->', faqHtml);
    }

    // Replace static pre-rendered Reviews top 6 if reviews is in targets
    if (targets.includes('reviews')) {
      let revHtml = '';
      (hub.reviews || []).slice(0, 6).forEach((item) => {
        const safeId = escapeHtml(item.id);
        const safeTitle = escapeHtml(item.title);
        const safeCat = escapeHtml(item.category || '불면증 치료후기');
        const safeAuthor = escapeHtml(item.author || '해아림한의원');
        const safeDate = escapeHtml(item.date || '');
        const preview = escapeHtml(stripMarkdownForPreview(item.content).slice(0, 110) + '...');
        const img = escapeHtml(item.image || '/images/reviews/review_1.jpg');
        revHtml += `        <div class="bg-white rounded-xl border border-[#e0eaec] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col cursor-pointer" onclick="openCommonBottomDetail('reviews', '${safeId}')">
          <div class="relative overflow-hidden h-44 bg-slate-100">
            <img src="${img}" alt="치료후기 사진" class="bottom-review-blurred-img w-full h-full object-cover" loading="lazy" decoding="async">
            <div class="absolute top-3 left-3 bg-[#0d3a42]/80 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">🔒 의료법 보호 흐림처리</div>
          </div>
          <div class="p-5 flex flex-col flex-grow">
            <span class="text-xs font-bold text-[#1c6e78] mb-1.5">${safeCat}</span>
            <h3 class="text-base font-bold text-[#0d3a42] mb-2 leading-snug line-clamp-2">${safeTitle}</h3>
            <p class="text-xs text-[#666666] leading-relaxed mb-4 flex-grow">${preview}</p>
            <div class="pt-3 border-t border-[#f0f4f5] flex items-center justify-between text-xs text-[#888888]">
              <span>${safeAuthor} · ${safeDate}</span>
              <a href="/reviews/?id=${encodeURIComponent(item.id)}" onclick="event.preventDefault(); event.stopPropagation(); openCommonBottomDetail('reviews', '${safeId}')" class="text-[#1c6e78] font-semibold hover:underline">상세보기 &gt;</a>
            </div>
          </div>
        </div>\n`;
      });
      html = replaceBetweenMarkers(html, '<!-- HEALIM_BOTTOM_REVIEWS_START -->', '<!-- HEALIM_BOTTOM_REVIEWS_END -->', revHtml);
    }

    // Replace static pre-rendered Columns top 3 if columns is in targets
    if (targets.includes('columns')) {
      let colHtml = '';
      (hub.columns || []).slice(0, 3).forEach((item) => {
        const safeId = escapeHtml(item.id);
        const safeTitle = escapeHtml(item.title);
        const safeCat = escapeHtml(item.category || '칼럼');
        const safeAuthor = escapeHtml(item.author || '해아림한의원');
        const safeDate = escapeHtml(item.date || '');
        const preview = escapeHtml(stripMarkdownForPreview(item.summary || item.content).slice(0, 110) + '...');
        const img = escapeHtml(item.image || '/images/columns/column_5_neuroplasticity.svg');
        colHtml += `        <div onclick="openCommonBottomDetail('columns', '${safeId}')" class="bg-white rounded-xl border border-[#e0eaec] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group text-left cursor-pointer">
          <div class="overflow-hidden h-44 bg-slate-100">
            <img src="${img}" alt="의학 칼럼" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" decoding="async">
          </div>
          <div class="p-5 flex flex-col flex-grow">
            <span class="text-xs font-bold text-[#1c6e78] mb-1.5">${safeCat}</span>
            <h3 class="text-base font-bold text-[#0d3a42] mb-2 leading-snug group-hover:text-[#1c6e78] transition-colors line-clamp-2">${safeTitle}</h3>
            <p class="text-xs text-[#666666] leading-relaxed mb-4 flex-grow">${preview}</p>
            <div class="pt-3 border-t border-[#f0f4f5] flex items-center justify-between text-xs text-[#888888]">
              <span>${safeAuthor} · ${safeDate}</span>
              <a href="/columns/?id=${encodeURIComponent(item.id)}" onclick="event.preventDefault(); event.stopPropagation(); openCommonBottomDetail('columns', '${safeId}')" class="text-[#1c6e78] font-semibold hover:underline">읽기 &gt;</a>
            </div>
          </div>
        </div>\n`;
      });
      html = replaceBetweenMarkers(html, '<!-- HEALIM_BOTTOM_COLUMNS_START -->', '<!-- HEALIM_BOTTOM_COLUMNS_END -->', colHtml);
    }

    // Replace static pre-rendered YouTube top 3 if youtube is in targets
    if (targets.includes('youtube')) {
      let ytHtml = '';
      (hub.youtube || []).slice(0, 3).forEach((item) => {
        const vid = extractYoutubeIdSafe(item);
        const safeId = escapeHtml(item.id || vid);
        const safeTitle = escapeHtml(item.title || '');
        const safeAuthor = escapeHtml(item.author || '해아림TV 알쓸한상');
        const preview = escapeHtml(stripMarkdownForPreview(item.content || item.summary || '').slice(0, 110) + '...');
        const thumb = escapeHtml(item.thumb || `https://img.youtube.com/vi/${vid}/hqdefault.jpg`);
        const fbThumb = `https://img.youtube.com/vi/${escapeHtml(vid)}/hqdefault.jpg`;
        ytHtml += `        <div onclick="openCommonBottomDetail('youtube', '${safeId}')" class="bg-white rounded-xl border border-[#e0eaec] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group text-left cursor-pointer">
          <div class="relative overflow-hidden h-44 bg-slate-900">
            <img src="${thumb}" alt="${safeTitle}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" decoding="async" onload="if(this.naturalWidth<=120&&!this.dataset.fallback){this.dataset.fallback='1';this.src='${fbThumb}';}" onerror="if(!this.dataset.fallback){this.dataset.fallback='1';this.src='${fbThumb}';}">
            <div class="absolute inset-0 flex items-center justify-center"><div class="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"><svg class="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div></div>
          </div>
          <div class="p-5 flex flex-col flex-grow">
            <span class="text-xs font-bold text-[#1c6e78] mb-1.5">영상</span>
            <h3 class="text-base font-bold text-[#0d3a42] mb-2 leading-snug group-hover:text-[#1c6e78] transition-colors line-clamp-2">${safeTitle}</h3>
            <p class="text-xs text-[#666666] leading-relaxed mb-4 flex-grow">${preview}</p>
            <div class="pt-3 border-t border-[#f0f4f5] flex items-center justify-between text-xs text-[#888888]">
              <span>${safeAuthor}</span>
              <a href="/youtube/?id=${encodeURIComponent(item.id || vid)}" onclick="event.preventDefault(); event.stopPropagation(); openCommonBottomDetail('youtube', '${safeId}')" class="text-[#1c6e78] font-semibold hover:underline">시청하기 &gt;</a>
            </div>
          </div>
        </div>\n`;
      });
      html = replaceBetweenMarkers(html, '<!-- HEALIM_BOTTOM_YOUTUBE_START -->', '<!-- HEALIM_BOTTOM_YOUTUBE_END -->', ytHtml);
    }

    fs.writeFileSync(bottomPath, html, 'utf8');
  }
}

function main() {
  const targets = parseTargets(process.argv.slice(2));
  const hub = JSON.parse(fs.readFileSync(DATA_HUB_PATH, 'utf8'));

  // Compute independent per-category hashes so browsers ONLY refresh the modified board(s)
  hub.board_versions = hub.board_versions || {};
  ALL_BOARDS.forEach(b => {
    hub.board_versions[b] = sha8(hub[b] || []);
  });
  hub.version = '2026.12.06-insomnia-ssot-v1';
  hub.site = 'healim-insomnia';
  hub.updated_at = new Date().toISOString();

  // 1. Write identical SSOT JSON to both data/ and static/data/
  const serialized = JSON.stringify(hub, null, 2);
  fs.writeFileSync(DATA_HUB_PATH, serialized, 'utf8');
  fs.writeFileSync(STATIC_HUB_PATH, serialized, 'utf8');

  // 2. Update ONLY target seed arrays inside static/js/healim_community_engine.js
  let engineSrc = fs.readFileSync(ENGINE_PATH, 'utf8');
  if (targets.includes('faq')) {
    engineSrc = replaceSeedVarInEngine(engineSrc, 'defaultFaqData', 'window.defaultFaqData = defaultFaqData;', hub.faq || []);
  }
  if (targets.includes('reviews')) {
    engineSrc = replaceSeedVarInEngine(engineSrc, 'defaultReviewsData', 'var defaultYoutubeData = [', hub.reviews || []);
  }
  if (targets.includes('youtube')) {
    engineSrc = replaceSeedVarInEngine(engineSrc, 'defaultYoutubeData', 'var defaultColumnsData = [', hub.youtube || []);
  }
  if (targets.includes('columns')) {
    engineSrc = replaceSeedVarInEngine(engineSrc, 'defaultColumnsData', 'window.defaultFaqData = defaultFaqData;', hub.columns || []);
  }
  // Embed latest per-category board_versions directly in engine so offline/cold-boot knows versions immediately
  const bvJson = JSON.stringify(hub.board_versions);
  if (/var HUB_BOARD_VERSIONS = \{[^}]*\};/.test(engineSrc)) {
    engineSrc = engineSrc.replace(/var HUB_BOARD_VERSIONS = \{[^}]*\};/, `var HUB_BOARD_VERSIONS = ${bvJson};`);
  }
  fs.writeFileSync(ENGINE_PATH, engineSrc, 'utf8');

  // 3. Regenerate ONLY target independent community pages (never touching untouched categories!)
  const modalsBlock = fs.readFileSync(MODALS_PATH, 'utf8').replace(/\r\n/g, '\n').trimEnd();
  if (targets.includes('columns')) {
    fs.writeFileSync(path.join(ROOT_DIR, 'content', 'columns', '_index.md'), buildColumnsPage(hub.columns || [], modalsBlock), 'utf8');
  }
  if (targets.includes('faq')) {
    fs.writeFileSync(path.join(ROOT_DIR, 'content', 'faq', '_index.md'), buildFaqPage(hub.faq || [], modalsBlock), 'utf8');
  }
  if (targets.includes('reviews')) {
    fs.writeFileSync(path.join(ROOT_DIR, 'content', 'reviews', '_index.md'), buildReviewsPage(hub.reviews || [], modalsBlock), 'utf8');
  }
  if (targets.includes('youtube')) {
    fs.writeFileSync(path.join(ROOT_DIR, 'content', 'youtube', '_index.md'), buildYoutubePage(hub.youtube || [], modalsBlock), 'utf8');
  }
  if (targets.length === ALL_BOARDS.length) {
    fs.writeFileSync(path.join(ROOT_DIR, 'content', 'community', '_index.md'), buildCommunityRedirectPage(), 'utf8');
  }

  // 4. Update common bottom sections (only target sections modified, other categories preserved)
  updateCommonBottomSections(hub, targets);

  console.log(`✅ [Insomnia SSOT Sync Complete] targets=${targets.join(',')}`);
  console.log(`   - FAQ: ${(hub.faq || []).length} (ver: ${hub.board_versions.faq})`);
  console.log(`   - Columns: ${(hub.columns || []).length} (ver: ${hub.board_versions.columns})`);
  console.log(`   - Reviews: ${(hub.reviews || []).length} (ver: ${hub.board_versions.reviews})`);
  console.log(`   - YouTube: ${(hub.youtube || []).length} (ver: ${hub.board_versions.youtube})`);
}

main();

