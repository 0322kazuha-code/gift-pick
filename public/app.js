// 뭐 사주지? - 동작 파일
// 질문과 선물 목록은 data.js 에 있다.

const BANDS = ["b1", "b2", "b3", "b4", "b5"];

// ===== 추천 계산 =====
// 예산에 맞는 선물만 고르고(없으면 한 단계 싼 것도), 답과 맞는 태그마다 점수를 더한다.
// 3개씩 보여 줄 때 같은 종류가 겹치지 않게 순서를 섞는다.
// 단, 다른 종류가 점수가 너무 낮으면(2.5점 넘게 차이) 같은 종류라도 더 잘 맞는 걸 먼저 보여 준다.
// 같은 답이면 항상 같은 결과가 나온다 (공유한 링크를 친구가 열어도 똑같이 보이게).
function mix(text) {
  let h = 7;
  for (const c of text) h = (h * 31 + c.codePointAt(0)) % 1000003;
  return (h % 1000) / 1000;
}

function recommend(ans) {
  const key = QUESTIONS.map((q) => ans[q.id]).join(".");
  const bi = BANDS.indexOf(ans.budget);
  const scored = [];
  GIFTS.forEach((g) => {
    if (g.x.includes(ans.rel)) return;
    const inBudget = g.price.includes(ans.budget);
    const cheaper = !inBudget && bi > 0 && g.price.includes(BANDS[bi - 1]);
    if (!inBudget && !cheaper) return;
    let s = cheaper ? -3 : 0;
    if (ans.taste !== "any") {
      if (g.t.includes(ans.taste)) s += 3;
      else if (g.t.length) s -= 0.5;
    }
    if (g.v.includes(ans.vibe)) s += 3.5;
    if (g.r.length) s += g.r.includes(ans.rel) ? 1.5 : -1.5;
    if (g.o.includes(ans.occ)) s += 1.5;
    if (g.a.length) s += g.a.includes(ans.age) ? 1 : -2;
    s += mix(g.name + key) * 0.8;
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

// 사용자가 고른 예산 칸을 보여 준다. 한 단계 싼 선물이면 그 싼 칸을 보여 준다.
function bandFor(g, budget) {
  return g.price.includes(budget) ? budget : BANDS[BANDS.indexOf(budget) - 1];
}

// 고른 가격대로 걸러진 파트너스 링크(links.js)로 보낸다. 없으면 같은 조건의 쿠팡 검색 (수수료 없음)
function shopUrl(g, budget) {
  const band = bandFor(g, budget);
  const [lo, hi] = PRICE_RANGE[band];
  return LINKS[g.q + "|" + band] ||
    "https://www.coupang.com/np/search?component=&q=" + encodeURIComponent(g.q) +
    "&channel=user&minPrice=" + lo + "&maxPrice=" + hi;
}

// ===== 그림 =====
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
let preset = null; // 첫 화면에서 고른 날. 있으면 "어떤 날" 질문은 건너뛴다.

const quizList = () => QUESTIONS.filter((q) => !(preset && q.id === "occ"));

function show(id) {
  screens.forEach((s) => $(s).classList.toggle("hidden", s !== id));
  window.scrollTo(0, 0);
}

function startQuiz(occ) {
  step = 0;
  preset = occ || null;
  answers = preset ? { occ: preset } : {};
  renderQuestion();
  show("quiz");
}

function renderQuestion() {
  const list = quizList();
  const q = list[step];
  $("step-text").textContent = (step + 1) + "/" + list.length;
  $("bar").style.width = (step / list.length * 100) + "%";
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
    if (step < quizList().length - 1) {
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
    card.querySelector(".price").textContent = LABELS.budget[bandFor(g, answers.budget)];
    card.querySelector("h3").textContent = g.name;
    card.querySelector("p").textContent = g.why;
    card.querySelector(".buy").href = shopUrl(g, answers.budget);
    $("cards").appendChild(card);
  });
  shown += next.length;
  const more = $("more-btn");
  more.disabled = shown >= ranked.length;
  more.textContent = more.disabled ? "추천을 모두 봤어요" : "다른 선물 3개 더 보기";
}

// 공유 주소 끝에 답을 붙인다. 예: ?a=friend.20s.bday.b2.food.fun
function answersFromUrl() {
  const v = (new URLSearchParams(location.search).get("a") || "").split(".");
  const ans = {};
  const ok = v.length === QUESTIONS.length && QUESTIONS.every((q, i) => {
    ans[q.id] = v[i];
    return q.a.some((x) => x[1] === v[i]);
  });
  return ok ? ans : null;
}

async function share() {
  const url = location.origin + location.pathname + "?a=" + QUESTIONS.map((q) => answers[q.id]).join(".");
  const text = $("result-title").textContent + " 추천 결과예요";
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
$("start-btn").addEventListener("click", () => startQuiz());
document.querySelectorAll("[data-occ]").forEach((b) => b.addEventListener("click", () => startQuiz(b.dataset.occ)));
$("back-btn").addEventListener("click", goBack);
$("more-btn").addEventListener("click", addCards);
$("retry-btn").addEventListener("click", () => startQuiz());
$("share-btn").addEventListener("click", share);
$("home-btn").addEventListener("click", () => show("intro"));

// 크리스마스 배너는 12월 1일~25일에만 보인다
const now = new Date();
$("xmas").classList.toggle("hidden", !(now.getMonth() === 11 && now.getDate() <= 25));

const shared = answersFromUrl();
const askedOcc = new URLSearchParams(location.search).get("occ");
if (shared) { answers = shared; showResult(); }
else if (LABELS.occ[askedOcc]) startQuiz(askedOcc); // 글 페이지에서 넘어온 경우
