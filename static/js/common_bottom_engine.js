(function() {
  if (window.__HEALIM_BOTTOM_INIT) return;
  window.__HEALIM_BOTTOM_INIT = true;

  function safeSet(k, v) {
    try { localStorage.setItem(k, v); } catch(e) {}
  }

  // One-time SSOT cache cleanup across PC & Mobile (v20261120)
  try {
    var BOTTOM_RESET_KEY = 'healim_ssot_unified_v20261120';
    if (!localStorage.getItem(BOTTOM_RESET_KEY)) {
      ['faq', 'columns', 'reviews'].forEach(function(bk) {
        localStorage.removeItem('healim_insomnia_board_' + bk);
        localStorage.removeItem('healim_insomnia_vault_' + bk);
        localStorage.removeItem('healim_ssot_sync_20261015_' + bk);
        var cKey = 'healim_insomnia_custom_' + bk + '_posts';
        try {
          var rawC = localStorage.getItem(cKey);
          if (rawC) {
            var kept = (JSON.parse(rawC) || []).filter(function(p) {
              if (!p || !p.id) return false;
              var sid = String(p.id);
              return p.isEdited === true || p.isManualCustom === true || p.isManualInstantPublish === true ||
                (p.isCustom === true && !p.isAutoPublished && !/^(faq-auto-|col-auto-|col-p51-|faq-hub-|col-hub-|faq-sched-|col-sched-|rev-sched-|reviews-\d{10,})/.test(sid));
            });
            safeSet(cKey, JSON.stringify(kept));
          }
        } catch(e) { localStorage.removeItem(cKey); }
      });
      localStorage.removeItem('healim_community_posts_v2');
      localStorage.removeItem('healim_auto_faq_state');
      localStorage.removeItem('healim_auto_column_state');
      localStorage.removeItem('healim_auto_review_state');
      localStorage.removeItem('healim_dynamic_faq_pool');
      localStorage.removeItem('healim_dynamic_column_pool');
      localStorage.removeItem('healim_dynamic_review_pool');
      safeSet(BOTTOM_RESET_KEY, 'true');
    }
  } catch(e) {}

  // Lightweight hub cache (populated dynamically via HealimCloudDB single cached fetch — avoids 600KB inline HTML bloat)
  var hubCache = { faq: [], reviews: [], columns: [], youtube: [] };

  function getFallbackSeed(boardKey) {
    if (hubCache[boardKey] && hubCache[boardKey].length > 0) return hubCache[boardKey];
    if (boardKey === 'faq' && Array.isArray(window.defaultFaqList) && window.defaultFaqList.length > 0) return window.defaultFaqList;
    if (boardKey === 'reviews' && Array.isArray(window.defaultReviewsList) && window.defaultReviewsList.length > 0) return window.defaultReviewsList;
    if (boardKey === 'columns' && Array.isArray(window.defaultColumnsList) && window.defaultColumnsList.length > 0) return window.defaultColumnsList;
    if (boardKey === 'youtube' && Array.isArray(window.defaultYoutubeList) && window.defaultYoutubeList.length > 0) return window.defaultYoutubeList;
    return [];
  }

  // High-Precision Chronological Scoring Function
  function getItemTimeScore(item, index, totalLength) {
    if (!item) return 0;
    var idStr = String(item.id || '');
    var idMatch = idStr.match(/(\d{10,14})/);
    var idTimestamp = idMatch ? parseInt(idMatch[1], 10) : 0;
    if (idTimestamp >= 1000000000 && idTimestamp < 10000000000) idTimestamp *= 1000;
    if (idTimestamp >= 1577836800000) return idTimestamp;

    var dateScore = 0;
    if (item.date) {
      var cleanDate = String(item.date).replace(/\./g, '-').trim();
      if (/^\d{4}-\d{2}-\d{2}$/.test(cleanDate)) cleanDate += 'T00:00:00+09:00';
      var td = new Date(cleanDate).getTime();
      if (!isNaN(td)) dateScore = td;
    }

    var subDayOffset = 0;
    var ytMatch = idStr.match(/^yt-(\d+)$/i);
    if (ytMatch) {
      subDayOffset = 100000 - parseInt(ytMatch[1], 10) * 1000;
    } else {
      var colIdx = item.colIndex || item.poolIndex || 0;
      subDayOffset = colIdx > 0 ? (colIdx * 1000) : (totalLength - (index || 0));
    }
    return dateScore > 0 ? (dateScore + subDayOffset) : subDayOffset;
  }

  function sortItemsByTime(items) {
    var total = items.length;
    var scored = items.map(function(item, idx) {
      return { item: item, score: getItemTimeScore(item, idx, total), origIdx: idx };
    });
    scored.sort(function(a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.origIdx - b.origIdx;
    });
    return scored.map(function(s) { return s.item; });
  }

  function extractYoutubeId(url) {
    if (!url) return '';
    url = String(url).trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(url)) return url;
    var match = url.match(/(?:youtu\.be\/|(?:www\.|m\.)?(?:youtube|youtube-nocookie)\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=|shorts\/)|img\.youtube\.com\/vi\/)([a-zA-Z0-9_-]{11})/);
    return (match && match[1]) ? match[1] : '';
  }

  function normalizeTitleForDeduplication(t) {
    if (!t) return '';
    return String(t)
      .replace(/^Q[\.:\s\-]+/i, '')
      .replace(/^칼럼[\.:\s\-]+/i, '')
      .replace(/[\s\*\*_~\`#\?\uFF1F\.,\(\)\[\]:;\-]/g, '')
      .trim()
      .toLowerCase();
  }

  function mergeUniqueItems(primaryList, secondaryList) {
    var seenIds = {};
    var seenTitles = {};
    var seenVids = {};
    var merged = [];

    function pushItem(it) {
      if (!it) return;
      var strId = it.id ? String(it.id).trim() : '';
      if (strId && seenIds[strId]) return;

      var vId = extractYoutubeId(it.youtube_id || it.videoEmbed || it.thumb || it.youtubeUrl || '');
      if (vId && seenVids[vId]) return;

      if (it.title) {
        var normT = normalizeTitleForDeduplication(it.title);
        if (normT && seenTitles[normT]) return;
        if (normT) seenTitles[normT] = true;
      }

      if (strId) seenIds[strId] = true;
      if (vId) seenVids[vId] = true;
      merged.push(it);
    }

    if (Array.isArray(primaryList)) primaryList.forEach(pushItem);
    if (Array.isArray(secondaryList)) secondaryList.forEach(pushItem);
    return merged;
  }

  function formatFaqTitle(rawTitle) {
    if (!rawTitle) return '';
    return String(rawTitle).trim()
      .replace(/^Q[\.:\s\-]+/i, '').trim()
      .replace(/\*\*(.*?)\*\*/g, '$1')
      .replace(/__(.*?)__/g, '$1')
      .replace(/^#+\s*/, '')
      .trim();
  }

  function renderFaqRichContent(rawText) {
    if (!rawText) return '';
    var s = String(rawText).trim();
    s = s
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/on\w+="[^"]*"/gi, '')
      .replace(/on\w+='[^']*'/gi, '')
      .replace(/javascript:/gi, '');

    s = s.replace(/!\[(.*?)\]\(((?:data:image\/[^;]+;base64,[^)]+)|(?:https?:\/\/[^)]+)|(?:\/[^)]+))\)/g, function(match, alt, src) {
      return '<div class="my-3.5 rounded-xl overflow-hidden border border-[#badfe3] bg-[#f8fafb] max-w-lg shadow-xs"><img src="' + src + '" alt="' + (alt || '본문 사진') + '" class="max-h-80 w-auto object-contain rounded-lg" loading="lazy" decoding="async" /></div>';
    });

    s = s.replace(/<img\b([^>]*)>/gi, function(match, attrs) {
      if (attrs.indexOf('class=') === -1) {
        return '<img ' + attrs + ' class="max-h-80 w-auto object-contain rounded-xl my-3 border border-[#badfe3] bg-[#f8fafb] shadow-xs" loading="lazy" decoding="async">';
      }
      return match;
    });

    s = s.replace(/\*\*(.+?)\*\*/g, '<strong class="font-bold text-[#0d3a42]">$1</strong>');
    s = s.replace(/__(.+?)__/g, '<strong class="font-bold text-[#0d3a42]">$1</strong>');
    s = s.replace(/(?:^|\n)###\s*(.+?)(?=\n|$)/g, '<h4 class="font-bold text-[#0d3a42] text-base mt-4 mb-2 pb-1.5 border-b border-[#edf2f4]">$1</h4>');
    s = s.replace(/(?:^|\n)##\s*(.+?)(?=\n|$)/g, '<h4 class="font-bold text-[#0d3a42] text-base mt-4 mb-2 pb-1.5 border-b border-[#edf2f4]">$1</h4>');
    s = s.replace(/\s###\s*([^\n\?]+[\?]?)(?:\s|$)/g, function(match, title) {
      return '<h4 class="font-bold text-[#0d3a42] text-base mt-4 mb-2 pb-1.5 border-b border-[#edf2f4]">' + title.trim() + '</h4>';
    });
    s = s.replace(/\s\*\s/g, '<br>• ');
    s = s.replace(/^[\*\-]\s+(.+)$/gim, '<div class="flex items-start gap-1.5 my-1 ml-1"><span class="text-[#1c6e78] font-bold">•</span><span>$1</span></div>');
    s = s.replace(/^&gt;\s*(.+)$/gim, '<blockquote class="border-l-4 border-[#1c6e78] pl-3 py-1 my-2 bg-[#f0f7f8] text-[#333] rounded-r">$1</blockquote>');
    s = s.replace(/^>\s*(.+)$/gim, '<blockquote class="border-l-4 border-[#1c6e78] pl-3 py-1 my-2 bg-[#f0f7f8] text-[#333] rounded-r">$1</blockquote>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, function(match, text, url) {
      return '<a href="' + url + '" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 text-[#1c6e78] font-bold hover:underline hover:text-[#0d3a42] transition-colors py-0.5 my-0.5"><span>' + text + '</span><span class="text-xs">&gt;</span></a>';
    });
    if (s.indexOf('<p') === -1 && s.indexOf('<div') === -1) {
      s = s.replace(/\n\n+/g, '<br><br>').replace(/\n/g, '<br>');
    }
    return s;
  }

  var PERMANENT_DELETED_REVIEW_IDS = ['reviews-1788884300000', 'reviews-1788878779980', 'reviews-1788884500000'];

  function isItemDeleted(boardKey, item) {
    if (!item) return true;
    var strId = item.id ? String(item.id).trim() : '';

    if (boardKey === 'reviews') {
      if (PERMANENT_DELETED_REVIEW_IDS.indexOf(strId) !== -1) return true;
      var rawTitle = String(item.title || '');
      if (rawTitle.indexOf('테스트치료후기') !== -1 || rawTitle.indexOf('테스트를 해보려고합니다') !== -1 || rawTitle.indexOf('테스트를해보려고합니다') !== -1) {
        return true;
      }
    }

    try {
      var delList = JSON.parse(localStorage.getItem('healim_insomnia_deleted_' + boardKey) || '[]');
      if (Array.isArray(delList)) {
        if (strId && delList.indexOf(strId) !== -1) return true;
        if (item.title && delList.indexOf(item.title) !== -1) return true;
      }
    } catch(e) {}

    try {
      var globalDel = JSON.parse(localStorage.getItem('healim_insomnia_deleted_all') || '[]');
      if (Array.isArray(globalDel) && strId && globalDel.indexOf(strId) !== -1) return true;
    } catch(e) {}
    try {
      var postIdsDel = JSON.parse(localStorage.getItem('healim_insomnia_deleted_all') || '[]');
      if (Array.isArray(postIdsDel) && strId && postIdsDel.indexOf(strId) !== -1) return true;
    } catch(e) {}

    if (boardKey === 'youtube') {
      var vId = extractYoutubeId(item.youtube_id || item.videoEmbed || item.thumb || item.youtubeUrl || '');
      try {
        var ytDel = JSON.parse(localStorage.getItem('healim_insomnia_deleted_yt_ids') || '[]');
        if (Array.isArray(ytDel)) {
          if (vId && ytDel.indexOf(vId) !== -1) return true;
          if (strId && ytDel.indexOf(strId) !== -1) return true;
        }
      } catch(e) {}
    }
    return false;
  }

  // One-time lightweight cleanup for permanently deleted test reviews
  function purgeClientDeletedCacheOnce() {
    var PURGE_FLAG = 'healim_deleted_cache_purged_v20261121';
    try {
      if (localStorage.getItem(PURGE_FLAG)) return;
      var revDelKey = 'healim_insomnia_deleted_reviews';
      var curDel = [];
      try { curDel = JSON.parse(localStorage.getItem(revDelKey) || '[]'); } catch(e) {}
      PERMANENT_DELETED_REVIEW_IDS.forEach(function(dId) {
        if (curDel.indexOf(dId) === -1) curDel.push(dId);
      });
      safeSet(revDelKey, JSON.stringify(curDel));

      try {
        var gDel = JSON.parse(localStorage.getItem('healim_insomnia_deleted_all') || '[]');
        PERMANENT_DELETED_REVIEW_IDS.forEach(function(dId) {
          if (gDel.indexOf(dId) === -1) gDel.push(dId);
        });
        safeSet('healim_insomnia_deleted_all', JSON.stringify(gDel));
      } catch(e) {}

      ['healim_insomnia_board_reviews', 'healim_insomnia_vault_reviews', 'healim_insomnia_custom_reviews_posts', 'healim_community_posts_v2'].forEach(function(k) {
        var raw = localStorage.getItem(k);
        if (raw) {
          try {
            var arr = JSON.parse(raw);
            if (Array.isArray(arr)) {
              var filtered = arr.filter(function(it) {
                if (!it) return false;
                var sId = String(it.id || '');
                if (PERMANENT_DELETED_REVIEW_IDS.indexOf(sId) !== -1) return false;
                var t = String(it.title || '');
                return t.indexOf('테스트치료후기') === -1 && t.indexOf('테스트를 해보려고합니다') === -1 && t.indexOf('테스트를해보려고합니다') === -1;
              });
              if (filtered.length !== arr.length) safeSet(k, JSON.stringify(filtered));
            }
          } catch(e) {}
        }
      });
      safeSet(PURGE_FLAG, '1');
    } catch(e) {}
  }
  purgeClientDeletedCacheOnce();

  function populateAndOpenDetailModal(boardType, targetStrId, item) {
    var catEl = document.getElementById('commonBottomModalCategory');
    if (catEl) {
      catEl.textContent = item.category || (boardType === 'reviews' ? '치료후기' : (boardType === 'columns' ? '칼럼' : (boardType === 'youtube' ? '영상' : '불면증 FAQ')));
    }
    var titleEl = document.getElementById('commonBottomModalTitle');
    if (titleEl) titleEl.textContent = formatFaqTitle(item.title || '');
    var authorEl = document.getElementById('commonBottomModalAuthor');
    if (authorEl) authorEl.textContent = (item.author && item.author !== '익명') ? item.author : '해아림한의원';
    var dateEl = document.getElementById('commonBottomModalDate');
    if (dateEl) dateEl.textContent = item.date || '2026.09.09';
    var viewsEl = document.getElementById('commonBottomModalViews');
    if (viewsEl) {
      item.views = (item.views || 0) + 1;
      viewsEl.textContent = item.views;
    }

    var ytArea = document.getElementById('commonBottomModalYoutubeArea');
    if (ytArea) {
      if (boardType === 'youtube') {
        var vId = extractYoutubeId(item.youtube_id || item.videoEmbed || item.thumb || item.youtubeUrl || targetStrId) || 'lboILSc13gM';
        ytArea.innerHTML = '<div class="relative w-full rounded-xl overflow-hidden shadow-lg border border-[#2b8894]" style="padding-top: 56.25%;"><iframe class="absolute inset-0 w-full h-full" src="https://www.youtube-nocookie.com/embed/' + vId + '?autoplay=1&rel=0" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>';
        ytArea.style.display = 'block';
      } else {
        ytArea.innerHTML = '';
        ytArea.style.display = 'none';
      }
    }

    var imgArea = document.getElementById('commonBottomModalImageArea');
    var imgEl = document.getElementById('commonBottomModalImage');
    var blurNotice = document.getElementById('commonBottomModalBlurNotice');
    var displayImg = item.image || item.thumb || '';
    if (boardType === 'youtube' || boardType === 'faq' || boardType === 'columns') displayImg = '';

    if (displayImg) {
      if (imgArea && imgEl) {
        imgEl.onerror = function() {
          this.onerror = null;
          if (imgArea) imgArea.style.display = 'none';
        };
        imgEl.src = displayImg;
        imgArea.style.display = 'block';
      }
      if (blurNotice) blurNotice.style.display = (boardType === 'reviews') ? 'flex' : 'none';
    } else {
      if (imgArea) imgArea.style.display = 'none';
      if (blurNotice) blurNotice.style.display = 'none';
    }

    var contentEl = document.getElementById('commonBottomModalContent');
    if (contentEl) {
      contentEl.innerHTML = renderFaqRichContent(item.content || item.summary || '');
    }

    var moreLink = document.getElementById('commonBottomModalMoreLink');
    if (moreLink) {
      var targetMap = { 'faq': '/faq', 'reviews': '/reviews', 'columns': '/columns', 'youtube': '/youtube' };
      moreLink.href = targetMap[boardType] || ('/' + (boardType || 'columns'));
      moreLink.onclick = function(e) { handleBottomMoreClick(e, boardType || 'reviews'); };
    }

    var backdrop = document.getElementById('commonBottomDetailModalBackdrop');
    if (backdrop) {
      backdrop.style.display = 'flex';
      backdrop.classList.add('is-open');
    }
  }

  function findItemInList(boardType, list, targetStrId) {
    var found = list.find(function(it) {
      if (!it) return false;
      if (String(it.id) === targetStrId) return true;
      if (boardType === 'youtube') {
        var vId = extractYoutubeId(it.youtube_id || it.videoEmbed || it.thumb || it.youtubeUrl || '');
        if (vId && vId === targetStrId) return true;
      }
      return false;
    });
    if (!found) {
      found = list.find(function(it) { return it && it.title && it.title === targetStrId; });
    }
    return found || null;
  }

  // Universal Detail Modal System for Bottom Sections (with automatic async hub hydration on cold cache)
  window.openCommonBottomDetail = function(boardType, postId) {
    if (!boardType || !postId) return;
    var targetStrId = String(postId).trim();

    if (boardType === 'reviews') {
      var rawUser = localStorage.getItem('healim_auth_user');
      var isAdmin = false;
      if (rawUser) {
        try {
          var u = JSON.parse(rawUser);
          if (u.role === 'admin' || u.uid === 'healim0071' || u.grade === 'superadmin') isAdmin = true;
        } catch(e) {}
      }
      if (!rawUser && !isAdmin) {
        var confirmLogin = confirm('치료후기는 환자의 개인정보 보호 및 의료법 제56조에 의거하여 로그인한 회원만 열람하실 수 있습니다.\n로그인 페이지로 이동하시겠습니까?');
        if (confirmLogin) {
          var backUrl = encodeURIComponent(window.location.pathname + '#reviews');
          window.location.href = '/login/?back_url=' + backUrl;
        }
        return;
      }
    }

    var item = findItemInList(boardType, getRealtimeBoardData(boardType), targetStrId);
    if (item) {
      populateAndOpenDetailModal(boardType, targetStrId, item);
      return;
    }

    // If hub data hasn't finished loading yet on a cold visit, load it once and open modal seamlessly
    var loadHub = (window.HealimCloudDB && typeof window.HealimCloudDB.getHubData === 'function')
      ? window.HealimCloudDB.getHubData(false)
      : fetch('/data/healim_community_hub.json?v=20261225_rev66').then(function(r) { return r.ok ? r.json() : null; }).catch(function() { return null; });

    loadHub.then(function(data) {
      if (data) hydrateHubCache(data);
      var hydratedItem = findItemInList(boardType, getRealtimeBoardData(boardType), targetStrId);
      if (hydratedItem) {
        populateAndOpenDetailModal(boardType, targetStrId, hydratedItem);
      } else if (typeof window.openDetailModal === 'function') {
        window.openDetailModal(boardType, postId);
      } else {
        var targetMap = { 'faq': '/faq', 'reviews': '/reviews', 'columns': '/columns', 'youtube': '/youtube' };
        window.location.href = (targetMap[boardType] || ('/' + boardType)) + '/?id=' + encodeURIComponent(postId);
      }
    });
  };

  window.closeCommonBottomDetailModal = function() {
    var backdrop = document.getElementById('commonBottomDetailModalBackdrop');
    if (backdrop) {
      backdrop.classList.remove('is-open');
      backdrop.style.display = 'none';
    }
    var ytArea = document.getElementById('commonBottomModalYoutubeArea');
    if (ytArea) ytArea.innerHTML = '';
  };

  function handleBottomMoreClick(event, tabName) {
    if (event) { try { event.preventDefault(); } catch(e) {} }
    var targetMap = { 'faq': '/faq', 'reviews': '/reviews', 'columns': '/columns', 'youtube': '/youtube' };
    var dest = targetMap[tabName] || ('/' + tabName);
    var curPath = (window.location.pathname || '').replace(/\/+$/, '');
    if (curPath === dest) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return false;
    }
    window.location.href = dest;
    return false;
  }
  window.handleBottomMoreClick = handleBottomMoreClick;

  // Cross-Tab BroadcastChannel Bus
  var healimRealtimeChannel = null;
  try {
    if (typeof BroadcastChannel !== 'undefined') {
      healimRealtimeChannel = new BroadcastChannel('healim_insomnia_realtime_bus');
      healimRealtimeChannel.onmessage = function() { syncBottomCommunity(); };
    }
  } catch(e) {}

  window.broadcastHealimCommunityUpdate = function(boardType, action) {
    try {
      if (healimRealtimeChannel) {
        healimRealtimeChannel.postMessage({ type: 'sync', boardType: boardType, action: action, timestamp: Date.now() });
      }
    } catch(e) {}
    try {
      window.dispatchEvent(new CustomEvent('healim-community-updated', { detail: { boardType: boardType, action: action } }));
    } catch(e) {}
    if (typeof window.syncBottomSections === 'function') {
      window.syncBottomSections();
    }
  };

  function hydrateHubCache(raw) {
    var d = (raw && raw.data) ? raw.data : raw;
    if (!d || typeof d !== 'object') return;
    ['faq', 'reviews', 'columns', 'youtube'].forEach(function(k) {
      if (Array.isArray(d[k]) && d[k].length > 0) {
        hubCache[k] = d[k];
      }
    });
  }

  function getRealtimeBoardData(boardKey) {
    var defaultList = getFallbackSeed(boardKey);
    var editedMap = {};
    try { editedMap = JSON.parse(localStorage.getItem('healim_insomnia_edited_' + boardKey) || '{}'); } catch(e) {}

    function isInsomniaYoutubeTitle(title) {
      var t = String(title || '').toLowerCase();
      if (!t) return false;
      var insKw = ['불면', '불면증', '수면장애', '수면제', '입면', '수면유지', '조기각성', '졸피뎀', '스틸녹스', '숙면', '꿀잠', '잠이안올때', '잠이 안', '잠을 못', '잠 안 올', '잠잘자', '잠 잘', '멜라토닌', '일주기', '수면시간', '수면습관', '수면위생', '수면무호흡', '코골이', '하지불안', '가위눌림', '악몽', 'cbt-i', 'insomnia', 'sleep'];
      var ok = false;
      for (var i = 0; i < insKw.length; i++) {
        if (t.indexOf(insKw[i]) !== -1) { ok = true; break; }
      }
      if (!ok) return false;
      var nonIns = ['틱장애', '성인틱', '소아틱', '뚜렛', 'adhd', '주의력결핍', '강박증', '강박장애', '어지럼증', '이석증', '이명', '공황장애', '우울증', '사회불안', '대인기피', '화병', '자율신경실조증', '미주신경', '담적'];
      for (var j = 0; j < nonIns.length; j++) {
        if (t.indexOf(nonIns[j]) !== -1 && t.indexOf('불면') === -1 && t.indexOf('수면') === -1 && t.indexOf('숙면') === -1) return false;
      }
      return true;
    }

    if (boardKey === 'youtube') {
      var boardYt = [];
      try { boardYt = JSON.parse(localStorage.getItem('healim_insomnia_board_youtube') || '[]'); } catch(e) {}
      var customYt = [];
      try { customYt = JSON.parse(localStorage.getItem('healim_insomnia_custom_youtube_posts') || '[]'); } catch(e) {}
      var syncedYt = [];
      try { syncedYt = JSON.parse(localStorage.getItem('healim_insomnia_synced_yt_posts') || '[]'); } catch(e) {}

      var filterYt = function(it) {
        if (!it) return false;
        var sid = String(it.id || '');
        if ((it.isSynced || sid.indexOf('yt-synced-') === 0) && !isInsomniaYoutubeTitle(it.title)) return false;
        return true;
      };
      boardYt = boardYt.filter(filterYt);
      syncedYt = syncedYt.filter(filterYt);

      var allYt = (boardYt.length > 0)
        ? mergeUniqueItems(customYt.concat(boardYt), defaultList)
        : mergeUniqueItems(customYt.concat(syncedYt), defaultList);

      var mappedYt = allYt.map(function(it) {
        return (it && it.id && editedMap[String(it.id)]) ? editedMap[String(it.id)] : it;
      });
      Object.keys(editedMap).forEach(function(eid) {
        var ep = editedMap[eid];
        if (ep && !mappedYt.some(function(it) { return String(it.id) === String(ep.id); })) mappedYt.unshift(ep);
      });
      return sortItemsByTime(mappedYt.filter(function(it) { return !isItemDeleted('youtube', it) && filterYt(it); }));
    }

    function isGenuineManualBottomPost(p) {
      if (!p || !p.id) return false;
      var sid = String(p.id);
      if (p.isEdited === true || p.isManualCustom === true || p.isManualInstantPublish === true) return true;
      return p.isCustom === true && !p.isAutoPublished && !/^(faq-auto-|col-auto-|col-p51-|faq-hub-|col-hub-|faq-sched-|col-sched-|rev-sched-|reviews-\d{10,})/.test(sid);
    }

    var customPosts = [];
    try { customPosts = (JSON.parse(localStorage.getItem('healim_insomnia_custom_' + boardKey + '_posts') || '[]') || []).filter(isGenuineManualBottomPost); } catch(e) {}
    var storedBoardPosts = [];
    try {
      var rawB = JSON.parse(localStorage.getItem('healim_insomnia_board_' + boardKey) || '[]') || [];
      storedBoardPosts = rawB.filter(function(p) { return p && p.id && !isItemDeleted(boardKey, p); });
    } catch(e) {}

    var baseMerged = mergeUniqueItems(customPosts.concat(defaultList), storedBoardPosts);
    var detScheduled = [];
    try {
      if (boardKey === 'faq' && typeof window.getDeterministicScheduledFaqs === 'function') detScheduled = window.getDeterministicScheduledFaqs(baseMerged);
      else if (boardKey === 'columns' && typeof window.getDeterministicScheduledColumns === 'function') detScheduled = window.getDeterministicScheduledColumns(baseMerged);
      else if (boardKey === 'reviews' && typeof window.getDeterministicScheduledReviews === 'function') detScheduled = window.getDeterministicScheduledReviews(baseMerged);
    } catch(e) {}
    var candidateList = mergeUniqueItems(baseMerged, detScheduled);

    var mapped = candidateList.map(function(it) {
      return (it && it.id && editedMap[String(it.id)]) ? editedMap[String(it.id)] : it;
    });
    Object.keys(editedMap).forEach(function(eid) {
      var ep = editedMap[eid];
      if (ep && !mapped.some(function(it) { return String(it.id) === String(ep.id); })) mapped.unshift(ep);
    });
    return sortItemsByTime(mapped.filter(function(it) { return !isItemDeleted(boardKey, it); }));
  }
  window.getRealtimeBoardData = getRealtimeBoardData;

  var lastRenderedCache = { faq: '', reviews: '', columns: '', youtube: '' };

  function syncBottomCommunity() {
    try {
      // (1) FAQ
      var sortedFaq = getRealtimeBoardData('faq');
      var faqContainer = document.getElementById('commonBottomFaqList');
      if (faqContainer && sortedFaq.length > 0) {
        var currentlyOpenId = '';
        var openEl = faqContainer.querySelector('details[open]');
        if (openEl) {
          currentlyOpenId = openEl.getAttribute('data-faq-id') || '';
          if (!currentlyOpenId) {
            var titleSpan = openEl.querySelector('summary span.font-bold');
            if (titleSpan) currentlyOpenId = titleSpan.textContent.trim();
          }
        }

        var fHtml = '';
        sortedFaq.slice(0, 5).forEach(function(item) {
          var safeFaqId = String(item.id || '').replace(/'/g, "\\'");
          var formattedTitle = formatFaqTitle(item.title);
          var richContent = renderFaqRichContent(item.content);
          var isOpenAttr = (currentlyOpenId && (currentlyOpenId === String(item.id) || currentlyOpenId === safeFaqId || (formattedTitle && currentlyOpenId === formattedTitle))) ? ' open' : '';

          fHtml += '<details class="faq-item" data-faq-id="' + safeFaqId + '"' + isOpenAttr + '>' +
            '<summary><span class="flex items-center gap-1.5 text-left"><span class="text-sm font-extrabold text-[#1c6e78]">Q.</span><span class="font-bold text-[#0d3a42]">' + formattedTitle + '</span></span></summary>' +
            '<div class="faq-answer">' +
            '<div class="faq-content-body py-1 text-sm text-[#333333] leading-relaxed">' + richContent + '</div>' +
            '<div class="mt-2 text-right"><button type="button" class="text-xs text-[#1c6e78] font-bold hover:underline cursor-pointer" onclick="event.stopPropagation(); openCommonBottomDetail(\'faq\', \'' + safeFaqId + '\')">팝업 전문보기 &gt;</button></div>' +
            '</div></details>';
        });
        if (fHtml && fHtml !== lastRenderedCache.faq) {
          faqContainer.innerHTML = fHtml;
          lastRenderedCache.faq = fHtml;
        }
      }

      // (2) 치료후기
      var sortedRev = getRealtimeBoardData('reviews');
      var revContainer = document.getElementById('commonBottomReviewsList');
      if (revContainer && sortedRev.length > 0) {
        var rHtml = '';
        sortedRev.slice(0, 6).forEach(function(item) {
          var safeRevId = String(item.id || '').replace(/'/g, "\\'");
          var cleanContent = (item.content || '').replace(/<img[^>]*>/gi, '[사진]').replace(/!\[.*?\]\(.*?\)/g, '[사진]').replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
          cleanContent = cleanContent.replace(/\*\*(.*?)\*\*/g, '$1').replace(/__(.*?)__/g, '$1').replace(/^#+\s*/g, '');
          if (cleanContent.length > 110) cleanContent = cleanContent.slice(0, 110) + '...';
          var img = item.image || item.thumb || '/images/reviews/review_1.jpg';
          var cat = item.category || '치료후기';
          var author = (item.author && item.author !== '익명') ? item.author : '해아림한의원';
          var date = item.date || '2026.09.09';

          rHtml += '<div class="bg-white rounded-xl border border-[#e0eaec] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col cursor-pointer" onclick="openCommonBottomDetail(\'reviews\', \'' + safeRevId + '\')">' +
            '<div class="relative overflow-hidden h-44 bg-slate-100">' +
            '<img src="' + img + '" alt="치료후기 사진" class="bottom-review-blurred-img w-full h-full object-cover" loading="lazy" decoding="async">' +
            '<div class="absolute top-3 left-3 bg-[#0d3a42]/80 backdrop-blur-xs text-white text-[11px] font-semibold px-2.5 py-1 rounded-full">🔒 의료법 보호 흐림처리</div>' +
            '</div>' +
            '<div class="p-5 flex flex-col flex-grow">' +
            '<span class="text-xs font-bold text-[#1c6e78] mb-1.5">' + cat + '</span>' +
            '<h3 class="text-base font-bold text-[#0d3a42] mb-2 leading-snug line-clamp-2">' + (item.title || '') + '</h3>' +
            '<p class="text-xs text-[#666666] leading-relaxed mb-4 flex-grow">' + cleanContent + '</p>' +
            '<div class="pt-3 border-t border-[#f0f4f5] flex items-center justify-between text-xs text-[#888888]">' +
            '<span>' + author + (date ? ' · ' + date : '') + '</span>' +
            '<a href="/reviews/?id=' + encodeURIComponent(safeRevId) + '" onclick="event.preventDefault(); event.stopPropagation(); openCommonBottomDetail(\'reviews\', \'' + safeRevId + '\')" class="text-[#1c6e78] font-semibold hover:underline">상세보기 &gt;</a>' +
            '</div></div></div>';
        });
        if (rHtml && rHtml !== lastRenderedCache.reviews) {
          revContainer.innerHTML = rHtml;
          lastRenderedCache.reviews = rHtml;
        }
      }

      // (3) 치료 칼럼 (불면증 전용 고정 3종 썸네일 적용 — 글 용량 누적 방지)
      var FIXED_INSOMNIA_COLUMN_THUMBS = [
        '/images/columns/insomnia_thumb_1.svg',
        '/images/columns/insomnia_thumb_2.svg',
        '/images/columns/insomnia_thumb_3.svg'
      ];
      var sortedCol = getRealtimeBoardData('columns');
      var colContainer = document.getElementById('commonBottomColumnsList');
      if (colContainer && sortedCol.length > 0) {
        var cHtml = '';
        sortedCol.slice(0, 3).forEach(function(item, colIdx) {
          var safeColId = String(item.id || '').replace(/'/g, "\\'");
          var cleanContent = (item.summary || item.content || '').replace(/<img[^>]*>/gi, '').replace(/!\[.*?\]\(.*?\)/g, '').replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
          cleanContent = cleanContent.replace(/\*\*(.*?)\*\*/g, '$1').replace(/__(.*?)__/g, '$1').replace(/^#+\s*/g, '');
          if (cleanContent.length > 110) cleanContent = cleanContent.slice(0, 110) + '...';
          var img = FIXED_INSOMNIA_COLUMN_THUMBS[colIdx % FIXED_INSOMNIA_COLUMN_THUMBS.length];
          var cat = item.category || '칼럼';
          var author = item.author || '해아림한의원';
          var date = item.date || '2026.09.09';

          cHtml += '<div onclick="openCommonBottomDetail(\'columns\', \'' + safeColId + '\')" class="bg-white rounded-xl border border-[#e0eaec] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group text-left cursor-pointer">' +
            '<div class="overflow-hidden h-44 bg-[#0d3a42]">' +
            '<img src="' + img + '" alt="불면증 의학 칼럼" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" decoding="async">' +
            '</div>' +
            '<div class="p-5 flex flex-col flex-grow">' +
            '<span class="text-xs font-bold text-[#1c6e78] mb-1.5">' + cat + '</span>' +
            '<h3 class="text-base font-bold text-[#0d3a42] mb-2 leading-snug group-hover:text-[#1c6e78] transition-colors line-clamp-2">' + (item.title || '') + '</h3>' +
            '<p class="text-xs text-[#666666] leading-relaxed mb-4 flex-grow">' + cleanContent + '</p>' +
            '<div class="pt-3 border-t border-[#f0f4f5] flex items-center justify-between text-xs text-[#888888]">' +
            '<span>' + author + (date ? ' · ' + date : '') + '</span>' +
            '<a href="/columns/?id=' + encodeURIComponent(safeColId) + '" onclick="event.preventDefault(); event.stopPropagation(); openCommonBottomDetail(\'columns\', \'' + safeColId + '\')" class="text-[#1c6e78] font-semibold hover:underline">읽기 &gt;</a>' +
            '</div></div></div>';
        });
        if (cHtml && cHtml !== lastRenderedCache.columns) {
          colContainer.innerHTML = cHtml;
          lastRenderedCache.columns = cHtml;
        }
      }

      // (4) 유튜브 동영상
      var sortedYt = getRealtimeBoardData('youtube');
      var ytContainer = document.getElementById('commonBottomYoutubeList');
      if (ytContainer && sortedYt.length > 0) {
        var yHtml = '';
        sortedYt.slice(0, 3).forEach(function(item) {
          var vId = extractYoutubeId(item.youtube_id || item.videoEmbed || item.thumb || item.youtubeUrl || '') || 'lboILSc13gM';
          var targetYtId = item.id || vId;
          var safeTargetYtId = String(targetYtId).replace(/'/g, "\\'");
          var thumb = item.thumb || ('https://img.youtube.com/vi/' + vId + '/hqdefault.jpg');
          var cleanContent = (item.content || '').replace(/<[^>]*>?/gm, ' ').replace(/\s+/g, ' ').trim();
          if (cleanContent.length > 110) cleanContent = cleanContent.slice(0, 110) + '...';
          var cat = item.category || '영상';
          var author = item.author || '해아림TV 알쓸한상';

          yHtml += '<div onclick="openCommonBottomDetail(\'youtube\', \'' + safeTargetYtId + '\')" class="bg-white rounded-xl border border-[#e0eaec] overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group text-left cursor-pointer">' +
            '<div class="relative overflow-hidden h-44 bg-slate-900">' +
            '<img src="' + thumb + '" alt="' + (item.title || '유튜브 영상') + '" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" decoding="async" onload="if(this.naturalWidth<=120&&!this.dataset.fallback){this.dataset.fallback=\'1\';this.src=\'https://img.youtube.com/vi/' + vId + '/hqdefault.jpg\';}" onerror="if(!this.dataset.fallback){this.dataset.fallback=\'1\';this.src=\'https://img.youtube.com/vi/' + vId + '/hqdefault.jpg\';}">' +
            '<div class="absolute inset-0 flex items-center justify-center"><div class="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform"><svg class="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></div></div>' +
            '</div>' +
            '<div class="p-5 flex flex-col flex-grow">' +
            '<span class="text-xs font-bold text-[#1c6e78] mb-1.5">' + cat + '</span>' +
            '<h3 class="text-base font-bold text-[#0d3a42] mb-2 leading-snug group-hover:text-[#1c6e78] transition-colors line-clamp-2">' + (item.title || '') + '</h3>' +
            '<p class="text-xs text-[#666666] leading-relaxed mb-4 flex-grow">' + cleanContent + '</p>' +
            '<div class="pt-3 border-t border-[#f0f4f5] flex items-center justify-between text-xs text-[#888888]">' +
            '<span>' + author + '</span>' +
            '<a href="/youtube/?id=' + encodeURIComponent(safeTargetYtId) + '" onclick="event.preventDefault(); event.stopPropagation(); openCommonBottomDetail(\'youtube\', \'' + safeTargetYtId + '\')" class="text-[#1c6e78] font-semibold hover:underline">시청하기 &gt;</a>' +
            '</div></div></div>';
        });
        if (yHtml && yHtml !== lastRenderedCache.youtube) {
          ytContainer.innerHTML = yHtml;
          lastRenderedCache.youtube = yHtml;
        }
      }
    } catch(e) {
      console.warn('하단 공통 섹션 동기화 오류:', e);
    }
  }

  window.syncBottomSections = syncBottomCommunity;
  window.syncBottomCommunity = syncBottomCommunity;

  function initBottomSync() {
    syncBottomCommunity();
    if (window.HealimCloudDB) {
      if (typeof window.HealimCloudDB.onUpdate === 'function') {
        window.HealimCloudDB.onUpdate(function(reason, payload) {
          if (payload) hydrateHubCache(payload);
          syncBottomCommunity();
        });
      }
      if (typeof window.HealimCloudDB.getHubData === 'function') {
        window.HealimCloudDB.getHubData(false).then(function(data) {
          if (data) {
            hydrateHubCache(data);
            syncBottomCommunity();
          }
        });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initBottomSync);
  } else {
    initBottomSync();
  }

  // Reactive event listeners (zero CPU/network polling overhead)
  window.addEventListener('storage', function(e) {
    if (!e.key || e.key.indexOf('healim_') === 0) syncBottomCommunity();
  });
  window.addEventListener('healim-community-updated', function() { syncBottomCommunity(); });
  window.addEventListener('healim-cloud-db-updated', function(e) {
    if (e && e.detail && e.detail.payload) hydrateHubCache(e.detail.payload);
    syncBottomCommunity();
  });
  window.addEventListener('healim-post-saved', function() { syncBottomCommunity(); });
  window.addEventListener('healim-post-deleted', function() { syncBottomCommunity(); });
  window.addEventListener('pageshow', function() { syncBottomCommunity(); });
  document.addEventListener('visibilitychange', function() {
    if (!document.hidden) syncBottomCommunity();
  });

  // ── Superadmin-Only Dynamic Auto-Publish & Sync Controls Hydrator ──
  // Keeps static HTML 100% free of "자동 발행 / 자동 연동" strings for logged-out visitors & crawlers.
  function hydrateSuperAdminAutoBadges() {
    var isSuper = false;
    try {
      var raw = localStorage.getItem('healim_auth_user');
      if (raw) {
        var u = JSON.parse(raw);
        isSuper = !!(u && (u.uid === 'healim0071' || u.id === 'healim0071' || u.grade === 'superadmin' || u.role === 'superadmin' || (u.role === 'admin' && (u.uid === 'healim0071' || u.id === 'healim0071'))));
      }
    } catch (e) {}

    var colBadge = document.getElementById('autoColumnStatusBadge');
    if (colBadge) {
      if (isSuper) {
        if (!colBadge.dataset.hydrated) {
          colBadge.innerHTML =
            '<span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>' +
            '<span><strong>불면증 치료칼럼 자동 발행</strong>: 주 4~5회 (오전 08:00~11:00 랜덤)</span>' +
            '<span class="text-[#888888] mx-1">|</span>' +
            '<span id="autoColumnNextScheduleText" class="text-[#1c6e78] font-semibold">다음 예정: 확인 중...</span>' +
            '<button type="button" id="btnTriggerColumnPublish" onclick="triggerAutoColumnPublishManual()" class="ml-1 text-xs px-2.5 py-1 bg-white border border-[#badfe3] rounded hover:bg-[#eaf3f4] text-[#1c6e78] font-bold transition-colors shadow-2xs" title="현재 브라우저 미리보기용 즉시 1편 발행">⚡ 즉시 1편 발행</button>' +
            '<a href="https://github.com/healim0071-git/insomnia/actions/workflows/auto-publish.yml" target="_blank" rel="noopener noreferrer" class="ml-1 text-xs px-2.5 py-1 bg-[#0d3a42] text-white rounded hover:bg-[#1c6e78] font-bold transition-colors shadow-2xs no-underline" title="토큰 없이 PC·모바일·모든 방문자에게 100% 공식 즉시발행 (Run workflow 클릭)">🌐 PC·모바일 공식발행 ↗</a>' +
            '<button type="button" id="btnOpenCustomTitleColumnModal" onclick="openCustomTitleColumnModal()" class="ml-1 text-xs px-2.5 py-1 bg-[#1c6e78] text-white rounded hover:bg-[#0d3a42] font-bold transition-colors shadow-2xs" title="제목을 직접 입력하여 맞춤 임상 칼럼 생성 및 발행">✍️ 제목설정발행</button>' +
            '<button type="button" onclick="forceSyncAllCommunity(\'columns\')" class="ml-1 text-xs px-2.5 py-1 bg-[#1c6e78] text-white rounded hover:bg-[#0d3a42] font-bold transition-colors shadow-2xs" title="칼럼 카테고리 최신 SSOT 즉시 동기화">🔄 최신 동기화</button>';
          colBadge.dataset.hydrated = '1';
        }
        colBadge.style.display = 'flex';
        if (typeof window.checkAndRunAutoColumnPublish === 'function') { try { window.checkAndRunAutoColumnPublish(false); } catch(e) {} }
      } else {
        colBadge.innerHTML = '';
        delete colBadge.dataset.hydrated;
        colBadge.style.display = 'none';
      }
    }

    var faqBadge = document.getElementById('autoFaqStatusBadge');
    if (faqBadge) {
      if (isSuper) {
        if (!faqBadge.dataset.hydrated) {
          faqBadge.innerHTML =
            '<span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>' +
            '<span><strong>불면증 FAQ 자동 발행</strong>: 주 2~3회 (오전 08:00~11:00 랜덤)</span>' +
            '<span class="text-[#888888] mx-1">|</span>' +
            '<span id="autoFaqNextScheduleText" class="text-[#1c6e78] font-semibold">다음 예정: 확인 중...</span>' +
            '<button type="button" id="btnTriggerFaqPublish" onclick="triggerAutoFaqPublishManual()" class="ml-1 text-xs px-2.5 py-1 bg-white border border-[#badfe3] rounded hover:bg-[#eaf3f4] text-[#1c6e78] font-bold transition-colors shadow-2xs" title="현재 브라우저 미리보기용 즉시 1편 발행">⚡ 즉시 1편 발행</button>' +
            '<a href="https://github.com/healim0071-git/insomnia/actions/workflows/auto-publish.yml" target="_blank" rel="noopener noreferrer" class="ml-1 text-xs px-2.5 py-1 bg-[#0d3a42] text-white rounded hover:bg-[#1c6e78] font-bold transition-colors shadow-2xs no-underline" title="토큰 없이 PC·모바일·모든 방문자에게 100% 공식 즉시발행 (Run workflow 클릭)">🌐 PC·모바일 공식발행 ↗</a>' +
            '<button type="button" onclick="forceSyncAllCommunity(\'faq\')" class="ml-1 text-xs px-2.5 py-1 bg-[#1c6e78] text-white rounded hover:bg-[#0d3a42] font-bold transition-colors shadow-2xs" title="FAQ 카테고리 최신 SSOT 즉시 동기화">🔄 최신 동기화</button>';
          faqBadge.dataset.hydrated = '1';
        }
        faqBadge.style.display = 'flex';
        if (typeof window.checkAndRunAutoFaqPublish === 'function') { try { window.checkAndRunAutoFaqPublish(false); } catch(e) {} }
      } else {
        faqBadge.innerHTML = '';
        delete faqBadge.dataset.hydrated;
        faqBadge.style.display = 'none';
      }
    }

    var revBadge = document.getElementById('autoReviewStatusBadge');
    if (revBadge) {
      if (isSuper) {
        if (!revBadge.dataset.hydrated) {
          revBadge.innerHTML =
            '<span class="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>' +
            '<span><strong>불면증 치료후기 자동 발행</strong>: 4개월당 2~6회 (랜덤 일시)</span>' +
            '<span class="text-[#888888] mx-1">|</span>' +
            '<span id="autoReviewNextScheduleText" class="text-[#1c6e78] font-semibold">다음 예정: 확인 중...</span>' +
            '<button type="button" id="btnTriggerReviewPublish" onclick="triggerAutoReviewPublishManual()" class="ml-1 text-xs px-2.5 py-1 bg-white border border-[#badfe3] rounded hover:bg-[#eaf3f4] text-[#1c6e78] font-bold transition-colors shadow-2xs" title="현재 브라우저 미리보기용 즉시 1편 발행">⚡ 즉시 1편 발행</button>' +
            '<a href="https://github.com/healim0071-git/insomnia/actions/workflows/auto-publish.yml" target="_blank" rel="noopener noreferrer" class="ml-1 text-xs px-2.5 py-1 bg-[#0d3a42] text-white rounded hover:bg-[#1c6e78] font-bold transition-colors shadow-2xs no-underline" title="토큰 없이 PC·모바일·모든 방문자에게 100% 공식 즉시발행 (Run workflow 클릭)">🌐 PC·모바일 공식발행 ↗</a>' +
            '<button type="button" onclick="forceSyncAllCommunity(\'reviews\')" class="ml-1 text-xs px-2.5 py-1 bg-[#1c6e78] text-white rounded hover:bg-[#0d3a42] font-bold transition-colors shadow-2xs" title="치료후기 카테고리 최신 SSOT 즉시 동기화">🔄 최신 동기화</button>';
          revBadge.dataset.hydrated = '1';
        }
        revBadge.style.display = 'flex';
        if (typeof window.checkAndRunAutoReviewPublish === 'function') { try { window.checkAndRunAutoReviewPublish(false); } catch(e) {} }
      } else {
        revBadge.innerHTML = '';
        delete revBadge.dataset.hydrated;
        revBadge.style.display = 'none';
      }
    }

    var ytAdmin = document.getElementById('youtubeAdminSyncControls');
    if (ytAdmin) {
      if (isSuper) {
        if (!ytAdmin.dataset.hydrated) {
          ytAdmin.innerHTML =
            '<span class="text-[#888888] mx-1">|</span>' +
            '<span class="text-[#1c6e78] font-semibold">매일 00:00 자동 연동</span>' +
            '<button type="button" onclick="syncHealimtvChannel(true)" class="ml-1 text-xs px-2.5 py-1 bg-white border border-[#badfe3] rounded hover:bg-[#eaf3f4] text-[#1c6e78] transition-colors" title="채널 불면증 최신 영상 즉시 새로고침">🔄 최신 동기화</button>';
          ytAdmin.dataset.hydrated = '1';
        }
        ytAdmin.style.display = 'inline-flex';
      } else {
        ytAdmin.innerHTML = '';
        delete ytAdmin.dataset.hydrated;
        ytAdmin.style.display = 'none';
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', hydrateSuperAdminAutoBadges);
  } else {
    hydrateSuperAdminAutoBadges();
  }
  window.addEventListener('storage', hydrateSuperAdminAutoBadges);
})();
