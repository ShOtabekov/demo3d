// DEMO MARKET 3D — универсальная демо-версия интерактивного супермаркета. Весь магазин строится кодом из store-config.js.
import * as THREE from 'three/webgpu';
import { STORE, CATEGORIES, PRODUCTS, LAYOUT } from './store-config.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import * as SkeletonUtils from 'three/addons/utils/SkeletonUtils.js';

// ---------------------------------------------------------------- тексты интерфейса
const T = {
  title: { tj: 'Супермаркет дар 3D', ru: 'Супермаркет в 3D', uz: 'Supermarket 3D formatda', en: 'The supermarket in 3D' },
  intro: {
    tj: 'Дар толор гардиш кунед, молҳоро аз рафҳо гиред, чизи лозимаро бо ҷустуҷӯ ёбед ва дар касса пардохт кунед.',
    ru: 'Пройдитесь по залу, возьмите товары с полок, найдите нужное через поиск и оплатите на кассе.',
    uz: 'Zal bo‘ylab yuring, javonlardan mahsulot oling, keraklisini qidiruv orqali toping va kassada to‘lang.',
    en: 'Walk the aisles, pick products off the shelves, find anything with search and pay at the checkout.',
  },
  enter: { tj: 'Ворид шудан', ru: 'Войти в магазин', uz: 'Do‘konga kirish', en: 'Enter the store' },
  loading: { tj: 'Боргирӣ…', ru: 'Загрузка…', uz: 'Yuklanmoqda…', en: 'Loading…' },
  walk: { tj: 'Ҳаракат', ru: 'Ходить', uz: 'Yurish', en: 'Walk' },
  look: { tj: 'Нигоҳ кардан', ru: 'Осматриваться', uz: 'Qarash', en: 'Look around' },
  mouse: { tj: 'муш', ru: 'мышь', uz: 'sichqoncha', en: 'mouse' },
  run: { tj: 'Давидан', ru: 'Бежать', uz: 'Yugurish', en: 'Run' },
  take: { tj: 'Гирифтан', ru: 'Взять товар', uz: 'Mahsulotni olish', en: 'Take item' },
  basket: { tj: 'Сабад', ru: 'Корзина', uz: 'Savat', en: 'Basket' },
  search: { tj: 'Ҷустуҷӯ', ru: 'Поиск', uz: 'Qidiruv', en: 'Search' },
  total: { tj: 'Ҳамагӣ', ru: 'Итого', uz: 'Jami', en: 'Total' },
  empty: { tj: 'Сабад холӣ аст. Ба мол нигоҳ кунед ва E-ро пахш кунед.', ru: 'Корзина пуста. Наведите на товар и нажмите E.', uz: 'Savat bo‘sh. Mahsulotga qarang va E ni bosing.', en: 'Your basket is empty. Look at a product and press E.' },
  toCheckout: { tj: 'Ба касса рафтан', ru: 'Пройти к кассе', uz: 'Kassaga borish', en: 'Go to checkout' },
  pay: { tj: 'Пардохт', ru: 'Оплатить', uz: 'To‘lash', en: 'Pay' },
  payHere: { tj: 'Пардохт дар касса', ru: 'Оплатить на кассе', uz: 'Kassada to‘lash', en: 'Pay at checkout' },
  show: { tj: 'Нишон додан', ru: 'Показать', uz: 'Ko‘rsatish', en: 'Show me' },
  searchPh: { tj: 'Номи мол, масалан: шир', ru: 'Название, например: молоко', uz: 'Nomi, masalan: sut', en: 'Name, e.g. milk' },
  nothing: { tj: 'Ҳеҷ чиз ёфт нашуд', ru: 'Ничего не найдено', uz: 'Hech narsa topilmadi', en: 'Nothing found' },
  close: { tj: 'Пӯшидан', ru: 'Закрыть', uz: 'Yopish', en: 'Close' },
  method: { tj: 'Усули пардохт', ru: 'Способ оплаты', uz: 'To‘lov usuli', en: 'Payment method' },
  processing: { tj: 'Пардохт иҷро мешавад…', ru: 'Проводим оплату…', uz: 'To‘lov amalga oshirilmoqda…', en: 'Processing payment…' },
  paid: { tj: 'Пардохт анҷом ёфт', ru: 'Оплата прошла', uz: 'To‘lov qabul qilindi', en: 'Payment complete' },
  thanks: { tj: 'Ташаккур барои харид!', ru: 'Спасибо за покупку!', uz: 'Xaridingiz uchun rahmat!', en: 'Thank you for shopping!' },
  receipt: { tj: 'Чек', ru: 'Чек', uz: 'Chek', en: 'Receipt' },
  demo: { tj: 'Пардохти намоишӣ: пул гирифта намешавад', ru: 'Демо-оплата: деньги не списываются', uz: 'Namoyish to‘lovi: pul yechilmaydi', en: 'Demo payment: no money is charged' },
  hello: { tj: 'Ассалому алайкум! Хуш омадед!', ru: 'Здравствуйте! Добро пожаловать!', uz: 'Assalomu alaykum! Xush kelibsiz!', en: 'Hello and welcome!' },
  pickFirst: { tj: 'Аввал мол гиред', ru: 'Сначала возьмите товары', uz: 'Avval mahsulot oling', en: 'Pick some products first' },
  closed: { tj: 'Касса баста аст', ru: 'Касса закрыта', uz: 'Kassa yopiq', en: 'This checkout is closed' },
  checkout: { tj: 'Касса', ru: 'Касса', uz: 'Kassa', en: 'Checkout' },
  added: { tj: 'ба сабад илова шуд', ru: 'в корзине', uz: 'savatga qo‘shildi', en: 'added to basket' },
  kg: { tj: 'кг', ru: 'кг', uz: 'kg', en: 'kg' },
  pcs: { tj: 'дона', ru: 'шт', uz: 'dona', en: 'pcs' },
  sale: { tj: 'Аксия', ru: 'Акция', uz: 'Aksiya', en: 'Sale' },
  resume: { tj: 'Барои идома клик кунед', ru: 'Кликните, чтобы продолжить', uz: 'Davom etish uchun bosing', en: 'Click to continue' },
  sample: { tj: 'Версияи намоишӣ: мағоза, молҳо ва нархҳо шартӣ мебошанд', ru: 'Демо-версия: магазин, товары и цены условные', uz: 'Demo-versiya: do‘kon, mahsulotlar va narxlar shartli', en: 'Demo version: the store, products and prices are fictional' },
  here: { tj: 'Мол дар ин ҷост', ru: 'Товар здесь', uz: 'Mahsulot shu yerda', en: 'The product is here' },
  gfx: { tj: 'Графика', ru: 'Графика', uz: 'Grafika', en: 'Graphics' },
  noGfx: { tj: 'Браузер 3D-ро дастгирӣ намекунад', ru: 'Браузер не поддерживает 3D-графику (нужен WebGPU или WebGL2)', uz: 'Brauzer 3D grafikani qo‘llamaydi', en: 'This browser cannot show 3D (needs WebGPU or WebGL2)' },
  promo: { tj: 'Аксияи ҳафта', ru: 'Акция недели', uz: 'Hafta aksiyasi', en: 'Deal of the week' },
  welcome: { tj: 'Хуш омадед', ru: 'Добро пожаловать', uz: 'Xush kelibsiz', en: 'Welcome' },
  exit: { tj: 'Баромадгоҳ', ru: 'Выход', uz: 'Chiqish', en: 'Exit' },
};
const LANG_NAMES = { tj: 'Тоҷикӣ', ru: 'Русский', uz: 'O‘zbek', en: 'English' };
let lang = (() => { try { return localStorage.getItem('demo3d-lang') || STORE.defaultLang; } catch { return STORE.defaultLang; } })();
if (!STORE.langs.includes(lang)) lang = STORE.defaultLang;
const t = (k) => T[k][lang];
const L = (o) => (o && (o[lang] ?? o.ru)) || '';
const fmt = (v) => { const s = v.toFixed(2); return (lang === 'en' ? s : s.replace('.', ',')) + ' ' + L(STORE.currency); };
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const FONT = '"Noto Sans", system-ui, sans-serif';
const PBY = Object.fromEntries(PRODUCTS.map((p) => [p.id, p]));
const BYCAT = {};
for (const p of PRODUCTS) (BYCAT[p.cat] ||= []).push(p);
const PROMOS = PRODUCTS.filter((p) => p.old && p.shape !== 'fruit');
document.documentElement.style.setProperty('--brand', STORE.brandColor);
document.documentElement.style.setProperty('--accent', STORE.accent);
document.documentElement.style.setProperty('--brand-dark', STORE.brandDark || STORE.brandColor);
const pct = (p) => Math.round((1 - p.price / p.old) * 100);

// ---------------------------------------------------------------- сцена
const W = STORE.size.w, D = STORE.size.d, H = STORE.size.h;
const scene = new THREE.Scene();
scene.background = new THREE.Color('#dfe7ee');
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.05, 80);
camera.rotation.order = 'YXZ';
scene.add(camera);
scene.add(new THREE.HemisphereLight(0xffffff, 0x9aa1a8, 2.1));
const sun = new THREE.DirectionalLight(0xffffff, 1.1);
sun.position.set(6, 12, 8);
scene.add(sun);

const relabel = []; // всё, что надо перерисовать при смене языка
function canvasTex(w, h, draw) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  const ctx = cv.getContext('2d');
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  const redraw = () => { ctx.clearRect(0, 0, w, h); draw(ctx, w, h); tex.needsUpdate = true; };
  redraw();
  relabel.push(redraw);
  return tex;
}
function lum(hex) { const c = new THREE.Color(hex); return 0.299 * c.r + 0.587 * c.g + 0.114 * c.b; }
function fitText(ctx, text, maxW, size, weight = 800) {
  let s = size;
  do { ctx.font = `${weight} ${s}px ${FONT}`; s -= 2; } while (ctx.measureText(text).width > maxW && s > 8);
}
function wrap(ctx, text, x, y, maxW, lh, maxLines = 2) {
  const words = String(text).split(' ');
  const lines = []; let cur = '';
  for (const w of words) {
    const test = cur ? cur + ' ' + w : w;
    if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = w; } else cur = test;
  }
  if (cur) lines.push(cur);
  lines.slice(0, maxLines).forEach((l, i) => ctx.fillText(l, x, y + i * lh));
}

// ---------------------------------------------------------------- материалы и «кирпичики» оборудования
const M = {
  metal: new THREE.MeshStandardMaterial({ color: '#d5d9de', roughness: 0.5, metalness: 0.3 }),
  dark: new THREE.MeshStandardMaterial({ color: '#3b4048', roughness: 0.7 }),
  shelf: new THREE.MeshStandardMaterial({ color: '#f1f3f5', roughness: 0.6 }),
  white: new THREE.MeshStandardMaterial({ color: '#fbfbfb', roughness: 0.5 }),
  brand: new THREE.MeshStandardMaterial({ color: STORE.brandColor, roughness: 0.5 }),
  wood: new THREE.MeshStandardMaterial({ color: '#9c7049', roughness: 0.8 }),
  belt: new THREE.MeshStandardMaterial({ color: '#202226', roughness: 0.9 }),
  coolIn: new THREE.MeshStandardMaterial({ color: '#e9f3fb', emissive: '#bcd9f2', emissiveIntensity: 0.35, roughness: 0.4 }),
  led: new THREE.MeshStandardMaterial({ color: '#ffffff', emissive: '#ffffff', emissiveIntensity: 1.4 }),
  screen: new THREE.MeshStandardMaterial({ color: '#103050', emissive: '#2a7fd4', emissiveIntensity: 0.8 }),
  chrome: new THREE.MeshStandardMaterial({ color: '#c9ced4', roughness: 0.25, metalness: 0.8 }),
  wall: new THREE.MeshStandardMaterial({ color: '#f4f1ec', roughness: 0.9 }),
  green: new THREE.MeshStandardMaterial({ color: '#22a559', emissive: '#22a559', emissiveIntensity: 0.9 }),
  red: new THREE.MeshStandardMaterial({ color: '#d62f2f', emissive: '#d62f2f', emissiveIntensity: 0.6 }),
  glass: new THREE.MeshStandardMaterial({ color: '#dff1ff', transparent: true, opacity: 0.22, roughness: 0.05, depthWrite: false }),
};
const boxes = {}; // ключ материала -> список матриц
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _s = new THREE.Vector3(), _p = new THREE.Vector3(), _e = new THREE.Euler();
const UP = new THREE.Vector3(0, 1, 0);
function addBox(mat, x, y, z, sx, sy, sz, yaw = 0) {
  _q.setFromAxisAngle(UP, yaw);
  (boxes[mat] ||= []).push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), _q.clone(), new THREE.Vector3(sx, sy, sz)));
}
const obstacles = [];
const addObs = (x0, z0, x1, z1) => obstacles.push({ x0: Math.min(x0, x1), x1: Math.max(x0, x1), z0: Math.min(z0, z1), z1: Math.max(z0, z1) });
function plane(w, h, mat, x, y, z, yaw = 0, pitch = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
  m.position.set(x, y, z); m.rotation.set(pitch, yaw, 0, 'YXZ');
  scene.add(m); return m;
}
const yawOf = (n) => Math.atan2(n.x, n.z);

// ---------------------------------------------------------------- товары: геометрия, текстуры, инстансы
function dims(p) {
  const s = p.size;
  if (p.shape === 'box') return s;
  if (p.shape === 'fruit') return [s[0] * 2, s[0] * 2, s[0] * 2];
  return [s[0] * 2, s[1], s[0] * 2];
}
function drawPack(p) {
  const cyl = ['bottle', 'can', 'jar', 'tub'].includes(p.shape);
  const w = cyl ? 512 : 256, h = 256;
  return canvasTex(w, h, (ctx) => {
    const dark = lum(p.color) > 0.62;
    const ink = dark ? '#1d2024' : '#ffffff';
    ctx.fillStyle = p.color; ctx.fillRect(0, 0, w, h);
    const cx = w / 2;
    if (cyl) {
      const y0 = p.shape === 'bottle' ? 122 : 40, y1 = p.shape === 'bottle' ? 212 : 216;
      ctx.fillStyle = dark ? '#ffffff' : 'rgba(255,255,255,.92)';
      ctx.fillRect(cx - 150, y0, 300, y1 - y0);
      ctx.fillStyle = p.color; ctx.fillRect(cx - 150, y0, 300, 16);
      ctx.fillStyle = lum(p.color) > 0.8 ? STORE.brandColor : p.color;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const bt = p.shape === 'bottle';
      fitText(ctx, p.brand || STORE.name, 260, bt ? 40 : 56);
      ctx.fillText(p.brand || STORE.name, cx, y0 + (y1 - y0) * (bt ? 0.45 : 0.42));
      ctx.fillStyle = '#2a2d33'; ctx.font = `600 ${bt ? 18 : 22}px ${FONT}`;
      wrap(ctx, L(p.n), cx, y0 + (y1 - y0) * (bt ? 0.8 : 0.72), 270, 24, bt ? 1 : 2);
    } else {
      ctx.fillStyle = dark ? 'rgba(0,0,0,.08)' : 'rgba(255,255,255,.16)';
      ctx.beginPath(); ctx.arc(w * 0.78, h * 0.25, 70, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = dark ? STORE.brandColor : '#ffffff';
      ctx.fillRect(0, h - 26, w, 26);
      ctx.fillStyle = ink; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      fitText(ctx, p.brand || STORE.name, w - 30, 58);
      ctx.fillText(p.brand || STORE.name, cx, h * 0.36);
      ctx.font = `600 24px ${FONT}`;
      wrap(ctx, L(p.n), cx, h * 0.62, w - 24, 27, 2);
    }
  });
}
function drawTag(p) {
  return canvasTex(256, 140, (ctx, w, h) => {
    ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = STORE.brandColor; ctx.fillRect(0, 0, w, 14);
    ctx.fillStyle = '#1d2024'; ctx.textAlign = 'left'; ctx.textBaseline = 'top';
    ctx.font = `600 19px ${FONT}`;
    wrap(ctx, L(p.n), 10, 20, w - 20, 21, 2);
    const unit = p.unit === 'kg' ? '/' + t('kg') : '';
    ctx.textBaseline = 'alphabetic';
    fitText(ctx, p.price.toFixed(2) + unit, p.old ? 150 : 236, 50);
    ctx.fillStyle = p.old ? (STORE.brandDark || STORE.brandColor) : '#1d2024';
    ctx.fillText(p.price.toFixed(2) + unit, 10, h - 14);
    ctx.font = `600 16px ${FONT}`; ctx.fillStyle = '#1d2024';
    ctx.textAlign = 'right'; ctx.fillText(L(STORE.currency), w - 10, h - 14);
    if (p.old) {
      ctx.fillStyle = STORE.accent; ctx.beginPath(); ctx.roundRect(w - 92, 18, 84, 34, 17); ctx.fill();
      ctx.fillStyle = '#1d2024'; ctx.textAlign = 'center'; ctx.font = `800 22px ${FONT}`; ctx.fillText('−' + pct(p) + '%', w - 50, 43);
      ctx.textAlign = 'right'; ctx.font = `600 20px ${FONT}`; ctx.fillStyle = '#6b6f75';
      const s = p.old.toFixed(2); const tw = ctx.measureText(s).width;
      ctx.fillText(s, w - 10, h - 44);
      ctx.strokeStyle = '#d62f2f'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(w - 12 - tw, h - 51); ctx.lineTo(w - 8, h - 51); ctx.stroke();
    }
  });
}
function makeGeo(p) {
  const s = p.size; let g;
  if (p.shape === 'box') { g = new THREE.BoxGeometry(s[0], s[1], s[2]); g.translate(0, s[1] / 2, 0); return g; }
  if (p.shape === 'fruit') { g = new THREE.SphereGeometry(s[0], 12, 9); if (p.id === 'lemon') g.scale(1, 0.85, 1.25); if (p.id === 'onion') g.scale(1, 0.9, 1); g.translate(0, s[0], 0); return g; }
  const [r, h] = s;
  if (p.shape === 'bottle') {
    const pts = [[0, 0], [r * 0.9, 0], [r, h * 0.03], [r, h * 0.18], [r, h * 0.33], [r, h * 0.48], [r, h * 0.6], [r * 0.9, h * 0.68], [r * 0.42, h * 0.84], [r * 0.38, h * 0.92], [r * 0.42, h * 0.93], [r * 0.42, h], [0, h]]
      .map(([x, y]) => new THREE.Vector2(x, y));
    g = new THREE.LatheGeometry(pts, 14);
  } else if (p.shape === 'tub') {
    g = new THREE.CylinderGeometry(r, r * 0.85, h, 18); g.translate(0, h / 2, 0);
  } else {
    g = new THREE.CylinderGeometry(r, r, h, 16); g.translate(0, h / 2, 0);
  }
  g.rotateY(Math.PI);
  return g;
}
const prod = {}; // id -> {geo, mat, inst:[], tags:[], mesh, tagMesh, spot}
for (const p of PRODUCTS) {
  const geo = makeGeo(p);
  let mat;
  if (p.shape === 'fruit') mat = new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.45 });
  else {
    const label = new THREE.MeshStandardMaterial({ map: drawPack(p), roughness: 0.55 });
    const plain = new THREE.MeshStandardMaterial({ color: p.color, roughness: 0.55 });
    const cap = new THREE.MeshStandardMaterial({ color: p.shape === 'jar' ? '#b9bec4' : p.color, roughness: 0.4, metalness: p.shape === 'jar' || p.shape === 'can' ? 0.6 : 0 });
    if (p.shape === 'box') mat = [plain, plain, plain, plain, label, label];
    else if (p.shape === 'bottle') mat = label;
    else mat = [label, cap, cap];
  }
  const tagMat = new THREE.MeshStandardMaterial({ map: drawTag(p), roughness: 0.7, emissive: '#ffffff', emissiveIntensity: 0.12 });
  prod[p.id] = { p, geo, mat, tagMat, inst: [], tags: [], spot: null };
}
function place(p, pos, yaw, n, rnd = 0) {
  const r = prod[p.id];
  _q.setFromEuler(_e.set(rnd ? (Math.random() - 0.5) * rnd : 0, yaw + (rnd ? Math.random() * 6 : (Math.random() - 0.5) * 0.06), rnd ? (Math.random() - 0.5) * rnd : 0));
  r.inst.push({ m: new THREE.Matrix4().compose(pos.clone(), _q.clone(), new THREE.Vector3(1, 1, 1)), pos: pos.clone(), n: n.clone() });
  if (!r.spot) r.spot = { pos: pos.clone(), n: n.clone() };
}
function tag(p, pos, yaw) {
  _q.setFromAxisAngle(UP, yaw);
  prod[p.id].tags.push(new THREE.Matrix4().compose(pos.clone(), _q.clone(), new THREE.Vector3(1, 1, 1)));
}
let seed = 0;
// Заполнить ряд полок товарами. o — передний край полки в начале ряда (y=0), dir — вдоль ряда, n — к покупателю.
function fillRun({ o, dir, n, len, levels, list, depth = 0.42, top = 0.42 }) {
  const yaw = yawOf(n);
  levels.forEach((y, li) => {
    const clear = li < levels.length - 1 ? levels[li + 1] - y - 0.05 : top;
    let k = (seed++ * 3 + li * 2) % list.length;
    let cur = 0.03, guard = 0;
    while (cur < len - 0.06 && guard++ < 300) {
      const p = list[k++ % list.length];
      const [w, h, d] = dims(p);
      if (h > clear) continue;
      const facings = 2 + ((k * 7 + li * 3 + seed) % 3);
      const stack = Math.max(1, Math.min(h < 0.06 ? 4 : 2, Math.floor((clear - 0.02) / h)));
      const start = cur;
      for (let i = 0; i < facings && cur + w <= len - 0.02; i++) {
        for (let r = 0; r < 2; r++) {
          const back = 0.025 + d / 2 + r * (d + 0.01);
          if (back + d / 2 > depth) break;
          for (let st = 0; st < (r === 0 ? stack : 1); st++) {
            const pos = o.clone().addScaledVector(dir, cur + w / 2).addScaledVector(n, -back);
            pos.y = y + st * h;
            place(p, pos, yaw, n);
          }
        }
        cur += w + 0.01;
      }
      if (cur > start) {
        const tp = o.clone().addScaledVector(dir, start + 0.06).addScaledVector(n, 0.012);
        tp.y = y - 0.03;
        tag(p, tp, yaw);
      }
      cur += 0.025;
    }
  });
}

// ---------------------------------------------------------------- вывески
const signs = [];
function sign(text, w, h, x, y, z, yaw, opt = {}) {
  const pxW = 1024, pxH = Math.round(1024 * h / w);
  const tex = canvasTex(pxW, pxH, (ctx, cw, ch) => {
    ctx.fillStyle = opt.bg || STORE.brandColor; ctx.fillRect(0, 0, cw, ch);
    ctx.fillStyle = opt.fg || '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const s = typeof text === 'function' ? text() : text;
    fitText(ctx, s, cw - 60, Math.round(ch * (opt.scale || 0.56)));
    ctx.fillText(s, cw / 2, ch / 2 + 2);
  });
  const mat = new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.35, side: opt.double ? THREE.DoubleSide : THREE.FrontSide });
  signs.push(plane(w, h, mat, x, y, z, yaw));
}

// ---------------------------------------------------------------- зал
function buildRoom() {
  const tile = canvasTex(256, 256, (ctx) => {
    ctx.fillStyle = '#e9e6df'; ctx.fillRect(0, 0, 256, 256);
    ctx.fillStyle = '#dcd8cf'; ctx.fillRect(0, 0, 128, 128); ctx.fillRect(128, 128, 128, 128);
    ctx.strokeStyle = '#c9c4ba'; ctx.lineWidth = 3; ctx.strokeRect(0, 0, 256, 256); ctx.strokeRect(0, 0, 128, 128); ctx.strokeRect(128, 128, 128, 128);
  });
  tile.wrapS = tile.wrapT = THREE.RepeatWrapping; tile.repeat.set(W / 1.2, D / 1.2);
  plane(W, D, new THREE.MeshStandardMaterial({ map: tile, roughness: 0.35 }), 0, 0, 0, 0, -Math.PI / 2);
  plane(W, D, new THREE.MeshBasicMaterial({ color: '#c9ced3' }), 0, H, 0, 0, Math.PI / 2);
  // стены
  plane(W, H, M.wall, 0, H / 2, -D / 2, 0);
  plane(D, H, M.wall, -W / 2, H / 2, 0, Math.PI / 2);
  plane(D, H, M.wall, W / 2, H / 2, 0, -Math.PI / 2);
  const dx0 = 9.5, dx1 = 16.5; // вход
  plane(dx0 + W / 2, H, M.wall, (-W / 2 + dx0) / 2, H / 2, D / 2, Math.PI);
  plane(W / 2 - dx1, H, M.wall, (dx1 + W / 2) / 2, H / 2, D / 2, Math.PI);
  plane(dx1 - dx0, H - 2.7, M.wall, (dx0 + dx1) / 2, 2.7 + (H - 2.7) / 2, D / 2, Math.PI);
  for (let i = 0; i < 4; i++) {
    const g = new THREE.Mesh(new THREE.BoxGeometry(1.7, 2.7, 0.03), M.glass);
    g.position.set(dx0 + 0.9 + i * 1.75, 1.35, D / 2); scene.add(g);
    addBox('chrome', dx0 + 0.05 + i * 1.75, 1.35, D / 2, 0.06, 2.7, 0.08);
  }
  addBox('chrome', dx1 - 0.05, 1.35, D / 2, 0.06, 2.7, 0.08);
  // полоса бренда по периметру
  addBox('brand', 0, 0.06, -D / 2 + 0.02, W, 0.12, 0.04);
  addBox('brand', -W / 2 + 0.02, 0.06, 0, 0.04, 0.12, D);
  addBox('brand', W / 2 - 0.02, 0.06, 0, 0.04, 0.12, D);
  addBox('brand', 0, 3.55, -D / 2 + 0.02, W, 0.5, 0.04);
  // светильники
  for (let x = -15; x <= 15; x += 3) for (let z = -12; z <= 12; z += 3) addBox('led', x, H - 0.02, z, 1.2, 0.04, 0.3);
  sign(() => STORE.name + ' · ' + L(STORE.slogan), 7.2, 0.9, -5, 3.25, -D / 2 + 0.05, 0);
  sign(() => STORE.name + ' · ' + t('welcome'), 5.6, 0.8, 13, 3.3, D / 2 - 0.05, Math.PI);
  sign(() => t('exit'), 1.6, 0.4, 10.4, 2.9, D / 2 - 0.05, Math.PI, { bg: '#1f9d55' });
}

// ---------------------------------------------------------------- оборудование
const levelsG = [0.14, 0.52, 0.9, 1.28, 1.66];
function gondola({ x, z0, z1, sides }) {
  const L0 = z1 - z0, zc = (z0 + z1) / 2;
  addBox('dark', x, 0.06, zc, 1.0, 0.12, L0);
  addBox('metal', x, 1.0, zc, 0.05, 2.0, L0);
  addBox('metal', x, 1.0, z0, 1.0, 2.0, 0.04);
  addBox('metal', x, 1.0, z1, 1.0, 2.0, 0.04);
  addBox('brand', x, 2.06, zc, 0.12, 0.12, L0);
  sides.forEach((cat, i) => {
    const s = i === 0 ? -1 : 1;
    for (const y of levelsG) {
      addBox('shelf', x + s * 0.265, y - 0.0125, zc, 0.47, 0.025, L0);
      addBox('white', x + s * 0.5, y - 0.03, zc, 0.012, 0.055, L0);
    }
    fillRun({ o: new THREE.Vector3(x + s * 0.5, 0, z0 + 0.04), dir: new THREE.Vector3(0, 0, 1), n: new THREE.Vector3(s, 0, 0), len: L0 - 0.08, levels: levelsG, list: BYCAT[cat] });
  });
  // торец с акциями
  const ez = z1 + 0.02, lv = [0.14, 0.5, 0.86, 1.22];
  addBox('brand', x, 0.06, ez + 0.2, 1.0, 0.12, 0.4);
  addBox('metal', x, 0.85, ez + 0.02, 1.0, 1.7, 0.04);
  for (const y of lv) { addBox('shelf', x, y - 0.0125, ez + 0.2, 1.0, 0.025, 0.38); addBox('white', x, y - 0.03, ez + 0.39, 1.0, 0.055, 0.012); }
  fillRun({ o: new THREE.Vector3(x - 0.48, 0, ez + 0.39), dir: new THREE.Vector3(1, 0, 0), n: new THREE.Vector3(0, 0, 1), len: 0.96, levels: lv, list: PROMOS, depth: 0.35, top: 0.3 });
  sign(() => t('promo'), 1.0, 0.26, x, 1.86, ez + 0.05, 0, { bg: STORE.accent, fg: '#1b1400' });
  addObs(x - 0.53, z0 - 0.03, x + 0.53, ez + 0.42);
  // вывески категорий над стеллажом
  const name = () => sides[0] === sides[1] ? L(CATEGORIES[sides[0]]) : L(CATEGORIES[sides[0]]) + ' · ' + L(CATEGORIES[sides[1]]);
  addBox('dark', x, 2.4, zc, 0.03, 0.6, 0.03);
  sign(name, 2.6, 0.42, x, 2.55, z1 - 0.1, 0);
  sign(name, 2.6, 0.42, x, 2.55, z0 + 0.1, Math.PI);
  sign(() => L(CATEGORIES[sides[0]]), 2.4, 0.36, x - 0.065, 2.32, zc, -Math.PI / 2);
  sign(() => L(CATEGORIES[sides[1]]), 2.4, 0.36, x + 0.065, 2.32, zc, Math.PI / 2);
}
const FACE = { '+x': [1, 0], '-x': [-1, 0], '+z': [0, 1], '-z': [0, -1] };
function wallShelf({ facing, x, z, z0, z1, x0, x1, cat }) {
  const [nx, nz] = FACE[facing];
  const n = new THREE.Vector3(nx, 0, nz);
  const alongZ = nx !== 0;
  const a0 = alongZ ? z0 : x0, a1 = alongZ ? z1 : x1, len = a1 - a0, ac = (a0 + a1) / 2;
  const c = alongZ ? x : z;
  const levels = [0.14, 0.55, 0.96, 1.37, 1.78];
  const P3 = (off, y) => alongZ ? [c + nx * off, y, ac] : [ac, y, c + nz * off];
  const S3 = (dep, h) => alongZ ? [dep, h, len] : [len, h, dep];
  addBox('dark', ...P3(0, 0.06), ...S3(0.5, 0.12));
  addBox('metal', ...P3(-0.24, 1.1), ...S3(0.03, 2.2));
  addBox('brand', ...P3(0.18, 2.32), ...S3(0.16, 0.24));
  for (const y of levels) { addBox('shelf', ...P3(0, y - 0.0125), ...S3(0.48, 0.025)); addBox('white', ...P3(0.25, y - 0.03), ...S3(0.012, 0.055)); }
  const front = c + (nx || nz) * 0.25;
  const o = alongZ ? new THREE.Vector3(front, 0, a0 + 0.04) : new THREE.Vector3(a0 + 0.04, 0, front);
  fillRun({ o, dir: alongZ ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(1, 0, 0), n, len: len - 0.08, levels, list: BYCAT[cat], depth: 0.45, top: 0.36 });
  for (let i = 0; i < Math.max(1, Math.round(len / 7)); i++) {
    const at = a0 + (i + 0.5) * len / Math.max(1, Math.round(len / 7));
    const [sx, , sz] = alongZ ? [c + nx * 0.27, 0, at] : [at, 0, c + nz * 0.27];
    sign(() => L(CATEGORIES[cat]), 2.6, 0.24, sx, 2.32, sz, yawOf(n));
  }
  if (alongZ) addObs(c - 0.27, a0, c + 0.27, a1); else addObs(a0, c - 0.27, a1, c + 0.27);
}
function cooler({ facing, z, x0, x1, cat }) {
  const nz = FACE[facing][1], len = x1 - x0, xc = (x0 + x1) / 2, n = new THREE.Vector3(0, 0, nz);
  const levels = [0.42, 0.78, 1.14, 1.5, 1.86];
  addBox('coolIn', xc, 1.15, z - nz * 0.43, len, 2.3, 0.04);
  addBox('white', xc, 0.2, z + nz * 0.05, len, 0.4, 0.8);
  addBox('dark', xc, 0.2, z + nz * 0.45, len, 0.4, 0.02);
  addBox('brand', xc, 2.36, z + nz * 0.05, len, 0.28, 0.8);
  addBox('led', xc, 2.205, z + nz * 0.4, len, 0.025, 0.06);
  for (let xx = x0; xx <= x1 + 0.01; xx += len / Math.round(len / 2.5)) addBox('white', xx, 1.15, z, 0.05, 2.3, 0.9);
  for (const y of levels) { addBox('coolIn', xc, y - 0.0125, z - nz * 0.05, len, 0.025, 0.66); addBox('white', xc, y - 0.03, z + nz * 0.28, len, 0.055, 0.012); }
  fillRun({ o: new THREE.Vector3(x0 + 0.06, 0, z + nz * 0.28), dir: new THREE.Vector3(1, 0, 0), n, len: len - 0.12, levels, list: BYCAT[cat], depth: 0.62, top: 0.3 });
  const k = Math.max(1, Math.round(len / 6));
  for (let i = 0; i < k; i++) sign(() => L(CATEGORIES[cat]), 2.8, 0.24, x0 + (i + 0.5) * len / k, 2.36, z + nz * 0.46, yawOf(n));
  addObs(x0, z - nz * 0.46, x1, z + nz * 0.47);
}
function freezer({ x, z0, z1, cat }) {
  const len = z1 - z0, zc = (z0 + z1) / 2;
  addBox('white', x, 0.25, zc, 1.0, 0.5, len);
  addBox('brand', x - 0.505, 0.62, zc, 0.01, 0.12, len);
  addBox('brand', x + 0.505, 0.62, zc, 0.01, 0.12, len);
  for (const s of [-1, 1]) addBox('white', x + s * 0.475, 0.68, zc, 0.05, 0.36, len);
  addBox('white', x, 0.68, z0 + 0.025, 1.0, 0.36, 0.05);
  addBox('white', x, 0.68, z1 - 0.025, 1.0, 0.36, 0.05);
  addBox('coolIn', x, 0.51, zc, 0.9, 0.02, len - 0.1);
  addBox('chrome', x, 0.86, zc, 0.03, 0.02, len);
  const g = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.012, len - 0.1), M.glass); g.position.set(x, 0.87, zc); scene.add(g);
  const list = BYCAT[cat];
  let k = seed++;
  for (const s of [-1, 1]) {
    const n = new THREE.Vector3(s, 0, 0), yaw = yawOf(n);
    let cur = z0 + 0.08;
    while (cur < z1 - 0.3) {
      const p = list[k++ % list.length];
      const [w, , d] = dims(p);
      const start = cur;
      const segEnd = Math.min(z1 - 0.08, cur + 1.2);
      while (cur + w <= segEnd) {
        for (let c = 0; c < 3; c++) {
          const px = x + s * (0.42 - d / 2 - c * (d + 0.01));
          if (Math.abs(px - x) < d / 2) break;
          place(p, new THREE.Vector3(px, 0.52, cur + w / 2), yaw, n);
        }
        cur += w + 0.01;
      }
      tag(p, new THREE.Vector3(x + s * 0.512, 0.62, start + 0.1), yaw);
      cur += 0.04;
    }
  }
  sign(() => L(CATEGORIES[cat]), 1.6, 0.3, x, 1.35, zc, Math.PI / 2, { double: true });
  addBox('chrome', x, 1.1, zc, 0.03, 0.5, 0.03);
  addObs(x - 0.52, z0, x + 0.52, z1);
}
function produce({ x, z0, z1, cat }) {
  const len = z1 - z0, zc = (z0 + z1) / 2;
  addBox('wood', x, 0.35, zc, 1.6, 0.7, len);
  addBox('wood', x, 0.95, zc, 0.3, 0.5, len);
  const list = BYCAT[cat];
  let k = 0;
  for (const s of [-1, 1]) {
    const n = new THREE.Vector3(s, 0, 0);
    const binLen = len / Math.floor(len / 0.95);
    for (let b = z0; b < z1 - 0.1; b += binLen) {
      const p = list[k++ % list.length];
      const r = p.size[0];
      const cx = x + s * 0.43, cz = b + binLen / 2;
      addBox('wood', cx, 0.76, b + 0.02, 0.62, 0.12, 0.03);
      const sp = r * 2.05;
      for (let layer = 0; layer < 2; layer++) {
        const off = layer * r;
        for (let ix = -0.27 + r + off; ix <= 0.27 - r; ix += sp)
          for (let iz = -binLen / 2 + 0.04 + r + off; iz <= binLen / 2 - 0.02 - r; iz += sp) {
            if (layer && Math.random() < 0.3) continue;
            place(p, new THREE.Vector3(cx + ix + (Math.random() - 0.5) * 0.01, 0.7 + layer * r * 1.5, cz + iz), 0, n, 0.6);
          }
      }
      tag(p, new THREE.Vector3(x + s * 0.805, 0.62, b + 0.2), yawOf(n));
    }
  }
  sign(() => L(CATEGORIES[cat]), 2.6, 0.4, x, 2.6, zc, Math.PI / 2, { double: true, bg: '#2f8f4e' });
  addBox('dark', x, 3.3, zc, 0.03, 1.4, 0.03);
  addObs(x - 0.82, z0, x + 0.82, z1);
}
const checkouts = [];
function checkout({ x, z, num, open }) {
  addBox('white', x, 0.45, z, 0.7, 0.9, 2.6);
  addBox('brand', x - 0.352, 0.45, z, 0.01, 0.5, 2.6);
  addBox('belt', x, 0.905, z - 0.65, 0.5, 0.02, 1.2);
  addBox('chrome', x, 0.91, z + 0.15, 0.5, 0.02, 0.35);
  addBox('chrome', x, 0.93, z + 0.85, 0.6, 0.02, 0.8);
  addBox('dark', x + 0.25, 1.05, z + 0.2, 0.18, 0.3, 0.18);
  addBox('screen', x + 0.25, 1.28, z + 0.2, 0.04, 0.2, 0.26, Math.PI / 2.4);
  addBox('dark', x - 0.15, 1.04, z + 0.42, 0.05, 0.16, 0.2);
  addBox('chrome', x + 0.35, 1.2, z - 1.25, 0.04, 2.4, 0.04);
  addBox(open ? 'green' : 'red', x + 0.35, 2.47, z - 1.25, 0.12, 0.12, 0.12);
  sign(String(num), 0.42, 0.42, x + 0.35, 2.15, z - 1.22, 0, { scale: 0.8 });
  sign(String(num), 0.42, 0.42, x + 0.35, 2.15, z - 1.28, Math.PI, { scale: 0.8 });
  addBox('chrome', x - 0.9, 0.5, z + 1.35, 0.6, 0.03, 0.03); // поручень
  addObs(x - 0.37, z - 1.3, x + 0.37, z + 1.3);
  addObs(x + 0.37, z - 0.9, x + 1.4, z + 1.3);
  const co = { x, z, num, open, lane: new THREE.Vector3(x - 0.9, 0, z) };
  if (open) co.cashier = person({ shirt: STORE.brandColor, pants: '#2d3748', hair: '#2b1d14', skin: '#d9a87e', cap: true }, x + 0.85, z + 0.2, -Math.PI / 2);
  checkouts.push(co);
}
function trolleys({ x, z }) {
  for (let i = 0; i < 3; i++) {
    const zz = z - 0.35 * i;
    addBox('brand', x, 0.62, zz, 0.55, 0.38, 0.8);
    addBox('dark', x, 0.22, zz, 0.5, 0.04, 0.7);
    addBox('chrome', x, 0.98, zz + 0.45, 0.55, 0.03, 0.03);
    for (const sx of [-0.22, 0.22]) for (const sz of [-0.3, 0.3]) addBox('dark', x + sx, 0.06, zz + sz, 0.03, 0.12, 0.08);
  }
  addObs(x - 0.35, z - 1.2, x + 0.35, z + 0.5);
}

// ---------------------------------------------------------------- люди (кассиры и покупатели)
const people = [];
function person(c, x, z, yaw, path) {
  const g = new THREE.Group();
  const mat = (col) => new THREE.MeshStandardMaterial({ color: col, roughness: 0.7 });
  const skin = mat(c.skin), shirt = mat(c.shirt), pants = mat(c.pants), hair = mat(c.hair);
  const legs = [];
  for (const sx of [-0.1, 0.1]) {
    const pivot = new THREE.Group(); pivot.position.set(sx, 0.86, 0);
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.68, 4, 10), pants); leg.position.y = -0.42;
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.07, 0.22), mat('#222')); shoe.position.set(0, -0.83, 0.04);
    pivot.add(leg, shoe); g.add(pivot); legs.push(pivot);
  }
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.19, 0.4, 4, 14), shirt); torso.position.y = 1.18; torso.scale.set(1, 1, 0.75); g.add(torso);
  const headG = new THREE.Group(); headG.position.y = 1.6; g.add(headG);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.1, 10), skin); neck.position.y = 0.0; headG.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 14), skin); head.position.y = 0.13; head.scale.set(0.92, 1.05, 1); headG.add(head);
  const hr = new THREE.Mesh(new THREE.SphereGeometry(0.122, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2.1), hair); hr.position.set(0, 0.15, -0.012); headG.add(hr);
  if (c.cap) { const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.06, 16), shirt); cap.position.y = 0.24; const v = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.1), shirt); v.position.set(0, 0.215, 0.13); headG.add(cap, v); }
  for (const sx of [-0.04, 0.04]) { const e = new THREE.Mesh(new THREE.SphereGeometry(0.014, 8, 6), mat('#1a1a1a')); e.position.set(sx, 0.15, 0.1); headG.add(e); }
  const arms = [];
  for (const sx of [-0.25, 0.25]) {
    const pivot = new THREE.Group(); pivot.position.set(sx, 1.46, 0);
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.46, 4, 10), shirt); arm.position.y = -0.27;
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), skin); hand.position.y = -0.55;
    pivot.add(arm, hand); g.add(pivot); arms.push(pivot);
  }
  if (c.cap) { const badge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.04, 0.01), M.white); badge.position.set(0.09, 1.32, 0.145); g.add(badge); }
  g.position.set(x, 0, z); g.rotation.y = yaw;
  scene.add(g);
  const o = { g, legs, arms, headG, torso, path, cfg: c, pi: 0, phase: Math.random() * 6, baseYaw: yaw, wave: 0, scan: 0, speed: 0.75 + Math.random() * 0.3 };
  people.push(o);
  return o;
}
function animatePeople(dt, time) {
  for (const o of people) {
    o.mixer?.update(dt);
    o.torso.scale.y = 1 + Math.sin(time * 2 + o.phase) * 0.012;
    if (o.path) {
      const tgt = o.path[o.pi];
      const dx = tgt[0] - o.g.position.x, dz = tgt[1] - o.g.position.z, d = Math.hypot(dx, dz);
      if (d < 0.1) o.pi = (o.pi + 1) % o.path.length;
      else {
        const want = Math.atan2(dx, dz);
        let dy = want - o.g.rotation.y; dy = Math.atan2(Math.sin(dy), Math.cos(dy));
        o.g.rotation.y += dy * Math.min(1, dt * 5);
        o.g.position.x += dx / d * o.speed * dt; o.g.position.z += dz / d * o.speed * dt;
        const sw = Math.sin(time * 6 * o.speed + o.phase) * 0.45;
        o.legs[0].rotation.x = sw; o.legs[1].rotation.x = -sw;
        o.arms[0].rotation.x = -sw * 0.7; o.arms[1].rotation.x = sw * 0.7;
      }
    } else {
      // кассир: смотрит на покупателя, машет, «сканирует»
      const px = player.pos.x - o.g.position.x, pz = player.pos.z - o.g.position.z;
      const d = Math.hypot(px, pz);
      let rel = (d < 7 ? Math.atan2(px, pz) : o.baseYaw) - o.baseYaw;
      rel = Math.max(-1, Math.min(1, Math.atan2(Math.sin(rel), Math.cos(rel))));
      o.headG.rotation.y += (rel - o.headG.rotation.y) * Math.min(1, dt * 4);
      if (o.model) o.model.rotation.y += (rel * 0.6 - o.model.rotation.y) * Math.min(1, dt * 3);
      if (o.wave > 0) { o.wave -= dt; o.arms[1].rotation.z = 2.5 + Math.sin(time * 10) * 0.35; o.arms[1].rotation.x = 0; }
      else if (o.scan > 0) { o.scan -= dt; o.arms[0].rotation.x = -1.2 + Math.sin(time * 9) * 0.4; o.arms[1].rotation.z *= 0.8; }
      else { o.arms[1].rotation.z *= 0.85; o.arms[0].rotation.x *= 0.85; }
    }
  }
}

// ---------------------------------------------------------------- строим магазин
const B = { gondola, wall: wallShelf, cooler, freezer, produce, checkout, trolleys };
function buildStore() {
  buildRoom();
  for (const f of LAYOUT) B[f.type]?.(f);
  const unit = new THREE.BoxGeometry(1, 1, 1);
  for (const [k, list] of Object.entries(boxes)) {
    const im = new THREE.InstancedMesh(unit, M[k], list.length);
    list.forEach((m, i) => im.setMatrixAt(i, m));
    scene.add(im);
  }
  const tagGeo = new THREE.PlaneGeometry(0.1, 0.055); tagGeo.translate(0, -0.0275, 0);
  for (const r of Object.values(prod)) {
    const eye = r.inst.filter((it) => it.pos.y > 0.45 && it.pos.y < 1.5);
    const pool = eye.length ? eye : r.inst;
    if (pool.length) { const it = pool[Math.floor(pool.length / 2)]; r.spot = { pos: it.pos.clone(), n: it.n.clone() }; }
    if (r.inst.length) {
      r.mesh = new THREE.InstancedMesh(r.geo, r.mat, r.inst.length);
      r.inst.forEach((it, i) => r.mesh.setMatrixAt(i, it.m));
      r.mesh.userData.pid = r.p.id;
      r.mesh.computeBoundingSphere();
      scene.add(r.mesh);
      pickables.push(r.mesh);
    }
    if (r.tags.length) {
      const tm = new THREE.InstancedMesh(tagGeo, r.tagMat, r.tags.length);
      r.tags.forEach((m, i) => tm.setMatrixAt(i, m));
      scene.add(tm);
    }
  }
  // покупатели
  person({ shirt: '#2b6cb0', pants: '#1a202c', hair: '#1a1a1a', skin: '#c68b62' }, -10, 4.8, 0, [[-10, 4.8], [-10, -10.6], [-2, -10.6], [-2, 4.8]]);
  person({ shirt: '#d69e2e', pants: '#4a5568', hair: '#3b2a1e', skin: '#e0b090' }, 6.5, -10.6, 0, [[6.5, -10.6], [6.5, 4.8], [2, 4.8], [2, -10.6]]);
  person({ shirt: '#805ad5', pants: '#2d3748', hair: '#111', skin: '#b97a56' }, 12, -11, 0, [[12, -11], [16, -11], [16, 5.5], [12, 5.5]]);
}
const pickables = [];

// ---------------------------------------------------------------- игрок и управление
const player = { pos: new THREE.Vector3(STORE.spawn.x, 1.62, STORE.spawn.z), yaw: STORE.spawn.yaw, pitch: -0.05, r: 0.3 };
const keys = new Set();
let mode = 'intro'; // intro | play
let locked = false, dragLook = false, panelOpen = null;
const isTouch = matchMedia('(pointer: coarse)').matches;
const joy = { x: 0, y: 0 };
function blocked(x, z) {
  if (Math.abs(x) > W / 2 - 0.35 || z < -D / 2 + 0.35 || z > D / 2 - 0.4) return true;
  for (const o of obstacles) if (x > o.x0 - player.r && x < o.x1 + player.r && z > o.z0 - player.r && z < o.z1 + player.r) return true;
  return false;
}
function movePlayer(dt) {
  let f = 0, s = 0;
  if (!panelOpen) {
    if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) s += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) s -= 1;
    f += -joy.y; s += joy.x;
  }
  const len = Math.hypot(f, s);
  if (len > 1) { f /= len; s /= len; }
  const sp = (keys.has('ShiftLeft') || keys.has('ShiftRight') ? 4.2 : 2.3) * dt;
  const sy = Math.sin(player.yaw), cy = Math.cos(player.yaw);
  const dx = (-sy * f + cy * s) * sp, dz = (-cy * f - sy * s) * sp;
  if (!blocked(player.pos.x + dx, player.pos.z)) player.pos.x += dx;
  if (!blocked(player.pos.x, player.pos.z + dz)) player.pos.z += dz;
  const moving = len > 0.1;
  bob += moving ? dt * 9 : 0;
  camera.position.set(player.pos.x, player.pos.y + (moving ? Math.sin(bob) * 0.018 : 0), player.pos.z);
  camera.rotation.set(player.pitch, player.yaw, 0);
}
let bob = 0;
function look(dx, dy, k = 0.0023) {
  player.yaw -= dx * k;
  player.pitch = Math.max(-1.3, Math.min(1.2, player.pitch - dy * k));
}

// ---------------------------------------------------------------- прицел и взаимодействие
const ray = new THREE.Raycaster(); ray.far = 2.6;
const center = new THREE.Vector2(0, 0);
let aim = null, nearCo = null, frame = 0;
function updateAim() {
  ray.setFromCamera(center, camera);
  const hit = ray.intersectObjects(pickables, false)[0];
  aim = hit ? { pid: hit.object.userData.pid, mesh: hit.object, id: hit.instanceId } : null;
  nearCo = null;
  for (const co of checkouts) if (Math.hypot(player.pos.x - co.lane.x, player.pos.z - co.lane.z) < 1.7) nearCo = co;
  renderAim();
}
function renderAim() {
  const el = $('aim');
  $('cross').classList.toggle('on', !!aim);
  if (aim && !panelOpen) {
    const p = PBY[aim.pid];
    const unit = p.unit === 'kg' ? ' / ' + t('kg') : '';
    el.innerHTML = `<div class="nm">${esc(L(p.n))}</div><div><span class="pr">${esc(fmt(p.price))}${esc(unit)}</span>${p.old ? `<span class="old">${esc(fmt(p.old))}</span><span class="sale">−${pct(p)}%</span>` : ''}</div><div class="k">${isTouch ? '' : '<kbd>E</kbd> '}${esc(t('take'))}</div>`;
    el.classList.remove('hide');
  } else if (nearCo && !panelOpen) {
    el.innerHTML = `<div class="nm">${esc(t('checkout'))} ${nearCo.num}</div><div class="k">${nearCo.open ? (basket.size ? (isTouch ? '' : '<kbd>E</kbd> ') + esc(t('payHere')) : esc(t('pickFirst'))) : esc(t('closed'))}</div>`;
    el.classList.remove('hide');
  } else el.classList.add('hide');
  $('tTake').classList.toggle('hide', !aim);
  $('tPay').classList.toggle('hide', !(nearCo && nearCo.open && basket.size && !aim));
}
const ZERO = new THREE.Matrix4().makeScale(0, 0, 0);
const flying = [];
function takeItem() {
  if (!aim) return;
  const { pid, mesh, id } = aim;
  const r = prod[pid];
  const m = new THREE.Matrix4(); mesh.getMatrixAt(id, m);
  mesh.setMatrixAt(id, ZERO); mesh.instanceMatrix.needsUpdate = true;
  const fly = new THREE.Mesh(r.geo, r.mat); m.decompose(fly.position, fly.quaternion, fly.scale);
  scene.add(fly); flying.push({ o: fly, t: 0, from: fly.position.clone() });
  addToBasket(pid, 1);
  const p = PBY[pid];
  toast(L(p.n) + ' — ' + t('added'));
  aim = null; renderAim();
}
function animateFlying(dt) {
  for (let i = flying.length - 1; i >= 0; i--) {
    const f = flying[i]; f.t += dt / 0.4;
    const to = new THREE.Vector3(0.3, -0.45, -0.55).applyQuaternion(camera.quaternion).add(camera.position);
    f.o.position.lerpVectors(f.from, to, Math.min(1, f.t));
    f.o.position.y += Math.sin(Math.min(1, f.t) * Math.PI) * 0.15;
    f.o.scale.setScalar(1 - Math.min(1, f.t) * 0.5);
    if (f.t >= 1) { scene.remove(f.o); flying.splice(i, 1); }
  }
}
// корзинка в руке
const held = new THREE.Group();
{
  const bm = new THREE.MeshStandardMaterial({ color: STORE.brandColor, roughness: 0.5 });
  const add = (sx, sy, sz, x, y, z) => { const b = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), bm); b.position.set(x, y, z); held.add(b); };
  add(0.32, 0.012, 0.22, 0, 0, 0); add(0.32, 0.14, 0.012, 0, 0.07, 0.11); add(0.32, 0.14, 0.012, 0, 0.07, -0.11); add(0.012, 0.14, 0.22, 0.16, 0.07, 0); add(0.012, 0.14, 0.22, -0.16, 0.07, 0);
  const h = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.008, 6, 20, Math.PI), M.chrome); h.position.y = 0.14; held.add(h);
  held.position.set(0.32, -0.5, -0.62); held.rotation.set(0.25, -0.3, 0);
  held.visible = false; camera.add(held);
}

// ---------------------------------------------------------------- корзина
const basket = new Map();
function addToBasket(pid, q) {
  basket.set(pid, (basket.get(pid) || 0) + q);
  if (basket.get(pid) <= 0) basket.delete(pid);
  renderBasket();
}
const sum = () => [...basket].reduce((a, [id, q]) => a + PBY[id].price * q, 0);
const cnt = () => [...basket].reduce((a, [, q]) => a + q, 0);
function renderBasket() {
  $('bCount').textContent = cnt();
  $('bTotal').textContent = fmt(sum());
  $('bSum').textContent = fmt(sum());
  held.visible = basket.size > 0;
  const list = $('bList');
  if (!basket.size) { list.innerHTML = `<div class="empty">${esc(t('empty'))}</div>`; $('btnGoPay').disabled = true; return; }
  $('btnGoPay').disabled = false;
  list.innerHTML = [...basket].map(([id, q]) => {
    const p = PBY[id];
    return `<div class="row"><span class="sw" style="background:${esc(p.color)}"></span><div><div class="nm">${esc(L(p.n))}</div><div class="sub">${esc(fmt(p.price))} × ${q} ${esc(p.unit === 'kg' ? t('kg') : t('pcs'))} = ${esc(fmt(p.price * q))}</div></div><div class="qty"><button data-dec="${esc(id)}" aria-label="-">−</button><b>${q}</b><button data-inc="${esc(id)}" aria-label="+">+</button></div></div>`;
  }).join('');
}
$('bList').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.inc) addToBasket(b.dataset.inc, 1);
  if (b.dataset.dec) addToBasket(b.dataset.dec, -1);
});

// ---------------------------------------------------------------- поиск
function renderSearch() {
  const q = $('q').value.trim().toLowerCase();
  const res = PRODUCTS.filter((p) => prod[p.id].spot && (!q || Object.values(p.n).some((s) => s.toLowerCase().includes(q)) || p.brand.toLowerCase().includes(q) || Object.values(CATEGORIES[p.cat]).some((s) => s.toLowerCase().includes(q))));
  $('sList').innerHTML = res.length ? res.map((p) => `<div class="res"><span class="sw" style="background:${esc(p.color)}"></span><div><div class="nm">${esc(L(p.n))}</div><div class="sub">${esc(L(CATEGORIES[p.cat]))} · ${esc(fmt(p.price))}${p.unit === 'kg' ? '/' + esc(t('kg')) : ''}${p.old ? ' · ' + esc(t('sale')) : ''}</div></div><button data-go="${esc(p.id)}">${esc(t('show'))}</button></div>`).join('') : `<div class="empty">${esc(t('nothing'))}</div>`;
}
$('q').addEventListener('input', renderSearch);
$('sList').addEventListener('click', (e) => { const b = e.target.closest('[data-go]'); if (b) goTo(b.dataset.go); });
const marker = new THREE.Group();
{
  const mm = new THREE.MeshStandardMaterial({ color: STORE.accent, emissive: STORE.accent, emissiveIntensity: 0.8 });
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.07, 0.16, 16), mm); cone.rotation.x = Math.PI; marker.add(cone);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.012, 8, 28), mm); ring.rotation.x = Math.PI / 2; ring.position.y = -0.2; marker.add(ring);
  marker.visible = false; scene.add(marker);
}
let markerT = 0, markerY = 0;
function goTo(pid) {
  const s = prod[pid].spot; if (!s) return;
  let pos;
  for (let d = 1.2; d < 3; d += 0.2) { pos = s.pos.clone().addScaledVector(s.n, d); if (!blocked(pos.x, pos.z)) break; }
  player.pos.x = pos.x; player.pos.z = pos.z;
  const dx = s.pos.x - pos.x, dz = s.pos.z - pos.z;
  player.yaw = Math.atan2(-dx, -dz);
  player.pitch = Math.atan2(s.pos.y + dims(PBY[pid])[1] / 2 - player.pos.y, Math.hypot(dx, dz));
  marker.position.copy(s.pos); markerY = s.pos.y + dims(PBY[pid])[1] + 0.3; marker.visible = true; markerT = 12;
  closePanels();
  toast(t('here') + ': ' + L(PBY[pid].n));
}
function goCheckout() {
  const co = checkouts.filter((c) => c.open).sort((a, b) => a.lane.distanceTo(player.pos) - b.lane.distanceTo(player.pos))[0];
  if (!co) return;
  player.pos.x = co.lane.x; player.pos.z = co.lane.z - 0.4;
  player.yaw = -Math.PI / 2 - 0.3; player.pitch = -0.15;
  closePanels();
  setTimeout(() => openPay(co), 250);
}

// ---------------------------------------------------------------- оплата
let payCo = null;
function openPay(co) {
  if (!basket.size) { toast(t('pickFirst')); return; }
  payCo = co; openPanel('pPay');
  const items = [...basket].map(([id, q]) => { const p = PBY[id]; return `<div class="row"><span class="sw" style="background:${esc(p.color)}"></span><div><div class="nm">${esc(L(p.n))}</div><div class="sub">${q} × ${esc(fmt(p.price))}</div></div><b>${esc(fmt(p.price * q))}</b></div>`; }).join('');
  $('t-pay').textContent = t('checkout') + ' ' + co.num;
  $('payBody').innerHTML = items + `<h3 style="margin:16px 0 4px">${esc(t('method'))}</h3><div class="pm">${STORE.payMethods.map((m, i) => `<label><input type="radio" name="pm" value="${esc(m.id)}" ${i ? '' : 'checked'}>${esc(L(m.n))}</label>`).join('')}</div><div class="demo">${esc(t('demo'))}</div>`;
  $('payFoot').innerHTML = `<div class="tot"><span>${esc(t('total'))}</span><span>${esc(fmt(sum()))}</span></div><button class="primary" id="doPay">${esc(t('pay'))} ${esc(fmt(sum()))}</button>`;
  $('doPay').onclick = doPay;
}
function doPay() {
  const method = document.querySelector('input[name=pm]:checked')?.value;
  const mName = L(STORE.payMethods.find((m) => m.id === method)?.n);
  $('payBody').innerHTML = `<div class="spin"></div><p style="text-align:center">${esc(t('processing'))}</p>`;
  $('payFoot').innerHTML = '';
  if (payCo?.cashier) payCo.cashier.scan = 1.6;
  setTimeout(() => {
    const no = Math.floor(100000 + Math.random() * 899999);
    const d = new Date();
    const dt = `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
    const lines = [...basket].map(([id, q]) => { const p = PBY[id]; return `${L(p.n)}\n  ${q} × ${p.price.toFixed(2)} = ${(p.price * q).toFixed(2)}`; }).join('\n');
    const rc = `${STORE.name} · ${L(STORE.city)}\n${t('receipt')} № ${no}\n${dt}  ${t('checkout')} ${payCo?.num ?? ''}\n------------------------------\n${lines}\n------------------------------\n${t('total')}: ${fmt(sum())}\n${mName}`;
    $('payBody').innerHTML = `<div class="ok"><div class="ic">✓</div><h3 style="margin:0">${esc(t('paid'))}</h3><p style="margin:0">${esc(t('thanks'))}</p><div class="receipt">${esc(rc)}</div><div class="demo">${esc(t('demo'))}</div></div>`;
    $('payFoot').innerHTML = `<button class="primary" data-close>${esc(t('close'))}</button>`;
    basket.clear(); renderBasket();
    if (payCo?.cashier) say(payCo.cashier, t('thanks'));
  }, 1600);
}

// ---------------------------------------------------------------- панели, подсказки, речь
function openPanel(id) {
  closePanels(true);
  panelOpen = id; $(id).classList.remove('hide');
  keys.clear();
  if (document.pointerLockElement) document.exitPointerLock();
  if (id === 'pSearch') { renderSearch(); setTimeout(() => $('q').focus(), 30); }
  if (id === 'pBasket') renderBasket();
  renderAim(); updateResume();
}
function closePanels(silent) {
  for (const id of ['pBasket', 'pSearch', 'pPay']) $(id).classList.add('hide');
  panelOpen = null;
  if (!silent) { renderAim(); updateResume(); }
}
document.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closePanels(); });
let toastTimer;
function toast(s) { const el = $('toast'); el.textContent = s; el.classList.add('on'); clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('on'), 2200); }
let bubble = null;
function say(o, text) { bubble = { o, until: performance.now() + 3200 }; $('bubble').textContent = text; }
function updateBubble() {
  const el = $('bubble');
  if (!bubble || performance.now() > bubble.until) { el.classList.add('hide'); bubble = null; return; }
  const v = new THREE.Vector3(0, 2.05, 0).applyMatrix4(bubble.o.g.matrixWorld).project(camera);
  if (v.z > 1) { el.classList.add('hide'); return; }
  el.style.left = ((v.x + 1) / 2 * innerWidth) + 'px'; el.style.top = ((1 - v.y) / 2 * innerHeight) + 'px';
  el.classList.remove('hide');
}
const greeted = new Set();
function greetings() {
  for (const co of checkouts) {
    if (!co.cashier) continue;
    const d = Math.hypot(player.pos.x - co.lane.x, player.pos.z - co.lane.z);
    if (d < 3.2 && !greeted.has(co)) { greeted.add(co); co.cashier.wave = 1.6; say(co.cashier, t('hello')); }
    if (d > 6) greeted.delete(co);
  }
}
function updateResume() {
  const show = mode === 'play' && !isTouch && !locked && !dragLook && !panelOpen;
  $('resume').textContent = t('resume');
  $('resume').classList.toggle('hide', !show);
}

// ---------------------------------------------------------------- тексты на странице
function applyLang() {
  document.documentElement.lang = lang === 'tj' ? 'tg' : lang;
  try { localStorage.setItem('demo3d-lang', lang); } catch {}
  $('t-title').textContent = t('title');
  $('t-intro').textContent = t('intro');
  $('t-slogan').textContent = L(STORE.slogan);
  $('t-sample').textContent = t('sample');
  $('logoName').textContent = STORE.name; $('hudName').textContent = STORE.name;
  $('logoSub').textContent = L(STORE.tagline) + ' · ' + L(STORE.city);
  $('enter').textContent = ready ? t('enter') : t('loading');
  $('t-search').textContent = t('search'); $('t-search2').textContent = t('search');
  $('t-basket').textContent = t('basket'); $('t-basket2').textContent = t('basket');
  $('t-total').textContent = t('total'); $('btnGoPay').textContent = t('toCheckout');
  $('q').placeholder = t('searchPh');
  $('tPay').textContent = t('pay');
  $('langs').innerHTML = STORE.langs.map((l) => `<button data-lang="${l}" aria-pressed="${l === lang}">${LANG_NAMES[l]}</button>`).join('');
  $('langSel').innerHTML = STORE.langs.map((l) => `<option value="${l}" ${l === lang ? 'selected' : ''}>${LANG_NAMES[l]}</option>`).join('');
  const k = (a, b) => `<span>${a}</span><span>${esc(b)}</span>`;
  $('keys').innerHTML = isTouch ? '' : [
    k('<kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd>', t('walk')), k(`<kbd>${esc(t('mouse'))}</kbd>`, t('look')), k('<kbd>Shift</kbd>', t('run')),
    k('<kbd>E</kbd>', t('take')), k('<kbd>B</kbd>', t('basket')), k('<kbd>F</kbd>', t('search')),
  ].join('');
  $('hint').innerHTML = `<span><kbd>WASD</kbd> ${esc(t('walk'))}</span><span><kbd>E</kbd> ${esc(t('take'))}</span><span><kbd>B</kbd> ${esc(t('basket'))}</span><span><kbd>F</kbd> ${esc(t('search'))}</span><span><kbd>Shift</kbd> ${esc(t('run'))}</span>`;
  $('tTake').textContent = t('take');
  $('gfx').textContent = gfxName ? t('gfx') + ': ' + gfxName : '';
  for (const f of relabel) f();
  renderBasket(); if (panelOpen === 'pSearch') renderSearch(); updateResume();
}
function setLang(l) { lang = l; applyLang(); }
$('langs').addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (b) setLang(b.dataset.lang); });
$('langSel').addEventListener('change', (e) => setLang(e.target.value));

// ---------------------------------------------------------------- ввод
const canvas = $('c');
function requestLock() {
  if (isTouch || dragLook || panelOpen) return;
  try {
    const r = canvas.requestPointerLock?.();
    if (r && r.catch) r.catch(() => { dragLook = true; updateResume(); });
    else if (!canvas.requestPointerLock) dragLook = true;
  } catch { dragLook = true; }
  updateResume();
}
document.addEventListener('pointerlockchange', () => { locked = document.pointerLockElement === canvas; updateResume(); });
document.addEventListener('pointerlockerror', () => { dragLook = true; updateResume(); });
let dragging = false, lx = 0, ly = 0;
canvas.addEventListener('mousedown', (e) => {
  if (mode !== 'play' || panelOpen) return;
  if (!locked && !dragLook) { requestLock(); return; }
  if (dragLook) { dragging = true; lx = e.clientX; ly = e.clientY; }
});
addEventListener('mouseup', () => { dragging = false; });
addEventListener('mousemove', (e) => {
  if (mode !== 'play') return;
  if (locked) look(e.movementX, e.movementY);
  else if (dragging) { look(e.clientX - lx, e.clientY - ly, 0.004); lx = e.clientX; ly = e.clientY; }
});
addEventListener('keydown', (e) => {
  if (mode !== 'play') return;
  const typing = e.target.tagName === 'INPUT';
  if (e.code === 'Escape') { if (panelOpen) closePanels(); return; }
  if (typing) return;
  if (e.code === 'KeyE') { if (panelOpen) return; if (aim) takeItem(); else if (nearCo) { if (!nearCo.open) toast(t('closed')); else openPay(nearCo); } }
  else if (e.code === 'KeyB') { panelOpen === 'pBasket' ? closePanels() : openPanel('pBasket'); }
  else if (e.code === 'KeyF') { e.preventDefault(); panelOpen === 'pSearch' ? closePanels() : openPanel('pSearch'); }
  else keys.add(e.code);
  if (e.code.startsWith('Arrow') || e.code === 'Space') e.preventDefault();
});
addEventListener('keyup', (e) => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
$('btnBasket').onclick = () => (panelOpen === 'pBasket' ? closePanels() : openPanel('pBasket'));
$('btnSearch').onclick = () => (panelOpen === 'pSearch' ? closePanels() : openPanel('pSearch'));
$('btnGoPay').onclick = goCheckout;
$('tTake').onclick = takeItem;
$('tPay').onclick = () => nearCo && openPay(nearCo);
// сенсорное управление: джойстик слева, обзор пальцем
{
  const jz = $('joy'), kn = $('knob');
  let jid = null, lid = null, cx = 0, cy = 0, tx = 0, ty = 0;
  jz.addEventListener('touchstart', (e) => { const tt = e.changedTouches[0]; jid = tt.identifier; const r = jz.getBoundingClientRect(); cx = r.left + r.width / 2; cy = r.top + r.height / 2; e.preventDefault(); }, { passive: false });
  addEventListener('touchmove', (e) => {
    for (const tt of e.changedTouches) {
      if (tt.identifier === jid) {
        let dx = (tt.clientX - cx) / 50, dy = (tt.clientY - cy) / 50; const l = Math.hypot(dx, dy); if (l > 1) { dx /= l; dy /= l; }
        joy.x = dx; joy.y = dy; kn.style.transform = `translate(${dx * 40}px,${dy * 40}px)`;
      } else if (tt.identifier === lid) { look(tt.clientX - tx, tt.clientY - ty, 0.005); tx = tt.clientX; ty = tt.clientY; }
    }
  }, { passive: true });
  canvas.addEventListener('touchstart', (e) => { if (mode !== 'play') return; const tt = e.changedTouches[0]; lid = tt.identifier; tx = tt.clientX; ty = tt.clientY; }, { passive: true });
  addEventListener('touchend', (e) => { for (const tt of e.changedTouches) { if (tt.identifier === jid) { jid = null; joy.x = joy.y = 0; kn.style.transform = ''; } if (tt.identifier === lid) lid = null; } });
}

// ---------------------------------------------------------------- запуск
let renderer, gfxName = '', ready = false;
function enter() {
  mode = 'play';
  $('start').classList.add('hide'); $('hud').classList.remove('hide');
  if (isTouch) $('touch').classList.remove('hide');
  player.pos.set(STORE.spawn.x, 1.62, STORE.spawn.z); player.yaw = STORE.spawn.yaw; player.pitch = -0.05;
  requestLock();
}
$('enter').onclick = enter;
async function makeRenderer() {
  const forceWebGL = /webgl/i.test(location.hash) || !('gpu' in navigator);
  let r = new THREE.WebGPURenderer({ canvas, antialias: true, forceWebGL });
  try { await r.init(); }
  catch (e) { console.warn('WebGPU init failed, using WebGL2', e); r = new THREE.WebGPURenderer({ canvas, antialias: true, forceWebGL: true }); await r.init(); }
  return r;
}
function resize() {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer?.setSize(innerWidth, innerHeight, false);
}
addEventListener('resize', resize);
const clock = new THREE.Clock();
function loop() {
  const dt = Math.min(clock.getDelta(), 0.05), time = clock.elapsedTime;
  if (mode === 'intro') {
    const a = time * 0.06;
    camera.position.set(2 + Math.sin(a) * 9, 2.6, 2 + Math.cos(a) * 9);
    camera.lookAt(-2, 1.0, -3);
  } else {
    movePlayer(dt);
    if (++frame % 4 === 0) { updateAim(); greetings(); }
  }
  animatePeople(dt, time);
  animateFlying(dt);
  if (markerT > 0) { markerT -= dt; marker.position.y = markerY + Math.sin(time * 4) * 0.05; marker.rotation.y += dt * 2; if (markerT <= 0) marker.visible = false; }
  updateBubble();
  renderer.render(scene, camera);
}
// реалистичные люди: модель человека (Mixamo) + анимации, перенесённые со скелета-донора по мировым поворотам
const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion();
function bonesOf(root) { const m = {}; root.traverse((b) => { if (b.name.startsWith('mixamorig')) m[b.name] = b; }); return m; }
// T-поза из позы привязки (для моделей без клипа TPose)
function tposeWorld(root) {
  const b = bonesOf(root), p = new THREE.Vector3(), q = new THREE.Vector3(), r = new THREE.Quaternion(), w = new THREE.Quaternion();
  const fix = (from, to, dir) => {
    const a = b['mixamorig' + from], c = b['mixamorig' + to]; if (!a || !c) return;
    root.updateMatrixWorld(true);
    a.getWorldPosition(p); c.getWorldPosition(q);
    const rootQ = root.getWorldQuaternion(new THREE.Quaternion());
    r.setFromUnitVectors(q.sub(p).normalize(), dir.clone().applyQuaternion(rootQ));
    a.getWorldQuaternion(w); w.premultiply(r);
    a.parent.getWorldQuaternion(r).invert(); a.quaternion.copy(r.multiply(w));
  };
  const X = new THREE.Vector3(1, 0, 0), D = new THREE.Vector3(0, -1, 0);
  for (const [s, x] of [['Left', X], ['Right', X.clone().negate()]]) {
    fix(s + 'Arm', s + 'ForeArm', x); fix(s + 'ForeArm', s + 'Hand', x); fix(s + 'Hand', s + 'HandMiddle1', x);
    fix(s + 'UpLeg', s + 'Leg', D); fix(s + 'Leg', s + 'Foot', D);
  }
  root.updateMatrixWorld(true);
  const out = {}; for (const [n, bn] of Object.entries(b)) out[n] = bn.getWorldQuaternion(new THREE.Quaternion());
  return out;
}
function poseWorld(root, mixer, clip) {
  mixer.stopAllAction(); mixer.clipAction(clip).play(); mixer.setTime(0);
  root.updateMatrixWorld(true);
  const out = {}; for (const [n, b] of Object.entries(bonesOf(root))) out[n] = b.getWorldQuaternion(new THREE.Quaternion());
  mixer.stopAllAction(); return out;
}
// фартук кассира с логотипом
const apron = (() => {
  const tex = canvasTex(256, 384, (ctx, w, h) => {
    ctx.fillStyle = STORE.brandColor; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    fitText(ctx, STORE.name, w - 60, 64); ctx.fillText(STORE.name, w / 2, h * 0.22);
    ctx.fillStyle = 'rgba(0,0,0,.12)'; ctx.fillRect(30, h * 0.55, w - 60, 8);
  });
  const g = new THREE.Group();
  const front = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.62, 0.015), [M.brand, M.brand, M.brand, M.brand, new THREE.MeshStandardMaterial({ map: tex, roughness: 0.8 }), M.brand]);
  front.position.set(0, 1.0, 0.135); front.rotation.x = -0.06; g.add(front);
  for (const sx of [-0.09, 0.09]) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.2, 0.01), M.brand); st.position.set(sx, 1.37, 0.12); g.add(st); }
  return g;
})();
async function loadHumans() {
  const loader = new GLTFLoader();
  const [man, an, me] = await Promise.all([loader.loadAsync('models/person.glb'), loader.loadAsync('models/anims.glb')]);
  const clip = (list, n) => list.find((c) => c.name.toLowerCase() === n);
  const strip = (c) => { c.tracks = c.tracks.filter((tr) => tr.name.endsWith('.quaternion')); return c; };
  const sT = strip(clip(an.animations, 'tpose')), sWalk = strip(clip(an.animations, 'walk')), sIdle = strip(clip(an.animations, 'idle'));
  const tT = strip(clip(man.animations, 'tpose'));
  man.scene.updateMatrixWorld(true);
  const h = new THREE.Box3().setFromObject(man.scene).getSize(new THREE.Vector3()).y || 1.7;
  const hMe = me ? new THREE.Box3().setFromObject(me.scene).getSize(new THREE.Vector3()).y : 1.8;
  for (const o of people) {
    const isMe = o.cfg?.model === 'me' && me;
    const m = SkeletonUtils.clone((isMe ? me : man).scene);
    m.traverse((c) => { if (c.isMesh) c.frustumCulled = false; });
    const target = isMe ? 1.76 : o.path ? 1.6 + Math.random() * 0.1 : 1.64;
    m.scale.setScalar(target / (isMe ? hMe : h));
    const src = an.scene.clone(true); src.visible = false; src.rotation.y = Math.PI; // донор смотрит в другую сторону
    const holder = new THREE.Group(); holder.add(m, src);
    for (const c of o.g.children) c.visible = false;
    o.g.add(holder); o.model = holder;
    if (!o.path) holder.add(apron.clone());
    o.g.updateMatrixWorld(true);
    const tMix = new THREE.AnimationMixer(m), sMix = new THREE.AnimationMixer(src);
    const tRest = isMe ? tposeWorld(m) : poseWorld(m, tMix, tT), sRest = poseWorld(src, sMix, sT);
    const tb = bonesOf(m), sb = bonesOf(src);
    const map = [];
    m.traverse((b) => { if (tb[b.name] === b && sb[b.name] && tRest[b.name] && sRest[b.name]) map.push({ t: b, s: sb[b.name], off: sRest[b.name].clone().invert().multiply(tRest[b.name]) }); });
    const act = sMix.clipAction(o.path ? sWalk : sIdle);
    act.timeScale = o.path ? o.speed / 1.1 : 0.9 + Math.random() * 0.2;
    act.time = Math.random() * act.getClip().duration;
    act.play();
    o.mixer = { update(dt) {
      sMix.update(dt); src.updateMatrixWorld(true);
      for (const { t, s, off } of map) {
        s.getWorldQuaternion(_qa).multiply(off);
        t.parent.getWorldQuaternion(_qb).invert();
        t.quaternion.copy(_qb.multiply(_qa));
        t.updateMatrixWorld(false);
      }
    } };
  }
}
async function start() {
  applyLang();
  try { await Promise.race([document.fonts.load(`800 40px "Noto Sans"`), new Promise((r) => setTimeout(r, 2500))]); await document.fonts.load(`600 20px "Noto Sans"`); } catch {}
  buildStore();
  try { renderer = await makeRenderer(); }
  catch (e) { console.error(e); $('loadInfo').textContent = t('noGfx'); $('enter').textContent = t('noGfx'); return; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.toneMapping = THREE.NeutralToneMapping;
  gfxName = renderer.backend?.isWebGPUBackend ? 'WebGPU' : 'WebGL2';
  resize();
  renderer.setAnimationLoop(loop);
  ready = true;
  applyLang();
  $('enter').disabled = false;
  $('loadInfo').textContent = `${t('gfx')}: ${gfxName} · ${PRODUCTS.length} SKU · ${Object.values(prod).reduce((a, r) => a + r.inst.length, 0)} 3D`;
  loadHumans().catch((e) => console.warn('humans not loaded', e));
  window.__store = { player, people, basket, prod, checkouts, goTo, takeItem, get aim() { return aim; }, gfx: gfxName };
}
start();
