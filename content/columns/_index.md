---
title: "불면증 임상 치료 칼럼 및 치료사례 | 해아림한의원"
description: "16여 년 임상 노하우를 바탕으로 해아림한의원 원장단이 집필한 불면증 원인, 입면장애·수면유지장애·조기각성 기전, 수면제 감약 및 호전 사례 심층 분석 칼럼입니다."
keywords: ["불면증 칼럼", "불면증 치료사례", "수면장애 치료칼럼", "불면증 한의원", "해아림한의원", "한방신경정신과 칼럼"]
canonical: "https://healim-insomnia.com/columns/"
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

        <!-- 5-Tab Community Navigation Bar -->
        <div class="community-tabs-container">
        <ul class="community-tabs-list" id="communityTabList">
        <li>
        <a href="/faq" class="community-tab-btn " data-tab="faq" style="text-decoration:none;">
        FAQ 불면증 치료 정보
        </a>
        </li>
        <li>
        <a href="/reviews" class="community-tab-btn " data-tab="reviews" style="text-decoration:none;">
        불면증 치료후기 <span class="lock-tag">🔒</span>
        </a>
        </li>
        <li>
        <a href="/youtube" class="community-tab-btn " data-tab="youtube" style="text-decoration:none;">
        불면증 유튜브
        </a>
        </li>
        <li>
        <a href="/columns" class="community-tab-btn active" data-tab="columns" style="text-decoration:none;">
        불면증 치료 칼럼
        </a>
        </li>
        <li>
        <a href="https://www.healim.com/5-6" target="_blank" rel="noopener noreferrer" class="community-tab-btn" style="text-decoration: none;">
        한약과 비용고시 ↗
        </a>
        </li>
        </ul>
        </div>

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
        <tr onclick="openDetailModal('columns', 'col-hub-78-1796343703000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">78</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">침대에 누우면 2시간씩 정신이 또렷해지는 입면장애, 대뇌 피질 과각성 분석</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.12.04</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">617</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-77-1790478042000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">77</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">수면 노력의 역설: &quot;꼭 자야 한다&quot;고 애쓸수록 잠이 달아나는 신경학적 이유</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.09.27</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">780</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-76-1783126711000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">76</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">거실 소파에서는 졸린데 침대만 가면 잠이 깨는 조건화 각성 불면증 치료사례</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.07.04</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">448</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-75-1778143541000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">75</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">잡생각과 반추 사고로 잠들지 못하는 이상적주의 성향 불면증의 뇌신경 기전</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.05.07</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">360</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-74-1770865602000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">74</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">밤 12시 이후 오히려 집중력이 오르는 야행성 수면위상지연증후군과 불면 감별</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2026.02.12</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">727</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-73-1765253402000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">73</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">몸은 녹초인데 눈이 시리고 뇌가 꺼지지 않는 VDT 시각 피로성 불면증</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2025.12.09</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1231</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-72-1759798431000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">72</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">과로와 번아웃 이후 찾아온 역설적 불면증: 부신 피로와 야간 코르티솔 역전</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2025.10.07</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">447</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-71-1752913502000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">71</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">불면증 초기 3주 골든타임: 급성 스트레스성 불면이 만성화되는 3P 모델 이해</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2025.07.19</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">710</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-70-1747103435000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">70</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">밤에 불을 끄면 소리와 빛에 극도로 예민해지는 감각 과민형 불면증 분석</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2025.05.13</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1223</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-69-1740276267000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">69</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">취침 직전 심장이 두근거리고 숨이 가빠지는 야간 심계항진형 불면증</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2025.02.23</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">378</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-68-1733971460000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">68</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">매일 새벽 2~3시에 어김없이 눈이 떠지는 수면유지장애의 생리학적 기전</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2024.12.12</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">693</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-67-1729575927000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">67</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">새벽에 식은땀과 허기짐으로 깨는 야간 반응성 저혈당과 불면증의 연결고리</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2024.10.22</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">773</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-66-1721951393000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">66</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">밤새 꿈을 서너 편씩 꾸고 아침마다 온몸이 쑤시는 다몽·비회복성 수면 분석</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2024.07.26</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">744</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-65-1716438875000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">65</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">새벽마다 소변 때문에 두세 번씩 깨는 야간뇨 동반 수면유지장애 관리법</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2024.05.23</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1113</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-64-1709613092000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">64</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">가위눌림(수면마비)과 반복 악몽이 수면 공포와 불면증을 키우는 악순환</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2024.03.05</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1526</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-63-1703059268000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">63</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">작은 통증과 근육 뭉침이 밤새 미세 각성을 부르는 근막 긴장형 불면증</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2023.12.20</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">831</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-62-1696486434000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">62</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">밤마다 이갈이와 턱관절 악물기로 깊은 잠을 방해받는 수면 브럭시즘 분석</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2023.10.05</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1449</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-61-1691480436000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">61</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">잠든 지 1시간 만에 숨 막히며 벌떡 깨는 야간 공황발작과 불면증의 경계</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2023.08.08</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">530</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-60-1685435427000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">60</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">밤사이 식은땀(도한)과 상열하한으로 잠을 설치는 체온 조절 불균형 불면증</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2023.05.30</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">481</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-59-1678678901000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">59</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">환절기·장마철마다 불면증이 도지는 기상 민감성과 세로토닌 변동 분석</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2023.03.13</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1517</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-58-1673486547000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">58</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">새벽 4~5시에 눈이 떠져 다시 못 자는 조기각성 불면증과 생체시계 위상 전진</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2023.01.12</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">577</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-57-1665907213000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">57</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">수면제(졸피뎀) 장기 복용의 내성과 의존성, 안전한 4단계 감약(테이퍼링) 로드맵</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2022.10.16</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1491</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-56-1661574332000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">56</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">항히스타민 수면유도제(일반의약품) 매일 복용해도 괜찮을까? 주의사항과 한계</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2022.08.27</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1516</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-55-1654392108000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">55</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">정신과 수면제·항우울제와 불면증 한약의 안전한 병용 원칙과 시너지</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2022.06.05</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1619</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-54-1647572078000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">54</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">멜라토닌 영양제와 서방정, 먹어도 효과가 없다면 무엇이 문제일까?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2022.03.18</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1286</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-53-1642379457000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">53</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">주말 몰아자기가 부르는 &quot;사회적 시차&quot;와 월요일 극심한 불면증의 과학</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2022.01.17</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1743</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-52-1636179723000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">52</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">잠을 부르는 아데노신 수면 압력의 원리와 낮잠이 밤잠을 망치는 구조</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2021.11.06</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1198</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-51-1630552657000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">51</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">해외 출장·장거리 비행 후 시차 불면이 만성 수면장애로 번지지 않게 막는 법</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2021.09.02</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">848</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-50-1622956442000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">50</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">수면다원검사 vs HRV 자율신경·뇌파 검사: 내 불면증에 꼭 필요한 검사는?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2021.06.06</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">877</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-49-1617936700000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">49</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">만성 불면증 치료 기간과 회복 4단계: 조급함을 내려놓아야 빨라지는 이유</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2021.04.09</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1216</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-48-1611383943000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">48</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">갱년기 여성의 밤을 흔드는 안면홍조·야간 발한 불면증과 음허화동 치료</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2021.01.23</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1625</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-47-1604449067000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">47</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">생리 전(PMS)과 배란기마다 유독 잠이 안 오는 여성 호르몬 주기성 불면증</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2020.11.04</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">863</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-46-1598061411000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">46</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">출산 후 아이가 통잠을 자는데도 엄마는 못 자는 산후 과각성 불면증</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2020.08.22</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">727</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-45-1593050001000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">45</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">노년기 수면 구조 변화와 만성 불면증: &quot;나이 들면 잠이 없다&quot;는 오해 바로잡기</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2020.06.25</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1280</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-44-1586762430000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">44</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">고3 수험생·공시생의 시험 불안성 불면증과 낮 집중력 보호 전략</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2020.04.13</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">863</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-43-1580690292000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">43</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">소아·청소년 입면곤란과 야경증: 성장 호르몬과 학습력을 지키는 수면 관리</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2020.02.03</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">775</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-42-1573789003000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">42</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">가족 간병과 사별 스트레스 이후 굳어진 만성 불면증의 심신 회복 가이드</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2019.11.15</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">873</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-41-1567317934000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">41</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">은퇴 이후 생활 리듬 상실로 찾아오는 중장년 전환기 불면증 예방법</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2019.09.01</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">739</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-40-1561333505000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">40</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">임신 중기·후기 불면증: 안전한 비약물 관리와 체위·호흡 이완 가이드</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2019.06.24</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">833</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-39-1556241214000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">39</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">사춘기 이후 시작된 오랜 예민 체질 불면증, 타고난 신경 과민도 바꿀 수 있을까?</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2019.04.26</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">890</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-38-1548922879000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">38</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">중년 남성의 직장 압박·혈압 상승과 동반되는 코르티솔형 불면증 관리</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2019.01.31</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1913</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-37-1543300305000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">37</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">가족력이 있는 불면증: 유전적 취약성을 이겨내는 생활·한방 예방 전략</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2018.11.27</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1233</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-36-1536537480000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">36</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">3교대 간호사·야간근무자를 위한 교대근무 수면장애(SWSD) 생존·회복 가이드</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2018.09.10</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1116</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-35-1529558838000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">35</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">오후 커피 한 잔의 숨은 대가: 카페인 반감기와 깊은 서파 수면 파괴 기전</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2018.06.21</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1774</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-34-1525591238000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">34</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">잠들기 위해 마시는 &quot;수면주(혼술)&quot;가 새벽 3시 각성과 코골이를 부르는 이유</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2018.05.06</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1541</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-33-1518402619000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">33</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">밤 10시 헬스장 운동 후 잠이 더 안 오는 이유: 운동 시간대와 심부 체온의 과학</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2018.02.12</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1332</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-32-1513146762000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">32</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">침실 온도 19~21도와 60분 전 미온수 족욕이 깊은 숙면을 여는 생리적 원리</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2017.12.13</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1049</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-31-1506148388000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">31</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">숙면에 도움이 되는 영양소와 한방차: 트립토판·마그네슘·볶은 산조인의 원리</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2017.09.23</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1130</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-30-1498984582000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">30</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">늦은 야식과 취침 직전 과식이 밤잠을 산산조각 내는 소화기-수면 축 기전</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2017.07.02</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1934</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-29-1494639534000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">29</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">아침 햇빛 20분이 밤 11시 멜라토닌 스위치를 예약하는 일주기 광생물학</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2017.05.13</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1847</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-28-1488097800000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">28</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">침실 조명 색온도와 암막 관리: 미세한 LED 불빛도 숙면을 방해하는 이유</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2017.02.26</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1672</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-27-1481763640000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">27</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">니코틴과 흡연이 입면을 지연시키고 새벽 금단 각성을 일으키는 기전</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2016.12.15</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2032</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-26-1474867612000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">26</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">취침 전 5분 4-6 구순 복식호흡과 점진적 근육이완법(PMR) 실전 가이드</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2016.09.26</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1193</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-25-1468565827000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">25</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">아로마 향기와 백색소음·이완 음악: 청각·후각 자극이 뇌 변연계에 미치는 영향</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2016.07.15</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1722</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-24-1462500839000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">24</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">불면증 환자를 위한 수면 일지 작성법: 내 수면 효율(%)을 정확히 계산하기</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2016.05.06</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1322</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-23-1456797860000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">23</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">단기 다이어트와 극단적 저탄수화물 식단이 밤 불면증을 유발하는 대사 기전</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2016.03.01</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1463</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-22-1449207091000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">22</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">불면증과 우울증의 양방향 악순환: 세로토닌-편도체 회로 통합 치료 전략</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2015.12.04</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2007</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-21-1443144442000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">21</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">불안장애·범불안과 동반된 불면증: 끝없는 걱정이 밤의 교감신경을 켜는 기전</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2015.09.25</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2085</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-20-1437108184000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">20</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">위식도역류·담적·기능성 소화불량이 밤잠을 깨우는 장-뇌 축(Gut-Brain Axis) 불면</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2015.07.17</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1961</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-19-1432175242000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">19</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">뒷목 경직·거북목과 불면증의 숨은 연결고리: 상부 경추와 두개천골요법(CST)</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2015.05.21</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1612</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-18-1426033991000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">18</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">밤만 되면 다리가 근질거리고 저려 잠 못 드는 하지불안증후군(RLS) 감별과 치료</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2015.03.11</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1473</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-17-1418442138000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">17</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">코골이와 폐쇄성 수면무호흡증이 만드는 숨은 불면증: 아침 두통과 주간 졸림</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2014.12.13</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1073</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-16-1413679853000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">16</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">조용한 밤 귓속에서 울리는 이명과 불면증의 이중고: 청신경 과민 안정화</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2014.10.19</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1503</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-15-1406449717000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">15</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">만성 편두통·긴장성 두통과 불면증이 함께 오는 뇌혈관·삼차신경 기전</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2014.07.27</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2256</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-14-1401592048000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">14</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">기립성 어지럼증·만성 피로와 동반된 불면증: 자율신경 실조 회복이 핵심</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2014.06.01</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1820</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-13-1393643776000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">13</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">불면증과 브레인포그·기억력 감퇴: 깊은 수면 중 뇌 노폐물 청소(글림프 시스템)</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2014.03.01</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1219</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-12-1388370413000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">12</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">갑상선 기능 이상·빈혈·혈당 변동 등 이차성 불면증을 감별해야 하는 신호</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2013.12.30</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1876</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-11-1383352329000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">11</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">만성 피부 가려움·아토피·알레르기 비염이 밤잠을 깨우는 야간 히스타민 기전</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2013.11.02</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1285</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-10-1375421116000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">10</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">불면증 인지행동치료(CBT-I) 5대 핵심 전략과 한방 치료 병행의 임상적 가치</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2013.08.02</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1809</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-9-1369731312000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">9</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">수면제한요법(SRT)의 오해와 진실: 덜 누워 있을수록 더 깊게 자는 역설</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2013.05.28</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1302</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-8-1363498886000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">8</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">한의학적 불면증 4대 변증 유형: 심화항진·간기울결·심비양허·음허화동 비교</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2013.03.17</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2364</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-7-1358483463000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">7</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">불면증 대표 본초의 현대 약리학: 볶은 산조인·원지·복신·용안육의 신경 작용</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2013.01.18</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2323</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-6-1351644612000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">6</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">뇌파 바이오피드백(뉴로피드백)과 SMR 뇌파 강화가 숙면 유지력을 키우는 원리</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2012.10.31</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1442</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-5-1344986252000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">5</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">귀와 손목의 숙면 경혈(신문·내관·안면혈) 지압이 자율신경을 안정시키는 원리</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2012.08.15</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2020</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-4-1339313319000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">4</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">수면 트래커·스마트워치 수면 점수에 집착할수록 불면증이 심해지는 &quot;오소섬니아&quot;</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2012.06.10</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2153</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-3-1332137203000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">3</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">불면증 호전 후 재발을 막는 3가지 평생 수면 면역 습관: 스트레스 날 대처법</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2012.03.19</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">1757</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-2-1326254129000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">2</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">부부·가족의 코골이와 생활 패턴 차이로 생기는 동반 수면 방해 해결 전략</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2012.01.11</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2356</td>
        </tr>
        <tr onclick="openDetailModal('columns', 'col-hub-1-1320541162000')" class="cursor-pointer hover:bg-[#f6fafb] transition-colors">
          <td class="col-th-num" style="text-align: center; color: #888;">1</td>
          <td class="col-th-title font-medium text-[#0d3a42] hover:text-[#1c6e78]">불면증 극복은 &quot;잠과의 싸움&quot;이 아니라 &quot;낮과 밤의 균형 회복&quot;에서 시작됩니다</td>
          <td class="col-desktop-only" style="text-align: center; color: #555;">해아림한의원</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2011.11.06</td>
          <td class="col-desktop-only" style="text-align: center; color: #888;">2362</td>
        </tr>
        </tbody>
        </table>
        </div>
        <div class="healim-pagination-wrapper mb-10" id="columnsPaginationContainer"></div>
        </div>

        <!-- ══════════════════════════════════════════════════════════════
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
        </div>

        <!-- ══════════════════════════════════════════════════════════════
        UNIVERSAL WRITE MODAL (healim-tic 1:1 Spec)
        ══════════════════════════════════════════════════════════════ -->
        <div class="healim-modal-backdrop" id="writeModalBackdrop">
        <div class="healim-modal-dialog healim-write-dialog">
        <!-- Top Bar: Left < (Back), Center Dynamic Title, Right 작성 Submit Button -->
        <div class="healim-write-header">
        <button type="button" class="healim-write-back-btn" onclick="closeWriteModal()" title="뒤로가기">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
        <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
        </button>
        <h3 class="healim-write-title" id="writeModalTitle">FAQ</h3>
        <button type="submit" form="writePostForm" class="healim-write-submit-btn">작성</button>
        </div>

        <form id="writePostForm" onsubmit="handlePostSubmit(event)" class="healim-write-form">
        <input type="hidden" id="postBoardType" value="faq" />
        <input type="hidden" id="postEditId" value="" />

        <!-- Category Pills Row (Hidden for all boards) -->
        <div id="categoryFormGroup" class="healim-write-cat-row" style="display: none;">
        <span class="cat-label">분류:</span>
        <div id="categoryPillsWrapper" class="cat-pills-wrapper">
        <!-- Dynamically populated pills -->
        </div>
        <input type="hidden" id="postCategory" value="" />
        </div>

        <!-- Row 1: Split 2 columns: 작성자 이름 | 비밀번호 -->
        <div class="healim-write-row-split">
        <div class="healim-write-col">
        <input type="text" id="postAuthor" value="해아림한의원" placeholder="해아림한의원" required />
        </div>
        <div class="healim-write-col">
        <input type="password" id="postPassword" placeholder="비밀번호" oninput="checkAdminPassword(this.value)" />
        </div>
        </div>

        <!-- Row 2: Full-width 제목 -->
        <div class="healim-write-row-title">
        <input type="text" id="postTitle" placeholder="제목" required />
        </div>

        <!-- Youtube Video URL (Only for Youtube board) -->
        <div id="youtubeUrlGroup" class="healim-write-youtube-group" style="display: none;">
        <label for="postYoutubeUrl">유튜브 영상 URL 또는 영상 ID</label>
        <input type="text" id="postYoutubeUrl" class="modal-input" placeholder="예: https://www.youtube.com/watch?v=51rIQ1T5dIU" />
        </div>

        <!-- Row 3: Left [대표 이미지 설정] & Chip | Right [🔒] Secret Post Toggle -->
        <div id="imageUploadGroup" class="healim-write-row-meta">
        <div class="healim-write-meta-left">
        <input type="file" id="postImageInput" accept="image/*" style="display: none;" onchange="handleImageSelect(event)" />
        <input type="file" id="postInlineImageInput" accept="image/*" multiple style="display: none;" onchange="handleInlineImageSelect(event)" />
        <button type="button" class="btn-set-featured-img" onclick="document.getElementById('postImageInput').click()" title="대표 이미지 파일 첨부">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
        <circle cx="8.5" cy="8.5" r="1.5"></circle>
        <polyline points="21 15 16 10 5 21"></polyline>
        </svg>
        <span>대표 이미지 설정</span>
        </button>
        <div id="selectedImageChip" class="selected-img-chip" style="display: none;">
        <span id="selectedImageName">선택된 사진 없음</span>
        <button type="button" id="btnRemoveImage" onclick="removeSelectedImage()" title="삭제">&times;</button>
        </div>
        </div>
        <div id="secretFormGroup" class="healim-write-meta-right">
        <input type="checkbox" id="postIsSecret" style="display: none;" onchange="updateSecretLockState()" />
        <button type="button" id="btnToggleSecret" onclick="toggleSecretPost()" title="비밀글 설정 (클릭하여 켜기/끄기)">
        <svg id="secretLockIcon" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
        <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
        </svg>
        </button>
        </div>
        </div>

        <!-- Attached Representative Image Preview Container -->
        <div id="imagePreviewContainer" style="display: none; padding: 10px 20px; background: #f8fafb; border-bottom: 1px solid #edf2f4;">
        <div class="healim-preview-card">
        <img id="imagePreview" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="대표 이미지 미리보기" decoding="async" />
        <button type="button" class="btn-remove-preview" onclick="removeSelectedImage()" title="사진 제거">&times;</button>
        <span class="preview-badge">대표 이미지</span>
        </div>
        </div>

        <!-- Row 4: healim-tic Rich Text Editor Icon Toolbar -->
        <div class="healim-toolbar-row">
        <button type="button" class="healim-tool-btn" title="본문 사진 첨부 (커서 위치에 삽입)" onmousedown="event.preventDefault()" onclick="triggerInlineImageUpload()">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="영상 링크" onmousedown="event.preventDefault()" onclick="insertEditorFormat('video')">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="링크 삽입" onmousedown="event.preventDefault()" onclick="insertEditorFormat('link')">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="자료/문서 서식" onmousedown="event.preventDefault()" onclick="insertEditorFormat('doc')">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
        </button>
        <span class="healim-tool-sep">|</span>
        <button type="button" class="healim-tool-btn" title="글자 크기 / 제목" onmousedown="event.preventDefault()" onclick="insertEditorFormat('heading')">
        <span style="display:inline-flex;align-items:center;gap:1px;font-size:13px;font-weight:700;font-family:sans-serif;">T<span style="font-size:10px;">T</span><svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-left:1px;"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
        </button>
        <button type="button" class="healim-tool-btn" title="굵게 (Bold)" onmousedown="event.preventDefault()" onclick="insertEditorFormat('bold')">
        <strong style="font-size: 13.5px; font-weight: 800;">B</strong>
        </button>
        <button type="button" class="healim-tool-btn" title="기울임 (Italic)" onmousedown="event.preventDefault()" onclick="insertEditorFormat('italic')">
        <em style="font-size: 13.5px; font-family: serif; font-weight: bold;">I</em>
        </button>
        <button type="button" class="healim-tool-btn" title="밑줄 (Underline)" onmousedown="event.preventDefault()" onclick="insertEditorFormat('underline')">
        <u style="font-size: 13.5px; font-weight: 600;">U</u>
        </button>
        <button type="button" class="healim-tool-btn" title="취소선 (Strike)" onmousedown="event.preventDefault()" onclick="insertEditorFormat('strike')">
        <s style="font-size: 13.5px; font-weight: 600;">S</s>
        </button>
        <button type="button" class="healim-tool-btn" title="가운데 정렬" onmousedown="event.preventDefault()" onclick="insertEditorFormat('align')">
        <span style="display:inline-flex;align-items:center;gap:1px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="21" y1="6" x2="3" y2="6"/><line x1="17" y1="12" x2="7" y2="12"/><line x1="19" y1="18" x2="5" y2="18"/></svg><svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-left:1px;"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
        </button>
        <button type="button" class="healim-tool-btn" title="글자색" onmousedown="event.preventDefault()" onclick="insertEditorFormat('color')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="서식 지우기" onmousedown="event.preventDefault()" onclick="insertEditorFormat('clear')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 2l4 4"/><path d="M14.5 5.5l4 4"/><path d="M2.5 17.5l9.5-9.5 4 4-9.5 9.5H2.5v-4z"/></svg>
        </button>
        <span class="healim-tool-sep">|</span>
        <button type="button" class="healim-tool-btn" title="인용구" onmousedown="event.preventDefault()" onclick="insertEditorFormat('quote')">
        <span style="font-size: 15px; font-weight: bold; line-height: 1;">❝</span>
        </button>
        <button type="button" class="healim-tool-btn" title="구분선" onmousedown="event.preventDefault()" onclick="insertEditorFormat('hr')">
        <span style="font-size: 14px; font-weight: bold; line-height: 1;">―</span>
        </button>
        <button type="button" class="healim-tool-btn" title="글머리 기호 목록" onmousedown="event.preventDefault()" onclick="insertEditorFormat('ul')">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="9" y1="6" x2="20" y2="6"/><line x1="9" y1="12" x2="20" y2="12"/><line x1="9" y1="18" x2="20" y2="18"/><circle cx="4" cy="6" r="2" fill="currentColor"/><circle cx="4" cy="12" r="2" fill="currentColor"/><circle cx="4" cy="18" r="2" fill="currentColor"/></svg>
        </button>
        <button type="button" class="healim-tool-btn" title="번호 목록" onmousedown="event.preventDefault()" onclick="insertEditorFormat('ol')">
        <span style="display:inline-flex;align-items:center;gap:1px;"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="10" y1="6" x2="21" y2="6"/><line x1="10" y1="12" x2="21" y2="12"/><line x1="10" y1="18" x2="21" y2="18"/><path d="M4 6h1v4"/><path d="M4 10h2"/><path d="M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"/></svg><svg width="7" height="7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" style="margin-left:1px;"><polyline points="6 9 12 15 18 9"></polyline></svg></span>
        </button>
        </div>

        <!-- Row 5: Content Area with Rich Visual WYSIWYG Editor -->
        <div class="healim-write-row-content">
        <div id="postContentEditor" class="healim-content-editor" contenteditable="true" data-placeholder="내용을 입력해주세요. (사진 아이콘 클릭 또는 사진 복사 붙여넣기(Ctrl+V)로 본문에 사진을 넣을 수 있습니다)"></div>
        <textarea id="postContent" style="display: none !important;" tabindex="-1" aria-hidden="true" disabled></textarea>
        </div>

        <!-- Admin-only Custom Date & Views Override (healim0071 / Super Admin) -->
        <div id="adminCustomOptionsGroup" class="healim-admin-override-box" style="display: none;">
        <div class="override-title">
        <span>👑 최고관리자 권한: 작성일자 및 조회수 임의 지정</span>
        </div>
        <div class="override-inputs">
        <div>
        <label for="postCustomDate">작성일자 지정 (선택)</label>
        <input type="text" id="postCustomDate" class="modal-input" placeholder="예: 2026.08.15 (미입력시 오늘)" />
        </div>
        <div>
        <label for="postCustomViews">초기 조회수 설정 (선택)</label>
        <input type="number" id="postCustomViews" class="modal-input" placeholder="예: 1250 (미입력시 1)" />
        </div>
        </div>
        </div>
        </form>
        </div>
        </div>

        <!-- ══════════════════════════════════════════════════════════════
        UNIVERSAL DETAIL VIEW MODAL
        ══════════════════════════════════════════════════════════════ -->
        <div class="healim-modal-backdrop" id="customColumnModalBackdrop" style="z-index: 100050;">
        <div class="healim-modal-dialog" style="max-width: 740px; width: 95%; max-height: 92vh; display: flex; flex-direction: column;">
        <!-- Header -->
        <div class="healim-modal-header" style="padding-bottom: 0.85rem; border-bottom: 1px solid #e2e8ea; display: flex; align-items: center; justify-content: space-between;">
          <div class="flex items-center gap-2">
            <span class="px-2 py-0.5 text-xs font-bold bg-[#1c6e78] text-white rounded">치료칼럼</span>
            <h3 class="text-base font-bold text-[#0d3a42] m-0">✍️ 제목설정 맞춤 치료칼럼 즉시발행</h3>
          </div>
          <button type="button" class="btn-modal-close text-xl text-gray-500 hover:text-gray-800 cursor-pointer p-1" onclick="closeCustomTitleColumnModal()">&times;</button>
        </div>

        <!-- Body (Scrollable) -->
        <div style="overflow-y: auto; padding: 1rem 0; flex: 1;">
          <div class="p-3 bg-[#f0f7f8] border border-[#badfe3] rounded-lg text-xs text-[#0d3a42] leading-relaxed mb-4">
            💡 <strong>발행 안내</strong>: 발행하고자 하는 칼럼의 제목(환자 호소 증상, 연령, 불면 유형 등)을 입력하고 바로 아래의 <strong>[제목작성 즉시발행]</strong> 버튼을 누르면, 세팅된 임상 기준(정부 통계치, 1:1 환자 맞춤 한약 처방, 불면증·뇌 과각성 기전, 필수 3대 링크 등)에 맞춘 고품질 본문이 자동 생성됩니다. 생성된 본문은 직접 수정이 가능하며, 하단의 <strong>[확인 (포스팅)]</strong>을 누르면 치료칼럼에 즉시 발행됩니다.
          </div>

          <!-- 1. 제목 입력창 -->
          <div class="mb-3">
            <label for="customColTitleInput" class="block text-xs font-bold text-[#0d3a42] mb-1.5 flex items-center justify-between">
              <span>칼럼 제목 <span class="text-rose-500">*</span></span>
              <span class="text-[11px] text-gray-500 font-normal">예: 새벽 3시마다 깨어 잠 못 이루는 40대 만성 불면증 치료사례</span>
            </label>
            <input type="text" id="customColTitleInput" class="w-full px-3.5 py-2.5 text-sm border border-[#badfe3] rounded-lg focus:outline-none focus:border-[#1c6e78] focus:ring-1 focus:ring-[#1c6e78] bg-white font-semibold text-[#222222]" placeholder="발행할 칼럼의 제목을 구체적으로 입력하세요..." />
          </div>

          <!-- 2. 바로 아래 붙어있는 '제목작성 즉시발행' 버튼 -->
          <div class="mb-4">
            <button type="button" id="btnGenerateCustomColContent" onclick="generateCustomColumnContentByTitle()" class="w-full py-2.5 px-4 bg-gradient-to-r from-[#1c6e78] to-[#0d3a42] hover:from-[#0d3a42] hover:to-[#1c6e78] text-white text-sm font-bold rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer">
              <span>⚡ 제목작성 즉시발행 (제목 맞춤형 본문 자동 생성)</span>
            </button>
          </div>

          <!-- 3. 핵심 요약 (선택) -->
          <div class="mb-3">
            <label for="customColSummaryInput" class="block text-xs font-bold text-[#0d3a42] mb-1">핵심 요약 (목록 노출용)</label>
            <input type="text" id="customColSummaryInput" class="w-full px-3 py-2 text-xs border border-[#badfe3] rounded-lg focus:outline-none focus:border-[#1c6e78] bg-white text-[#444444]" placeholder="본문 생성 시 자동 추출되며 필요시 직접 수정할 수 있습니다." />
          </div>

          <!-- 4. 본문 내용 에디터 (수정 가능한 상태) -->
          <div class="mb-3">
            <label for="customColContentInput" class="block text-xs font-bold text-[#0d3a42] mb-1 flex items-center justify-between">
              <span>칼럼 본문 내용 (자유롭게 검토 및 수정 가능) <span class="text-rose-500">*</span></span>
              <span id="customColCharCount" class="text-[11px] text-gray-500 font-normal">0자</span>
            </label>
            <textarea id="customColContentInput" rows="13" class="w-full px-3.5 py-2.5 text-xs border border-[#badfe3] rounded-lg focus:outline-none focus:border-[#1c6e78] bg-[#fbfdfd] leading-relaxed text-[#333333] font-sans" oninput="var cc = document.getElementById('customColCharCount'); if (cc) cc.textContent = this.value.length + '자';" placeholder="상단에 제목을 입력한 후 [제목작성 즉시발행] 버튼을 누르면 이곳에 맞춤 칼럼 본문이 자동 생성되어 수정 가능한 상태로 표시됩니다..."></textarea>
          </div>

          <input type="hidden" id="customColImageInput" value="/images/columns/column_1_palpitation.svg" />
        </div>

        <!-- Footer: 아래에 있는 확인 버튼 -->
        <div class="modal-footer pt-3 border-t border-[#edf2f4] flex items-center justify-between">
          <span class="text-xs text-gray-500">작성자: <strong>해아림한의원</strong> | 카테고리: <strong>칼럼</strong></span>
          <div class="flex items-center gap-2">
            <button type="button" onclick="closeCustomTitleColumnModal()" class="px-4 py-2 text-xs font-medium text-[#666666] bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors cursor-pointer">취소</button>
            <button type="button" id="btnConfirmPublishCustomColumn" onclick="publishCustomColumnPost()" class="px-5 py-2 text-xs font-bold text-white bg-[#0d3a42] hover:bg-[#1c6e78] rounded-lg shadow-sm transition-all flex items-center gap-1.5 cursor-pointer">
              <span>✅ 확인 (치료칼럼에 즉시 포스팅)</span>
            </button>
          </div>
        </div>
        </div>
        </div>

        <div class="healim-modal-backdrop" id="detailModalBackdrop">
        <div class="healim-modal-dialog">
        <div class="healim-modal-header">
        <div class="flex items-center gap-2">
        <span class="post-badge" id="detailModalCategory">분류</span>
        <h3 class="healim-modal-title" id="detailModalTitle" style="margin: 0; font-size: 1.15rem;">제목</h3>
        </div>
        <button type="button" class="btn-modal-close" onclick="closeDetailModal()">&times;</button>
        </div>
        <div class="flex items-center justify-between text-xs text-[#888888] pb-3 border-b border-[#edf2f4] mb-4">
        <div>
        작성자: <strong class="text-[#0d3a42]" id="detailModalAuthor">원장단</strong>
        <span class="mx-2">|</span>
        등록일: <span id="detailModalDate">2026.09.06</span>
        </div>
        <div>
        조회수: <span id="detailModalViews">1</span>
        </div>
        </div>
        <div id="detailModalYoutubeArea" class="mb-4" style="display: none;"></div>
        <div id="detailModalImageArea" class="mb-4" style="display: none;">
        <img id="detailModalImage" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==" alt="첨부 사진" class="w-full max-h-[380px] object-contain rounded-xl border border-[#badfe3] bg-[#f8fafb]" onerror="this.onerror=null; this.parentElement.style.display='none';" decoding="async" />
        </div>
        <div id="detailModalContent" class="text-sm text-[#333333] leading-relaxed py-2 min-h-[120px]">
        내용이 여기에 표시됩니다.
        </div>
        <div class="modal-footer" style="display: flex; justify-content: space-between; align-items: center;">
        <div class="flex items-center gap-2">
        <button type="button" id="btnDetailModalEdit" style="display:none; background:#1c6e78; color:white; padding:8px 14px; border-radius:6px; font-size:12px; font-weight:600; border:none; cursor:pointer;" onclick="handleEditCurrentPost()">✏️ 수정</button>
        <button type="button" id="btnDetailModalDelete" style="display:none; background:#dc2626; color:white; padding:8px 14px; border-radius:6px; font-size:12px; font-weight:600; border:none; cursor:pointer;" onclick="handleDeleteCurrentPost()">🗑️ 최고관리자 권한 삭제</button>
        </div>
        <div>
        <button type="button" class="btn-modal-cancel" onclick="closeDetailModal()">닫기</button>
        </div>
        </div>
        </div>
        </div>

        <!-- ══════════════════════════════════════════════════════════════
        COMMUNITY ENGINES & REAL-TIME SYNCHRONIZATION (INSOMNIA SSOT)
        ══════════════════════════════════════════════════════════════ -->
        <script src="/js/auto_faq_engine.js?v=20261206_insomnia_v2" defer></script>
        <script src="/js/auto_column_engine.js?v=20261206_insomnia_v2" defer></script>
        <script src="/js/auto_review_engine.js?v=20261206_insomnia_v2" defer></script>
        <script src="/js/healim_cloud_db.js?v=20261206_insomnia_v2" defer></script>
        <script src="/js/healim_community_engine.js?v=20261206_insomnia_v2" defer></script>
---
