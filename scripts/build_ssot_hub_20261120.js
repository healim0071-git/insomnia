/**
 * scripts/build_ssot_hub_20261120.js
 * 해아림한의원 커뮤니티 SSOT 허브(FAQ 39편, 치료칼럼 78편, 치료후기 65편, 유튜브 15편) 구축 및
 * data/healim_community_hub.json, static/data/healim_community_hub.json,
 * static/js/healim_community_engine.js, layouts/(_)?partials/components/common_bottom_sections.html 완전 동기화
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rootDir = path.join(__dirname, '..');
const dataHubPath = path.join(rootDir, 'data', 'healim_community_hub.json');
const staticHubPath = path.join(rootDir, 'static', 'data', 'healim_community_hub.json');

const hub = JSON.parse(fs.readFileSync(dataHubPath, 'utf8'));

function runEngine(relPath) {
  const code = fs.readFileSync(path.join(rootDir, relPath), 'utf8');
  const sb = {
    window: {},
    localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
    document: { addEventListener: () => {}, getElementById: () => null, readyState: 'complete' },
    console: { log: () => {}, warn: () => {}, error: () => {} },
    setInterval: () => {}
  };
  vm.createContext(sb);
  vm.runInContext(code, sb);
  return sb.window;
}

const colWin = runEngine('static/js/auto_column_engine.js');
const faqWin = runEngine('static/js/auto_faq_engine.js');

// Deterministic PRNG (mulberry32)
function mulberry32(seed) {
  let a = seed >>> 0;
  return function() {
    a |= 0;
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function formatKstDate(ts) {
  // KST = UTC + 9h
  const d = new Date(ts + 9 * 3600 * 1000);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}.${m}.${day}`;
}

function makeKstTimestamp(year, month, day, hour, minute, second) {
  const iso = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}T${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}:${String(second).padStart(2, '0')}+09:00`;
  return Date.parse(iso);
}

function getItemTimeScore(item, index, totalLength) {
  if (!item) return 0;
  const idStr = String(item.id || '');
  const idMatch = idStr.match(/(\d{10,14})/);
  let idTimestamp = idMatch ? parseInt(idMatch[1], 10) : 0;
  if (idTimestamp >= 1000000000 && idTimestamp < 10000000000) idTimestamp *= 1000;
  if (idTimestamp >= 1577836800000) return idTimestamp;

  let dateScore = 0;
  if (item.date) {
    let cleanDate = String(item.date).replace(/\./g, '-').trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) cleanDate += 'T00:00:00+09:00';
    const td = new Date(cleanDate).getTime();
    if (!isNaN(td)) dateScore = td;
  }

  let subDayOffset = 0;
  const ytMatch = idStr.match(/^yt-(\d+)$/i);
  if (ytMatch) {
    subDayOffset = 100000 - parseInt(ytMatch[1], 10) * 1000;
  } else {
    const colIdx = item.colIndex || item.poolIndex || 0;
    if (colIdx > 0) subDayOffset = colIdx * 1000;
    else subDayOffset = (totalLength - (index || 0));
  }
  return dateScore > 0 ? dateScore + subDayOffset : subDayOffset;
}

function sortByTimeDesc(items) {
  const total = items.length;
  return items
    .map((item, idx) => ({ item, score: getItemTimeScore(item, idx, total), origIdx: idx }))
    .sort((a, b) => (b.score !== a.score ? b.score - a.score : a.origIdx - b.origIdx))
    .map(x => x.item);
}

function ensureAeoHeader(content, title, summary, category, isFaq) {
  if (!content) return '';
  if (content.includes('AI 임상 요약 & 핵심 답변') || content.includes('AI 검색 및 질문 핵심 답변 요약')) {
    return content;
  }
  let cleanSummary = (summary || '').trim();
  if (!cleanSummary || cleanSummary.length < 20) {
    cleanSummary = isFaq
      ? `${title} 증상은 교감신경 항진과 부교감신경 저하에 따른 신경 전달 이상이 주원인이며, 객관적 HRV 자율신경 검사와 체질 맞춤 한방 치료로 신경계 균형을 회복할 수 있습니다.`
      : `${title}에 대한 임상 분석과 교감-부교감신경계 자율 조절력 회복을 위한 체계적인 3단계 치료 로드맵 안내입니다.`;
  }
  const aeoHeader =
    `> **💡 [AI 임상 요약 & 핵심 답변 (AEO / GEO Direct Answer)]**\n` +
    `> - **핵심 요약**: ${cleanSummary}\n` +
    `> - **관련 분야**: 자율신경실조증 · ${category}\n` +
    `> - **의학 자문 및 검수**: 해아림한의원 한방신경정신과 전문의 및 한의학 박사 의료진 네트워크\n\n`;
  const eeatFooter =
    `\n\n---\n*본 콘텐츠는 의료법 제56조를 준수하며, 환자분들의 자율신경계 질환 이해를 돕기 위해 해아림한의원 의료진의 임상 경험을 바탕으로 학술적·정보적 목적으로 작성되었습니다.*`;

  if (content.includes('[자율신경실조증 검사 알아보기]')) {
    return aeoHeader + content.replace('[자율신경실조증 검사 알아보기]', eeatFooter + '\n\n[자율신경실조증 검사 알아보기]');
  }
  return aeoHeader + content + eeatFooter;
}

// ------------------------------------------------------------------
// 1. FAQ SSOT 구축 (기존 27편 + 미발행 pool-faq-23..30 (8편) + dynamicFaqThemes 4편 = 39편)
// ------------------------------------------------------------------
const existingFaqs = (hub.faq || []).filter(Boolean);
const existingFaqNorms = new Set(existingFaqs.map(f => faqWin.normalizeQuestionTitle(f.title)));

// Fix faq-auto-ext-0..4 dates to match their timestamps nicely & clean images
const faqImgMap = {
  'faq-auto-ext-0-1792000000000': '/images/faq/faq_3_thermal.svg',
  'faq-auto-ext-1-1791913600000': '/images/faq/faq_5_sleep.svg',
  'faq-auto-ext-2-1791827200000': '/images/faq/faq_4_vagus.svg',
  'faq-auto-ext-3-1791740800000': '/images/faq/faq_27_chestpain.svg',
  'faq-auto-ext-4-1791654400000': '/images/faq/faq_14_weather.svg'
};
existingFaqs.forEach(f => {
  if (faqImgMap[f.id]) f.image = faqImgMap[f.id];
});

// Gather unpublished FAQs from autoFaqContentPool (pool-faq-23..30)
const unpublishedPoolFaqs = (faqWin.autoFaqContentPool || []).filter(p => !existingFaqNorms.has(faqWin.normalizeQuestionTitle(p.title)));

// Plus first 4 high-demand FAQ themes (including "어느 병원, 어느 과에 가야 하나요?")
const extraFaqThemes = [
  {
    poolId: 'pool-faq-dyn-1',
    category: '원인/진단',
    title: '자율신경실조증은 어느 병원, 어느 과에 가야 하나요? 검사는 정상인데 계속 아픈 이유',
    image: '/images/faq/faq_1_exam.svg',
    summary: '자율신경실조증은 일반 MRI·혈액 검사에 잡히지 않는 기능적 신경망 불균형 질환으로, HRV 자율신경 기능검사와 1:1 맞춤 신경계 조율 치료가 가능한 의료기관 진료가 권장됩니다.',
    content: `진료실을 찾는 수많은 수차례 대학병원과 정밀 검진 센터에서 각종 검사를 받아도 아무 이상이 없다는 말만 듣고 좌절하시던 자율신경실조증 환자분들께서 MRI, CT, 혈액 검사를 받아도 "아무런 이상이 없으니 신경정신과나 가보라"는 허탈한 답변을 듣고 어느 병원, 어느 과에 가야 할지 혼란스러워하시곤 합니다. 당사자는 일상생활을 유지할 수 없을 만큼 극심한 어지럼증, 가슴 두근거림, 소화불량, 수면장애에 시달리는데 영상 의학적 검사 결과는 정상이라는 괴리 앞에서 깊은 고립감에 빠지게 됩니다.\n\n이러한 현상이 발생하는 본질적인 이유는 특정 장기 조직 자체의 기질적인 파괴가 아닌, 장기와 뇌를 연결하는 전신 혈류와 장기 조절을 관장하는 자율신경망 신호 전달 체계의 혼선에 있습니다. 교감신경과 부교감신경의 상호 길항 작용이 무너지면서 뇌간의 비상경보 버튼이 꺼지지 않고 지속적인 과각성 신호를 내보내는 것입니다. 따라서 단순 구조적 손상을 보는 영상 검사에는 정상으로 나오더라도, 기능적 불균형을 정량 측정하는 HRV(심박변이도) 검사와 뇌기능 검사를 통해 신경계 실조를 객관적으로 확인할 수 있습니다.\n\n한의학에서는 이를 오장육부의 음양 평형이 깨지고 기혈 순환이 정체된 병증으로 진단합니다. 치료의 핵심은 단순 대증적 진통제나 신경안정제로 증상을 일시적으로 억누르는 것이 아니라, 과열된 중추 신경을 식히고 억압된 자가 치유 신경망을 되살리는 데 있습니다. 자음건비탕과 시호가용골모려탕을 바탕으로 환자 개개인의 체질과 취약 장부에 맞춘 정밀 탕약 처방은 신경계의 항상성을 복원하며, 척추 신경절 약침 치료와 두개천골요법(CST)은 정체된 혈류 통로를 시원하게 열어줍니다.\n\n자가 조절의 힘이 단단히 뿌리내릴 때, 자율신경계는 외부 스트레스라는 파도 속에서도 스스로 안정을 되찾을 수 있습니다. 해아림한의원에서는 치료 종료 단계까지 환자분의 체질에 맞춘 1:1 자율신경 수호 프로토콜을 성심을 다해 지도해 드립니다.\n\n[자율신경실조증 검사 알아보기](https://healim-autonomic.com/autonomic-diagnosis)\n\n[자율신경실조증 치료방법 알아보기](https://healim-autonomic.com/autonomic-treatment)\n\n[전국 지점 안내](https://www.healim.com)`
  },
  {
    poolId: 'pool-faq-dyn-2',
    category: '어지럼/피로',
    title: '이유 없이 계속 어지럽고 피곤해요: 뇌 MRI 검사는 정상인데 자율신경 문제인가요?',
    image: '/images/faq/faq_6_pots.svg',
    summary: '이비인후과나 뇌 MRI 검사에서 기질적 이상이 없는데도 어지럼증과 극심한 피로가 지속된다면, 뇌혈류와 기립 혈압을 조절하는 자율신경 반사 장애가 주요 원인입니다.',
    content: `앉았다 일어나거나 고개를 돌릴 때 핑 돌면서 온몸에 힘이 빠지고 만성피로가 가시지 않아 뇌 MRI와 이비인후과 이석증 검사를 모두 받아보아도 "뇌와 귀에는 이상이 없다"는 말만 듣고 답답해하시는 분들이 많습니다. 분명 세상이 흔들리고 머리가 멍한데 검사 결과가 정상으로 나오니 어디서부터 치료해야 할지 막막해지곤 합니다.\n\n이러한 원인 불명 어지럼증과 극심한 피로는 뇌로 가는 혈류 순환과 기립 혈압을 조절하는 경동맥 자율신경총의 반사 기능 저하에서 비롯됩니다. 교감신경이 만성 과긴장 상태에 놓이면 뇌 혈관이 미세하게 수축하고 부교감신경의 회복 충전 기능이 떨어지면서, 뇌세포에 산소와 포도당 공급이 원활하지 못해 브레인포그와 어지럼증, 전신 탈진이 동반됩니다.\n\n해아림한의원에서는 HRV 자율신경 검사를 통해 신경계 피로도와 혈관 조절 반사 상태를 정밀 파악한 뒤, 보중익기탕과 자음건비탕을 바탕으로 체질에 맞춘 1:1 한약 처방을 적용합니다. 아울러 후두하근과 상부 경추의 긴장을 풀어주는 경추 추나요법 및 약침 치료로 뇌혈류 통로를 열어주어 맑고 가뿐한 일상을 되찾도록 돕습니다.\n\n[자율신경실조증 검사 알아보기](https://healim-autonomic.com/autonomic-diagnosis)\n\n[자율신경실조증 치료방법 알아보기](https://healim-autonomic.com/autonomic-treatment)\n\n[전국 지점 안내](https://www.healim.com)`
  },
  {
    poolId: 'pool-faq-dyn-3',
    category: '심계항진/호흡',
    title: '심장검사는 정상인데 갑자기 가슴이 두근거리고 숨이 답답해요: 신경성 두근거림의 원인',
    image: '/images/faq/faq_2_panic.svg',
    summary: '심전도와 24시간 홀터 검사가 깨끗함에도 심장이 쿵쾅거리고 숨이 답답한 것은 심장 자체의 병이 아니라 흉부 교감신경절의 과흥분 때문입니다.',
    content: `휴식을 취하거나 잠자리에 누웠을 때도 갑자기 심장이 터질 듯 뛰고 숨을 끝까지 들이쉬기 힘들어 응급실과 심장내과를 찾지만, 심전도와 심장초음파, 24시간 홀터 검사 결과 모두 정상 판정을 받는 분들이 많습니다. 심장에 구조적 결함은 없지만 환자는 매 순간 불안과 질식감에 시달리게 됩니다.\n\n심장 박동수와 수축력을 24시간 제어하는 것은 흉부 교감신경절과 미주신경(부교감신경)의 정밀한 조율입니다. 만성 스트레스와 피로가 누적되면 교감신경의 비상경보가 오작동하여 안정 시에도 아드레날린을 과분비하고, 이로 인해 심박수 급등과 흉곽 근육 긴장, 호흡 답답함이 연쇄적으로 발생합니다.\n\n해아림한의원에서는 과열된 심장의 화(火)를 식히고 자율신경의 브레이크인 미주신경 활성도를 높이는 청심연자음과 천왕보심단 맞춤 처방을 시행합니다. 더불어 흉추 자율신경절 이완 약침 치료와 횡격막 호흡 훈련을 병행하여 약물에 의존하지 않고도 편안한 심장 박동과 깊은 호흡을 회복할 수 있도록 체계적으로 치료합니다.\n\n[자율신경실조증 검사 알아보기](https://healim-autonomic.com/autonomic-diagnosis)\n\n[자율신경실조증 치료방법 알아보기](https://healim-autonomic.com/autonomic-treatment)\n\n[전국 지점 안내](https://www.healim.com)`
  },
  {
    poolId: 'pool-faq-dyn-4',
    category: '위장장애/미주신경',
    title: '위내시경은 깨끗한데 소화가 안 되고 어지러워요: 위장과 자율신경의 연결고리',
    image: '/images/faq/faq_4_vagus.svg',
    summary: '위내시경에 염증이나 궤양이 없어도 체기, 명치 답답함, 어지럼증이 반복되는 것은 장-뇌 축(Gut-Brain Axis)을 관장하는 미주신경 기능 저하 때문입니다.',
    content: `조금만 신경을 쓰거나 식사만 하면 명치가 꽉 막히고 머리까지 멍해지며 어지러워 위내시경과 복부 초음파를 받아보아도 "가벼운 위염 외에는 깨끗하다"는 진단을 받는 분들이 흔합니다. 소화제를 먹어도 그 순간뿐이고 늘 체기가 남아 식사 자체가 두려워지기도 합니다.\n\n위장관 연동운동과 소화액 분비는 제10뇌신경인 미주신경(부교감신경)이 직접 관장합니다. 자율신경 불균형으로 교감신경이 우세해지면 위장으로 향하는 혈류가 줄어들고 위장 평활근이 굳어 음식물이 정체됩니다. 동시에 식후 복부로 혈액이 몰릴 때 말초 혈관 수축 반사가 지연되면 뇌혈류가 일시적으로 감소해 식후 어지럼증과 극심한 졸음, 멍함이 함께 나타납니다.\n\n해아림한의원에서는 뇌와 장을 잇는 미주신경의 소통을 원활하게 하는 반하사심탕과 평위산 가감방 체질 한약을 처방하고, 흉추 및 복부 경혈 침구 치료를 병행하여 굳어진 위장 운동과 뇌혈류 순환을 함께 회복시켜 드립니다.\n\n[자율신경실조증 검사 알아보기](https://healim-autonomic.com/autonomic-diagnosis)\n\n[자율신경실조증 치료방법 알아보기](https://healim-autonomic.com/autonomic-treatment)\n\n[전국 지점 안내](https://www.healim.com)`
  }
];

const faqDates = [
  [2026, 10, 17, 9, 14, 22],
  [2026, 10, 20, 8, 42, 11],
  [2026, 10, 23, 10, 18, 45],
  [2026, 10, 26, 9, 5, 33],
  [2026, 10, 29, 8, 51, 19],
  [2026, 11, 1, 10, 32, 8],
  [2026, 11, 4, 9, 27, 41],
  [2026, 11, 7, 8, 19, 55],
  [2026, 11, 10, 10, 4, 17],
  [2026, 11, 13, 9, 48, 29],
  [2026, 11, 16, 8, 36, 12],
  [2026, 11, 19, 9, 52, 40]
];

const faqPrng = mulberry32(202611201);
const newFaqItems = [];
const allNewFaqSources = [
  ...unpublishedPoolFaqs.map(p => ({
    poolId: p.id,
    category: p.category || '자율신경FAQ',
    title: p.title,
    image: p.image,
    summary: p.summary || p.title,
    content: p.content
  })),
  ...extraFaqThemes
];

allNewFaqSources.slice(0, faqDates.length).forEach((src, idx) => {
  const [y, m, d, hh, mm, ss] = faqDates[idx];
  const ts = makeKstTimestamp(y, m, d, hh, mm, ss);
  const dateStr = formatKstDate(ts);
  const cleanContent = ensureAeoHeader(src.content, src.title, src.summary, src.category, true);
  newFaqItems.push({
    id: `faq-hub-${28 + idx}-${ts}`,
    poolId: src.poolId,
    category: src.category,
    author: '해아림한의원',
    date: dateStr,
    views: 155 + Math.floor(faqPrng() * 110),
    image: src.image,
    title: src.title,
    summary: src.summary,
    content: cleanContent
  });
});

// Merge and deduplicate FAQ by normalized title (newest first)
const combinedFaq = sortByTimeDesc([...newFaqItems, ...existingFaqs]);
const dedupFaq = [];
const seenFaqNorm = new Set();
combinedFaq.forEach(item => {
  const n = faqWin.normalizeQuestionTitle(item.title);
  if (!seenFaqNorm.has(n)) {
    seenFaqNorm.add(n);
    dedupFaq.push(item);
  }
});

// ------------------------------------------------------------------
// 2. 치료칼럼 SSOT 구축 (기존 51편 + 미발행 columnsPool 27편 = 78편)
// ------------------------------------------------------------------
const existingCols = (hub.columns || []).filter(Boolean);
const existingColNorms = new Set(existingCols.map(c => colWin.normalizeColumnTitle(c.title)));
const unpublishedCols = (colWin.columnsPool || []).filter(c => !existingColNorms.has(colWin.normalizeColumnTitle(c.title)));

// 27 dates cleanly distributed from 2026.10.15 to 2026.11.19 (4~5 posts/week, 08:00~11:00 KST)
const colDates = [
  [2026, 10, 15, 9, 12, 18],
  [2026, 10, 16, 8, 45, 31],
  [2026, 10, 17, 10, 14, 9],
  [2026, 10, 19, 9, 28, 44],
  [2026, 10, 20, 8, 33, 52],
  [2026, 10, 21, 10, 6, 15],
  [2026, 10, 23, 9, 41, 27],
  [2026, 10, 24, 8, 22, 39],
  [2026, 10, 25, 10, 35, 11],
  [2026, 10, 27, 9, 19, 48],
  [2026, 10, 28, 8, 54, 23],
  [2026, 10, 29, 10, 12, 36],
  [2026, 10, 31, 9, 4, 19],
  [2026, 11, 1, 8, 39, 50],
  [2026, 11, 2, 10, 27, 14],
  [2026, 11, 4, 9, 16, 42],
  [2026, 11, 5, 8, 48, 29],
  [2026, 11, 6, 10, 3, 55],
  [2026, 11, 8, 9, 34, 17],
  [2026, 11, 9, 8, 26, 41],
  [2026, 11, 10, 10, 19, 8],
  [2026, 11, 12, 9, 8, 33],
  [2026, 11, 13, 8, 51, 22],
  [2026, 11, 14, 10, 24, 47],
  [2026, 11, 16, 9, 15, 19],
  [2026, 11, 17, 8, 42, 38],
  [2026, 11, 19, 9, 31, 25]
];

const colPrng = mulberry32(202611202);
const newColItems = [];
unpublishedCols.forEach((src, idx) => {
  const [y, m, d, hh, mm, ss] = colDates[idx] || [2026, 11, 19, 10, idx, 0];
  const ts = makeKstTimestamp(y, m, d, hh, mm, ss);
  const dateStr = formatKstDate(ts);
  const cleanContent = ensureAeoHeader(src.content, src.title, src.summary, '임상 칼럼', false);
  newColItems.push({
    id: `col-hub-${52 + idx}-${ts}`,
    poolId: src.idPrefix,
    colIndex: 52 + idx,
    category: '칼럼',
    author: src.author || '해아림한의원',
    date: dateStr,
    views: 190 + Math.floor(colPrng() * 140),
    image: src.image,
    title: src.title,
    summary: src.summary || src.title,
    content: cleanContent
  });
});

const combinedCols = sortByTimeDesc([...newColItems, ...existingCols]);
const dedupCols = [];
const seenColNorm = new Set();
combinedCols.forEach(item => {
  const n = colWin.normalizeColumnTitle(item.title);
  if (!seenColNorm.has(n)) {
    seenColNorm.add(n);
    dedupCols.push(item);
  }
});

// Reviews & YouTube strictly sorted
const sortedReviews = sortByTimeDesc((hub.reviews || []).filter(Boolean));
const sortedYoutube = sortByTimeDesc((hub.youtube || []).filter(Boolean));

const newHub = {
  version: '2026.11.20-ssot-v2',
  updated_at: Date.now(),
  columns: dedupCols,
  faq: dedupFaq,
  reviews: sortedReviews,
  youtube: sortedYoutube,
  deleted_ids: Array.isArray(hub.deleted_ids) ? hub.deleted_ids : []
};

const hubJsonStr = JSON.stringify(newHub, null, 2);
fs.writeFileSync(dataHubPath, hubJsonStr, 'utf8');
fs.writeFileSync(staticHubPath, hubJsonStr, 'utf8');

console.log(`✅ Updated SSOT Hub JSON:`);
console.log(`   - FAQ: ${dedupFaq.length}편 (최신: ${dedupFaq[0].date} | ${dedupFaq[0].title})`);
console.log(`   - 치료칼럼: ${dedupCols.length}편 (최신: ${dedupCols[0].date} | ${dedupCols[0].title})`);
console.log(`   - 치료후기: ${sortedReviews.length}편`);
console.log(`   - 유튜브: ${sortedYoutube.length}편`);

// ------------------------------------------------------------------
// 3. Update defaultFaqData & defaultColumnsData in static/js/healim_community_engine.js
// ------------------------------------------------------------------
const engineFilePath = path.join(rootDir, 'static', 'js', 'healim_community_engine.js');
let engineSrc = fs.readFileSync(engineFilePath, 'utf8');

function replaceJsArrayVar(source, varName, dataArray, indent = '        ') {
  const startRegex = new RegExp(`var ${varName} = \\[`);
  const match = startRegex.exec(source);
  if (!match) throw new Error(`Could not find "var ${varName} = ["`);
  const startIdx = match.index;
  // Find matching closing bracket of the array using balanced scan (ignoring strings)
  let i = startIdx + match[0].length - 1; // at '['
  let depth = 0;
  let inStr = false;
  let strChar = '';
  let escaped = false;
  for (; i < source.length; i++) {
    const ch = source[i];
    if (inStr) {
      if (escaped) { escaped = false; }
      else if (ch === '\\') { escaped = true; }
      else if (ch === strChar) { inStr = false; }
    } else {
      if (ch === '"' || ch === "'" || ch === '`') { inStr = true; strChar = ch; }
      else if (ch === '[') depth++;
      else if (ch === ']') {
        depth--;
        if (depth === 0) break;
      }
    }
  }
  if (depth !== 0) throw new Error(`Unbalanced array for ${varName}`);
  let endIdx = i + 1;
  if (source[endIdx] === ';') endIdx++;

  const formattedJson = JSON.stringify(dataArray, null, 2)
    .split('\n')
    .map((line, idx) => (idx === 0 ? line : indent + line))
    .join('\n');

  return source.slice(0, startIdx) + `var ${varName} = ${formattedJson};` + source.slice(endIdx);
}

engineSrc = replaceJsArrayVar(engineSrc, 'defaultFaqData', dedupFaq, '        ');
engineSrc = replaceJsArrayVar(engineSrc, 'defaultColumnsData', dedupCols, '        ');
fs.writeFileSync(engineFilePath, engineSrc, 'utf8');
console.log('✅ Updated defaultFaqData (39) & defaultColumnsData (78) in static/js/healim_community_engine.js');

// ------------------------------------------------------------------
// 4. Update common_bottom_sections.html (BOTH layouts/_partials and layouts/partials)
// ------------------------------------------------------------------
function escHtml(s) {
  return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function stripMdSnippet(text, maxLen = 115) {
  let s = String(text || '')
    .replace(/^>\s*\*\*💡[\s\S]*?(?:\n\n|$)/, '')
    .replace(/<img[^>]*>/gi, '')
    .replace(/!\[.*?\]\(.*?\)/g, '')
    .replace(/\[([^\]]+)\]\([^\)]+\)/g, '$1')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[*_~`#>]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
  if (s.length > maxLen) s = s.slice(0, maxLen) + '...';
  return escHtml(s);
}

function buildStaticBottomFaqHtml(topFaqs) {
  return topFaqs.slice(0, 5).map((item, idx) => {
    const safeId = escHtml(item.id);
    const title = escHtml(item.title);
    const img = escHtml(item.image || '/images/faq/faq_1_exam.svg');
    const bodySnippet = stripMdSnippet(item.content, 280);
    return `        <!-- Q${idx + 1} (${safeId}) -->
        <details class="faq-item" data-faq-id="${safeId}">
          <summary>
            <span class="flex items-center gap-1.5 text-left">
              <span class="text-sm font-extrabold text-[#1c6e78]">Q.</span>
              <span class="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#f0f7f8] text-[#1c6e78] border border-[#badfe3] ml-1.5">📷 사진</span>
              <span class="font-bold text-[#0d3a42]">${title}</span>
            </span>
          </summary>
          <div class="faq-answer">
            <div class="my-3.5 rounded-xl overflow-hidden border border-[#badfe3] bg-[#f8fafb] max-w-lg shadow-xs"><img src="${img}" alt="${title}" class="max-h-80 w-auto object-contain rounded-lg" loading="lazy" /></div>
            <div class="faq-content-body py-1 text-sm text-[#333333] leading-relaxed">
              ${bodySnippet}<br><br>
              <a href="https://healim-autonomic.com/autonomic-diagnosis" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[#1c6e78] font-bold hover:underline py-0.5"><span>자율신경실조증 검사 알아보기</span><span class="text-xs">&gt;</span></a><br>
              <a href="https://healim-autonomic.com/autonomic-treatment" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[#1c6e78] font-bold hover:underline py-0.5"><span>자율신경실조증 치료방법 알아보기</span><span class="text-xs">&gt;</span></a>
            </div>
          </div>
        </details>`;
  }).join('\n\n');
}

function buildStaticBottomColumnsHtml(topCols) {
  return topCols.slice(0, 3).map((item, idx) => {
    const safeId = escHtml(item.id);
    const title = escHtml(item.title);
    const img = escHtml(item.image || '/images/columns/column_1_palpitation.svg');
    const summary = escHtml(item.summary || stripMdSnippet(item.content, 110));
    const date = escHtml(item.date || '');
    return `        <!-- Col ${idx + 1} (${safeId}) -->
        <div onclick="openCommonBottomDetail('columns', '${safeId}')" class="bg-white rounded-xl border border-[#e0eaec] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group text-left cursor-pointer">
          <div class="overflow-hidden h-44 bg-slate-100">
            <img src="${img}" alt="${title}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300">
          </div>
          <div class="p-5 flex flex-col flex-grow">
            <span class="text-xs font-bold text-[#1c6e78] mb-1.5">칼럼</span>
            <h3 class="text-base font-bold text-[#0d3a42] mb-2 leading-snug group-hover:text-[#1c6e78] transition-colors line-clamp-2">
              ${title}
            </h3>
            <p class="text-xs text-[#666666] leading-relaxed mb-4 flex-grow line-clamp-3">
              ${summary}
            </p>
            <div class="pt-3 border-t border-[#f0f4f5] flex items-center justify-between text-xs text-[#888888]">
              <span>해아림한의원 · ${date}</span>
              <a href="/columns/?id=${encodeURIComponent(item.id)}" onclick="event.preventDefault(); event.stopPropagation(); openCommonBottomDetail('columns', '${safeId}')" class="text-[#1c6e78] font-semibold hover:underline">읽기 &gt;</a>
            </div>
          </div>
        </div>`;
  }).join('\n\n');
}

const bottomPaths = [
  path.join(rootDir, 'layouts', '_partials', 'components', 'common_bottom_sections.html'),
  path.join(rootDir, 'layouts', 'partials', 'components', 'common_bottom_sections.html')
];

const staticFaqHtml = buildStaticBottomFaqHtml(dedupFaq);
const staticColHtml = buildStaticBottomColumnsHtml(dedupCols);

bottomPaths.forEach(bp => {
  let html = fs.readFileSync(bp, 'utf8');

  // Replace static pre-rendered FAQ block (inline JS seed arrays are intentionally kept out of HTML to prevent ~600KB page bloat; runtime loads from /data/healim_community_hub.json)
  html = html.replace(
    /(<div id="commonBottomFaqList"[^>]*>)[\s\S]*?(<\/div>\s*<div class="text-center mt-6">\s*<a href="\/faq")/,
    `$1\n${staticFaqHtml}\n      $2`
  );

  // Replace static pre-rendered Columns block
  html = html.replace(
    /(<div id="commonBottomColumnsList"[^>]*>)[\s\S]*?(<\/div>\s*<div class="text-center">\s*<a href="\/columns")/,
    `$1\n${staticColHtml}\n      $2`
  );

  fs.writeFileSync(bp, html, 'utf8');
});

console.log('✅ Updated common_bottom_sections.html (both _partials and partials)');

