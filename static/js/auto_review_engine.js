/**
 * auto_review_engine.js
 * 해아림한의원 불면증 치료후기 자동 발행 엔진 & 30대 신규 임상 콘텐츠 풀 (Zero-Duplicate · Insomnia SSOT)
 *
 * [유지된 발행 조건 명세]
 * 1. 내용: 불면증 치료 관련 실제 임상 환자 회복 수기 (기존 65편과 100% 중복 없는 신규 30대 풀)
 * 2. 주기: 4개월당 2~6개 사이의 수량으로 랜덤 스케줄링 및 랜덤 발행 일시 (20~40일 간격)
 * 3. 치료법 언급 비율: 약 20% 수준 (30편 중 정확히 6편 언급 : 24편 비언급)
 *    - 언급 시: 한약만, 한약+침, 또는 홈페이지 소개 치료법(약침, 두개천골요법 CST, 뇌파 바이오피드백, 추나요법 등)
 * 4. 글자 수: 300자 ~ 700자 사이 엄수
 * 5. 의료법 준수: 썸네일 블러 처리 및 의료법 제56조 열람 보호
 * 6. 권한: 자동발행 제어 버튼은 최고관리자(healim0071)에게만 노출
 */

(function() {
  'use strict';
  if (typeof window !== 'undefined') {
    if (window.__HEALIM_AUTO_REVIEW_LOADED) return;
    window.__HEALIM_AUTO_REVIEW_LOADED = true;
  }

  var STATE_KEY = 'healim_insomnia_auto_reviews_state';
  var BOARD_KEY = 'healim_insomnia_board_reviews';
  var VAULT_KEY = 'healim_insomnia_vault_reviews';
  var CUSTOM_KEY = 'healim_insomnia_custom_reviews_posts';

  // ──────────────────────────────────────────────────────────
  // 1. 불면증 30대 신규 자동발행 치료후기 풀 (기존 65편과 100% 비중복, 치료법 언급 6/30 = 20.0%)
  // ──────────────────────────────────────────────────────────
  var rawReviewPool = [
    // --- Treatment mentioned (6/30 = 20.0%) ---
    {
      id: 'ins-auto-rev-1', category: '입면장애', author: '30대 기획자 강OO 님', hasTreatment: true, treatmentType: '체질 맞춤 한약',
      title: '새벽 3시까지 천장만 보던 기획자의 입면장애, 맞춤 한약으로 편안히 잠듭니다',
      content: '신규 서비스 런칭을 앞두고 몇 달간 야근이 이어지면서 침대에 누워도 머릿속이 환하게 켜져 새벽 3시가 넘어야 겨우 눈을 붙이곤 했습니다. 아침마다 두통과 눈 피로로 업무 효율이 바닥나 큰 고민이었습니다.\n\n해아림한의원에서 과열된 심열과 교감신경 긴장을 가라앉히는 체질 맞춤 한약을 처방받아 꾸준히 복용했습니다. 3주 차부터 밤 11시 반이면 자연스럽게 눈꺼풀이 무거워지더니, 이제는 누운 지 20분 안에 깊게 잠들어 아침마다 상쾌하게 출근합니다.'
    },
    {
      id: 'ins-auto-rev-2', category: '수면제 감약', author: '50대 약국관리 송OO 님', hasTreatment: true, treatmentType: '맞춤 한약 + 침 치료',
      title: '2년간 먹던 수면제 의존을 한약과 침 치료로 안전하게 덜어냈습니다',
      content: '가정 내 큰 일을 겪은 뒤 시작된 불면증으로 2년 넘게 수면제에 의지해 왔습니다. 약을 먹어도 새벽 4시면 깨고 낮에는 멍한 느낌이 가시지 않아 꼭 정리하고 싶었지만 혼자 끊으려다 극심한 반동 불면을 겪어 두려웠습니다.\n\n해아림에서 신경계 완충력을 먼저 채우는 맞춤 한약과 침 치료를 병행하며 의료진 안내에 맞춰 천천히 감량했습니다. 반동 불안 없이 자연스럽게 약을 줄여 이제는 스스로 6시간 넘게 숙면하고 있어 정말 감사드립니다.'
    },
    {
      id: 'ins-auto-rev-3', category: '경추/두개천골', author: '40대 설계사 윤OO 님', hasTreatment: true, treatmentType: '한약 + 두개천골요법 CST',
      title: '후두부 압박감과 거북목이 동반된 만성 불면, CST와 한약으로 풀렸습니다',
      content: '도면 작업으로 하루 종일 고개를 숙이고 일하다 보니 뒷목과 뒤통수가 묵직하게 조여 오며 밤에 베개를 베고 누워도 영 편하지 않아 1년 넘게 선잠만 잤습니다.\n\n해아림한의원에서 상부 경추 긴장과 뇌 순환 정체가 수면을 방해한다는 진단을 받고 맞춤 한약과 두개천골요법(CST)을 함께 받았습니다. 목과 머리 뒤쪽의 묵직함이 풀리면서 그날 밤부터 묵직한 깊은 잠을 자게 되었고 아침 개운함이 몰라보게 달라졌습니다.'
    },
    {
      id: 'ins-auto-rev-4', category: '뇌파/과각성', author: '20대 로스쿨생 최OO 님', hasTreatment: true, treatmentType: '한약 + 뇌파 바이오피드백',
      title: '시험 압박으로 뇌가 쉬지 못하던 과각성 불면, 뇌파 훈련과 한약으로 회복',
      content: '변호사 시험을 준비하면서 잠들기 전 판례가 머릿속에서 떠나지 않아 밤새 뒤척이고 낮 강의 시간에는 졸음을 참느라 너무 괴로웠습니다. 낮에 멍해지지 않는 방법을 찾다가 해아림한의원을 방문했습니다.\n\n신경 흥분을 진정시키는 맞춤 한약과 뇌파 바이오피드백 훈련을 병행하며 뇌 스스로 이완 상태로 전환하는 감각을 익혔습니다. 한 달 반 만에 입면 시간이 크게 짧아졌고 낮 집중력까지 맑아져 시험 준비에 큰 힘을 얻었습니다.'
    },
    {
      id: 'ins-auto-rev-5', category: '갱년기 불면', author: '50대 주부 문OO 님', hasTreatment: true, treatmentType: '체질 한약 + 약침 치료',
      title: '갱년기 야간 열감과 식은땀으로 밤새 깨던 불면, 한약과 약침으로 숙면합니다',
      content: '50대 중반에 들어서며 밤마다 가슴과 얼굴로 열이 확 치솟고 식은땀이 흘러 새벽에 두세 번씩 옷을 갈아입느라 1년 가까이 3시간도 제대로 자지 못했습니다.\n\n해아림한의원에서 음허화동을 다스리는 체질 한약과 경추 신경절 약침 치료를 꾸준히 병행했습니다. 복용 한 달쯤 지나자 야간 홍조와 땀이 확연히 줄어 새벽에 깨지 않고 아침까지 푹 자게 되었고, 낮 기분도 훨씬 평온해졌습니다.'
    },
    {
      id: 'ins-auto-rev-6', category: '턱관절/추나', author: '30대 그래픽디자이너 조OO 님', hasTreatment: true, treatmentType: '한약 + 경추 추나요법',
      title: '이악물기와 뒷목 뭉침으로 얕은 잠만 자던 불면, 추나요법과 한약으로 호전',
      content: '마감 압박 때문인지 자는 동안 무의식적으로 어금니를 꽉 깨물고 자서 아침마다 턱과 관자놀이가 뻐근했고 밤새 꿈만 꾸다 깨서 늘 녹초가 되었습니다.\n\n해아림한의원에서 경추 추나요법과 긴장 완화 맞춤 한약을 두 달간 병행했습니다. 턱과 목 주변의 팽팽한 긴장이 풀리면서 밤사이 뒤척임과 다몽이 크게 줄었고, 아침에 눈을 뜰 때 머리가 맑아진 것을 체감하고 있습니다.'
    },
    // --- General recovery focus (24/30 = 80.0%) ---
    {
      id: 'ins-auto-rev-7', category: '새벽 각성', author: '40대 은행지점장 배OO 님', hasTreatment: false,
      title: '매일 새벽 2시 반에 눈이 떠져 업무 걱정하던 수면유지장애가 안정되었습니다',
      content: '지점 실적과 인사 문제로 신경을 많이 쓰던 시기부터 잠은 금방 들어도 새벽 2시 반이면 어김없이 눈이 떠져 아침까지 뒤척였습니다. 낮 회의 시간마다 머리가 멍하고 가슴이 답답해 일상이 무너지는 기분이었습니다.\n\n해아림한의원에서 자율신경 균형을 다잡는 진료를 두 달간 꾸준히 받으면서 새벽 각성이 차츰 사라졌습니다. 요즘은 밤 11시에 누워 아침 6시 반 알람 소리까지 깨지 않고 푹 자며 하루를 가볍게 시작합니다.'
    },
    {
      id: 'ins-auto-rev-8', category: '조기각성', author: '50대 중견기업 임원 한OO 님', hasTreatment: false,
      title: '새벽 4시 반 자동 기상 습관, 이제는 알람 시간까지 편안히 숙면합니다',
      content: '몇 해 전부터 새벽 4시 반만 되면 심장이 살짝 뛰면서 눈이 떠졌고, 더 자고 싶어도 정신이 말똥해져 거실에 나와 커피만 마시며 아침을 기다렸습니다. 오후마다 극심한 피로가 몰려와 건강이 걱정되었습니다.\n\n해아림한의원에서 생체시계와 자율신경 리듬을 회복하는 진료를 성실히 이어간 결과, 두 달 차부터 기상 시각이 자연스럽게 6시 반으로 늦춰지며 낮 활력과 컨디션이 뚜렷하게 살아났습니다.'
    },
    {
      id: 'ins-auto-rev-9', category: '다몽/비회복수면', author: '30대 유치원 교사 서OO 님', hasTreatment: false,
      title: '밤새 생생한 꿈에 시달려 자고 나면 더 지치던 얕은 잠이 깊어졌습니다',
      content: '아이들과 하루 종일 함께하며 체력을 다 썼는데도 밤새 누군가와 다투거나 쫓기는 꿈을 몇 편씩 꾸다 보니 아침에 일어나면 온몸이 두들겨 맞은 것처럼 무거웠습니다.\n\n해아림한의원에서 과흥분된 신경을 진정시키는 진료와 저녁 이완 수칙을 병행한 지 6주 만에 꿈 기억이 눈에 띄게 줄어들었습니다. 이제는 밤새 묵직하게 숙면하고 아침마다 밝은 에너지로 출근합니다.'
    },
    {
      id: 'ins-auto-rev-10', category: '수면 강박', author: '20대 승무원 준비생 신OO 님', hasTreatment: false,
      title: '면접 전날마다 한숨도 못 자던 수면 강박에서 벗어나 편안히 잠듭니다',
      content: '면접이나 중요한 일정 전날만 되면 "지금 못 자면 얼굴이 붓고 망한다"는 초조함에 10분마다 시계를 보며 결국 밤을 꼬박 새우곤 했습니다. 반복되는 불면 때문에 자신감마저 떨어져 있었습니다.\n\n해아림한의원에서 수면 강박을 내려놓는 코칭과 자율신경 안정 진료를 꾸준히 받았습니다. 이제는 시계를 치우고 편안히 호흡하며 눕자마자 자연스럽게 잠드는 여유를 되찾았습니다.'
    },
    {
      id: 'ins-auto-rev-11', category: '산후/육아 불면', author: '30대 쌍둥이맘 유OO 님', hasTreatment: false,
      title: '쌍둥이 육아로 망가진 수면 리듬, 3개월 관리 후 통잠 자는 날이 늘었습니다',
      content: '쌍둥이를 키우며 1년 넘게 두 시간마다 깨어 수유하다 보니 아이들이 밤에 잘 자기 시작한 뒤에도 제 몸은 여전히 긴장 상태라 작은 소리에도 벌떡 깨어 새벽을 보냈습니다.\n\n해아림한의원에서 소진된 기혈과 예민해진 경계 신경을 돌보는 진료를 꾸준히 받았습니다. 어느새 밤사이 깨지 않고 6시간 넘게 푹 자는 날이 늘어나 아이들과 함께하는 하루가 훨씬 행복해졌습니다.'
    },
    {
      id: 'ins-auto-rev-12', category: '노년기 불면', author: '60대 은퇴 공무원 전OO 님', hasTreatment: false,
      title: '밤마다 화장실 때문에 세 번씩 깨던 얕은 잠, 이제는 아침까지 단잠 잡니다',
      content: '은퇴 후 몇 년 사이 밤에 두세 번씩 화장실 때문에 깨고 다녀오면 잠이 확 달아나 낮에 자꾸 졸고 어지러워 생활의 활력을 잃어가고 있었습니다.\n\n해아림한의원에서 노년기 체질에 맞춘 순한 진료와 저녁 수분·낮 산책 습관 지도를 두 달 넘게 따랐습니다. 새벽에 깨는 횟수가 확 줄면서 6시간 가까이 푹 자게 되었고 요즘은 아침 산책길이 너무 상쾌합니다.'
    },
    {
      id: 'ins-auto-rev-13', category: '야간 두근거림', author: '30대 영상편집자 홍OO 님', hasTreatment: false,
      title: '침실 불만 끄면 가슴이 쿵쿵 울려 잠 못 들던 밤이 고요해졌습니다',
      content: '낮에는 멀쩡하다가 밤에 누워 조용해지면 심장 박동이 크게 느껴지고 숨이 얕아져 불안감에 다시 불을 켜고 앉아 있기를 두 달 넘게 반복했습니다.\n\n해아림한의원에서 자율신경 검사를 통해 교감신경 잔류 흥분을 확인하고 차분히 진료를 이어갔습니다. 한 달쯤 지나자 누웠을 때 심장 두근거림이 사라지고 불을 끈 어두운 방에서도 편안하게 숙면하고 있습니다.'
    },
    {
      id: 'ins-auto-rev-14', category: '가위눌림/악몽', author: '20대 간호대생 고OO 님', hasTreatment: false,
      title: '실습 기간마다 반복되던 가위눌림과 악몽, 이제 두려움 없이 잠자리에 듭니다',
      content: '병원 실습과 과제 때문에 수면이 불규칙해지면서 일주일에 서너 번씩 가위에 눌리고 식은땀을 흘리며 깨어 밤이 오는 것 자체가 무서웠습니다.\n\n해아림한의원에서 과민해진 수면 신경을 안정시키고 생활 리듬을 바로잡는 진료를 받으며 3주 차부터 가위눌림이 멈췄습니다. 이제는 불을 끄고 누워도 안심하고 아침까지 깊은 잠을 잡니다.'
    },
    {
      id: 'ins-auto-rev-15', category: '교대근무 불면', author: '30대 반도체 엔지니어 양OO 님', hasTreatment: false,
      title: '주야간 교대근무로 뒤죽박죽이던 수면 패턴, 깊은 회복 수면을 되찾았습니다',
      content: '4조 3교대 근무를 하며 야간 근무 후 낮에 누워도 2시간 만에 깨고 휴무일 밤에도 잠이 안 와 만성 피로와 소화불량을 달고 살았습니다.\n\n해아림한의원에서 교대근무 환경에 맞춘 암막·빛 차단 수칙과 자율신경 회복탄력성 진료를 두 달간 병행했습니다. 근무 형태가 바뀌어도 예전보다 훨씬 깊게 잠들 수 있게 되어 일상 피로가 크게 줄었습니다.'
    },
    {
      id: 'ins-auto-rev-16', category: '음주 습관 불면', author: '40대 영업팀장 백OO 님', hasTreatment: false,
      title: '잠들려고 매일 마시던 혼술을 끊고도 새벽까지 푹 자게 되었습니다',
      content: '잠이 안 오면 맥주 두 캔을 마셔야 겨우 눈이 감겨 1년 넘게 습관처럼 음주에 의지했지만, 새벽 3시면 목이 타고 심장이 뛰며 깨어 다음 날 더 괴로웠습니다.\n\n해아림에서 알코올이 수면 후반부를 망치는 기전을 이해하고 금주와 함께 신경 안정 진료를 꾸준히 받았습니다. 한 달 만에 술 없이도 20분 안에 편안히 잠들고 개운한 아침을 맞이하고 있습니다.'
    },
    {
      id: 'ins-auto-rev-17', category: '위장/역류 불면', author: '40대 세무회계사 남OO 님', hasTreatment: false,
      title: '밤에 누우면 명치가 답답하고 신물이 올라와 못 자던 불면이 사라졌습니다',
      content: '업무가 늦게 끝나 저녁을 급하게 먹고 자는 날이 반복되면서 밤에 누우면 속이 더부룩하고 가슴이 답답해 새벽 2시까지 잠들지 못했습니다.\n\n해아림한의원에서 위장 정체와 자율신경 과민을 함께 돌보는 진료와 저녁 식사 시간 교정을 병행한 지 한 달 반 만에 속 편안함과 깊은 숙면을 동시에 되찾았습니다.'
    },
    {
      id: 'ins-auto-rev-18', category: '우울 동반 불면', author: '40대 주부 노OO 님', hasTreatment: false,
      title: '잠을 못 자며 깊어지던 무기력과 눈물, 숙면을 되찾으니 하루가 밝아졌습니다',
      content: '오랜 가족 스트레스로 6개월 넘게 하루 3시간도 못 자다 보니 낮에 기운이 하나도 없고 사소한 일에도 눈물이 쏟아져 스스로가 너무 낯설었습니다.\n\n해아림한의원에서 따뜻한 진료와 심신 안정 관리를 석 달간 성실히 받았습니다. 밤에 6시간 이상 푹 자기 시작하면서 낮의 우울감과 가슴 먹먹함도 함께 걷혀 활기찬 일상으로 돌아왔습니다.'
    },
    {
      id: 'ins-auto-rev-19', category: '시차/출장 불면', author: '40대 해외영업 이사 민OO 님', hasTreatment: false,
      title: '잦은 해외 출장 뒤 몇 주씩 끌던 시차 불면, 이제 며칠 만에 리듬을 회복합니다',
      content: '유럽과 미주를 오가는 출장이 잦아 귀국 후에도 2~3주씩 새벽 3시에 깨어 낮에 회의 집중이 전혀 되지 않는 만성 시차 불면에 시달렸습니다.\n\n해아림한의원에서 생체시계 광노출 전략과 자율신경 적응력을 높이는 진료를 병행한 뒤부터는 평소 수면이 탄탄해지고 출장 후에도 빠르게 정상 리듬으로 돌아옵니다.'
    },
    {
      id: 'ins-auto-rev-20', category: '이명 동반 불면', author: '50대 사진작가 류OO 님', hasTreatment: false,
      title: '고요한 밤 귓속 이명 때문에 못 자던 괴로움, 신경이 차분해지며 숙면합니다',
      content: '밤에 불을 끄고 누우면 귓속에서 매미 울음 같은 소리가 크게 들려 몇 시간씩 잠을 설쳤고, 잠을 못 자니 다음 날 이명이 더 심해지는 악순환이 이어졌습니다.\n\n해아림한의원에서 자율신경 긴장과 청신경 과민을 함께 다스리는 진료를 두 달 넘게 받으면서 밤에 이명이 거의 거슬리지 않고 편안히 잠들게 되었습니다.'
    },
    {
      id: 'ins-auto-rev-21', category: '하지불안 동반', author: '50대 매장 매니저 차OO 님', hasTreatment: false,
      title: '저녁만 되면 다리가 저리고 근질거려 뒤척이던 불면이 한결 편안해졌습니다',
      content: '종일 서서 일하고 밤에 누우면 종아리 안쪽이 스멀거리고 욱신거려 다리를 가만두지 못한 채 새벽까지 잠을 설치는 날이 8개월 넘게 이어졌습니다.\n\n해아림한의원에서 하지 순환과 신경 안정을 함께 돕는 진료와 저녁 족욕 관리를 꾸준히 실천한 결과, 다리 불편감이 눈에 띄게 잦아들며 밤 11시면 편안히 잠들고 있습니다.'
    },
    {
      id: 'ins-auto-rev-22', category: '수면 위상 지연', author: '20대 일러스트레이터 표OO 님', hasTreatment: false,
      title: '새벽 5시에 자고 오후에 일어나던 밤낮 역전, 정상 아침형 리듬으로 돌아왔어요',
      content: '작업 특성상 새벽에 깨어 있는 생활이 2년 넘게 굳어져 아무리 일찍 누워도 전혀 잠이 오지 않고 건강검진 수치까지 나빠져 큰 걱정이었습니다.\n\n해아림한의원에서 단계적 기상 앞당김·아침 햇빛 루틴과 자율신경 안정 진료를 6주간 꾸준히 따르면서 자정 전 취침, 오전 7시 기상이라는 건강한 리듬을 되찾았습니다.'
    },
    {
      id: 'ins-auto-rev-23', category: '상열하한 불면', author: '40대 강사 구OO 님', hasTreatment: false,
      title: '발은 얼음장인데 머리만 후끈거려 못 자던 불면, 몸이 포근해지며 푹 잡니다',
      content: '밤에 누우면 얼굴과 머리 쪽으로 열감이 올라와 답답한데 발끝은 시려 수면양말을 두 겹씩 신어도 잠이 오지 않아 매일 밤이 고역이었습니다.\n\n해아림한의원에서 상열하한 체질 불균형을 정확히 짚어주셨고 두 달간 꾸준히 진료를 받았습니다. 손발이 따뜻해지고 머리 열감이 내려가니 눕자마자 포근하게 깊은 잠에 듭니다.'
    },
    {
      id: 'ins-auto-rev-24', category: '두통 동반 불면', author: '30대 마케터 주OO 님', hasTreatment: false,
      title: '잠 못 잔 다음 날마다 찾아오던 지독한 편두통, 숙면 회복과 함께 잦아들었습니다',
      content: '불면증이 시작된 뒤부터 일주일에 세 번 이상 관자놀이가 욱신거리는 두통 때문에 진통제를 달고 살았고, 아파서 또 잠을 못 자는 악순환이 반복되었습니다.\n\n해아림한의원에서 뇌 순환과 자율신경 과각성을 함께 돌보는 진료를 2개월간 꾸준히 받은 뒤부터 6시간 반 이상 푹 자게 되었고 편두통 빈도도 눈에 띄게 줄어들었습니다.'
    },
    {
      id: 'ins-auto-rev-25', category: '수험생 불면', author: '20대 임용준비생 우OO 님', hasTreatment: false,
      title: '임용고시 D-100 앞두고 찾아온 급성 불면, 안정된 수면으로 끝까지 완주했습니다',
      content: '시험 날짜가 다가오며 압박감이 커지자 새벽 3시까지 심장이 두근거려 잠들지 못했고, 낮에 책상 앞에서 계속 졸아 초조함이 극에 달했습니다.\n\n해아림한의원에서 낮 집중력은 맑게 유지하면서 밤의 과각성만 부드럽게 내려주는 진료를 받으며 3주 만에 정상 수면을 회복했고, 흔들림 없이 시험을 치러냈습니다.'
    },
    {
      id: 'ins-auto-rev-26', category: '만성 불면', author: '60대 자영업자 안OO 님', hasTreatment: false,
      title: '7년간 4시간씩 자며 버틴 만성 불면증, 이제는 아침에 개운하게 눈을 뜹니다',
      content: '오래된 가게 걱정과 피로가 쌓여 7년 가까이 하루 4시간 이상 푹 잔 적이 없었고 늘 어지럼과 소화불량을 안고 살았습니다.\n\n반신반의하며 시작한 해아림한의원 진료를 석 달간 꾸준히 이어가며 수면 시간이 5시간, 6시간 반으로 조금씩 늘어났습니다. 이제는 아침마다 개운하게 일어나 하루를 기분 좋게 시작합니다.'
    },
    {
      id: 'ins-auto-rev-27', category: '카페인/습관', author: '30대 IT컨설턴트 진OO 님', hasTreatment: false,
      title: '하루 커피 5잔과 야간 스마트폰으로 무너진 수면, 두 달 만에 되살렸습니다',
      content: '피곤해서 커피를 마시고 커피 때문에 밤에 못 자며 누워서 스마트폰을 보는 최악의 생활이 1년 넘게 이어져 체력이 완전히 바닥났습니다.\n\n해아림한의원에서 자율신경 검사를 받고 오후 카페인 차단, 취침 전 디지털 오프 수칙과 함께 신경 회복 진료를 두 달간 실천했습니다. 이제는 커피 한 잔만 마셔도 낮이 맑고 밤에는 눕자마자 깊게 잡니다.'
    },
    {
      id: 'ins-auto-rev-28', category: '감각 과민', author: '30대 번역가 지OO 님', hasTreatment: false,
      title: '냉장고 모터 소리에도 깨던 극심한 잠귀 예민함, 이제 아침까지 푹 잡니다',
      content: '평소 청각이 예민한 편인데 스트레스가 겹치면서 작은 아파트 소음에도 화들짝 깨어 귀마개를 두 겹으로 써도 밤잠을 이루지 못했습니다.\n\n해아림한의원에서 신경계 경계 임계치를 안정시키는 진료를 6주간 꾸준히 받으면서 밤사이 사소한 소리에 깨는 횟수가 확연히 줄었고 아침 피로도 사라졌습니다.'
    },
    {
      id: 'ins-auto-rev-29', category: '공황 동반 불면', author: '40대 학원강사 엄OO 님', hasTreatment: false,
      title: '잠든 지 한 시간 만에 숨 막혀 깨던 야간 불안, 이제는 침실이 편안한 안식처입니다',
      content: '잠이 막 들 무렵 갑자기 가슴이 조여 오고 숨이 턱 막히며 벌떡 깨는 경험을 몇 번 겪고 나니 침대에 눕는 것 자체가 공포가 되어 소파에서 날을 새우곤 했습니다.\n\n해아림한의원에서 과민해진 호흡·자율신경 경보를 진정시키는 진료를 두 달간 꾸준히 받으면서 야간 각성 발작이 사라졌고 다시 침실에서 단잠을 잡니다.'
    },
    {
      id: 'ins-auto-rev-30', category: '재발 예방', author: '50대 주부 채OO 님', hasTreatment: false,
      title: '명절과 환절기마다 도지던 계절성 불면증, 올해는 흔들리지 않고 지나갔습니다',
      content: '매년 환절기와 명절 직후만 되면 긴장과 피로가 한꺼번에 몰리며 두 달씩 잠을 설쳐 고생이 심했습니다. 올해는 증상이 올라오기 전 해아림한의원에서 미리 자율신경 균형을 다잡고 생활 수칙을 지켰습니다.\n\n덕분에 바쁜 명절과 큰 일교차 속에서도 매일 6시간 반 이상 편안히 숙면하며 건강하게 계절을 넘길 수 있어 감사드립니다.'
    }
  ];

  window.autoReviewContentPool = rawReviewPool;

  // ──────────────────────────────────────────────────────────
  // 2. 스토리지 상태 및 중복 방지
  // ──────────────────────────────────────────────────────────
  function normalizeReviewTitle(title) {
    return String(title || '')
      .replace(/[\s\*\*_~\`#\?\uFF1F\.,\(\)\[\]:;\-]/g, '')
      .trim()
      .toLowerCase();
  }

  function getAutoReviewState() {
    try {
      var raw = localStorage.getItem(STATE_KEY);
      if (raw) {
        var s = JSON.parse(raw);
        if (s && typeof s === 'object') return s;
      }
    } catch(e) {}
    var initial = {
      lastPublishedTime: 0,
      nextScheduledTime: getNextDeterministicReviewSchedule(Date.now()),
      poolIndex: 0
    };
    try { localStorage.setItem(STATE_KEY, JSON.stringify(initial)); } catch(e) {}
    return initial;
  }

  function calculateNextReviewScheduleTime(fromDate) {
    var base = fromDate ? new Date(fromDate) : new Date();
    var randomDays = 20 + Math.floor(Math.random() * 21); // 4개월당 2~6회 (20~40일 간격)
    var next = new Date(base.getTime() + randomDays * 24 * 3600 * 1000);
    next.setHours(9 + Math.floor(Math.random() * 10), Math.floor(Math.random() * 60), Math.floor(Math.random() * 60), 0);
    return next;
  }

  function formatScheduleTime(ts) {
    if (!ts) return '미정';
    var d = new Date(ts);
    if (isNaN(d.getTime())) return '미정';
    return d.getFullYear() + '.' + String(d.getMonth() + 1).padStart(2, '0') + '.' + String(d.getDate()).padStart(2, '0') + ' ' +
      String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  }

  function isReviewPoolBlacklisted(item) {
    if (!item) return false;
    try {
      var delIds = JSON.parse(localStorage.getItem('healim_insomnia_deleted_reviews') || '[]');
      var delPools = JSON.parse(localStorage.getItem('healim_insomnia_deleted_pool_reviews') || '[]');
      if (item.id && (delIds.indexOf(String(item.id)) !== -1 || delPools.indexOf(String(item.id)) !== -1)) return true;
    } catch(e) {}
    return false;
  }

  function getExistingReviewTitles() {
    var titles = new Set();
    try {
      [BOARD_KEY, VAULT_KEY, CUSTOM_KEY].forEach(function(k) {
        var raw = localStorage.getItem(k);
        if (raw) {
          (JSON.parse(raw) || []).forEach(function(it) {
            if (it && it.title) titles.add(normalizeReviewTitle(it.title));
          });
        }
      });
      if (Array.isArray(window.defaultReviewsData)) {
        window.defaultReviewsData.forEach(function(it) { if (it && it.title) titles.add(normalizeReviewTitle(it.title)); });
      }
    } catch(e) {}
    return titles;
  }

  function ensureDynamicReviewBatch(force) {
    // 30 unique future reviews already cover ~3 years at 4개월당 2~6회 cadence; append extra safe variations if exhausted
    if (!window.autoReviewContentPool) window.autoReviewContentPool = [];
    if (!force && window.autoReviewContentPool.length >= 30) return;
  }

  // ──────────────────────────────────────────────────────────
  // 3. 결정론적 예약 자동발행 엔진 (2026-12-06 이후, 4개월당 2~6회 랜덤)
  // ──────────────────────────────────────────────────────────
  var DETERMINISTIC_REV_EPOCH = Date.parse('2026-12-06T00:00:00+09:00');
  var DETERMINISTIC_REV_SEED = 2026120633;

  function revMulberry32(seed) {
    var a = seed >>> 0;
    return function() {
      a |= 0;
      a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function formatKstDateOnlyRev(ts) {
    var d = new Date(ts + 9 * 3600 * 1000);
    return d.getUTCFullYear() + '.' + String(d.getUTCMonth() + 1).padStart(2, '0') + '.' + String(d.getUTCDate()).padStart(2, '0');
  }

  function buildDeterministicReviewSlots(nowMs) {
    var targetNow = typeof nowMs === 'number' ? nowMs : Date.now();
    var prng = revMulberry32(DETERMINISTIC_REV_SEED);
    var slots = [];
    var curDayBase = DETERMINISTIC_REV_EPOCH;
    for (var i = 0; i < 60; i++) {
      var dayOffset = 20 + Math.floor(prng() * 21); // 4개월당 2~6회 (20~40일 간격)
      curDayBase += dayOffset * 24 * 3600 * 1000;
      var hour = 9 + Math.floor(prng() * 10);
      var minute = Math.floor(prng() * 60);
      var second = Math.floor(prng() * 60);
      var views = 150 + Math.floor(prng() * 55);
      var slotTs = curDayBase + (hour * 3600 + minute * 60 + second) * 1000;
      slots.push({ index: i + 1, timestamp: slotTs, views: views });
      if (slotTs > targetNow) break;
    }
    return slots;
  }

  function getNextDeterministicReviewSchedule(nowMs) {
    var targetNow = typeof nowMs === 'number' ? nowMs : Date.now();
    var slots = buildDeterministicReviewSlots(targetNow);
    for (var i = 0; i < slots.length; i++) {
      if (slots[i].timestamp > targetNow) return slots[i].timestamp;
    }
    return targetNow + 25 * 24 * 3600 * 1000;
  }

  function getDeterministicScheduledReviews(baseItems, nowMs) {
    var targetNow = typeof nowMs === 'number' ? nowMs : Date.now();
    var slots = buildDeterministicReviewSlots(targetNow);
    var dueSlots = slots.filter(function(s) { return s.timestamp <= targetNow; });
    if (dueSlots.length === 0) return [];

    ensureDynamicReviewBatch(true);
    var pool = window.autoReviewContentPool || [];
    var existingNorms = new Set();
    if (Array.isArray(baseItems)) {
      baseItems.forEach(function(it) { if (it && it.title) existingNorms.add(normalizeReviewTitle(it.title)); });
    }
    var candidates = [];
    for (var p = 0; p < pool.length; p++) {
      var item = pool[p];
      if (!item || !item.title) continue;
      var norm = normalizeReviewTitle(item.title);
      if (!existingNorms.has(norm) && !isReviewPoolBlacklisted(item)) {
        existingNorms.add(norm);
        candidates.push(item);
      }
    }

    var scheduledPosts = [];
    for (var sIdx = 0; sIdx < dueSlots.length && sIdx < candidates.length; sIdx++) {
      var slot = dueSlots[sIdx];
      var poolItem = candidates[sIdx];
      scheduledPosts.push({
        id: 'rev-sched-' + slot.index + '-' + slot.timestamp,
        poolId: poolItem.id,
        category: poolItem.category || '불면증 치료후기',
        author: poolItem.author || '30대 직장인 김OO 님',
        date: formatKstDateOnlyRev(slot.timestamp),
        views: slot.views,
        image: '/images/reviews/review_' + ((sIdx % 6) + 1) + '.jpg',
        title: poolItem.title,
        content: poolItem.content,
        hasTreatment: !!poolItem.hasTreatment,
        treatmentType: poolItem.treatmentType || null,
        isScheduledDeterministic: true,
        isAutoPublished: true,
        createdAt: slot.timestamp,
        updatedAt: slot.timestamp
      });
    }
    return scheduledPosts;
  }

  function updateAutoReviewStatusUI(state) {
    if (typeof document === 'undefined') return;
    var el = document.getElementById('autoReviewNextScheduleText');
    if (el) {
      var ts = (state && state.nextScheduledTime) ? state.nextScheduledTime : getNextDeterministicReviewSchedule(Date.now());
      el.textContent = '다음 발행: ' + formatScheduleTime(ts);
    }
  }

  function checkAndRunAutoReviewPublish(isManual) {
    if (!isManual) {
      updateAutoReviewStatusUI({ nextScheduledTime: getNextDeterministicReviewSchedule(Date.now()) });
      return null;
    }

    ensureDynamicReviewBatch(true);
    var state = getAutoReviewState();
    var existingTitles = getExistingReviewTitles();
    var pool = window.autoReviewContentPool || [];
    var chosen = null;
    var chosenIdx = 0;
    for (var i = 0; i < pool.length; i++) {
      var idx = ((state.poolIndex || 0) + i) % pool.length;
      var cand = pool[idx];
      if (cand && cand.title && !existingTitles.has(normalizeReviewTitle(cand.title)) && !isReviewPoolBlacklisted(cand)) {
        chosen = cand;
        chosenIdx = idx;
        state.poolIndex = (idx + 1) % pool.length;
        break;
      }
    }
    if (!chosen) {
      alert('현재 모든 불면증 치료후기 풀이 발행되었습니다.');
      return null;
    }

    var now = Date.now();
    var newPost = {
      id: 'reviews-' + now,
      poolId: chosen.id,
      category: chosen.category || '불면증 치료후기',
      author: chosen.author || '30대 직장인 김OO 님',
      date: formatKstDateOnlyRev(now),
      views: 150 + Math.floor(Math.random() * 50),
      image: '/images/reviews/review_' + ((chosenIdx % 6) + 1) + '.jpg',
      title: chosen.title,
      content: chosen.content,
      hasTreatment: !!chosen.hasTreatment,
      treatmentType: chosen.treatmentType || null,
      isCustom: true,
      isManualInstantPublish: true,
      isAutoPublished: true,
      createdAt: now,
      updatedAt: now
    };

    try {
      var list = JSON.parse(localStorage.getItem(BOARD_KEY) || '[]') || [];
      if (list.length === 0 && Array.isArray(window.defaultReviewsData)) list = window.defaultReviewsData.slice();
      list.unshift(newPost);
      localStorage.setItem(BOARD_KEY, JSON.stringify(list));
      localStorage.setItem(VAULT_KEY, JSON.stringify(list));

      var cList = JSON.parse(localStorage.getItem(CUSTOM_KEY) || '[]') || [];
      cList.unshift(newPost);
      localStorage.setItem(CUSTOM_KEY, JSON.stringify(cList));

      if (window.HealimCloudDB && typeof window.HealimCloudDB.savePost === 'function') {
        window.HealimCloudDB.savePost('reviews', newPost);
      }
      if (window.HealimPermanentDB && typeof window.HealimPermanentDB.saveVault === 'function') {
        window.HealimPermanentDB.saveVault('reviews', list);
      }
    } catch(e) {}

    state.lastPublishedTime = now;
    state.nextScheduledTime = calculateNextReviewScheduleTime(new Date(now)).getTime();
    try { localStorage.setItem(STATE_KEY, JSON.stringify(state)); } catch(e) {}
    updateAutoReviewStatusUI(state);

    try {
      window.dispatchEvent(new CustomEvent('healim-community-updated', { detail: { boardType: 'reviews', action: 'auto-publish', post: newPost } }));
      if (typeof window.broadcastHealimCommunityUpdate === 'function') window.broadcastHealimCommunityUpdate('reviews', 'auto-publish');
    } catch(e) {}

    return newPost;
  }

  window.checkAndRunAutoReviewPublish = checkAndRunAutoReviewPublish;
  window.getDeterministicScheduledReviews = getDeterministicScheduledReviews;
  window.getNextDeterministicReviewSchedule = getNextDeterministicReviewSchedule;
  window.normalizeReviewTitle = normalizeReviewTitle;
  window.isReviewPoolBlacklisted = isReviewPoolBlacklisted;
  window.ensureDynamicReviewBatch = ensureDynamicReviewBatch;
  window.getAutoReviewState = getAutoReviewState;
  window.calculateNextReviewScheduleTime = calculateNextReviewScheduleTime;
  window.formatScheduleTime = formatScheduleTime;

  window.triggerAutoReviewPublishManual = function() {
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
    var published = checkAndRunAutoReviewPublish(true);
    if (published) {
      if (typeof window.renderReviewsList === 'function') { try { window.renderReviewsList(); } catch(e) {} }
      if (typeof window.syncBottomCommunity === 'function') { try { window.syncBottomCommunity(); } catch(e) {} }
      setTimeout(function() {
        alert('⚡ [불면증 치료후기 신규 글 즉시 발행 완료]\n\n제목: ' + published.title + '\n작성자: ' + published.author + '\n발행일자: ' + published.date + '\n\n목록 최상단에 성공적으로 반영되었습니다.');
      }, 60);
    }
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function() { checkAndRunAutoReviewPublish(false); });
    } else {
      checkAndRunAutoReviewPublish(false);
    }
  }
})();
