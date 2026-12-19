"""글 페이지(public/guide/*.html), 첫 화면의 글 목록, sitemap.xml 을 만든다.
data.js 나 links.js 를 고친 뒤에는 다시 돌린다:  python tools/build_guides.py
"""
import html
import json
import re
from pathlib import Path
from urllib.parse import quote_plus

PUB = Path(__file__).resolve().parent.parent / "public"
SITE = "https://gift-pick.netlify.app"
BAND = {"b1": "1만 원 이하", "b2": "1~3만 원", "b3": "3~5만 원", "b4": "5~10만 원", "b5": "10만 원 이상"}
NOTICE = "이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다."

# (주소, 제목, 검색 설명, 첫 문단, [(선물, 가격대)], [고르는 요령], 추천 테스트에 넘길 날)
GUIDES = [
    ("christmas", "크리스마스 선물 추천 8가지, 예산별로 고르기",
     "연인, 친구, 가족에게 줄 크리스마스 선물을 1만 원대부터 10만 원 이상까지 예산별로 골랐어요.",
     "크리스마스 선물은 겨울에 바로 쓸 수 있거나, 그날 함께 즐길 수 있는 것이 좋아요. 날짜가 정해진 선물이라 도착일부터 확인하는 게 먼저예요.",
     [("카드 게임", "b1"), ("초콜릿 선물세트", "b2"), ("스노우볼 오르골", "b2"), ("극세사 담요", "b2"), ("니트 목도리", "b3"), ("프리미엄 디저트 세트", "b4"), ("캐시미어 머플러", "b4"), ("목걸이", "b5")],
     ["주문하기 전에 도착 예정일이 24일 이전인지 꼭 확인하세요.", "여럿이 주고받는 자리라면 1~3만 원대로 미리 금액을 맞추면 서로 편해요.", "옷이나 장신구는 교환할 수 있는지 먼저 살펴보세요."], "xmas"),
    ("girlfriend-birthday", "여자친구 생일 선물 추천 8가지, 예산별 정리",
     "여자친구 생일 선물을 3만 원대부터 10만 원 이상까지 정리했어요. 고르는 요령도 함께 확인하세요.",
     "비싼 선물보다 '내 취향을 알고 있구나' 싶은 선물이 오래 기억에 남아요. 평소에 자주 쓰는 물건과 좋아하는 색을 먼저 떠올려 보세요.",
     [("디퓨저", "b3"), ("마카롱 세트", "b3"), ("프리저브드 플라워", "b3"), ("잠옷 세트", "b3"), ("고데기", "b4"), ("향수", "b4"), ("목걸이", "b5"), ("즉석카메라", "b5")],
     ["향수는 지금 쓰는 제품과 비슷한 계열로 고르면 실패가 적어요.", "목걸이는 평소에 금색을 하는지 은색을 하는지 보고 고르세요.", "작은 선물이라도 손편지를 함께 주면 느낌이 달라져요."], "bday"),
    ("boyfriend-birthday", "남자친구 생일 선물 추천 8가지, 예산별 정리",
     "남자친구 생일 선물을 1만 원대부터 10만 원 이상까지 정리했어요. 실용적인 선물 위주로 골랐어요.",
     "무엇을 갖고 싶은지 물어보면 '괜찮아'라고 하는 사람이 많죠. 이럴 때는 매일 쓰는 물건 중에 낡은 것을 새것으로 바꿔 주는 선물이 잘 맞아요.",
     [("보온 텀블러", "b2"), ("보조배터리", "b3"), ("니트 목도리", "b3"), ("게임 컨트롤러", "b4"), ("반지갑", "b4"), ("스테이크 세트", "b4"), ("무선 이어폰", "b5"), ("스마트워치", "b5")],
     ["게임 컨트롤러나 스마트워치는 쓰는 기기와 맞는지 먼저 확인하세요.", "지갑은 평소에 카드를 몇 장 들고 다니는지 보고 고르세요.", "이미 가진 물건인지 슬쩍 확인하면 겹칠 일이 없어요."], "bday"),
    ("parents", "부모님 선물 추천 8가지, 5만 원대부터 10만 원 이상까지",
     "부모님 생신이나 명절에 드리기 좋은 선물을 먹을거리와 실용품으로 나눠 골랐어요.",
     "부모님 선물은 바로 드실 수 있는 먹을거리나, 매일 편하게 쓰실 수 있는 물건이 무난해요. 설명서를 오래 읽어야 하는 제품은 처음에 설치까지 해 드리는 게 좋아요.",
     [("전기방석", "b3"), ("과일 선물세트", "b4"), ("홍삼 스틱", "b4"), ("전복 세트", "b4"), ("목·어깨 마사지기", "b4"), ("디지털 액자", "b5"), ("한우 선물세트", "b5"), ("무선청소기", "b5")],
     ["건강식품은 드시는 약과 함께 먹어도 되는지 먼저 확인하세요.", "신선식품은 집에 계신 날에 도착하도록 맞추세요.", "디지털 액자는 가족 사진을 미리 넣어 드리면 더 좋아하세요."], "thanks"),
    ("coworker-thanks", "직장 동료 선물 추천 8가지, 3만 원 이하로 부담 없이",
     "직장 동료에게 부담 없이 건네기 좋은 3만 원 이하 선물을 골랐어요. 퇴사, 감사, 답례 선물로 좋아요.",
     "동료 선물은 받는 사람이 부담스럽지 않은 금액이 중요해요. 향이나 취향을 많이 타는 물건보다 나눠 먹을 간식이나 책상에서 쓰는 물건이 편해요.",
     [("립밤 세트", "b1"), ("손목 보호 마우스패드", "b1"), ("드립백 커피 세트", "b2"), ("쿠키 선물세트", "b2"), ("티(차) 선물세트", "b2"), ("고급 핸드크림 세트", "b2"), ("견과류 선물세트", "b2"), ("노트북 거치대", "b2")],
     ["여러 명에게 돌릴 때는 하나씩 포장된 간식이 나눠 주기 쉬워요.", "견과류나 유제품은 알레르기가 있는지 먼저 물어보세요.", "짧은 메모 한 장이면 인사가 훨씬 따뜻해져요."], "thanks"),
    ("housewarming", "집들이 선물 추천 8가지, 겹치지 않게 고르는 법",
     "집들이에 들고 가기 좋은 선물을 1만 원대부터 10만 원대까지 골랐어요. 겹치지 않는 요령도 있어요.",
     "집들이 선물은 새집에서 바로 쓰는 물건이 환영받아요. 다만 휴지나 세제처럼 겹치기 쉬운 것이 많아서, 필요한 것을 미리 물어보는 게 제일 좋아요.",
     [("머그컵 세트", "b2"), ("미니 화분", "b2"), ("유리 밀폐용기 세트", "b2"), ("호텔 수건 세트", "b3"), ("디퓨저", "b3"), ("와인잔 세트", "b3"), ("전기포트", "b3"), ("에어프라이어", "b4")],
     ["가전은 이미 샀을 수 있으니 꼭 먼저 물어보세요.", "수건은 흰색이나 회색처럼 무난한 색이 잘 어울려요.", "반려동물이 있는 집이라면 식물과 향 제품은 피하는 게 안전해요."], "house"),
    ("under-10000", "1만 원 이하 선물 추천 8가지, 작지만 센스 있게",
     "1만 원 이하로 살 수 있는 작은 선물을 골랐어요. 친구, 동료에게 가볍게 건네기 좋아요.",
     "1만 원 이하 선물은 크기보다 '딱 너 생각나서 샀어'라는 느낌이 중요해요. 한 가지를 확실하게 고르는 편이 여러 개를 섞는 것보다 나아요.",
     [("립밤 세트", "b1"), ("캐릭터 키링", "b1"), ("젤리·사탕 세트", "b1"), ("카드 게임", "b1"), ("컬러링북", "b1"), ("스포츠 양말 세트", "b1"), ("과자 꾸러미", "b1"), ("온열 안대", "b1")],
     ["배송비가 따로 붙는지 확인하세요. 선물값만큼 나올 때도 있어요.", "포장지나 작은 쇼핑백만 더해도 훨씬 선물다워 보여요.", "상대가 좋아하는 캐릭터나 색을 알면 고르기 쉬워요."], "bday"),
    ("cheer-up", "응원 선물 추천 8가지, 시험·이직·힘든 날에",
     "시험을 앞둔 친구, 새 출발하는 동료, 지친 사람에게 건네기 좋은 응원 선물을 골랐어요.",
     "응원 선물은 '힘내'라는 말이 부담이 되지 않게 가볍게 쉬어 갈 수 있는 물건이 좋아요. 바로 먹거나 바로 쓸 수 있으면 더 좋고요.",
     [("젤리·사탕 세트", "b1"), ("에세이 책", "b1"), ("온열 안대", "b2"), ("드립백 커피 세트", "b2"), ("다이어리·플래너", "b2"), ("향초 (캔들)", "b2"), ("종합비타민", "b3"), ("만년필", "b4")],
     ["시험을 앞둔 사람에게는 부피가 작은 선물이 편해요.", "결과를 묻는 말보다 '끝나면 맛있는 거 먹자' 같은 메모가 좋아요.", "비타민은 이미 먹는 제품이 있는지 확인하세요."], "cheer"),
]


def parse_gifts():
    text = (PUB / "data.js").read_text(encoding="utf-8")
    rows = re.findall(r'^  gift\("([^"]+)", "[^"]+", "([^"]+)", "([^"]+)", "([^"]+)",', text, re.M)
    return {n: {"bands": b.split(), "why": w, "q": q} for n, b, w, q in rows}


def parse_js_object(name, text):
    return json.loads(re.search(r"const " + name + r" = (\{.*?\});", text, re.S).group(1))


def main():
    gifts = parse_gifts()
    raw = (PUB / "links.js").read_text(encoding="utf-8")
    links, ranges = parse_js_object("LINKS", raw), parse_js_object("PRICE_RANGE", raw)
    version = re.search(r"style\.css\?v=(\d+)", (PUB / "index.html").read_text(encoding="utf-8")).group(1)
    out = PUB / "guide"
    out.mkdir(exist_ok=True)
    e = html.escape
    nav = {g[0]: g[1].split(" 추천")[0] + " 추천" for g in GUIDES}

    for slug, title, desc, lead, picks, tips, occ in GUIDES:
        cards = []
        for i, (name, band) in enumerate(picks, 1):
            g = gifts[name]
            assert band in g["bands"], (slug, name, band)
            lo, hi = ranges[band]
            url = links.get(g["q"] + "|" + band) or (
                f"https://www.coupang.com/np/search?component=&q={quote_plus(g['q'])}&channel=user&minPrice={lo}&maxPrice={hi}")
            cards.append(f"""        <article class="tag-card" data-gift="{e(name)}">
          <div class="tag-icon"></div>
          <div class="tag-top"><span class="rank">{i}</span><span class="price">{BAND[band]}</span></div>
          <div><h3>{e(name)}</h3><p>{e(g['why'])}</p></div>
          <a class="buy" href="{e(url)}" target="_blank" rel="sponsored noopener noreferrer">쿠팡에서 보기 →</a>
        </article>""")
        others = "\n".join(f'          <li><a href="/guide/{s}.html">{e(t)}</a></li>' for s, t in nav.items() if s != slug)
        page = f"""<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
  <title>{e(title)} | 뭐 사주지?</title>
  <meta name="description" content="{e(desc)}">
  <link rel="canonical" href="{SITE}/guide/{slug}.html">
  <meta property="og:title" content="{e(title)}">
  <meta property="og:description" content="{e(desc)}">
  <meta property="og:type" content="article">
  <meta property="og:url" content="{SITE}/guide/{slug}.html">
  <meta property="og:image" content="{SITE}/og.png">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="/favicon.svg" type="image/svg+xml">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Jua&family=Gowun+Dodum&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/style.css?v={version}">
</head>
<body>
  <div class="app">
    <header class="top"><a class="brand" href="/">뭐 사주지?</a></header>
    <main class="article">
      <p class="disclose-top">{NOTICE}</p>
      <h1>{e(title)}</h1>
      <p class="lead">{e(lead)}</p>
      <h2>추천 선물</h2>
      <div class="cards">
{chr(10).join(cards)}
      </div>
      <h2>고를 때 확인할 것</h2>
      <ul class="tips">
{chr(10).join('        <li>' + e(t) + '</li>' for t in tips)}
      </ul>
      <a class="btn-main" href="/?occ={occ}">질문에 답하고 딱 맞게 고르기</a>
      <nav class="guides" aria-labelledby="more">
        <h2 id="more">다른 선물 모음</h2>
        <ul>
{others}
        </ul>
      </nav>
    </main>
    <footer class="foot">
      <p class="disclose">{NOTICE}</p>
      <p>가격과 재고는 쿠팡에서 확인해 주세요. 추천은 참고용이에요.</p>
    </footer>
  </div>
  <script src="/data.js?v={version}"></script>
  <script src="/icons.js?v={version}"></script>
  <script>
    document.querySelectorAll("[data-gift]").forEach((card) => {{
      const g = GIFTS.find((x) => x.name === card.dataset.gift);
      const box = card.querySelector(".tag-icon");
      box.style.setProperty("--c", CAT_COLOR[g.cat]);
      box.innerHTML = catIcon(g.icon);
    }});
  </script>
</body>
</html>
"""
        (out / f"{slug}.html").write_text(page, encoding="utf-8", newline="\n")

    index = (PUB / "index.html").read_text(encoding="utf-8")
    items = "\n".join(f'          <li><a href="/guide/{s}.html">{e(t)}</a></li>' for s, t in nav.items())
    index = re.sub(r"<!-- guides:start -->.*?<!-- guides:end -->",
                   lambda _: f"<!-- guides:start -->\n        <ul>\n{items}\n        </ul>\n        <!-- guides:end -->", index, flags=re.S)
    (PUB / "index.html").write_text(index, encoding="utf-8", newline="\n")

    urls = [f"{SITE}/"] + [f"{SITE}/guide/{g[0]}.html" for g in GUIDES]
    (PUB / "sitemap.xml").write_text(
        '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'
        + "".join(f"  <url><loc>{u}</loc></url>\n" for u in urls) + "</urlset>\n", encoding="utf-8", newline="\n")
    print(len(GUIDES), "pages, partner links:", len(links))


if __name__ == "__main__":
    main()
