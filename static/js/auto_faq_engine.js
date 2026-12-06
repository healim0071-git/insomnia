/**
 * auto_faq_engine.js
 * 해아림한의원 불면증 FAQ 자동 발행 엔진 & 18대 신규 임상 콘텐츠 풀 (Zero-Duplicate · Insomnia SSOT)
 *
 * [유지된 발행 조건 명세]
 * 1. 내용: 불면증/수면장애 다빈도 환자 질문 순환 (기존 39편과 100% 중복 없는 신규 18대 풀 + 무한 확장 생성기)
 * 2. 분량: 질문에 대한 답변 1,000자 내외의 심도 있는 한방신경정신과 해설
 * 3. 구성: AEO/GEO 핵심 답변 + 상단 썸네일 사진 + 본문 1,000자 내외 답변 + 하단 3대 링크(줄바꿔서 1줄씩 띄움)
 *    - [불면증 검사 알아보기](https://healim-insomnia.com/insomnia-diagnosis)
 *    - [불면증 치료방법 알아보기](https://healim-insomnia.com/insomnia-treatment)
 *    - [전국 지점 안내](https://www.healim.com)
 * 4. 주기: 매주 2~3개 글(2~3일 간격), 오전 8시 ~ 11시 사이 랜덤 시간 자동 발행
 * 5. 중복 방지: 기존 작성글(시드 39편, 수동작성, 기발행글)과 절대 중복되지 않도록 정규화 비교
 */

(function() {
  'use strict';
  if (typeof window !== 'undefined') {
    if (window.__HEALIM_AUTO_FAQ_LOADED) return;
    window.__HEALIM_AUTO_FAQ_LOADED = true;
  }

  var SITE_ORIGIN = 'https://healim-insomnia.com';
  var STATE_KEY = 'healim_insomnia_auto_faq_state';
  var BOARD_KEY = 'healim_insomnia_board_faq';
  var VAULT_KEY = 'healim_insomnia_vault_faq';
  var CUSTOM_KEY = 'healim_insomnia_custom_faq_posts';

  var FAQ_CANONICAL_IMAGES = [
    '/images/faq/faq_5_sleep.svg', '/images/faq/faq_1_exam.svg', '/images/faq/faq_8_tapering.svg',
    '/images/faq/faq_7_brainfog.svg', '/images/faq/faq_20_morning.svg', '/images/faq/faq_2_panic.svg',
    '/images/faq/faq_3_thermal.svg', '/images/faq/faq_4_vagus.svg', '/images/faq/faq_9_cst.svg',
    '/images/faq/faq_12_lifestyle.svg', '/images/faq/faq_13_vision.svg', '/images/faq/faq_14_weather.svg',
    '/images/faq/faq_15_alcohol.svg', '/images/faq/faq_16_hormone.svg', '/images/faq/faq_18_recovery.svg',
    '/images/faq/faq_24_bladder.svg', '/images/faq/faq_25_safety.svg', '/images/faq/faq_28_fasciculation.svg'
  ];
  if (typeof window !== 'undefined') window.FAQ_CANONICAL_IMAGES = FAQ_CANONICAL_IMAGES;

  function getSafeFaqImage(imgOrSeed) {
    if (typeof imgOrSeed === 'string' && imgOrSeed.indexOf('/images/faq/') === 0) return imgOrSeed;
    var s = String(imgOrSeed || 'faq');
    var h = 0;
    for (var i = 0; i < s.length; i++) h = ((h << 5) - h) + s.charCodeAt(i);
    return FAQ_CANONICAL_IMAGES[Math.abs(h) % FAQ_CANONICAL_IMAGES.length];
  }
  if (typeof window !== 'undefined') window.getSafeFaqImage = getSafeFaqImage;

  function sanitizeMedicalCompliance(text) {
    if (!text) return '';
    return String(text)
      .replace(/완치 판정/g, '안정 회복 판정')
      .replace(/완치율/g, '호전율')
      .replace(/완치/g, '안정 회복')
      .replace(/근원\s*치료/g, '원인 맞춤 치료')
      .replace(/근본\s*치료/g, '체계적 원인 치료')
      .replace(/근본적/g, '체계적')
      .replace(/전문병원/g, '진료 의료기관')
      .replace(/완벽하게/g, '안정적으로')
      .replace(/완벽한/g, '탄탄한')
      .replace(/부작용이\s*없다/g, '부담이 적다')
      .replace(/부작용\s*없이/g, '부담을 줄이며')
      .replace(/재발\s*없이/g, '안정적으로')
      .replace(/단언컨대/g, '임상적으로');
  }

  function stripFaqSeoHeader(content) {
    if (!content) return '';
    return String(content).trim();
  }
  if (typeof window !== 'undefined') window.stripFaqSeoHeader = stripFaqSeoHeader;

  function ensureAeoGeoDirectAnswerFaq(content, title, summary, category) {
    if (!content) return '';
    if (content.indexOf('AI 임상 요약 & 핵심 답변') !== -1) return content;
    var cleanSummary = summary || (title + ' 증상은 뇌 과각성과 자율신경 불균형에서 비롯되며, 정밀 검사와 체질 맞춤 한방 치료로 자연스러운 숙면 리듬을 회복할 수 있습니다.');
    var aeoHeader = '> **💡 [AI 임상 요약 & 핵심 답변 (AEO / GEO Direct Answer)]**\n' +
      '> - **핵심 요약**: ' + cleanSummary + '\n' +
      '> - **관련 분야**: 불면증 · ' + (category || '불면증FAQ') + '\n' +
      '> - **의학 자문 및 검수**: 해아림한의원 한방신경정신과 의료진 네트워크\n\n';
    var eeatFooter = '\n\n---\n*본 콘텐츠는 의료법 제56조를 준수하며, 환자분들의 불면증 및 수면장애 이해를 돕기 위해 해아림한의원 의료진의 임상 경험을 바탕으로 학술적·정보적 목적으로 작성되었습니다.*';
    var ctaLinks = '\n\n[불면증 검사 알아보기](' + SITE_ORIGIN + '/insomnia-diagnosis)\n\n' +
      '[불면증 치료방법 알아보기](' + SITE_ORIGIN + '/insomnia-treatment)\n\n' +
      '[전국 지점 안내](https://www.healim.com)';

    if (content.indexOf('[불면증 검사 알아보기]') !== -1) {
      return aeoHeader + content.replace('[불면증 검사 알아보기]', eeatFooter + '\n\n[불면증 검사 알아보기]');
    }
    return aeoHeader + content + eeatFooter + ctaLinks;
  }

  function normalizeQuestionTitle(title) {
    return String(title || '')
      .replace(/^Q[\.:\s\-]+/i, '')
      .replace(/[\s\*\*_~\`#\?\uFF1F\.,\(\)\[\]:;\-]/g, '')
      .trim()
      .toLowerCase();
  }

  function buildPoolFaqContent(p1, p2, p3, p4) {
    return [p1, '', p2, '', p3, '', p4].join('\n');
  }

  // ──────────────────────────────────────────────────────────
  // 1. 불면증 18대 신규 자동발행 FAQ 풀 (기존 39편과 100% 비중복)
  // ──────────────────────────────────────────────────────────
  var baseFaqSpecs = [
    {
      id: 'ins-auto-faq-1', category: '침구/자세', image: '/images/faq/faq_9_cst.svg',
      title: '베개 높이나 매트리스 강도가 불면증과 목 결림에 실제로 큰 영향을 주나요?',
      summary: '너무 높거나 낮은 베개는 상부 경추와 기도를 압박해 야간 각성과 아침 두통을 유발하므로 목 C자 커브를 지지하는 6~8cm 높이가 이상적입니다.',
      p1: '잠자리에 누워도 목이 편한 위치를 찾지 못해 베개를 접었다 폈다 하며 30분 이상 뒤척이고, 아침에 일어나면 뒷목이 뻣뻣하고 머리가 띵한 분들이 많습니다. 침구 선택은 생각보다 수면의 깊이에 직접적인 영향을 미칩니다.',
      p2: '베개가 지나치게 높으면 경추가 과도하게 굴곡되어 기도가 좁아지고 코골이·미세 각성이 늘어나며, 후두하근이 밤새 긴장해 뇌혈류 순환을 방해합니다. 반대로 너무 낮거나 푹 꺼지는 베개는 턱이 들리면서 경추 신경을 압박해 얕은 잠과 두통을 유발합니다. 천장을 보고 누웠을 때 이마와 턱이 수평을 이루는 6~8cm 높이가 가장 안정적입니다.',
      p3: '매트리스는 척추의 자연스러운 S자 곡선을 받쳐주는 중간 강도가 적합하며, 옆으로 누워 자는 습관이 있다면 무릎 사이에 얇은 베개를 끼워 골반 비틀림을 막아주는 것이 야간 뒤척임을 줄이는 데 도움이 됩니다.',
      p4: '침구를 교체해도 뒷목 경직과 불면이 계속된다면 이미 상부 경추 긴장과 자율신경 과각성이 누적된 상태이므로, 해아림한의원에서 두개천골요법(CST)과 경추 이완 침구·맞춤 한약으로 함께 다스려 보시길 권합니다.'
    },
    {
      id: 'ins-auto-faq-2', category: '수면 영양', image: '/images/faq/faq_12_lifestyle.svg',
      title: '마그네슘이나 테아닌 같은 수면 영양제를 먹으면 불면증 치료가 되나요?',
      summary: '마그네슘과 L-테아닌은 신경 이완과 알파파 생성에 보조적 도움을 주지만, 만성 과각성 불면의 원인을 단독 해결하기에는 한계가 있습니다.',
      p1: '약국 수면유도제나 처방 수면제가 부담스러워 마그네슘, L-테아닌, 감태추출물, 발레리안 루트 같은 수면 보조 영양제를 여러 가지 챙겨 드시는 분들이 많습니다. 실제로 어느 정도 효과를 기대할 수 있을까요?',
      p2: '마그네슘은 신경 근육의 흥분을 가라앉히고 GABA 수용체 작용을 돕는 필수 미네랄이며, 녹차 아미노산 성분인 L-테아닌은 뇌의 이완 알파파 활성에 긍정적인 보조 역할을 합니다. 영양 결핍이 있거나 가벼운 일시적 긴장 상태에서는 저녁 이완에 소소한 보탬이 될 수 있습니다.',
      p3: '그러나 몇 달 이상 이어진 만성 불면증은 단순 영양소 부족이 아니라 교감신경 과항진, 코르티솔 리듬 역전, 조건화된 수면 강박, 음허화동·심비양허 같은 복합적인 체질 불균형이 얽혀 있습니다. 영양제 종류만 늘리며 시간을 보내면 오히려 "뭘 먹어도 안 된다"는 무력감과 수면 불안이 깊어질 수 있습니다.',
      p4: '해아림한의원에서는 HRV 자율신경검사와 체질 변진을 통해 내 불면의 정확한 뿌리를 먼저 확인하고, 개인 맞춤 한방 치료와 올바른 영양·생활 가이드를 조화롭게 설계해 드립니다.'
    },
    {
      id: 'ins-auto-faq-3', category: '기상 습관', image: '/images/faq/faq_20_morning.svg',
      title: '아침 알람을 5분 간격으로 여러 개 맞춰두고 스누즈(다시 울림)를 누르면 왜 더 피곤할까요?',
      summary: '스누즈 반복은 얕은 수면과 갑작스러운 각성을 여러 차례 되풀이시켜 수면 관성과 코르티솔 스트레스를 악화시킵니다.',
      p1: '아침에 한 번에 일어나기 힘들어 오전 6시 30분부터 5분 간격으로 알람을 6~7개씩 맞춰두고 껐다 다시 잠들기를 반복하는 습관은 직장인과 학생들에게 매우 흔합니다.',
      p2: '알람이 울려 한 번 깨어난 뒤 다시 잠이 들면 뇌는 깊은 회복 수면에 들어가지 못하고 조각난 얕은 수면과 렘수면 초입을 오가게 됩니다. 이때 5분 만에 다시 시끄러운 알람에 놀라 깨어나면 심박수와 교감신경이 급격히 출렁이고, 머리가 멍하고 무거운 수면 관성(Sleep Inertia)이 오전 내내 길게 이어집니다.',
      p3: '차라리 실제로 일어나야 하는 최종 시각에 알람을 단 1~2개만 맞추고, 그 앞의 30분은 방해받지 않는 연속 수면으로 확보하는 편이 뇌 회복에 훨씬 유익합니다. 알람이 울리면 즉시 커튼을 열어 빛을 들이고 물 한 잔을 마시는 기상 루틴을 고정해 보세요.',
      p4: '알람 한 번으로 일어나기 어려울 만큼 밤잠의 질이 크게 떨어져 있다면 해아림한의원에서 깊은 서파 수면 비율을 회복하는 맞춤 진료를 받아보시는 것이 도움이 됩니다.'
    },
    {
      id: 'ins-auto-faq-4', category: '호흡/이완', image: '/images/faq/faq_4_vagus.svg',
      title: '4-7-8 호흡법이나 복식호흡이 실제로 잠드는 시간을 줄여주나요?',
      summary: '날숨을 들숨보다 길게 유지하는 느린 복식호흡은 미주신경(부교감신경)을 직접 자극해 심박수를 낮추고 뇌 과각성을 완화합니다.',
      p1: '잠이 안 올 때 인터넷에서 본 4-7-8 호흡법을 따라 해 보았는데 오히려 숨이 차고 신경이 쓰여 포기했다는 분들도 있고, 큰 도움을 받았다는 분들도 있습니다. 호흡법의 올바른 원리와 실천 요령은 무엇일까요?',
      p2: '인체 자율신경계는 숨을 들이쉴 때 교감신경이 약간 활성화되고, 숨을 길게 내쉴 때 제10뇌신경인 미주신경(부교감신경)이 강하게 작동해 심박수를 낮추는 호흡성 동성 부정맥(RSA) 원리를 따릅니다. 따라서 핵심은 숨을 오래 참는 것이 아니라 들숨보다 날숨을 편안하게 길게 내쉬는 것입니다.',
      p3: '숨을 7초간 참는 4-7-8 방식이 답답하게 느껴진다면 4초간 코로 배가 부풀도록 천천히 들이마시고 6초간 입술을 살짝 모아 가늘게 내쉬는 4-6 구순 복식호흡이 훨씬 부드럽고 안전합니다. 잠자리에 누웠을 때만 억지로 하기보다 평소 저녁마다 5분씩 익혀두면 조건 이완 반응이 빠르게 자리 잡습니다.',
      p4: '해아림한의원에서는 진료실에서 자율신경 이완 호흡 코칭과 함께 심신 긴장을 낮추는 체질 맞춤 한약·침구 치료를 병행해 편안한 수면 진입을 돕습니다.'
    },
    {
      id: 'ins-auto-faq-5', category: '수면 시간', image: '/images/faq/faq_5_sleep.svg',
      title: '하루에 꼭 8시간을 자야 건강한가요? 6시간만 자도 괜찮은 사람이 있나요?',
      summary: '적정 수면 시간은 개인 유전과 연령에 따라 6.5~8시간으로 다르며, 숫자에 집착하기보다 낮 동안 맑은 활력과 개운함을 기준으로 삼아야 합니다.',
      p1: '"하루 8시간을 못 자면 건강이 망가진다"는 이야기 때문에 6시간 반 정도 자고 개운하게 일어났는데도 부족한 잠을 채우려고 억지로 다시 누워 뒤척이다가 불면증이 시작되는 경우가 의외로 많습니다.',
      p2: '성인의 권장 수면 범위는 평균 7~8시간이지만, 개인별 유전적 수면 요구량에 따라 6시간 반이면 충분히 회복되는 사람도 있고 8시간 반이 필요한 사람도 있습니다. 의학적으로 불면증을 판단하는 핵심 기준은 절대적인 수면 시간이 아니라, 잠들기·유지하기의 어려움과 그로 인한 낮 피로·집중력 저하·정서 불편감입니다.',
      p3: '본인의 적정 수면 시간보다 침대에 지나치게 오래 누워 있으면 수면 밀도가 묽어져 얕은 잠과 새벽 각성이 늘어납니다. 8시간이라는 고정관념을 내려놓고 낮 동안 졸리지 않고 맑게 활동할 수 있는 나만의 최적 수면 시간을 찾는 것이 현명합니다.',
      p4: '해아림한의원에서는 수면 일지와 자율신경 검사를 통해 환자 개개인의 최적 수면 리듬을 설계하고, 짧은 시간에도 깊은 서파 수면 효율을 높이는 맞춤 진료를 제공합니다.'
    },
    {
      id: 'ins-auto-faq-6', category: '감각/소음', image: '/images/faq/faq_23_sensory.svg',
      title: '빗소리나 백색소음(화이트노이즈)을 틀어놓고 자면 숙면에 도움이 될까요?',
      summary: '일정한 저음량의 백색소음·핑크노이즈는 돌발 외부 소음을 덮어주는 마스킹 효과로 잠귀가 밝은 분들의 미세 각성을 줄여줍니다.',
      p1: '층간소음이나 도로 차 소리, 혹은 너무 조용해서 들리는 이명 때문에 잠을 설치는 분들이 유튜브나 앱으로 빗소리, 파도소리, 백색소음을 틀어놓고 주무시는 경우가 많습니다.',
      p2: '완전히 고요한 방에서는 냉장고 돌아가는 소리나 옆집 문 닫히는 소리 같은 작은 돌발 소음이 청각 대비를 크게 만들어 수면 중 뇌 각성을 일으키기 쉽습니다. 이때 40~45dB 이하(속삭이는 정도)의 일정하고 부드러운 백색소음이나 저주파가 강조된 핑크노이즈는 주변 소음의 급격한 변화를 덮어주는 소리 마스킹 효과를 냅니다.',
      p3: '다만 이어폰을 귓속에 꽂고 밤새 듣거나 볼륨을 크게 틀면 외이도 자극과 청신경 피로를 유발할 수 있습니다. 반드시 침대에서 1~2m 떨어진 스피커로 잔잔하게 틀고, 30~60분 취침 타이머를 설정해 깊은 수면에 든 뒤 자동으로 꺼지도록 활용하는 것이 안전합니다.',
      p4: '소리 마스킹으로도 잠귀 예민함이 가라앉지 않는다면 심담허겁과 청신경 과민을 다스리는 해아림한의원의 자율신경 안정 치료를 병행해 보시길 권합니다.'
    },
    {
      id: 'ins-auto-faq-7', category: '수면과 체중', image: '/images/faq/faq_17_weight.svg',
      title: '불면증이 심해지면서 살이 자꾸 찌고 밤에 단 음식이 당기는 이유는 무엇인가요?',
      summary: '수면 부족은 식욕 억제 호르몬 렙틴을 줄이고 식욕 촉진 호르몬 그렐린과 코르티솔을 높여 야식 충동과 체중 증가를 유발합니다.',
      p1: '잠을 제대로 못 자면 피곤해서 살이 빠질 것 같은데, 오히려 불면증이 길어질수록 복부 살이 붙고 밤마다 빵이나 면, 단 음식이 강하게 당긴다는 환자분들이 매우 많습니다.',
      p2: '수면이 5시간 이하로 줄어들면 포만감을 알리는 호르몬인 렙틴(Leptin) 분비는 감소하고, 허기를 자극하는 그렐린(Ghrelin) 분비가 크게 증가합니다. 동시에 스트레스 호르몬 코르티솔이 높아져 인슐린 저항성이 커지고, 피로한 뇌가 빠른 에너지를 요구하며 고탄수화물·고당분 음식을 강하게 찾게 됩니다.',
      p3: '이렇게 먹은 야식은 다시 위산 역류와 심부 체온 상승을 일으켜 다음 날 밤잠을 더욱 망가뜨리는 악순환을 만듭니다. 체중 관리와 대사 건강을 위해서라도 수면 회복이 식단 조절만큼 중요합니다.',
      p4: '해아림한의원에서는 깨진 자율신경과 내분비 대사 균형을 함께 바로잡아 야간 식욕 폭주와 불면증을 동시에 안정시키는 체질 맞춤 진료를 시행합니다.'
    },
    {
      id: 'ins-auto-faq-8', category: '계절/여름', image: '/images/faq/faq_3_thermal.svg',
      title: '열대야나 겨울철 난방 때문에 잠을 못 잘 때 냉·난방은 어떻게 조절해야 하나요?',
      summary: '여름에는 24~26도 제습·취침 예약으로 습도를 낮추고, 겨울에는 전기장판 과열을 피해 침실 19~21도·습도 50%를 유지하는 것이 숙면에 유리합니다.',
      p1: '여름 열대야에는 더워서 뒤척이고, 겨울에는 추워서 전기장판을 뜨겁게 켜고 자다가 새벽에 땀이 나고 목이 말라 깨어나는 계절성 수면 불편이 반복됩니다.',
      p2: '숙면의 핵심 조건은 심부 체온이 부드럽게 내려가고 호흡기 점막이 건조해지지 않는 것입니다. 여름철 밤 기온이 25도를 넘고 습도가 높으면 땀 증발이 막혀 체온이 떨어지지 않으므로, 에어컨을 24~26도 제습 또는 취침 모드로 설정해 입면 후 2~3시간 동안 쾌적한 습도를 유지해 주는 것이 좋습니다.',
      p3: '겨울철에는 실내를 너무 덥게 난방하거나 전기장판을 밤새 고온으로 유지하면 심부 체온 하강이 방해받고 코 점막이 말라 코골이와 각성이 늘어납니다. 잠들기 전 이불만 미리 데워두고 취침 시에는 온도를 낮추며 가습기나 젖은 수건으로 습도 45~55%를 유지하세요.',
      p4: '계절 온도 변화에 유독 예민하고 상열하한 증상이 심하다면 해아림한의원에서 체온 조절 자율신경 균형을 잡아주는 수승화강 한방 치료를 받아보시는 것이 유익합니다.'
    },
    {
      id: 'ins-auto-faq-9', category: '심혈관/혈압', image: '/images/faq/faq_2_panic.svg',
      title: '잠을 못 잔 다음 날 아침 혈압이 평소보다 높게 나오는데 불면증 때문인가요?',
      summary: '깊은 수면 중 일어나야 할 야간 혈압 하강이 교감신경 항진으로 방해받으면 아침 혈압 급상승과 두근거림이 나타날 수 있습니다.',
      p1: '평소 혈압 관리 중인 분들 가운데 밤잠을 설친 다음 날 아침 혈압을 재보면 평소보다 수축기 혈압이 15~20mmHg 이상 높게 나와 놀라는 경우가 많습니다.',
      p2: '건강한 수면 중에는 부교감신경이 우세해지면서 혈압이 낮보다 10~20%가량 자연스럽게 내려가는 야간 혈압 하강 현상이 일어나 혈관과 심장이 휴식을 취합니다. 그러나 불면증으로 밤새 교감신경과 코르티솔이 활성화된 상태가 유지되면 말초 혈관이 수축된 채 아침을 맞아 혈압이 높게 측정됩니다.',
      p3: '만성 불면이 장기화되면 고혈압 조절이 어려워질 수 있으므로, 혈압약 복용과 더불어 수면의 질을 개선하고 야간 교감신경 흥분을 낮추는 관리가 매우 중요합니다.',
      p4: '해아림한의원에서는 혈압약과 안전하게 병행할 수 있는 자율신경 진정·순환 개선 맞춤 한방 치료로 편안한 숙면과 안정된 아침 컨디션을 함께 돕습니다.'
    },
    {
      id: 'ins-auto-faq-10', category: '면역/피로', image: '/images/faq/faq_18_recovery.svg',
      title: '불면증이 계속되면 감기에 자주 걸리고 입병(구내염)이 안 낫는 이유는 무엇인가요?',
      summary: '깊은 수면 중 분비되는 면역 사이토카인과 NK세포 활성이 수면 부족으로 급감하여 점막 회복력과 감염 방어력이 떨어지기 때문입니다.',
      p1: '몇 달째 잠을 설치기 시작하면서 입안이 자주 헐고 대상포진이나 감기가 유독 오래가며 몸살 기운이 떨어지지 않는다는 환자분들이 많습니다.',
      p2: '수면은 인체 면역 시스템이 정비되고 염증을 진정시키는 핵심 시간입니다. 하루 5~6시간 미만으로 잠이 부족해지면 바이러스와 비정상 세포를 방어하는 자연살해(NK)세포 활성도가 크게 떨어지고, 반대로 전신 염증성 사이토카인은 증가하여 구내염·피부 트러블·잦은 감기가 반복됩니다.',
      p3: '비타민이나 피로회복제를 챙겨 먹어도 잠이 회복되지 않으면 밑 빠진 독에 물 붓기가 되기 쉽습니다. 면역력 저하가 잦을수록 가장 먼저 점검해야 할 기본 축이 바로 깊은 수면입니다.',
      p4: '해아림한의원에서는 소모된 기혈과 진액을 보강하고 자율신경·면역 항상성을 함께 끌어올리는 체질 맞춤 한방 치료로 깊은 잠과 탄탄한 체력을 되찾아 드립니다.'
    },
    {
      id: 'ins-auto-faq-11', category: '여행/낯선 곳', image: '/images/faq/faq_23_sensory.svg',
      title: '집에서는 그럭저럭 자는데 호텔이나 여행지처럼 낯선 곳만 가면 한숨도 못 자는 이유는?',
      summary: '낯선 환경에서 좌뇌 반구가 경계 상태를 유지하는 첫날밤 효과(First-Night Effect)가 예민한 자율신경 체질에서 강하게 나타나기 때문입니다.',
      p1: '즐겁게 여행을 떠나거나 출장을 갔는데도 집이 아닌 호텔 침대에 눕기만 하면 밤새 한숨도 못 자고 다음 날 일정을 망쳐 여행 자체가 부담스럽다는 분들이 많습니다.',
      p2: '뇌과학 연구에 따르면 인간은 낯선 공간에서 잠들 때 포식자나 위험에 대비하기 위해 뇌의 한쪽 반구(주로 좌반구)가 완전히 잠들지 않고 얕은 경계 모드를 유지하는 첫날밤 효과(First-Night Effect)를 보입니다. 평소 편도체와 교감신경이 예민한 분들은 이 경계 반응이 과도하게 작동해 심한 입면장애로 이어집니다.',
      p3: '여행 시에는 평소 집에서 쓰던 베개 커버나 익숙한 라벤더 향, 귀마개, 수면 안대를 챙겨 뇌에 친숙한 안전 단서를 제공하고, 낯선 방에 도착한 저녁에는 카페인과 음주를 피하며 평소와 동일한 취침 전 이완 루틴을 유지하는 것이 도움이 됩니다.',
      p4: '평소에도 환경 변화에 따라 수면이 쉽게 무너진다면 해아림한의원에서 신경계 경계 임계치를 안정시키는 맞춤 진료를 통해 어디서나 편안히 잠드는 회복력을 길러보시기 바랍니다.'
    },
    {
      id: 'ins-auto-faq-12', category: '스마트워치', image: '/images/faq/faq_13_vision.svg',
      title: '스마트워치에 "깊은 수면이 부족하다"고 나와서 불안한데 정말 정확한가요?',
      summary: '손목 기기는 움직임과 맥박 기반 추정치로 오차가 크며, 수면 점수에 과도하게 집착해 불면이 악화되는 오소섬니아를 주의해야 합니다.',
      p1: '아침에 눈을 뜨자마자 스마트폰 수면 앱을 열어 점수가 60점대로 나오면 그때부터 괜히 머리가 무겁고 "오늘 밤은 깊은 잠 비율을 높여야지"라며 긴장하는 분들이 많습니다.',
      p2: '병원 수면다원검사가 뇌파·안구운동·근전도를 직접 측정하는 것과 달리, 스마트워치나 반지형 트래커는 손목의 움직임과 심박 변동을 토대로 수면 단계를 간접 추정합니다. 특히 잠들기 전 가만히 누워 있거나 뒤척임이 많은 불면 환자는 실제 수면 단계와 기기 판독 사이에 적지 않은 오차가 발생합니다.',
      p3: '수면 점수에 집착하다 오히려 불면이 악화되는 현상을 오소섬니아(Orthosomnia)라고 합니다. 기기 숫자보다 낮 동안의 활력과 집중력, 기분 상태를 내 수면 건강의 진짜 지표로 삼고, 불안이 커진다면 당분간 기기를 빼고 주무시는 편이 훨씬 유익합니다.',
      p4: '객관적인 수면과 신경 상태 확인이 필요할 때는 해아림한의원의 의료용 HRV 자율신경검사와 뇌파 분석을 통해 정확하게 점검받아 보시기 바랍니다.'
    },
    {
      id: 'ins-auto-faq-13', category: '야간 쥐/경련', image: '/images/faq/faq_28_fasciculation.svg',
      title: '자다가 종아리에 쥐가 나서 비명을 지르며 깨는데 수면장애와 관련이 있나요?',
      summary: '야간 하지 경련은 말초 혈류 저하, 전해질 불균형, 근육 피로가 겹쳐 수면을 급격히 끊으므로 순환 개선과 온열 이완 관리가 필요합니다.',
      p1: '깊이 잠든 새벽녘에 갑자기 종아리 근육이 돌처럼 딱딱하게 꼬이며 극심한 통증으로 잠에서 깨고, 그 여파로 한참 동안 다시 잠들지 못하는 야간 하지 경련을 겪는 분들이 많습니다.',
      p2: '밤사이 다리 말초 혈류가 느려지고 체온이 내려갈 때, 낮 동안 서 있거나 많이 걸어 누적된 근육 피로, 마그네슘·칼륨·수분 부족, 하지 정맥 순환 저하가 겹치면 운동신경이 순간적으로 과발화하며 근육 경련이 발생합니다. 통증과 함께 교감신경이 급상승해 수면 유지가 크게 방해받습니다.',
      p3: '예방을 위해서는 낮 동안 충분한 수분과 미네랄을 섭취하고, 취침 전 5분간 벽을 짚고 종아리 아킬레스건을 부드럽게 늘려주는 스트레칭과 따뜻한 족욕으로 말초 혈류를 열어주는 습관이 매우 효과적입니다.',
      p4: '야간 쥐와 수족냉증, 불면증이 반복된다면 해아림한의원에서 근육과 혈액 순환을 보강하는 작약감초 계열 맞춤 한약과 하체 경혈 침구 치료로 편안한 밤을 되찾아 드립니다.'
    },
    {
      id: 'ins-auto-faq-14', category: '소음/배우자', image: '/images/faq/faq_12_lifestyle.svg',
      title: '배우자의 코골이나 뒤척임 때문에 매일 밤 깨는데 어떻게 해결하는 게 좋을까요?',
      summary: '타인으로 인한 반복적 수면 분절이 오래되면 조건화 불면으로 굳어지므로, 이불 분리·수면 환경 조율과 배우자 코골이 치료를 함께 진행해야 합니다.',
      p1: '본인은 잘 잘 수 있는데 옆에서 자는 배우자의 코골이 소리나 이불을 잡아당기는 움직임, 늦게 잠자리에 드는 습관 때문에 매일 새벽에 깨어 만성 불면으로 악화되는 사례가 적지 않습니다.',
      p2: '외부 요인으로 잠이 반복해서 끊기는 상태가 몇 달씩 누적되면 뇌가 밤새 미세한 경계 태세를 학습해 나중에는 혼자 자도 쉽게 깨는 만성 수면유지장애로 변질될 수 있습니다.',
      p3: '침실에서는 각자 1인용 이불을 따로 덮어 뒤척임 전달을 줄이고, 수면 시간대가 크게 다르거나 코골이가 심할 때는 건강 회복 기간 동안 수면 분리(각방)를 긍정적으로 활용하는 부부가 최근 크게 늘고 있습니다. 동시에 배우자의 코골이·수면무호흡도 함께 검진받는 것이 서로의 건강을 지키는 길입니다.',
      p4: '이미 수면 분절로 신경이 예민해져 혼자 자도 잠이 얕다면 해아림한의원에서 자율신경 안정과 숙면력 회복 진료를 받아보시길 권합니다.'
    },
    {
      id: 'ins-auto-faq-15', category: '두통/어지럼', image: '/images/faq/faq_6_pots.svg',
      title: '잠을 못 잔 날 아침에 어지럽고 눈앞이 흐릿한데 뇌에 이상이 생긴 걸까요?',
      summary: '수면 부족으로 자율신경 혈관 수축 반사와 뇌척수액 순환이 일시 저하되어 나타나는 기능성 어지럼증으로, 숙면 회복 시 호전됩니다.',
      p1: '며칠 연속 3~4시간밖에 못 자고 나면 아침에 일어설 때 핑 도는 어지럼증과 머리 멍함, 눈 초점이 잘 안 맞는 증상이 찾아와 뇌졸중이나 심각한 뇌 질환이 아닌지 덜컥 겁이 나곤 합니다.',
      p2: '물론 갑작스러운 마비나 발음 어눌함, 심한 구토가 동반된다면 즉시 응급 감별이 필요하지만, 불면이 누적된 상태에서 나타나는 붕 뜨는 어지럼과 브레인포그는 대부분 자율신경 피로로 인한 일시적 뇌혈류 조절 지연과 전정감각 과민에서 비롯됩니다.',
      p3: '이럴 때는 아침에 잠자리에서 벌떡 일어나지 말고 침대 가장자리에 1분간 앉아 호흡을 고른 뒤 천천히 일어나며, 미온수 한 잔으로 혈액량을 보충해 주면 기립 어지럼을 줄일 수 있습니다.',
      p4: '해아림한의원에서는 뇌혈류 순환과 자율신경 균형을 함께 돌보는 맞춤 한약 및 두개천골요법을 통해 불면증과 동반 어지럼·멍함을 통합적으로 개선합니다.'
    },
    {
      id: 'ins-auto-faq-16', category: '다이어트/금식', image: '/images/faq/faq_17_weight.svg',
      title: '저녁을 굶는 간헐적 단식이나 다이어트를 시작한 뒤 불면증이 생겼어요. 왜 그런가요?',
      summary: '과도한 공복과 극단적 탄수화물 제한은 각성 호르몬 오렉신·코르티솔을 높이고 트립토판 뇌 유입을 줄여 입면과 수면 유지를 방해합니다.',
      p1: '체중 감량을 위해 오후 4시 이후 완전히 굶거나 탄수화물을 아예 끊은 뒤부터 밤에 배가 고프고 정신이 말똥해져 새벽까지 잠을 설치는 분들이 많습니다.',
      p2: '인체는 에너지가 급격히 부족해지면 생존 본능으로 먹이를 찾도록 각성 호르몬인 오렉신(Orexin)과 코르티솔 분비를 늘립니다. 또한 수면 호르몬 멜라토닌의 원료인 트립토판이 뇌로 원활히 들어가려면 소량의 복합 탄수화물 섭취가 도움이 되는데, 이를 완전히 차단하면 수면 호르몬 합성이 떨어집니다.',
      p3: '건강한 체중 관리와 숙면을 함께 지키려면 저녁을 완전히 굶기보다 취침 3~4시간 전에 두부·생선·달걀 같은 가벼운 단백질과 소량의 현미·고구마·채소를 균형 있게 드시는 것이 훨씬 바람직합니다.',
      p4: '다이어트 후 무너진 수면 리듬과 자율신경 과각성이 쉽게 돌아오지 않는다면 해아림한의원에서 대사와 수면 균형을 함께 회복하는 맞춤 상담을 받아보시기 바랍니다.'
    },
    {
      id: 'ins-auto-faq-17', category: '재발 방지', image: '/images/faq/faq_18_recovery.svg',
      title: '불면증 치료로 잘 자게 되었는데, 나중에 스트레스 받으면 다시 재발하지 않을까요?',
      summary: '일시적 스트레스로 하루 이틀 설쳐도 보상 행동(낮잠·일찍 눕기)을 피하고 평소 기상 리듬을 유지하면 만성 재발 없이 빠르게 복원됩니다.',
      p1: '수개월간 고생하던 불면증이 치료 후 몰라보게 좋아져 푹 자게 된 뒤에도, 중요한 일이 생겨 하루 정도 잠을 설치면 "다시 예전으로 돌아가는 건 아닐까" 불안해하시는 분들이 많습니다.',
      p2: '원래 건강한 사람도 큰 스트레스나 환경 변화가 있으면 가끔 하루 이틀 잠을 설칠 수 있습니다. 중요한 것은 그다음 날의 대응입니다. 불안한 마음에 낮잠을 2시간 자거나 밤 9시에 일찍 누워버리면 불면 회로가 다시 켜지지만, "오늘 조금 피곤해도 내일 밤에 더 깊게 자겠지"라며 평소 기상·취침 시각을 그대로 지키면 1~2일 안에 저절로 정상 수면으로 돌아옵니다.',
      p3: '치료 과정을 통해 뇌와 자율신경의 회복탄력성 자체가 높아져 있기 때문에, 과거처럼 작은 자극에 무너지지 않고 스스로 균형을 되찾는 힘이 훨씬 단단해집니다.',
      p4: '해아림한의원에서는 호전 이후에도 계절 변화나 큰 일정 전후에 실천할 수 있는 개인별 수면 유지 수칙을 함께 정리해 드려 평생 건강한 수면 습관을 지키도록 돕습니다.'
    },
    {
      id: 'ins-auto-faq-18', category: '초진 안내', image: '/images/faq/faq_1_exam.svg',
      title: '불면증으로 한의원 첫 내원 시 어떤 준비를 해 가면 진료에 도움이 되나요?',
      summary: '최근 1주일 수면 패턴 메모와 현재 복용 중인 수면제·내과 약 처방전, 최근 건강검진 결과지를 지참하시면 더욱 정밀한 맞춤 진단이 가능합니다.',
      p1: '불면증으로 한의원 진료를 처음 예약하신 분들께서 "첫날에 어떤 검사를 받는지, 미리 챙겨가야 할 것이 있는지" 자주 문의해 주십니다.',
      p2: '초진 시에는 최근 1주일간의 대략적인 취침 시각, 잠드는 데 걸린 시간, 새벽에 깬 횟수, 기상 시각을 스마트폰 메모장에 간단히 적어 오시면 불면 유형(입면장애·수면유지장애·조기각성)을 한눈에 파악하는 데 큰 도움이 됩니다.',
      p3: '또한 현재 복용 중인 정신과 수면제·항불안제나 갑상선·혈압·당뇨약 처방전(또는 약봉투 사진)을 지참해 주시면 안전하고 정밀한 병용 및 감약 계획을 세울 수 있습니다. 검사 정확도를 위해 내원 2~3시간 전에는 커피나 에너지음료 같은 카페인 섭취를 가급적 피해 오시는 것이 좋습니다.',
      p4: '해아림한의원은 전국 16개 네트워크 지점에서 표준화된 HRV 자율신경검사·뇌기능 검사·전문의 1:1 심층 상담을 통해 환자분께 가장 알맞은 불면증 회복 로드맵을 제시해 드립니다.'
    }
  ];

  window.autoFaqContentPool = baseFaqSpecs.map(function(spec) {
    return {
      id: spec.id,
      category: spec.category,
      image: spec.image,
      title: spec.title,
      summary: spec.summary,
      content: ensureAeoGeoDirectAnswerFaq(buildPoolFaqContent(spec.p1, spec.p2, spec.p3, spec.p4), spec.title, spec.summary, spec.category)
    };
  });

  // ──────────────────────────────────────────────────────────
  // 2. 불면증 무한 동적 FAQ 확장 생성기 (풀 소진 시에도 영구 비중복 발행)
  // ──────────────────────────────────────────────────────────
  var dynamicFaqTopics = [
    {
      id: 'ins-dyn-faq-1', category: '수면 습관', image: '/images/faq/faq_5_sleep.svg',
      title: '잠들기 전 따뜻한 우유나 바나나를 먹으면 정말 입면 속도가 빨라지나요?',
      summary: '트립토판과 칼슘이 함유된 소량의 따뜻한 우유·바나나는 심리적 안정과 세로토닌 원료 공급에 보조적 도움을 줍니다.'
    },
    {
      id: 'ins-dyn-faq-2', category: '야간 호흡', image: '/images/faq/faq_4_vagus.svg',
      title: '입을 벌리고 자는 구강호흡이 아침 입 마름과 얕은 잠을 유발하는 이유는 무엇인가요?',
      summary: '구강호흡은 기도 건조와 혀뿌리 처짐을 유발해 코골이 및 미세 각성을 높이므로 비강 호흡 회복과 습도 관리가 중요합니다.'
    },
    {
      id: 'ins-dyn-faq-3', category: '직장인 불면', image: '/images/faq/faq_7_brainfog.svg',
      title: '퇴근 후 집에서도 업무 메신저 알림을 확인하면 왜 밤잠이 얕아지나요?',
      summary: '야간 업무 자극은 뇌의 경계 회로와 교감신경을 재점화하여 멜라토닌 분비와 깊은 서파 수면 진입을 방해합니다.'
    },
    {
      id: 'ins-dyn-faq-4', category: '주말 수면', image: '/images/faq/faq_20_morning.svg',
      title: '평일 수면 부족을 주말 낮잠으로 보충할 때 안전한 시간 기준은 무엇인가요?',
      summary: '주말 보충 수면은 기상 시각 차이를 1시간 이내로 두고 오후 2시 이전 20분 이내 짧은 낮잠으로 제한해야 생체시계가 유지됩니다.'
    },
    {
      id: 'ins-dyn-faq-5', category: '한방 치료', image: '/images/faq/faq_8_tapering.svg',
      title: '불면증 한약을 복용하는 동안 커피나 술은 어느 정도까지 줄여야 효과가 좋나요?',
      summary: '교감신경 자극과 반동 각성을 막기 위해 치료 기간 중 오후 카페인과 취침 전 음주를 중단하면 수면 회복 속도가 크게 높아집니다.'
    },
    {
      id: 'ins-dyn-faq-6', category: '노년기 수면', image: '/images/faq/faq_24_bladder.svg',
      title: '어르신이 초저녁 8시부터 소파에서 조는 습관이 새벽 3시 각성으로 이어지는 이유는?',
      summary: '초저녁 선잠이 야간 수면 압력을 미리 소진시키고 생체시계를 앞당겨 새벽 조기각성을 고착시키기 때문입니다.'
    }
  ];

  function ensureDynamicFaqBatch(force) {
    if (!window.autoFaqContentPool) window.autoFaqContentPool = [];
    dynamicFaqTopics.forEach(function(t) {
      if (!window.autoFaqContentPool.some(function(p) { return p.id === t.id || normalizeQuestionTitle(p.title) === normalizeQuestionTitle(t.title); })) {
        var body = buildPoolFaqContent(
          t.title + '에 대해 진료실에서 많은 환자분들이 고민을 나누어 주십니다. ' + t.summary,
          '인간의 수면은 낮 동안 축적된 아데노신 수면 압력과 시상하부 생체시계, 그리고 교감신경에서 부교감신경으로의 부드러운 전환이 맞물릴 때 깊고 안정적으로 유지됩니다. 생활 속 작은 습관이나 누적된 긴장이 이 균형을 흔들면 잠드는 시간이 길어지거나 새벽 미세 각성이 반복되기 쉽습니다.',
          '우선 기상 시각을 매일 일정하게 고정하고, 오전 중 15~30분 자연광을 쬐며, 취침 1시간 전 스마트폰 빛과 자극을 줄이는 기본 수면 위생을 2~3주간 꾸준히 실천해 보시는 것이 중요합니다. 억지로 잠을 청하기보다 호흡을 길게 내쉬며 몸의 긴장을 내려놓는 태도가 도움이 됩니다.',
          '생활 관리만으로도 수면 불편이 2~3주 이상 이어진다면 해아림한의원에서 HRV 자율신경검사와 뇌파 정밀 검사를 통해 정확한 원인을 확인하고, 체질 맞춤 한약과 침구·두개천골요법으로 자연스러운 숙면 리듬을 회복해 보시기 바랍니다.'
        );
        window.autoFaqContentPool.push({
          id: t.id,
          category: t.category,
          image: t.image,
          title: t.title,
          summary: t.summary,
          content: ensureAeoGeoDirectAnswerFaq(body, t.title, t.summary, t.category)
        });
      }
    });
  }

  function isFaqPoolBlacklisted(item) {
    if (!item) return false;
    try {
      var delIds = JSON.parse(localStorage.getItem('healim_insomnia_deleted_faq') || '[]');
      var delPools = JSON.parse(localStorage.getItem('healim_insomnia_deleted_pool_faq') || '[]');
      if (item.id && (delIds.indexOf(String(item.id)) !== -1 || delPools.indexOf(String(item.id)) !== -1)) return true;
    } catch(e) {}
    return false;
  }

  function getExistingFaqTitles() {
    var titles = new Set();
    try {
      [BOARD_KEY, VAULT_KEY, CUSTOM_KEY].forEach(function(k) {
        var raw = localStorage.getItem(k);
        if (raw) {
          (JSON.parse(raw) || []).forEach(function(it) {
            if (it && it.title) titles.add(normalizeQuestionTitle(it.title));
          });
        }
      });
      var fallback = window.defaultFaqData || window.defaultFaqList;
      if (Array.isArray(fallback)) {
        fallback.forEach(function(it) { if (it && it.title) titles.add(normalizeQuestionTitle(it.title)); });
      }
    } catch(e) {}
    return titles;
  }

  function getAutoFaqState() {
    try {
      var raw = localStorage.getItem(STATE_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && typeof s === 'object') return s;
      }
    } catch(e) {}
    var initial = {
      lastPublishedTime: 0,
      nextScheduledTime: getNextDeterministicFaqSchedule(Date.now()),
      poolIndex: 0
    };
    try { localStorage.setItem(STATE_KEY, JSON.stringify(initial)); } catch(e) {}
    return initial;
  }

  function calculateNextScheduleTime(fromDate) {
    var base = fromDate ? new Date(fromDate) : new Date();
    var days = Math.random() < 0.5 ? 2 : 3; // 매주 2~3회 (2~3일 간격)
    var next = new Date(base.getTime() + days * 24 * 3600 * 1000);
    next.setHours(8 + Math.floor(Math.random() * 3), Math.floor(Math.random() * 60), Math.floor(Math.random() * 60), 0);
    return next;
  }

  function formatScheduleTime(ts) {
    if (!ts) return '미정';
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '미정';
    return d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0') + ' ' +
      String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  // ──────────────────────────────────────────────────────────
  // 3. 결정론적 예약 자동발행 엔진 (2026-12-06 이후, 주 2~3회 오전 8~11시 KST)
  // ──────────────────────────────────────────────────────────
  var DETERMINISTIC_FAQ_EPOCH = Date.parse('2026-12-06T00:00:00+09:00');
  var DETERMINISTIC_FAQ_SEED = 2026120611;

  function faqMulberry32(seed) {
    var a = seed >>> 0;
    return function() {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function formatKstDateOnlyFaq(ts) {
    var d = new Date(ts + 9 * 3600 * 1000);
    return d.getUTCFullYear() + '.' + String(d.getUTCMonth() + 1).padStart(2, '0') + '.' + String(d.getUTCDate()).padStart(2, '0');
  }

  function buildDeterministicFaqSlots(nowMs) {
    var targetNow = typeof nowMs === 'number' ? nowMs : Date.now();
    var prng = faqMulberry32(DETERMINISTIC_FAQ_SEED);
    var slots = [];
    var curDayBase = DETERMINISTIC_FAQ_EPOCH;
    for (var i = 0; i < 120; i++) {
      var dayOffset = prng() < 0.5 ? 2 : 3; // 매주 2~3회
      curDayBase += dayOffset * 24 * 3600 * 1000;
      var hour = 8 + Math.floor(prng() * 3); // 오전 8~11시
      var minute = Math.floor(prng() * 60);
      var second = Math.floor(prng() * 60);
      var views = 145 + Math.floor(prng() * 95);
      var slotTs = curDayBase + (hour * 3600 + minute * 60 + second) * 1000;
      slots.push({ index: i + 1, timestamp: slotTs, views: views });
      if (slotTs > targetNow) break;
    }
    return slots;
  }

  function getNextDeterministicFaqSchedule(nowMs) {
    var targetNow = typeof nowMs === 'number' ? nowMs : Date.now();
    var slots = buildDeterministicFaqSlots(targetNow);
    for (var i = 0; i < slots.length; i++) {
      if (slots[i].timestamp > targetNow) return slots[i].timestamp;
    }
    return targetNow + 2 * 24 * 3600 * 1000;
  }

  function getDeterministicScheduledFaqs(baseItems, nowMs) {
    var targetNow = typeof nowMs === 'number' ? nowMs : Date.now();
    var slots = buildDeterministicFaqSlots(targetNow);
    var dueSlots = slots.filter(function(s) { return s.timestamp <= targetNow; });
    if (dueSlots.length === 0) return [];

    ensureDynamicFaqBatch(true);
    var existingNorms = new Set();
    if (Array.isArray(baseItems)) {
      baseItems.forEach(function(it) { if (it && it.title) existingNorms.add(normalizeQuestionTitle(it.title)); });
    }
    var candidates = [];
    for (var p = 0; p < window.autoFaqContentPool.length; p++) {
      var item = window.autoFaqContentPool[p];
      if (!item || !item.title) continue;
      var norm = normalizeQuestionTitle(item.title);
      if (!existingNorms.has(norm) && !isFaqPoolBlacklisted(item)) {
        existingNorms.add(norm);
        candidates.push(item);
      }
    }

    var scheduledPosts = [];
    for (var sIdx = 0; sIdx < dueSlots.length && sIdx < candidates.length; sIdx++) {
      var slot = dueSlots[sIdx];
      var poolItem = candidates[sIdx];
      var faqTitle = sanitizeMedicalCompliance(poolItem.title);
      var faqContent = ensureAeoGeoDirectAnswerFaq(sanitizeMedicalCompliance(poolItem.content), faqTitle, poolItem.summary, poolItem.category);
      scheduledPosts.push({
        id: 'faq-sched-' + slot.index + '-' + slot.timestamp,
        poolId: poolItem.id,
        category: poolItem.category || '불면증FAQ',
        author: '해아림한의원',
        date: formatKstDateOnlyFaq(slot.timestamp),
        views: slot.views,
        title: faqTitle,
        image: getSafeFaqImage(poolItem.image || poolItem.id),
        summary: poolItem.summary || faqTitle,
        content: faqContent,
        isScheduledDeterministic: true,
        isAutoPublished: true,
        createdAt: slot.timestamp,
        updatedAt: slot.timestamp
      });
    }
    return scheduledPosts;
  }

  function updateAutoFaqStatusUI(state) {
    if (typeof document === 'undefined') return;
    var el = document.getElementById('autoFaqNextScheduleText');
    if (el) {
      var ts = (state && state.nextScheduledTime) ? state.nextScheduledTime : getNextDeterministicFaqSchedule(Date.now());
      el.textContent = '다음 발행: ' + formatScheduleTime(ts);
    }
  }

  function checkAndRunAutoFaqPublish(forceImmediate) {
    if (!forceImmediate) {
      updateAutoFaqStatusUI({ nextScheduledTime: getNextDeterministicFaqSchedule(Date.now()) });
      return null;
    }

    ensureDynamicFaqBatch(true);
    var state = getAutoFaqState();
    var existingTitles = getExistingFaqTitles();
    var chosen = null;
    var pool = window.autoFaqContentPool || [];
    for (var i = 0; i < pool.length; i++) {
      var idx = ((state.poolIndex || 0) + i) % pool.length;
      var cand = pool[idx];
      if (cand && cand.title && !existingTitles.has(normalizeQuestionTitle(cand.title)) && !isFaqPoolBlacklisted(cand)) {
        chosen = cand;
        state.poolIndex = (idx + 1) % pool.length;
        break;
      }
    }
    if (!chosen) {
      alert('현재 모든 불면증 FAQ 풀이 발행되었습니다.');
      return null;
    }

    var now = Date.now();
    var cleanTitle = sanitizeMedicalCompliance(chosen.title);
    var cleanContent = ensureAeoGeoDirectAnswerFaq(sanitizeMedicalCompliance(chosen.content), cleanTitle, chosen.summary, chosen.category);
    var newPost = {
      id: 'faq-auto-' + now,
      poolId: chosen.id,
      category: chosen.category || '불면증FAQ',
      author: '해아림한의원',
      date: formatKstDateOnlyFaq(now),
      views: 150 + Math.floor(Math.random() * 60),
      image: getSafeFaqImage(chosen.image || chosen.id),
      title: cleanTitle,
      summary: chosen.summary || cleanTitle,
      content: cleanContent,
      isCustom: true,
      isManualInstantPublish: true,
      isAutoPublished: true,
      createdAt: now,
      updatedAt: now
    };

    try {
      var list = JSON.parse(localStorage.getItem(BOARD_KEY) || '[]') || [];
      if (list.length === 0 && Array.isArray(window.defaultFaqData)) list = window.defaultFaqData.slice();
      list.unshift(newPost);
      localStorage.setItem(BOARD_KEY, JSON.stringify(list));
      localStorage.setItem(VAULT_KEY, JSON.stringify(list));

      var cList = JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]') || [];
      cList.unshift(newPost);
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(cList));

      if (window.HealimCloudDB && typeof window.HealimCloudDB.savePost === 'function') {
        window.HealimCloudDB.savePost('faq', newPost);
      }
      if (window.HealimPermanentDB && typeof window.HealimPermanentDB.saveVault === 'function') {
        window.HealimPermanentDB.saveVault('faq', list);
      }
    } catch(e) {}

    state.lastPublishedTime = now;
    state.nextScheduledTime = calculateNextScheduleTime(new Date(now)).getTime();
    try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch(e) {}
    updateAutoFaqStatusUI(state);

    try {
      window.dispatchEvent(new CustomEvent('healim-community-updated', { detail: { boardType: 'faq', action: 'auto-publish', post: newPost } }));
      if (typeof window.broadcastHealimCommunityUpdate === 'function') window.broadcastHealimCommunityUpdate('faq', 'auto-publish');
    } catch(e) {}

    return newPost;
  }

  window.checkAndRunAutoFaqPublish = checkAndRunAutoFaqPublish;
  window.getDeterministicScheduledFaqs = getDeterministicScheduledFaqs;
  window.getNextDeterministicFaqSchedule = getNextDeterministicFaqSchedule;
  window.normalizeQuestionTitle = normalizeQuestionTitle;
  window.isFaqPoolBlacklisted = isFaqPoolBlacklisted;
  window.ensureDynamicFaqBatch = ensureDynamicFaqBatch;
  window.getAutoFaqState = getAutoFaqState;
  window.calculateNextScheduleTime = calculateNextScheduleTime;
  window.formatScheduleTime = formatScheduleTime;
  window.sanitizeStoredFaqImages = function() {};

  window.triggerAutoFaqPublishManual = function() {
    var isHealimAdmin = false;
    if (typeof window.isHealimSuperAdmin === 'function') isHealimAdmin = window.isHealimSuperAdmin();
    if (!isHealimAdmin) {
      try {
        var u = JSON.parse(localStorage.getItem('healim_auth_user') || 'null');
        if (u && (u.uid === 'healim0071' || u.id === 'healim0071' || u.grade === 'superadmin' || u.role === 'superadmin')) isHealimAdmin = true;
      } catch(e) {}
    }
    if (!isHealimAdmin) {
      alert('관리자(healim0071)로 로그인한 경우에만 수동 즉시 발행이 가능합니다.');
      return;
    }
    var published = checkAndRunAutoFaqPublish(true);
    if (published) {
      if (typeof window.renderFaqList === 'function') { try { window.renderFaqList(); } catch(e) {} }
      if (typeof window.syncBottomCommunity === 'function') { try { window.syncBottomCommunity(); } catch(e) {} }
      setTimeout(function() {
        alert('⚡ [불면증 FAQ 신규 글 즉시 발행 완료]\n\n제목: ' + published.title + '\n발행일자: ' + published.date + '\n\n기존 글과 중복되지 않는 불면증 FAQ가 목록 최상단에 반영되었습니다.');
      }, 60);
    }
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() { checkAndRunAutoFaqPublish(false); });
    } else {
      checkAndRunAutoFaqPublish(false);
    }
  }
})();
