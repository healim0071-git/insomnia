/**
 * scripts/publish_hub_article.js
 * 해아림한의원 불면증 클리닉 서버/GitHub Actions 공식 즉시발행 엔진 (무토큰 PC·모바일 100% 동일 반영)
 *
 * 사용법:
 *   node scripts/publish_hub_article.js --type=review
 *   node scripts/publish_hub_article.js --type=column
 *   node scripts/publish_hub_article.js --type=column --custom-title="제목"
 *   node scripts/publish_hub_article.js --type=faq
 *   node scripts/publish_hub_article.js --type=all --dry-run
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT_DIR = path.join(__dirname, '..');
const DATA_HUB_PATH = path.join(ROOT_DIR, 'data', 'healim_community_hub.json');
const STATIC_HUB_PATH = path.join(ROOT_DIR, 'static', 'data', 'healim_community_hub.json');
const COMMUNITY_ENGINE_PATH = path.join(ROOT_DIR, 'static', 'js', 'healim_community_engine.js');
const CLOUD_DB_PATH = path.join(ROOT_DIR, 'static', 'js', 'healim_cloud_db.js');
const BOTTOM_ENGINE_PATH = path.join(ROOT_DIR, 'static', 'js', 'common_bottom_engine.js');

const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

function parseArgs(argv) {
  const args = { type: 'review', dryRun: false, customTitle: '' };
  argv.forEach(arg => {
    if (arg.startsWith('--type=')) args.type = arg.slice(7).trim().toLowerCase();
    else if (arg === '--dry-run') args.dryRun = true;
    else if (arg.startsWith('--custom-title=')) args.customTitle = arg.slice(15).trim();
  });
  return args;
}

function formatKstDate(ts) {
  const d = new Date(ts + KST_OFFSET_MS);
  const pad = n => String(n).padStart(2, '0');
  return `${d.getUTCFullYear()}.${pad(d.getUTCMonth() + 1)}.${pad(d.getUTCDate())}`;
}

function loadEngine(relPath, seedObj) {
  const code = fs.readFileSync(path.join(ROOT_DIR, relPath), 'utf8');
  const storage = new Map();
  storage.set('healim_auth_user', JSON.stringify({ uid: 'healim0071', id: 'healim0071', role: 'superadmin', grade: 'superadmin' }));
  const sandbox = {
    location: { hostname: 'healim-insomnia.com' },
    defaultReviewsData: (seedObj && seedObj.reviews) || [],
    defaultColumnsData: (seedObj && seedObj.columns) || [],
    defaultFaqData: (seedObj && seedObj.faq) || [],
    isHealimSuperAdmin: () => true,
    dispatchEvent: () => {},
    alert: () => {},
    document: { readyState: 'complete', addEventListener: () => {}, getElementById: () => null },
    localStorage: {
      getItem: k => (storage.has(k) ? storage.get(k) : null),
      setItem: (k, v) => storage.set(k, String(v)),
      removeItem: k => storage.delete(k)
    },
    CustomEvent: function(name, opts) { this.type = name; this.detail = opts && opts.detail; },
    console: { log: () => {}, warn: () => {}, error: () => {} },
    setInterval: () => {},
    setTimeout: () => {},
    Date, Math, JSON, Array, Object, String, Number, Set, RegExp
  };
  sandbox.window = sandbox;
  sandbox.self = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(code, sandbox);
  return sandbox;
}

function bumpBoardVersions(hub, nowTs) {
  const stamp = formatKstDate(nowTs).replace(/\./g, '') + '_' + String(nowTs).slice(-4);
  const versions = {
    faq: crypto.createHash('sha1').update(JSON.stringify(hub.faq || [])).digest('hex').slice(0, 10),
    columns: crypto.createHash('sha1').update(JSON.stringify(hub.columns || [])).digest('hex').slice(0, 10),
    reviews: crypto.createHash('sha1').update(JSON.stringify(hub.reviews || [])).digest('hex').slice(0, 10),
    youtube: crypto.createHash('sha1').update(JSON.stringify(hub.youtube || [])).digest('hex').slice(0, 10)
  };
  if (fs.existsSync(COMMUNITY_ENGINE_PATH)) {
    let eng = fs.readFileSync(COMMUNITY_ENGINE_PATH, 'utf8');
    eng = eng.replace(/var HUB_BOARD_VERSIONS = \{[^}]+\};/, `var HUB_BOARD_VERSIONS = ${JSON.stringify(versions)};`);
    eng = eng.replace(/healim_community_hub\.json\?v=[A-Za-z0-9_]+/g, `healim_community_hub.json?v=${stamp}`);
    fs.writeFileSync(COMMUNITY_ENGINE_PATH, eng, 'utf8');
  }
  if (fs.existsSync(CLOUD_DB_PATH)) {
    let cdb = fs.readFileSync(CLOUD_DB_PATH, 'utf8');
    cdb = cdb.replace(/var HUB_ASSET_VERSION = '[^']+';/, `var HUB_ASSET_VERSION = '${stamp}';`);
    fs.writeFileSync(CLOUD_DB_PATH, cdb, 'utf8');
  }
  if (fs.existsSync(BOTTOM_ENGINE_PATH)) {
    let btm = fs.readFileSync(BOTTOM_ENGINE_PATH, 'utf8');
    btm = btm.replace(/healim_community_hub\.json\?v=[A-Za-z0-9_]+/g, `healim_community_hub.json?v=${stamp}`);
    fs.writeFileSync(BOTTOM_ENGINE_PATH, btm, 'utf8');
  }
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  const nowTs = Date.now();
  const dateStr = formatKstDate(nowTs);
  const hub = JSON.parse(fs.readFileSync(DATA_HUB_PATH, 'utf8'));
  const targets = args.type === 'all' ? ['review', 'column', 'faq'] : [args.type];
  const published = [];

  if (targets.includes('review')) {
    const revWin = loadEngine('static/js/auto_review_engine.js', hub);
    const post = revWin.checkAndRunAutoReviewPublish(true);
    if (!post) throw new Error('발행 가능한 미중복 불면증 치료후기가 없습니다.');
    const finalPost = {
      id: `rev-hub-${(hub.reviews || []).length + 1}-${nowTs}`,
      poolId: post.poolId,
      category: post.category || '불면증 치료후기',
      author: post.author,
      date: dateStr,
      views: post.views || 180,
      image: post.image || '/images/reviews/review_1.jpg',
      title: post.title,
      content: post.content,
      hasTreatment: !!post.hasTreatment,
      treatmentType: post.treatmentType || null,
      createdAt: nowTs,
      updatedAt: nowTs
    };
    hub.reviews = (hub.reviews || []).filter(r => r && r.title !== finalPost.title);
    hub.reviews.unshift(finalPost);
    published.push({ type: '치료후기', title: finalPost.title, count: hub.reviews.length });
  }

  if (targets.includes('column')) {
    const colWin = loadEngine('static/js/auto_column_engine.js', hub);
    let post = null;
    if (args.customTitle) {
      const gen = colWin.generateCustomColumnContentByTitle(args.customTitle);
      if (!gen) throw new Error('맞춤 제목 불면증 칼럼 생성 실패');
      post = {
        id: `col-hub-custom-${nowTs}`,
        poolId: `col-custom-${nowTs}`,
        category: '칼럼',
        author: '해아림한의원',
        date: dateStr,
        views: 175,
        image: '',
        title: gen.title,
        summary: gen.summary,
        content: gen.content,
        createdAt: nowTs,
        updatedAt: nowTs
      };
    } else {
      const raw = colWin.checkAndRunAutoColumnPublish(true);
      if (!raw) throw new Error('발행 가능한 미중복 불면증 칼럼이 없습니다.');
      post = {
        id: `col-hub-${(hub.columns || []).length + 1}-${nowTs}`,
        poolId: raw.poolId,
        category: '칼럼',
        author: '해아림한의원',
        date: dateStr,
        views: raw.views || 185,
        image: '',
        title: raw.title,
        summary: raw.summary || raw.title,
        content: raw.content,
        createdAt: nowTs,
        updatedAt: nowTs
      };
    }
    hub.columns = (hub.columns || []).filter(c => c && c.title !== post.title);
    hub.columns.unshift(post);
    published.push({ type: '치료칼럼', title: post.title, count: hub.columns.length });
  }

  if (targets.includes('faq')) {
    const faqWin = loadEngine('static/js/auto_faq_engine.js', hub);
    const raw = faqWin.checkAndRunAutoFaqPublish(true);
    if (!raw) throw new Error('발행 가능한 미중복 불면증 FAQ가 없습니다.');
    const post = {
      id: `faq-hub-${(hub.faq || []).length + 1}-${nowTs}`,
      poolId: raw.poolId,
      category: raw.category || '불면증FAQ',
      author: '해아림한의원',
      date: dateStr,
      views: raw.views || 165,
      image: '',
      title: raw.title,
      summary: raw.summary || raw.title,
      content: raw.content,
      createdAt: nowTs,
      updatedAt: nowTs
    };
    hub.faq = (hub.faq || []).filter(f => f && f.title !== post.title);
    hub.faq.unshift(post);
    published.push({ type: 'FAQ', title: post.title, count: hub.faq.length });
  }

  hub.updated_at = nowTs;
  published.forEach(p => console.log(`✅ [${p.type} 공식 발행 준비] #${p.count} "${p.title}" (${dateStr})`));

  if (args.dryRun) {
    console.log('🧪 [DRY-RUN] 파일 저장을 건너뛰었습니다.');
    return;
  }

  const jsonStr = JSON.stringify(hub, null, 2);
  fs.writeFileSync(DATA_HUB_PATH, jsonStr, 'utf8');
  fs.writeFileSync(STATIC_HUB_PATH, jsonStr, 'utf8');
  bumpBoardVersions(hub, nowTs);
  console.log('✅ data/healim_community_hub.json & static/data/healim_community_hub.json 공식 반영 완료!');
}

main();
