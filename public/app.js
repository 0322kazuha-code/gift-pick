// 뭐 사주지? - 동작 파일
// 질문과 선물 목록은 data.js 에 있다.

const BANDS = ["b1", "b2", "b3", "b4", "b5"];
const BAND_RANGE = { b1: [0, 1], b2: [1, 3], b3: [3, 5], b4: [5, 10], b5: [10, Infinity] };

// ===== 추천 계산 =====
// 예산에 맞는 선물만 고르고(없으면 한 단계 싼 것도), 답과 맞는 태그마다 점수를 더한다.
// 3개씩 보여 줄 때 같은 종류가 겹치지 않게 순서를 섞는다.
// 단, 다른 종류가 점수가 너무 낮으면(2.5점 넘게 차이) 같은 종류라도 더 잘 맞는 걸 먼저 보여 준다.
function recommend(ans, jitter) {
  const bi = BANDS.indexOf(ans.budget);
  const scored = [];
  GIFTS.forEach((g) => {
    if (g.x.includes(ans.rel)) return;
    const inBudget = g.price.includes(ans.budget);
    const cheaper = !inBudget && bi > 0 && g.price.includes(BANDS[bi - 1]);
    if (!inBudget && !cheaper) return;
    let s = cheaper ? -2 : 0;
    if (ans.taste !== "any") {
      if (g.t.includes(ans.taste)) s += 3;
      else if (g.t.length) s -= 0.5;
    }
    if (g.v.includes(ans.vibe)) s += 2.5;
    if (g.r.length) s += g.r.includes(ans.rel) ? 1.5 : -1.5;
    if (g.o.includes(ans.occ)) s += 1.5;
    if (g.a.length) s += g.a.includes(ans.age) ? 1 : -2;
    s += (jitter === undefined ? Math.random() : jitter) * 0.8;
    scored.push({ g, s });
  });
  scored.sort((a, b) => b.s - a.s);

  const out = [];
  while (scored.length) {
    const pageStart = out.length - (out.length % 3);
    const used = new Set(out.slice(pageStart).map((g) => g.cat));
    let i = scored.findIndex((x) => !used.has(x.g.cat));
    if (i < 0 || scored[i].s < scored[0].s - 2.5) i = 0;
    out.push(scored.splice(i, 1)[0].g);
  }
  return out;
}

function priceText(g) {
  const lo = Math.min(...g.price.map((b) => BAND_RANGE[b][0]));
  const hi = Math.max(...g.price.map((b) => BAND_RANGE[b][1]));
  if (hi === Infinity) return lo + "만 원 이상";
  if (lo === 0) return hi + "만 원 이하";
  return lo + "~" + hi + "만 원";
}

function shopUrl(g) {
  return g.link || "https://www.coupang.com/np/search?q=" + encodeURIComponent(g.q);
}

// ===== 그림 =====
const INK = "#2b2420";
const CAT_COLOR = {
  beauty: "#ffb8c9", scent: "#cdbcff", tech: "#a6d4ff", home: "#ffd98c", kitchen: "#ffc8a2",
  food: "#f6c08e", health: "#a9e5b9", hobby: "#b4e1f5", doll: "#ffc6dc", sports: "#9fe0c9",
  travel: "#ffd4a8", fashion: "#c8d6ff", stationery: "#fff0a0", plant: "#bfe5a6",
};

function catIcon(cat) {
  const S = ' stroke="' + INK + '" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  const icons = {
    beauty: '<rect x="23" y="10" width="18" height="30" rx="6" fill="#fff"' + S + '/><rect x="25" y="40" width="14" height="13" rx="3" fill="#ff6f8e"' + S + '/><path d="M28 19h8"' + S + '/>',
    scent: '<path d="M32 8c5 5 6 9 0 14-6-5-5-9 0-14z" fill="#ffb347"' + S + '/><path d="M32 22v6"' + S + '/><rect x="20" y="28" width="24" height="26" rx="5" fill="#fff"' + S + '/><path d="M20 38h24"' + S + '/>',
    tech: '<path d="M14 38v-6a18 18 0 0 1 36 0v6"' + S + ' fill="none"/><rect x="10" y="36" width="12" height="16" rx="5" fill="#fff"' + S + '/><rect x="42" y="36" width="12" height="16" rx="5" fill="#fff"' + S + '/>',
    home: '<path d="M20 30l6-18h12l6 18z" fill="#fff4c2"' + S + '/><path d="M32 30v16M22 52h20"' + S + '/>',
    kitchen: '<rect x="14" y="24" width="28" height="28" rx="6" fill="#fff"' + S + '/><path d="M42 30h4a6 6 0 0 1 0 12h-4" fill="none"' + S + '/><path d="M22 10q4 4 0 8M30 10q4 4 0 8" fill="none"' + S + '/>',
    food: '<circle cx="32" cy="32" r="20" fill="#e9a861"' + S + '/><circle cx="25" cy="26" r="2.6" fill="' + INK + '"/><circle cx="37" cy="24" r="2.6" fill="' + INK + '"/><circle cx="38" cy="37" r="2.6" fill="' + INK + '"/><circle cx="27" cy="39" r="2.6" fill="' + INK + '"/>',
    health: '<path d="M32 52C16 41 12 33 12 26a10 10 0 0 1 20-3 10 10 0 0 1 20 3c0 7-4 15-20 26z" fill="#fff"' + S + '/><path d="M32 28v12M26 34h12"' + S + ' stroke="#e5483d"/>',
    hobby: '<rect x="14" y="14" width="36" height="36" rx="8" fill="#fff"' + S + '/><circle cx="24" cy="24" r="3" fill="' + INK + '"/><circle cx="40" cy="24" r="3" fill="' + INK + '"/><circle cx="32" cy="32" r="3" fill="' + INK + '"/><circle cx="24" cy="40" r="3" fill="' + INK + '"/><circle cx="40" cy="40" r="3" fill="' + INK + '"/>',
    doll: '<circle cx="19" cy="18" r="7" fill="#d9a36d"' + S + '/><circle cx="45" cy="18" r="7" fill="#d9a36d"' + S + '/><circle cx="32" cy="34" r="18" fill="#e8b47d"' + S + '/><circle cx="25" cy="31" r="2.4" fill="' + INK + '"/><circle cx="39" cy="31" r="2.4" fill="' + INK + '"/><ellipse cx="32" cy="40" rx="6" ry="4.5" fill="#fff"' + S + '/>',
    sports: '<rect x="8" y="22" width="9" height="20" rx="3" fill="#fff"' + S + '/><rect x="47" y="22" width="9" height="20" rx="3" fill="#fff"' + S + '/><rect x="17" y="27" width="5" height="10" rx="2" fill="#fff"' + S + '/><rect x="42" y="27" width="5" height="10" rx="2" fill="#fff"' + S + '/><path d="M22 32h20"' + S + '/>',
    travel: '<rect x="14" y="20" width="36" height="30" rx="6" fill="#fff"' + S + '/><path d="M26 20v-6h12v6M24 20v30M40 20v30"' + S + ' fill="none"/>',
    fashion: '<path d="M24 12l-12 7 5 10 5-3v26h20V26l5 3 5-10-12-7c-1 5-4 8-8 8s-7-3-8-8z" fill="#fff"' + S + '/>',
    bottle: '<rect x="27" y="10" width="10" height="8" rx="2" fill="#ffd34f"' + S + '/><rect x="16" y="18" width="32" height="36" rx="10" fill="#fff"' + S + '/><path d="M24 32h16"' + S + '/>',
    camera: '<rect x="10" y="18" width="44" height="32" rx="7" fill="#fff"' + S + '/><circle cx="32" cy="34" r="9" fill="#a6d4ff"' + S + '/><rect x="40" y="22" width="8" height="5" rx="2" fill="#e5483d"/>',
    watch: '<rect x="24" y="6" width="16" height="52" rx="6" fill="#fff"' + S + '/><rect x="18" y="18" width="28" height="28" rx="8" fill="#2b2420"' + S + '/><path d="M32 26v7l5 3" stroke="#9fe0c9" stroke-width="3" stroke-linecap="round" fill="none"/>',
    wallet: '<rect x="10" y="18" width="44" height="32" rx="7" fill="#c98a5a"' + S + '/><path d="M38 28h16v12H38a6 6 0 0 1 0-12z" fill="#e3a979"' + S + '/><circle cx="40" cy="34" r="2.2" fill="#2b2420"/>',
    book: '<path d="M32 18c-6-5-14-6-20-4v36c6-2 14-1 20 4 6-5 14-6 20-4V14c-6-2-14-1-20 4z" fill="#fff"' + S + '/><path d="M32 18v36"' + S + '/>',
    speaker: '<rect x="16" y="10" width="32" height="44" rx="8" fill="#fff"' + S + '/><circle cx="32" cy="38" r="8" fill="#a6d4ff"' + S + '/><circle cx="32" cy="20" r="3.5" fill="#2b2420"/>',
    battery: '<rect x="18" y="12" width="28" height="42" rx="6" fill="#fff"' + S + '/><rect x="27" y="7" width="10" height="5" rx="2" fill="#2b2420"/><path d="M34 20l-7 12h7l-3 12 9-15h-7z" fill="#ffd34f"' + S.replace('3"', '2"') + '/>',
    stationery: '<g transform="rotate(35 32 32)"><rect x="26" y="6" width="12" height="38" rx="2" fill="#ffd34f"' + S + '/><path d="M26 44l6 12 6-12z" fill="#ffe3c2"' + S + '/><rect x="26" y="6" width="12" height="7" rx="2" fill="#ff8fa3"' + S + '/></g>',
    plant: '<path d="M32 34c-1-10 4-17 14-18 0 10-6 16-14 18zM32 34c1-8-3-13-11-14 0 8 4 13 11 14z" fill="#6cc070"' + S + '/><path d="M20 36h24l-3 18H23z" fill="#e58f5b"' + S + '/>',
  };
  return '<svg viewBox="0 0 64 64" aria-hidden="true">' + (icons[cat] || icons.hobby) + "</svg>";
}

function heroArt() {
  const S = ' stroke="' + INK + '" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
  return '<svg viewBox="0 0 240 210" aria-hidden="true">' +
    '<ellipse cx="120" cy="196" rx="78" ry="9" fill="rgba(43,36,32,.12)"/>' +
    '<g class="bob">' +
    // 리본 고리
    '<path d="M120 66c-18-30-52-36-56-18-3 14 26 22 56 18z" fill="#e5483d"' + S + '/>' +
    '<path d="M120 66c18-30 52-36 56-18 3 14-26 22-56 18z" fill="#e5483d"' + S + '/>' +
    // 상자
    '<rect x="50" y="98" width="140" height="94" rx="10" fill="#f3c04f"' + S + '/>' +
    '<rect x="40" y="68" width="160" height="34" rx="9" fill="#f7d070"' + S + '/>' +
    '<rect x="108" y="68" width="24" height="124" fill="#e5483d"' + S + '/>' +
    '<circle cx="120" cy="66" r="9" fill="#c93a31"' + S + '/>' +
    // 태그
    '<path d="M190 112l22 8" fill="none" stroke="#d8b48a" stroke-width="4" stroke-linecap="round"/>' +
    '<g transform="rotate(14 214 140)"><path d="M204 120h30v40h-30l-8-8v-24z" fill="#fffaf2"' + S + '/>' +
    '<circle cx="206" cy="127" r="3" fill="' + INK + '"/>' +
    '<text x="219" y="149" text-anchor="middle" font-size="16" font-weight="700" fill="#e5483d" font-family="sans-serif">♥</text></g>' +
    '</g>' +
    // 반짝이
    '<path d="M28 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fff"' + S.replace("5", "3.5") + '/>' +
    '<path d="M206 30l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#fff"' + S.replace("5", "3") + '/>' +
    '</svg>';
}

// ===== 화면 =====
const $ = (id) => document.getElementById(id);
const screens = ["intro", "quiz", "result"];
let step = 0;
let answers = {};
let ranked = [];
let shown = 0;

function show(id) {
  screens.forEach((s) => $(s).classList.toggle("hidden", s !== id));
  window.scrollTo(0, 0);
}

function startQuiz() {
  step = 0;
  answers = {};
  renderQuestion();
  show("quiz");
}

function renderQuestion() {
  const q = QUESTIONS[step];
  $("step-text").textContent = (step + 1) + "/" + QUESTIONS.length;
  $("bar").style.width = (step / QUESTIONS.length * 100) + "%";
  $("back-btn").disabled = false;
  $("question").textContent = q.q;
  const box = $("options");
  box.innerHTML = "";
  q.a.forEach(([text, code], i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "option" + (answers[q.id] === code ? " picked" : "");
    b.textContent = text;
    b.style.animationDelay = (i * 0.04) + "s";
    b.addEventListener("click", () => pick(q.id, code, b));
    box.appendChild(b);
  });
}

let picking = false;
function pick(id, code, btn) {
  if (picking) return;
  picking = true;
  answers[id] = code;
  btn.classList.add("picked");
  setTimeout(() => {
    picking = false;
    if (step < QUESTIONS.length - 1) {
      step++;
      renderQuestion();
    } else {
      $("bar").style.width = "100%";
      showResult();
    }
  }, 220);
}

function goBack() {
  if (step === 0) { show("intro"); return; }
  step--;
  renderQuestion();
}

function labelOf(id, code) {
  const q = QUESTIONS.find((x) => x.id === id);
  const a = q.a.find((x) => x[1] === code);
  return a ? a[0] : "";
}

function showResult() {
  ranked = recommend(answers);
  shown = 0;
  $("result-title").textContent =
    labelOf("age", answers.age) + " " + LABELS.rel[answers.rel] + "에게 줄 " + LABELS.occ[answers.occ] + " 선물";
  const chips = [LABELS.budget[answers.budget], labelOf("vibe", answers.vibe)];
  if (answers.taste !== "any") chips.splice(1, 0, labelOf("taste", answers.taste));
  $("result-chips").innerHTML = "";
  chips.forEach((c) => {
    const s = document.createElement("span");
    s.textContent = c;
    $("result-chips").appendChild(s);
  });
  $("cards").innerHTML = "";
  $("share-msg").textContent = "";
  addCards();
  show("result");
}

function addCards() {
  const next = ranked.slice(shown, shown + 3);
  next.forEach((g, i) => {
    const card = document.createElement("article");
    card.className = "tag-card";
    card.style.animationDelay = (i * 0.08) + "s";
    card.innerHTML =
      '<div class="tag-icon" style="--c:' + CAT_COLOR[g.cat] + '">' + catIcon(g.icon) + "</div>" +
      '<div class="tag-top"><span class="rank"></span><span class="price"></span></div>' +
      '<div><h3></h3><p></p></div>' +
      '<a class="buy" target="_blank" rel="sponsored noopener noreferrer">쿠팡에서 보기 →</a>';
    card.querySelector(".rank").textContent = "추천 " + (shown + i + 1);
    card.querySelector(".price").textContent = priceText(g);
    card.querySelector("h3").textContent = g.name;
    card.querySelector("p").textContent = g.why;
    card.querySelector(".buy").href = shopUrl(g);
    $("cards").appendChild(card);
  });
  shown += next.length;
  const more = $("more-btn");
  more.disabled = shown >= ranked.length;
  more.textContent = more.disabled ? "추천을 모두 봤어요" : "다른 선물 3개 더 보기";
}

async function share() {
  const url = location.origin + location.pathname;
  const text = "선물 고민될 때 30초 만에 골라 주는 사이트";
  if (navigator.share) {
    try { await navigator.share({ title: "뭐 사주지?", text, url }); return; } catch (e) { if (e.name === "AbortError") return; }
  }
  try {
    await navigator.clipboard.writeText(text + " " + url);
    $("share-msg").textContent = "링크를 복사했어요. 친구에게 붙여 넣어 주세요!";
  } catch (e) {
    $("share-msg").textContent = url;
  }
}

$("hero-art").innerHTML = heroArt();
$("start-btn").addEventListener("click", startQuiz);
$("back-btn").addEventListener("click", goBack);
$("more-btn").addEventListener("click", addCards);
$("retry-btn").addEventListener("click", startQuiz);
$("share-btn").addEventListener("click", share);
$("home-btn").addEventListener("click", () => show("intro"));
