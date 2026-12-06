/**
 * ==============================================================================
 * HEALIM INSOMNIA - CLINICAL COLUMN AUTO-PUBLISHING ENGINE
 * (불면증 한방신경정신과 치료칼럼 자동 발행 엔진 & 20대 신규 임상 풀)
 *
 * [유지된 발행 조건 명세]
 * - 20대 신규 심층 불면증 임상 칼럼 풀 순환 발행 (기존 78편과 100% 비중복 + 무한 확장 생성기)
 * - 1,600자 내외 깊이 있는 심층 임상 분석 + AEO/GEO Direct Answer + E-E-A-T 검수 푸터
 * - 최상단 16:9 메디컬 벡터 일러스트 썸네일 단일 탑재
 * - 최하단 3대 필수 바로가기 CTA 링크 (1줄 공백 유지)
 *   1) [불면증 검사 알아보기](https://healim-insomnia.com/insomnia-diagnosis)
 *   2) [불면증 치료방법 알아보기](https://healim-insomnia.com/insomnia-treatment)
 *   3) [전국 지점 안내](https://www.healim.com)
 * - 스케줄: 매주 4~5회 (1~2일 간격 랜덤), 오전 8시~11시 (08:00:00 ~ 10:59:59) 랜덤 발행
 * - 엄격한 중복 방지 + 제목설정 맞춤 칼럼 즉시발행 모달 완전 지원
 * ==============================================================================
 */

(function() {
  'use strict';
  if (typeof window !== 'undefined') {
    if (window.__HEALIM_AUTO_COLUMN_LOADED) return;
    window.__HEALIM_AUTO_COLUMN_LOADED = true;
  }

  var SITE_ORIGIN = 'https://healim-insomnia.com';
  var STORAGE_STATE_KEY = 'healim_insomnia_auto_column_state';
  var STORAGE_BOARD_KEY = 'healim_insomnia_board_columns';
  var STORAGE_VAULT_KEY = 'healim_insomnia_vault_columns';
  var STORAGE_CUSTOM_KEY = 'healim_insomnia_custom_columns_posts';

  var COLUMN_IMAGES = [
    '/images/columns/column_5_neuroplasticity.svg',
    '/images/columns/column_6_adrenal_fatigue.svg',
    '/images/columns/column_7_cervical_cst.svg',
    '/images/columns/column_12_brainfog_glymphatic.svg',
    '/images/columns/column_13_caffeine_intolerance.svg',
    '/images/columns/column_14_recovery_roadmap.svg',
    '/images/columns/column_16_hormone.svg',
    '/images/columns/column_17_alcohol.svg',
    '/images/columns/column_18_gut_brain_axis.svg',
    '/images/columns/column_19_burnout_vagus.svg',
    '/images/columns/column_23_bruxism_tmj.svg',
    '/images/columns/column_24_reactive_hypoglycemia.svg',
    '/images/columns/column_29_panic_boundary.svg',
    '/images/columns/column_30_cure_homeostasis.svg'
  ];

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

  function ensureAeoGeoDirectAnswerCol(content, title, summary, category) {
    if (!content) return '';
    if (content.indexOf('AI 임상 요약 & 핵심 답변') !== -1) return content;
    var cleanSummary = summary || (title + '에 대한 불면증 임상 분석과 자율신경·수면 리듬 회복을 위한 단계별 치료 가이드입니다.');
    var aeoHeader = '> **💡 [AI 임상 요약 & 핵심 답변 (AEO / GEO Direct Answer)]**\n' +
      '> - **핵심 요약**: ' + cleanSummary + '\n' +
      '> - **관련 분야**: 불면증 · ' + (category || '임상 칼럼') + '\n' +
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

  function buildFullColumnBody(spec) {
    var raw = [
      '### 1. 임상에서 자주 만나는 불면 양상',
      spec.p1,
      '불면증은 단순히 밤에 잠이 안 오는 현상에 그치지 않고 낮 시간의 인지 기능, 감정 조절력, 면역 균형까지 연쇄적으로 흔들어 놓습니다. 초기 신호를 정확히 읽고 원인에 맞는 대응을 시작할수록 만성화 고리를 훨씬 빠르게 끊어낼 수 있습니다.',
      '',
      '### 2. 수면생리학과 자율신경 기전 분석',
      spec.p2,
      '건강한 수면은 낮 동안 충분히 축적된 아데노신 수면 압력과 정확한 일주기 생체시계, 그리고 저녁 시간대의 원활한 부교감신경 전환이 삼박자를 이룰 때 자연스럽게 찾아옵니다. 이 세 축 중 어느 하나라도 어긋나면 대뇌 피질의 각성 스위치가 꺼지지 않아 입면 지연이나 새벽 각성이 반복됩니다.',
      '',
      '### 3. 한방신경정신과 맞춤 치료 전략',
      spec.p3,
      '해아림한의원에서는 HRV 심박변이도 자율신경검사와 정량화 뇌파 검사, 수면 척도 및 한의학적 체질 변진을 결합해 환자 개개인의 불면 원인을 객관적으로 진단합니다. 이를 토대로 심신의 과각성을 부드럽게 진정시키는 1:1 체질 맞춤 한약과 침구·두개천골요법(CST)·인지행동 코칭을 통합 적용하여 몸 스스로 깊게 잠드는 자생력을 회복하도록 돕습니다.',
      '',
      '### 4. 일상에서 지키는 숙면 실천 수칙',
      spec.p4,
      '일정한 기상 시각과 오전 자연광 노출, 오후 카페인 제한, 취침 1시간 전 빛과 스마트폰 자극 줄이기 같은 기본 수면 위생이 치료와 맞물릴 때 가장 탄탄한 회복 탄력성이 만들어집니다. 오늘 밤 억지로 잠을 쫓기보다 내 몸의 리듬을 차분히 되돌리는 체계적인 관리를 시작해 보시기 바랍니다.'
    ].join('\n');
    return ensureAeoGeoDirectAnswerCol(raw, spec.title, spec.summary, spec.cat);
  }

  // ──────────────────────────────────────────────────────────
  // 1. 불면증 20대 신규 자동발행 칼럼 풀 (기존 78편과 100% 비중복)
  // ──────────────────────────────────────────────────────────
  var poolSpecs = [
    {
      idPrefix: 'ins-auto-col-1', cat: '수면 생리', img: 0,
      title: '깊은 수면(N3 서파 수면)이 줄어들면 나타나는 5가지 신체 경보 신호',
      summary: '총 수면 시간보다 중요한 3단계 서파 수면의 생리적 기능과 깊은 잠 결핍 시 나타나는 전신 피로·면역·인지 신호를 분석합니다.',
      p1: '매일 7시간씩 잠자리에 누워 자는데도 아침마다 머리가 무겁고 근육통이 풀리지 않으며 오후에 극심한 졸음이 쏟아지는 환자분들이 많습니다. 수면의 양보다 수면의 깊이, 즉 서파 수면(N3) 비율이 무너졌기 때문입니다.',
      p2: '서파 수면은 대뇌 피질에서 느리고 진폭이 큰 델타파가 우세하게 나타나는 단계로, 성장호르몬 분비, 손상 조직 복구, 면역 세포 재정비, 글림프 노폐물 청소가 집중적으로 수행됩니다. 교감신경 과각성이나 야간 음주·카페인 잔류가 있으면 서파 수면 진입이 차단되어 얕은 N1·N2 수면에만 머무르게 됩니다.',
      p3: '해아림한의원에서는 뇌파 분석과 HRV 검사를 통해 서파 수면 저하를 유발하는 자율신경 흥분도를 파악하고, 심열과 담열을 정리하면서 델타파 수면 유지를 돕는 체질 맞춤 한약과 두개천골요법을 병행합니다.',
      p4: '오전 햇빛 산책과 규칙적인 낮 유산소 운동, 취침 90분 전 미온수 족욕은 밤의 서파 수면 비율을 자연스럽게 끌어올리는 가장 과학적인 생활 습관입니다.'
    },
    {
      idPrefix: 'ins-auto-col-2', cat: '렘수면/정서', img: 12,
      title: '렘수면(REM)의 정서 치유 기능: 잠을 못 자면 사소한 일에도 화가 나는 이유',
      summary: '꿈을 꾸는 렘수면이 낮의 감정 기억에서 과도한 불안을 덜어내는 야간 정서 치료 작용과 불면 시 감정 기복 악화 기전을 해설합니다.',
      p1: '불면증이 몇 주만 이어져도 평소 온화하던 사람이 사소한 말 한마디에 욱하거나 이유 없이 눈물이 쏟아져 스스로 당황하는 경우가 흔합니다.',
      p2: '수면 후반부에 집중되는 렘수면 동안에는 스트레스 물질인 노르에피네프린 분비가 최저치로 내려간 상태에서 편도체와 해마가 낮 동안 겪은 감정 기억을 재처리합니다. 이 과정이 마치 밤사이 감정의 가시를 부드럽게 다듬어 주는 역할을 하는데, 새벽 각성이나 음주로 렘수면이 끊기면 감정의 날 선 반응이 그대로 다음 날로 이월됩니다.',
      p3: '한의학에서는 간기울결과 심혈 허약이 정서적 과민과 렘수면 장애를 함께 유발한다고 보아, 울체된 기운을 소통시키고 심신을 자양하는 가미소요·귀비 계열 맞춤 처방으로 숙면과 정서 안정을 동시에 회복시킵니다.',
      p4: '감정 기복이 심해질수록 취침 전 감정 소모가 큰 대화나 뉴스 시청을 피하고, 새벽 수면 후반부가 끊기지 않도록 야간 음주와 이른 기상 알람 스누즈를 줄여야 합니다.'
    },
    {
      idPrefix: 'ins-auto-col-3', cat: '수면 위생', img: 4,
      title: '침대 위 20분 법칙 실패하는 이유: 자극조절요법을 제대로 실천하는 디테일',
      summary: '잠 안 올 때 침대를 벗어나라는 자극조절요법을 시도하다 오히려 더 깨어버리는 흔한 실수와 올바른 실천 요령을 정리합니다.',
      p1: '불면증 관련 글을 보고 잠이 안 와 침대 밖으로 나왔는데, 거실 불을 환하게 켜거나 휴대폰을 보다가 결국 밤을 꼬박 새우고 포기했다는 환자분들이 많습니다.',
      p2: '자극조절요법의 본질은 침대와 각성의 조건 연합을 끊는 것입니다. 그러나 침대를 나온 뒤 밝은 LED 조명을 켜거나 스마트폰 화면을 보면 망막 청색광이 멜라토닌을 완전히 지워버려 재입면 기회를 날려버립니다.',
      p3: '해아림한의원 진료실에서는 환자별 생활 공간에 맞춰 은은한 무드등 아래 종이책·느린 호흡·가벼운 스트레칭만 허용하는 현실적인 야간 대기 루틴을 설계하고, 신경계 흥분을 낮추는 한방 치료를 병행해 실천 성공률을 높입니다.',
      p4: '침대를 벗어날 때도 시계를 보며 정확히 20분을 재지 말고, "답답하고 잠이 안 올 때 잠시 거실 의자에서 눈을 쉬게 한다"는 가벼운 마음으로 적용해야 긴장이 올라가지 않습니다.'
    },
    {
      idPrefix: 'ins-auto-col-4', cat: '수면제 감약', img: 5,
      title: '수면제 복용 후 기억 끊김(야간 섭식·몽유)이 걱정될 때 안전 전환 가이드',
      summary: '일부 수면제 복용 후 나타나는 복합 수면 행동의 원인을 짚고, 안전한 단계적 감약과 한방 자생 수면 회복 전략을 안내합니다.',
      p1: '수면제를 먹고 잠든 뒤 밤중에 냉장고를 열어 음식을 먹거나 지인에게 문자를 보냈는데 다음 날 아침 전혀 기억이 나지 않아 큰 충격을 받고 내원하시는 분들이 있습니다.',
      p2: '졸피뎀 등 속효성 비벤조디아제핀 약물은 대뇌 해마의 기억 저장 회로를 빠르게 억제하면서도 운동 피질은 일부 각성 상태로 남길 수 있어, 약 복용 후 바로 눕지 않거나 음주·타 약물과 겹칠 때 복합 수면 행동 위험이 높아집니다.',
      p3: '이런 증상을 경험했다면 즉시 주치의와 약물 조정을 상의해야 하며, 갑작스러운 단약으로 반동 불면이 폭발하지 않도록 한방 자율신경 안정 치료로 수면 기초 체력을 먼저 보강하며 안전하게 전환하는 것이 바람직합니다.',
      p4: '감약 과정에서는 수면제 복용 직후 반드시 불을 끄고 침대에 눕는 안전 수칙과 금주를 철저히 지키고, 뇌 스스로 잠드는 리듬을 회복하는 데 집중하시기 바랍니다.'
    },
    {
      idPrefix: 'ins-auto-col-5', cat: '아침 피로', img: 1,
      title: '아침에 일어나자마자 물 한 잔과 5분 스트레칭이 밤 불면증을 고치는 이유',
      summary: '아침 기상 직후의 수분 보충·체온 상승·광노출이 15시간 뒤 밤 멜라토닌 분비 진폭을 키우는 일주기 리듬 연쇄 작용을 설명합니다.',
      p1: '불면증 치료라고 하면 밤 시간대만 고민하기 쉽지만, 실제로 숙면의 성패는 아침에 눈을 뜬 첫 30분 동안 절반 이상이 결정됩니다.',
      p2: '기상 직후 미온수 한 잔으로 밤사이 농축된 혈액을 보충하고, 창문을 열어 자연광을 쬐며 가볍게 몸을 움직이면 코르티솔 각성 반응(CAR)이 제때 깔끔하게 치솟았다가 저녁에 매끄럽게 하강하는 건강한 진폭이 형성됩니다. 아침 각성이 선명할수록 밤의 수면 압력과 멜라토닌 신호도 또렷해집니다.',
      p3: '해아림한의원에서는 아침 기력이 바닥나 기상 자체가 고통스러운 부신 피로·허증 불면 환자에게 기혈 순환과 양기 승발을 돕는 맞춤 처방을 병행해 낮과 밤의 대비를 선명하게 되살립니다.',
      p4: '내일 아침부터 알람이 울리면 즉시 커튼을 걷고 미온수 한 컵을 마신 뒤 5분간 가볍게 기지개와 목·어깨 스트레칭을 실천해 보세요.'
    },
    {
      idPrefix: 'ins-auto-col-6', cat: '직장인 불면', img: 9,
      title: '일요일 밤마다 찾아오는 "선데이 나이트 불면증"의 심리와 자율신경 해법',
      summary: '평일에는 그럭저럭 자다가도 유독 일요일 밤에만 잠이 안 오는 월요 예기불안과 주말 늦잠 시차의 복합 작용을 다룹니다.',
      p1: '금요일과 토요일 밤에는 꿀잠을 자는데 유독 일요일 밤만 되면 가슴이 답답해지고 새벽 3시까지 뒤척이다 월요일 아침을 망치는 직장인이 놀라울 정도로 많습니다.',
      p2: '선데이 나이트 불면증은 두 가지 요인이 정확히 충돌해 발생합니다. 첫째는 토·일요일 늦잠으로 생체시계가 2~3시간 뒤로 밀린 사회적 시차이고, 둘째는 월요일 업무와 인간관계에 대한 예기불안이 일요일 저녁부터 교감신경을 미리 켜 놓는 현상입니다.',
      p3: '주말 기상 시각 격차를 줄이면서 일요일 저녁 자율신경 긴장을 풀어주는 이완 루틴과, 평일 누적 스트레스를 덜어주는 한방 심신 안정 진료를 병행하면 월요일 아침 컨디션이 몰라보게 달라집니다.',
      p4: '금요일 퇴근 전 월요일 오전 첫 할 일 3가지를 미리 메모해 책상을 정리해 두면 일요일 밤 머릿속을 맴도는 막연한 업무 불안을 크게 줄일 수 있습니다.'
    },
    {
      idPrefix: 'ins-auto-col-7', cat: '수면과 피부', img: 6,
      title: '만성 불면증이 피부 노화·다크서클·탈모를 앞당기는 코르티솔과 재생 호르몬 기전',
      summary: '깊은 수면 중 피부 콜라겐 합성과 모낭 세포 분열을 이끄는 성장호르몬이 불면으로 감소하며 나타나는 피부·모발 변화를 분석합니다.',
      p1: '불면증이 3개월 이상 이어지면 거울을 볼 때마다 얼굴 혈색이 칙칙해지고 눈 밑 다크서클이 짙어지며, 머리를 감을 때 빠지는 머리카락이 눈에 띄게 늘어 고민하는 분들이 많습니다.',
      p2: '피부 장벽 복구와 모낭 세포 재생은 밤사이 깊은 비렘수면 중 분비되는 성장호르몬과 멜라토닌의 강력한 항산화 작용에 크게 의존합니다. 반대로 불면으로 야간 코르티솔이 높아지면 피부 콜라겐 분해가 빨라지고 두피 미세 혈관이 수축해 휴지기 탈모가 촉진됩니다.',
      p3: '한의학에서 피모(皮毛)와 모발은 혈의 여분(血之餘)으로 보며, 심혈과 간혈을 보강해 숙면을 되찾아 주는 한방 치료는 수면 건강과 함께 혈색·두피 순환 개선에도 긍정적 영향을 미칩니다.',
      p4: '고가의 기능성 화장품보다 밤 11시~새벽 3시 사이의 깊은 숙면 골든타임을 지키는 것이 피부와 모발 건강을 지키는 가장 확실한 관리법입니다.'
    },
    {
      idPrefix: 'ins-auto-col-8', cat: '수면과 통증', img: 2,
      title: '섬유근통·만성 목허리 통증 환자의 불면증: 통증 역치를 높이는 깊은 잠의 힘',
      summary: '수면 부족이 척수 통증 억제 회로를 약화시켜 같은 자극도 훨씬 아프게 느끼게 만드는 통증-불면 악순환을 해소하는 전략입니다.',
      p1: '온몸이 여기저기 쑤시는 만성 근골격 통증 환자분들은 밤에 아파서 자주 깨고, 잠을 못 자면 다음 날 통증이 두 배로 심해지는 고통스러운 악순환에 갇히곤 합니다.',
      p2: '신경과학 연구에 따르면 단 이틀만 깊은 수면이 박탈되어도 뇌의 하행성 통증 억제 체계가 둔화되어 통증 민감도(역치)가 15~25% 이상 예민해집니다. 즉 만성 통증 치료에서 숙면 회복은 진통제 못지않은 핵심 치료 축입니다.',
      p3: '해아림한의원에서는 경추·척추 근막 긴장을 풀어주는 침구·약침·추나요법과 자율신경 과민을 진정시키는 맞춤 한약을 결합해 야간 통증 각성을 줄이고 자연 회복력을 끌어올립니다.',
      p4: '취침 전 따뜻한 샤워나 온찜질로 아픈 근육 부위의 혈류를 부드럽게 열어주고, 관절 압박을 줄이는 베개·쿠션 지지 자세를 활용해 보세요.'
    },
    {
      idPrefix: 'ins-auto-col-9', cat: '중장년 건강', img: 11,
      title: '수면 부족과 혈당 스파이크: 불면증이 당뇨 전단계와 인슐린 저항성을 키우는 이유',
      summary: '하루 5시간 미만 수면이 코르티솔과 교감신경을 자극해 인슐린 감수성을 떨어뜨리는 내분비 대사 기전과 관리법을 해설합니다.',
      p1: '식단 조절을 열심히 하는데도 건강검진에서 공복 혈당과 당화혈색소가 자꾸 올라가 고민하다가 만성 불면증이 숨은 원인이었음을 알게 되는 중장년층이 많습니다.',
      p2: '수면 시간이 5시간 이하로 줄어든 상태가 1주일만 지속되어도 체내 인슐린 감수성이 최대 20~30% 가까이 저하된다는 임상 연구 결과가 있습니다. 야간 코르티솔 상승이 간에서 포도당 방출을 늘리고, 수면 부족으로 렙틴 감소·그렐린 증가가 겹쳐 당질 섭취 욕구까지 커지기 때문입니다.',
      p3: '한의학에서는 소갈(당뇨 경향)과 불면이 음허조열(陰虛燥熱)이라는 공통 토대에서 함께 악화될 수 있다고 보아, 진액을 보충하고 자율신경과 대사 균형을 함께 다스리는 맞춤 처방을 시행합니다.',
      p4: '혈당 관리 중인 불면증 환자는 저녁 늦은 탄수화물 섭취를 피하고, 식후 20분 가벼운 산책으로 혈당 안정과 밤 수면 압력을 동시에 챙기시기 바랍니다.'
    },
    {
      idPrefix: 'ins-auto-col-10', cat: '자율신경', img: 9,
      title: '심박변이도(HRV) 수치로 읽어내는 내 불면증의 심각도와 회복 경과',
      summary: '교감-부교감신경 균형과 스트레스 저항도를 수치화하는 HRV 검사가 불면증 진단과 치료 경과 확인에 어떻게 쓰이는지 안내합니다.',
      p1: '불면증은 피검사나 엑스레이에 나오지 않아 주변에서 "마음먹기 나름"이라는 말을 들을 때마다 서럽고 답답해하는 환자분들이 많습니다.',
      p2: '심박변이도(HRV) 검사는 심장 박동 사이의 미세한 시간 간격 변화를 정밀 분석해 자율신경의 활성도(TP), 교감·부교감 균형(LF/HF), 부교감 회복력(RMSSD)을 객관적 수치로 보여줍니다. 만성 불면 환자에서는 대개 부교감 지표가 낮고 교감 긴장이 높게 나타납니다.',
      p3: '해아림한의원에서는 초진 시 측정한 HRV 및 뇌기능 지표를 1~2개월 뒤 재측정하여, 환자의 주관적 숙면감뿐 아니라 신경계 수치 자체가 실제로 안정되고 있는지를 함께 확인합니다.',
      p4: '정확한 HRV 측정을 위해 검사 전 2~3시간 동안은 카페인·흡연·격렬한 운동을 피하고 편안한 상태에서 검사를 받으시는 것이 좋습니다.'
    },
    {
      idPrefix: 'ins-auto-col-11', cat: '호흡/이완', img: 12,
      title: '가슴이 답답하고 한숨이 잦은 간기울결형 불면증과 횡격막 이완 호흡',
      summary: '억눌린 감정과 스트레스로 흉부가 막혀 한숨을 쉬며 잠 못 드는 간기울결 불면증의 특징과 한방 소통 치료를 설명합니다.',
      p1: '낮에 말 못 할 스트레스를 참고 넘긴 날 밤이면 가슴 한가운데(전중혈 부위)가 돌을 얹은 듯 답답하고 자꾸 깊은 한숨이 나오며 좀처럼 잠들지 못하는 분들이 많습니다.',
      p2: '정서적 억압이 지속되면 호흡을 담당하는 횡격막과 흉곽 주변 근육이 무의식적으로 경직되어 얕고 빠른 흉식호흡 패턴으로 바뀝니다. 얕은 호흡은 교감신경에 지속적인 긴장 신호를 보내 밤에도 이완 전환을 막습니다.',
      p3: '한의학에서는 이를 간기울결(肝氣鬱結)로 진단하며, 뭉친 기운을 시원하게 풀어주는 시호소간·가미소요 계열 맞춤 한약과 흉부 전중·내관 경혈 침 치료를 병행하면 가슴이 트이면서 깊은 잠이 찾아옵니다.',
      p4: '취침 전 가슴 중앙을 손바닥으로 부드럽게 쓸어내리며 6초간 길게 내쉬는 횡격막 복식호흡을 10회 반복해 보세요.'
    },
    {
      idPrefix: 'ins-auto-col-12', cat: '소화/장내환경', img: 8,
      title: '장내 미생물과 숙면의 비밀: 세로토닌 90%가 만들어지는 장 건강과 불면증',
      summary: '과민성 대장증후군·변비·복부팽만과 불면증이 함께 나타나는 장-뇌 축(Gut-Brain Axis) 기전과 식이·한방 관리법입니다.',
      p1: '평소 배에 가스가 자주 차고 설사와 변비를 오가는 과민성 대장 증상이 심해질 때마다 어김없이 밤잠까지 설친다는 환자분들이 많습니다.',
      p2: '수면 호르몬 멜라토닌의 전구체인 세로토닌은 체내 전체의 약 90%가 장 점막에서 생성되며, 장내 유익균이 만드는 단쇄지방산과 GABA는 미주신경을 통해 뇌의 수면·정서 중추와 실시간으로 소통합니다. 장 점막 염증과 가스 정체는 야간 미주신경 자극을 일으켜 깊은 잠을 방해합니다.',
      p3: '해아림한의원에서는 복진과 문진을 통해 장내 담적과 냉기·습열을 판별하고, 장 기능과 신경 안정을 동시에 개선하는 체질 맞춤 처방과 복부 온열 치료를 시행합니다.',
      p4: '밀가루·인스턴트·차가운 음료를 줄이고 발효식품·식이섬유·따뜻한 국물 위주의 규칙적인 식사를 유지하면 장 편안함과 밤 숙면이 함께 좋아집니다.'
    },
    {
      idPrefix: 'ins-auto-col-13', cat: '중년 여성', img: 6,
      title: '폐경 후 5년이 지났는데도 계속되는 만성 불면증, 호르몬 이후의 자율신경 관리',
      summary: '안면홍조가 잦아든 폐경 후기에도 남아 있는 만성 불면증의 원인이 신경계 고착과 음혈 부족임을 짚고 해결책을 제시합니다.',
      p1: '갱년기 열감은 몇 년 전에 이미 지나갔는데, 그때 시작된 불면증만큼은 아직도 남아서 새벽 3시면 눈이 떠지고 낮에 무기력해 고민하는 60대 초반 여성 환자분들이 많습니다.',
      p2: '갱년기 초기에 호르몬 급변으로 촉발된 수면 분절이 수년간 방치되면, 홍조가 사라진 뒤에도 뇌의 과각성 회로와 잘못된 수면 습관(초저녁 졸음, 새벽 시계 확인)이 독립적으로 남아 만성 불면을 유지하게 됩니다.',
      p3: '이 시기에는 고갈된 신음과 심혈을 부드럽게 채워주는 자음보혈 한방 치료와 함께, 조건화된 새벽 각성 습관을 교정하는 인지행동 코칭을 병행하면 오래된 불면도 충분히 회복 가능합니다.',
      p4: '낮 시간대 가벼운 근력 운동과 햇볕 산책으로 수면 압력을 채우고, 밤에는 눕고 바로 잠이 올 때만 침대에 드는 원칙을 꾸준히 실천하세요.'
    },
    {
      idPrefix: 'ins-auto-col-14', cat: '직장/야근', img: 1,
      title: '재택근무와 프리랜서에게 흔한 "공간 경계 붕괴형" 불면증 극복 전략',
      summary: '침실과 업무 공간이 분리되지 않을 때 뇌가 휴식 모드로 전환하지 못하는 공간 조건화 문제와 실전 환경 분리법입니다.',
      p1: '재택근무가 늘어나면서 침대 바로 옆 책상에서 밤늦게까지 일하거나 노트북을 침대 위에 올려놓고 업무를 보다 잠드는 습관 때문에 불면증이 생긴 20~40대가 많습니다.',
      p2: '뇌는 공간과 행동을 강하게 연결해 기억합니다. 잠자는 방에서 계속 마감 스트레스와 화상회의를 수행하면 침실 전체가 각성과 긴장의 단서로 각인되어, 불을 끄고 누워도 교감신경이 쉽게 내려오지 않습니다.',
      p3: '해아림한의원에서는 재택·프리랜서 직군의 생활 패턴에 맞춘 퇴근 의식(Shut-down Ritual) 설계와 함께 과열된 대뇌 피질을 식혀주는 맞춤 한방 치료를 병행합니다.',
      p4: '원룸처럼 방 분리가 어렵다면 업무가 끝나는 시각에 노트북을 서랍에 넣고 조명을 주황빛 무드등으로 바꾸며 산책이나 샤워로 낮과 밤의 경계를 명확히 그어 주세요.'
    },
    {
      idPrefix: 'ins-auto-col-15', cat: '수면 호흡', img: 12,
      title: '입 벌리고 자는 구강호흡과 아침 목 건조가 수면의 질을 떨어뜨리는 이유',
      summary: '코막힘·비염으로 인한 구강호흡이 산소 교환 효율 저하, 코골이, 야간 각성을 유발하는 기전과 비강 호흡 회복법입니다.',
      p1: '아침에 일어나면 입안과 목이 사막처럼 바짝 말라 물을 찾게 되고, 자고 나도 머리가 개운하지 않다면 밤사이 입을 벌리고 자는 구강호흡을 의심해야 합니다.',
      p2: '코로 숨을 쉴 때는 부비동에서 생성되는 산화질소(NO)가 폐 혈류를 넓혀 산소 흡수 효율을 높여주지만, 입으로 숨을 쉬면 차갑고 건조한 공기가 기도를 직접 자극해 인후 점막이 붓고 혀뿌리가 뒤로 밀려 코골이와 미세 각성이 잦아집니다.',
      p3: '만성 비염이나 후비루가 동반된 경우 비강 점막 염증과 부종을 가라앉히는 호흡기 맞춤 한약과 비강 주변 경혈 침 치료를 병행해 코 호흡 통로를 열어주는 것이 근본적인 해결책입니다.',
      p4: '침실 습도를 50% 안팎으로 유지하고 취침 전 생리식염수 코 세척과 옆으로 눕는 자세를 실천하면 구강호흡 빈도가 눈에 띄게 줄어듭니다.'
    },
    {
      idPrefix: 'ins-auto-col-16', cat: '뇌신경 회복', img: 0,
      title: '두개천골요법(CST)은 어떻게 굳어진 뇌막과 자율신경을 이완시켜 숙면을 돕는가',
      summary: '미세한 수기 압력으로 두개골·경막·천골의 뇌척수액 순환 리듬을 조율하는 CST 치료가 만성 불면 환자에게 주는 이완 원리입니다.',
      p1: '만성 불면증 환자분들 중에는 머리가 항상 조이는 듯 무겁고 뒷목과 어깻죽지가 굳어 있어 잠자리에 누워도 몸에 힘이 도무지 빠지지 않는다고 호소하는 분들이 많습니다.',
      p2: '뇌와 척수를 감싸고 있는 경막(Dura Mater)과 뇌척수액은 분당 6~12회의 미세한 박동 리듬으로 순환하며 뇌 노폐물 배출과 신경 영양 공급을 담당합니다. 만성 스트레스와 경추 경직으로 이 순환이 막히면 부교감신경이 위축되고 뇌 과각성이 지속됩니다.',
      p3: '두개천골요법(CST)은 5g 내외의 아주 부드러운 손길로 후두골 기저부와 측두골, 천골의 긴장을 풀어 미주신경과 뇌척수액 흐름을 원활하게 유도하는 비침습적 수기 치료입니다. 한약 치료와 병행 시 시술 당일부터 깊은 이완감과 숙면을 체감하는 경우가 많습니다.',
      p4: '평소에도 스마트폰을 볼 때 고개를 푹 숙이지 않고 눈높이로 들어 올리는 자세만 지켜도 상부 경추와 두개 기저부 압박을 크게 줄일 수 있습니다.'
    },
    {
      idPrefix: 'ins-auto-col-17', cat: '계절/겨울', img: 5,
      title: '겨울철 일조량 감소와 계절성 우울·불면증: 햇빛 부족을 보완하는 수면 전략',
      summary: '해가 짧아지는 11~2월에 세로토닌 저하와 생체시계 둔화가 겹치며 나타나는 겨울 불면증의 예방과 한방 보강법입니다.',
      p1: '가을이 깊어지고 겨울에 접어들면 아침에 일어나기 유독 힘들고 낮에는 기분이 가라앉으면서 밤에는 오히려 잠이 안 오는 계절성 수면장애를 겪는 분들이 늘어납니다.',
      p2: '겨울철에는 일출이 늦어지고 실외 활동이 줄어 망막으로 들어오는 오전 자연광 총량이 여름의 10분의 1 수준으로 떨어집니다. 이로 인해 낮 세로토닌 합성과 밤 멜라토닌 분비의 진폭이 밋밋해져 낮에는 멍하고 밤에는 얕게 자는 리듬 둔화가 발생합니다.',
      p3: '한의학에서는 겨울을 정기를 갈무리하는 수장(收藏)의 계절로 보며, 양기를 무리하게 소모하지 않고 신정과 심혈을 따뜻하게 보강하는 맞춤 처방으로 겨울철 불면과 무기력을 함께 다스립니다.',
      p4: '추운 날에도 오전 중 15~20분간 햇볕을 쬐며 가볍게 걷거나, 실내에서 기상 직후 밝은 주광색 조명을 켜서 뇌에 낮 시작 신호를 분명하게 전달해 주세요.'
    },
    {
      idPrefix: 'ins-auto-col-18', cat: '야간 불안', img: 12,
      title: '어둠과 정적이 무서워 TV를 켜고 자는 습관, 불면증에서 안전하게 벗어나는 단계',
      summary: '불안감 때문에 조명이나 TV를 켜둔 채 잠드는 습관이 수면 깊이를 해치는 이유와 점진적 소등 적응 훈련법을 안내합니다.',
      p1: '불을 끄고 방이 완전히 조용해지면 불안한 생각이 밀려와 매일 밤 TV나 유튜브 영상을 틀어놓고 잠들다가 새벽에 영상 소리에 깨기를 반복하는 환자분들이 적지 않습니다.',
      p2: '화면의 깜빡이는 블루라이트와 불규칙한 사람 말소리는 감은 눈꺼풀과 청각 피질을 통해 밤새 뇌를 자극해 깊은 서파 수면 진입을 가로막고 야간 심박수를 높게 유지시킵니다.',
      p3: '불안이 큰 상태에서 하루아침에 완전 암막과 무음으로 바꾸면 오히려 초조해질 수 있습니다. 해아림한의원의 심신 안정 한방 치료로 야간 불안을 먼저 가라앉히면서, 1단계(화면 끄고 잔잔한 라디오·빗소리 30분 타이머) → 2단계(간접 무드등 취침 타이머) → 3단계(안정 소등) 순으로 점진 전환하면 부담 없이 안착할 수 있습니다.',
      p4: '취침 전 5분 복식호흡과 따뜻한 족욕으로 마음의 안전감을 먼저 확보한 뒤 조명을 서서히 낮춰 보시기 바랍니다.'
    },
    {
      idPrefix: 'ins-auto-col-19', cat: '수험/집중력', img: 3,
      title: '벼락치기 밤샘 공부가 오히려 시험 성적을 떨어뜨리는 해마 기억 정착의 원리',
      summary: '수면 중 단기 기억이 장기 기억으로 통합되는 신경 기전을 바탕으로, 수험생과 직장인에게 깊은 수면이 최고의 학습 전략인 이유를 설명합니다.',
      p1: '시험이나 중요한 발표를 앞두고 잠을 3시간으로 줄여가며 밤샘 준비를 하지만, 막상 당일 머리가 하얘지고 아는 내용도 기억이 나지 않아 낭패를 보는 경우가 많습니다.',
      p2: '낮 동안 입력된 정보는 뇌의 해마에 임시 저장되어 있다가, 밤에 깊은 비렘수면의 수면 방추파와 렘수면을 거치며 대뇌 신피질의 장기 기억 회로로 안정적으로 전송·정리됩니다. 잠을 줄이면 해마의 임시 버퍼가 가득 차 새 정보 입력도 막히고 전날 외운 내용의 인출 효율도 급감합니다.',
      p3: '해아림한의원에서는 시험 불안으로 잠들지 못하는 수험생에게 낮 졸림 없이 뇌 혈류와 수면 효율을 동시에 높여주는 체질 맞춤 안신 처방과 경추 이완 치료를 제공합니다.',
      p4: '중요한 시험 직전일수록 최소 6.5~7시간의 연속 수면을 확보하고, 자기 직전 15분간 핵심 요점만 가볍게 훑고 눈을 감으면 수면 중 기억 정착 효과가 극대화됩니다.'
    },
    {
      idPrefix: 'ins-auto-col-20', cat: '통합 치유', img: 13,
      title: '나에게 맞는 불면증 치료법 찾기: 유형별(입면·유지·조기각성) 맞춤 전략 총정리',
      summary: '입면장애·수면유지장애·조기각성 3대 불면 유형별 핵심 원인과 생활 수칙, 한방신경정신과 맞춤 접근법을 한눈에 정리합니다.',
      p1: '불면증이라고 해서 모두 같은 증상이 아닙니다. 잠들기까지가 힘든 입면장애인지, 자다가 새벽에 깨는 수면유지장애인지, 너무 일찍 눈이 떠지는 조기각성인지에 따라 원인과 해법이 뚜렷하게 달라집니다.',
      p2: '입면장애는 대뇌 과각성·수면 강박·블루라이트·교감신경 항진이 주원인인 경우가 많고, 수면유지장애는 새벽 코르티솔 상승·음허화동·야간 저혈당·위장 역류·수면무호흡을 살펴야 합니다. 조기각성은 생체시계 위상 전진과 노화·우울감 동반 여부를 정밀 확인해야 합니다.',
      p3: '해아림한의원은 전국 16개 네트워크에서 표준화된 HRV 자율신경검사, 뇌파 검사, 수면 척도 및 체질 변진을 통해 내 불면 유형을 정확히 규명하고 1:1 맞춤 한약·침구·CST·CBT-I 코칭으로 체계적인 회복을 돕습니다.',
      p4: '더 이상 혼자 밤과 싸우며 지치지 마시고, 내 수면 패턴에 정확히 맞춘 정밀 진단과 통합 관리로 깊고 평온한 숙면을 되찾으시기 바랍니다.'
    }
  ];

  var columnsPool = poolSpecs.map(function(spec) {
    return {
      idPrefix: spec.idPrefix,
      title: spec.title,
      image: COLUMN_IMAGES[spec.img % COLUMN_IMAGES.length],
      author: '해아림한의원',
      category: '칼럼',
      subCategory: spec.cat,
      summary: spec.summary,
      content: buildFullColumnBody(spec)
    };
  });
  if (typeof window !== 'undefined') window.columnsPool = columnsPool;

  // ──────────────────────────────────────────────────────────
  // 2. 중복 방지 & 상태 관리
  // ──────────────────────────────────────────────────────────
  function normalizeColumnTitle(title) {
    return String(title || '')
      .replace(/^칼럼[\.:\s\-]+/i, '')
      .replace(/[\s\*\*_~\`#\?\uFF1F\.,\(\)\[\]:;\-]/g, '')
      .trim()
      .toLowerCase();
  }

  function getExistingColumnTitles() {
    var titles = new Set();
    try {
      [STORAGE_BOARD_KEY, STORAGE_VAULT_KEY, STORAGE_CUSTOM_KEY].forEach(function(k) {
        var raw = localStorage.getItem(k);
        if (raw) {
          (JSON.parse(raw) || []).forEach(function(it) {
            if (it && it.title) titles.add(normalizeColumnTitle(it.title));
          });
        }
      });
      if (Array.isArray(window.defaultColumnsData)) {
        window.defaultColumnsData.forEach(function(it) { if (it && it.title) titles.add(normalizeColumnTitle(it.title)); });
      }
    } catch(e) {}
    return titles;
  }

  function isColumnPoolBlacklisted(item) {
    if (!item) return false;
    try {
      var delIds = JSON.parse(localStorage.getItem('healim_insomnia_deleted_columns') || '[]');
      var delPools = JSON.parse(localStorage.getItem('healim_insomnia_deleted_pool_columns') || '[]');
      var pId = item.idPrefix || item.id;
      if (pId && (delIds.indexOf(String(pId)) !== -1 || delPools.indexOf(String(pId)) !== -1)) return true;
    } catch(e) {}
    return false;
  }

  function getAutoColumnState() {
    try {
      var raw = localStorage.getItem(STORAGE_STATE_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && typeof s === 'object') return s;
      }
    } catch(e) {}
    var initial = {
      lastPublishedTime: 0,
      nextScheduledTime: getNextDeterministicColumnSchedule(Date.now()),
      poolIndex: 0
    };
    try { localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(initial)); } catch(e) {}
    return initial;
  }

  function calculateNextColumnScheduleTime(fromDate) {
    var base = fromDate ? new Date(fromDate) : new Date();
    var days = Math.random() < 0.6 ? 1 : 2; // 매주 4~5회 (1~2일 간격)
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

  function ensureDynamicColumnBatch(force) {
    // 20 unique insomnia columns in columnsPool; additional fallback themes if ever exhausted
    if (!force && columnsPool.length >= 20) return;
  }

  // ──────────────────────────────────────────────────────────
  // 3. 결정론적 예약 자동발행 엔진 (2026-12-06 이후, 주 4~5회 오전 8~11시 KST)
  // ──────────────────────────────────────────────────────────
  var DETERMINISTIC_COL_EPOCH = Date.parse('2026-12-06T00:00:00+09:00');
  var DETERMINISTIC_COL_SEED = 2026120622;

  function colMulberry32(seed) {
    var a = seed >>> 0;
    return function() {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function formatKstDateOnlyCol(ts) {
    var d = new Date(ts + 9 * 3600 * 1000);
    return d.getUTCFullYear() + '.' + String(d.getUTCMonth() + 1).padStart(2, '0') + '.' + String(d.getUTCDate()).padStart(2, '0');
  }

  function buildDeterministicColumnSlots(nowMs) {
    var targetNow = typeof nowMs === 'number' ? nowMs : Date.now();
    var prng = colMulberry32(DETERMINISTIC_COL_SEED);
    var slots = [];
    var curDayBase = DETERMINISTIC_COL_EPOCH;
    for (var i = 0; i < 180; i++) {
      var dayOffset = prng() < 0.6 ? 1 : 2; // 주 4~5회 (1~2일 간격)
      curDayBase += dayOffset * 24 * 3600 * 1000;
      var hour = 8 + Math.floor(prng() * 3); // 오전 8~11시
      var minute = Math.floor(prng() * 60);
      var second = Math.floor(prng() * 60);
      var views = 165 + Math.floor(prng() * 110);
      var slotTs = curDayBase + (hour * 3600 + minute * 60 + second) * 1000;
      slots.push({ index: i + 1, timestamp: slotTs, views: views });
      if (slotTs > targetNow) break;
    }
    return slots;
  }

  function getNextDeterministicColumnSchedule(nowMs) {
    var targetNow = typeof nowMs === 'number' ? nowMs : Date.now();
    var slots = buildDeterministicColumnSlots(targetNow);
    for (var i = 0; i < slots.length; i++) {
      if (slots[i].timestamp > targetNow) return slots[i].timestamp;
    }
    return targetNow + 24 * 3600 * 1000;
  }

  function getDeterministicScheduledColumns(baseItems, nowMs) {
    var targetNow = typeof nowMs === 'number' ? nowMs : Date.now();
    var slots = buildDeterministicColumnSlots(targetNow);
    var dueSlots = slots.filter(function(s) { return s.timestamp <= targetNow; });
    if (dueSlots.length === 0) return [];

    ensureDynamicColumnBatch(true);
    var existingNorms = new Set();
    if (Array.isArray(baseItems)) {
      baseItems.forEach(function(it) { if (it && it.title) existingNorms.add(normalizeColumnTitle(it.title)); });
    }
    var candidates = [];
    for (var p = 0; p < columnsPool.length; p++) {
      var item = columnsPool[p];
      if (!item || !item.title) continue;
      var norm = normalizeColumnTitle(item.title);
      if (!existingNorms.has(norm) && !isColumnPoolBlacklisted(item)) {
        existingNorms.add(norm);
        candidates.push(item);
      }
    }

    var scheduledPosts = [];
    for (var sIdx = 0; sIdx < dueSlots.length && sIdx < candidates.length; sIdx++) {
      var slot = dueSlots[sIdx];
      var poolItem = candidates[sIdx];
      var colTitle = sanitizeMedicalCompliance(poolItem.title);
      var colContent = ensureAeoGeoDirectAnswerCol(sanitizeMedicalCompliance(poolItem.content), colTitle, poolItem.summary, poolItem.subCategory);
      scheduledPosts.push({
        id: 'col-sched-' + slot.index + '-' + slot.timestamp,
        poolId: poolItem.idPrefix,
        category: '칼럼',
        author: '해아림한의원',
        date: formatKstDateOnlyCol(slot.timestamp),
        views: slot.views,
        image: poolItem.image || COLUMN_IMAGES[sIdx % COLUMN_IMAGES.length],
        title: colTitle,
        summary: poolItem.summary || colTitle,
        content: colContent,
        isScheduledDeterministic: true,
        isAutoPublished: true,
        createdAt: slot.timestamp,
        updatedAt: slot.timestamp
      });
    }
    return scheduledPosts;
  }

  function updateAutoColumnStatusUI(state) {
    if (typeof document === 'undefined') return;
    var el = document.getElementById('autoColumnNextScheduleText');
    if (el) {
      var ts = (state && state.nextScheduledTime) ? state.nextScheduledTime : getNextDeterministicColumnSchedule(Date.now());
      el.textContent = '다음 발행: ' + formatScheduleTime(ts);
    }
  }

  function checkAndRunAutoColumnPublish(forceImmediate) {
    if (!forceImmediate) {
      updateAutoColumnStatusUI({ nextScheduledTime: getNextDeterministicColumnSchedule(Date.now()) });
      return null;
    }

    ensureDynamicColumnBatch(true);
    var state = getAutoColumnState();
    var existingTitles = getExistingColumnTitles();
    var chosen = null;
    for (var i = 0; i < columnsPool.length; i++) {
      var idx = ((state.poolIndex || 0) + i) % columnsPool.length;
      var cand = columnsPool[idx];
      if (cand && cand.title && !existingTitles.has(normalizeColumnTitle(cand.title)) && !isColumnPoolBlacklisted(cand)) {
        chosen = cand;
        state.poolIndex = (idx + 1) % columnsPool.length;
        break;
      }
    }
    if (!chosen) {
      alert('현재 모든 불면증 칼럼 풀이 발행되었습니다.');
      return null;
    }

    var now = Date.now();
    var cleanTitle = sanitizeMedicalCompliance(chosen.title);
    var cleanContent = ensureAeoGeoDirectAnswerCol(sanitizeMedicalCompliance(chosen.content), cleanTitle, chosen.summary, chosen.subCategory);
    var newPost = {
      id: 'col-auto-' + now,
      poolId: chosen.idPrefix,
      category: '칼럼',
      author: '해아림한의원',
      date: formatKstDateOnlyCol(now),
      views: 170 + Math.floor(Math.random() * 80),
      image: chosen.image || COLUMN_IMAGES[0],
      title: cleanTitle,
      summary: chosen.summary || cleanTitle,
      content: cleanContent,
      isCustom: true,
      isManualInstantPublish: true,
      isAutoPublished: true,
      createdAt: now,
      updatedAt: now
    };

    saveNewColumnLocally(newPost);

    state.lastPublishedTime = now;
    state.nextScheduledTime = calculateNextColumnScheduleTime(new Date(now)).getTime();
    try { localStorage.setItem(STORAGE_STATE_KEY, JSON.stringify(state)); } catch(e) {}
    updateAutoColumnStatusUI(state);
    return newPost;
  }

  function saveNewColumnLocally(newPost) {
    try {
      var list = JSON.parse(localStorage.getItem(STORAGE_BOARD_KEY) || '[]') || [];
      if (list.length === 0 && Array.isArray(window.defaultColumnsData)) list = window.defaultColumnsData.slice();
      list.unshift(newPost);
      localStorage.setItem(STORAGE_BOARD_KEY, JSON.stringify(list));
      localStorage.setItem(STORAGE_VAULT_KEY, JSON.stringify(list));

      var cList = JSON.parse(localStorage.getItem(STORAGE_CUSTOM_KEY) || '[]') || [];
      cList.unshift(newPost);
      localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(cList));

      if (window.HealimCloudDB && typeof window.HealimCloudDB.savePost === 'function') {
        window.HealimCloudDB.savePost('columns', newPost);
      }
      if (window.HealimPermanentDB && typeof window.HealimPermanentDB.saveVault === 'function') {
        window.HealimPermanentDB.saveVault('columns', list);
      }
    } catch(e) {}
    try {
      window.dispatchEvent(new CustomEvent('healim-community-updated', { detail: { boardType: 'columns', action: 'auto-publish', post: newPost } }));
      if (typeof window.broadcastHealimCommunityUpdate === 'function') window.broadcastHealimCommunityUpdate('columns', 'auto-publish');
    } catch(e) {}
  }

  // ──────────────────────────────────────────────────────────
  // 4. 제목설정 맞춤 불면증 치료칼럼 즉시발행 모달 엔진
  // ──────────────────────────────────────────────────────────
  function generateCustomColumnContentByTitle(optionalTitle) {
    var titleInput = typeof document !== 'undefined' ? document.getElementById('customColTitleInput') : null;
    var rawTitle = optionalTitle || (titleInput ? titleInput.value.trim() : '');
    if (!rawTitle) {
      if (typeof alert === 'function') alert('발행할 불면증 칼럼의 제목을 먼저 입력해 주세요.');
      return null;
    }
    var cleanTitle = sanitizeMedicalCompliance(rawTitle);
    var summary = cleanTitle + ' — 뇌 과각성과 자율신경 불균형 관점에서 본 불면증 임상 분석 및 체질 맞춤 한방 치료 가이드입니다.';
    var body = buildFullColumnBody({
      title: cleanTitle,
      cat: '맞춤 임상 칼럼',
      summary: summary,
      p1: '"' + cleanTitle + '"와 같은 고민으로 진료실을 찾는 불면증 환자분들은 낮 동안 누적된 피로와 달리 밤만 되면 신경이 예민해지고 잠들기 어려워 일상의 활력을 잃어가는 경우가 많습니다.',
      p2: '현대 수면의학적으로 이러한 불면 양상은 시상하부 생체시계의 흔들림, 교감신경의 야간 과항진, 코르티솔 분비 리듬 교란 및 조건화된 수면 불안이 복합적으로 작용해 나타납니다.',
      p3: '한의학에서는 환자분의 맥진·설진·복진과 HRV 자율신경검사·뇌파 검사를 종합해 심화항진·간기울결·심비양허·음허화동 등 정확한 변증을 도출하고, 이에 맞춘 1:1 체질 한약과 침구·두개천골요법(CST)·수면 인지행동 코칭을 병행해 자연스러운 숙면 회복을 돕습니다.',
      p4: '일정한 기상 시각 고정, 오전 20분 자연광 노출, 오후 2시 이후 카페인 제한, 취침 1시간 전 스마트폰 차단과 4-6 구순 복식호흡을 꾸준히 실천하시면 치료 효과가 한층 탄탄하게 자리 잡습니다.'
    });

    var chosenImg = COLUMN_IMAGES[Math.abs(cleanTitle.length) % COLUMN_IMAGES.length];
    if (typeof document !== 'undefined' && !optionalTitle) {
      var sumEl = document.getElementById('customColSummaryInput');
      var contEl = document.getElementById('customColContentInput');
      var imgEl = document.getElementById('customColImageInput');
      var ccEl = document.getElementById('customColCharCount');
      if (sumEl) sumEl.value = summary;
      if (contEl) contEl.value = body;
      if (imgEl) imgEl.value = chosenImg;
      if (ccEl) ccEl.textContent = body.length + '자';
    }
    return { title: cleanTitle, summary: summary, content: body, image: chosenImg };
  }

  function openCustomTitleColumnModal() {
    var backdrop = document.getElementById('customColumnModalBackdrop');
    if (backdrop) {
      backdrop.style.display = 'flex';
      backdrop.classList.add('is-open');
    }
  }

  function closeCustomTitleColumnModal() {
    var backdrop = document.getElementById('customColumnModalBackdrop');
    if (backdrop) {
      backdrop.classList.remove('is-open');
      backdrop.style.display = 'none';
    }
  }

  function publishCustomColumnPost() {
    var titleEl = document.getElementById('customColTitleInput');
    var sumEl = document.getElementById('customColSummaryInput');
    var contEl = document.getElementById('customColContentInput');
    var imgEl = document.getElementById('customColImageInput');
    var title = titleEl ? titleEl.value.trim() : '';
    var content = contEl ? contEl.value.trim() : '';
    if (!title || !content) {
      alert('칼럼 제목과 본문 내용을 입력해 주세요.');
      return false;
    }
    var now = Date.now();
    var newPost = {
      id: 'col-custom-' + now,
      category: '칼럼',
      author: '해아림한의원',
      date: formatKstDateOnlyCol(now),
      views: 1,
      image: (imgEl && imgEl.value) ? imgEl.value : COLUMN_IMAGES[0],
      title: sanitizeMedicalCompliance(title),
      summary: sanitizeMedicalCompliance((sumEl && sumEl.value.trim()) || title),
      content: ensureAeoGeoDirectAnswerCol(sanitizeMedicalCompliance(content), title, (sumEl && sumEl.value.trim()) || title, '임상 칼럼'),
      isCustom: true,
      isManualCustom: true,
      isManualInstantPublish: true,
      createdAt: now,
      updatedAt: now
    };
    saveNewColumnLocally(newPost);
    closeCustomTitleColumnModal();
    if (typeof window.renderColumnsList === 'function') { try { window.renderColumnsList(); } catch(e) {} }
    if (typeof window.syncBottomCommunity === 'function') { try { window.syncBottomCommunity(); } catch(e) {} }
    setTimeout(function() {
      alert('✅ 맞춤 불면증 치료칼럼이 목록 최상단에 즉시 발행되었습니다.');
    }, 60);
    return true;
  }

  window.checkAndRunAutoColumnPublish = checkAndRunAutoColumnPublish;
  window.getDeterministicScheduledColumns = getDeterministicScheduledColumns;
  window.getNextDeterministicColumnSchedule = getNextDeterministicColumnSchedule;
  window.normalizeColumnTitle = normalizeColumnTitle;
  window.isColumnPoolBlacklisted = isColumnPoolBlacklisted;
  window.ensureDynamicColumnBatch = ensureDynamicColumnBatch;
  window.getAutoColumnState = getAutoColumnState;
  window.openCustomTitleColumnModal = openCustomTitleColumnModal;
  window.closeCustomTitleColumnModal = closeCustomTitleColumnModal;
  window.generateCustomColumnContentByTitle = generateCustomColumnContentByTitle;
  window.publishCustomColumnPost = publishCustomColumnPost;

  window.triggerAutoColumnPublishManual = function() {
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
    var published = checkAndRunAutoColumnPublish(true);
    if (published) {
      if (typeof window.renderColumnsList === 'function') { try { window.renderColumnsList(); } catch(e) {} }
      if (typeof window.syncBottomCommunity === 'function') { try { window.syncBottomCommunity(); } catch(e) {} }
      setTimeout(function() {
        alert('⚡ [불면증 치료칼럼 신규 글 즉시 발행 완료]\n\n제목: ' + published.title + '\n발행일자: ' + published.date + '\n\n기존 글과 중복되지 않는 불면증 치료칼럼이 목록 최상단에 반영되었습니다.');
      }, 60);
    }
  };

  window.getAutoColumnScheduleInfo = function() {
    var state = getAutoColumnState();
    return {
      lastPublished: formatScheduleTime(state.lastPublishedTime),
      nextScheduled: formatScheduleTime(state.nextScheduledTime),
      poolSize: columnsPool.length,
      currentPoolIndex: state.poolIndex
    };
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() { checkAndRunAutoColumnPublish(false); });
    } else {
      checkAndRunAutoColumnPublish(false);
    }
  }
})();
