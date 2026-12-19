# 뭐 사주지? (gift-pick)

질문 6개(관계, 나이대, 날, 예산, 쉬는 날 취향, 선물 느낌)에 답하면 선물 3개를 추천하는 사이트.
추천 선물에서 쿠팡으로 연결해 쿠팡 파트너스 수수료로 돈을 번다.

- **기술 스택:** HTML + CSS + 순수 JavaScript (서버, DB, 로그인, API 키 없음)
- **로컬 실행:** `python -m http.server 8084 --directory public` (이 폴더에서) → http://127.0.0.1:8084
  (Claude 세션에서는 `.claude/launch.json`의 `gift-pick` 미리보기)
- **빌드:** 없음
- **테스트:** 브라우저 콘솔에서 모든 답 조합(21,000개)을 `recommend()`로 돌려
  예산 초과 0, 제외 관계 0, 추천 3개 이상인지 확인한다
- **배포:** `git push origin main` → Netlify 자동 배포. `netlify.toml`이 `public/` 폴더만 올린다.
  Netlify CLI 등으로 직접 배포하지 않는다. Netlify 새 프로젝트는 기본 비공개라 공유 → Public 으로 바꿔야 한다.
  - 사이트: https://gift-pick.netlify.app (Netlify 프로젝트 gift-pick, 공개)
  - 저장소: https://github.com/0322kazuha-code/gift-pick

## 파일 구조

- `public/` — 인터넷에 올라가는 파일은 여기에만 둔다
  - `data.js` — 질문 6개와 선물 목록(GIFTS). 선물 추가·수정은 여기만 하면 된다.
  - `app.js` — 추천 계산(`recommend`), 화면 전환, 공유(주소 끝 `?a=답들`로 결과까지 전달, `?occ=xmas`는 날을 미리 고름)
  - `index.html`, `style.css` — 화면
  - `og.png` — 링크 미리보기 이미지 (1200x630). `index.html`의 og:image는 절대 주소로 적는다.
  - `links.js` — 파트너스 링크. 키는 "검색어|가격대"(예: `디퓨저 선물|b2`). PRICE_RANGE는 쿠팡 가격 필터 범위
  - `icons.js` — 아이콘(`catIcon`)과 색(`CAT_COLOR`). 첫 화면과 글 페이지가 같이 쓴다
  - `guide/*.html`, `sitemap.xml` — **직접 고치지 않는다.** `tools/build_guides.py`가 만든다
- `tools/build_guides.py` — 글 내용이 들어 있는 생성기. data.js, links.js, `?v=`를 고치면 `python tools/build_guides.py`를 다시 돌린다
- `tools/og.html` — og.png 디자인 페이지 (배포 안 됨). 다시 만들 때: launch.json의 `gift-og`(8085)를 켜고
  Edge 헤드리스로 `http://localhost:8085/tools/og.html`을 1200x630으로 캡처해 `public/og.png`에 저장한다.
- `netlify.toml` — 배포 설정 (publish = public)

## 쿠팡 파트너스

- 링크는 `links.js`에 선물의 가격대마다 하나씩 있다. 없으면 같은 가격 조건의 쿠팡 검색으로 간다 (수수료 없음).
- 새 선물을 넣을 때: 파트너스 사이트 → 링크 생성 → 간편 링크 만들기에
  `https://www.coupang.com/np/search?component=&q=<검색어, 띄어쓰기는 +>&channel=user&minPrice=<최소>&maxPrice=<최대>` 를 넣어 링크를 만든다.
  (`?q=...` 만 있는 주소는 "지원하지 않는 형태"로 거절된다.
  주소 칸을 바꾸면 예전 결과가 지워지고, 1초쯤 뒤에 버튼을 눌러야 한 번에 만들어진다.)
- 우리 링크를 직접 눌러서 사거나 클릭 수를 부풀리지 않는다 (규정 위반).
- 쿠팡 링크에는 `rel="sponsored"`를 붙인다.
- 안내 문구 "쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다"는 지우지 않는다 (필수).
- 상품 사진은 쓰지 않는다 (저작권). 그림은 `catIcon`이 그린 아이콘만 쓴다.
- 가격은 정확한 값 대신 가격대(b1~b5)로만 보여 준다. 실제 가격은 쿠팡에서 바뀐다.

## 추천 규칙

- 예산 칸에 맞는 선물만 고른다. 한 단계 싼 선물도 후보지만 점수를 깎는다.
- 점수: 쉬는 날 취향 +3, 선물 느낌 +3.5, 관계 ±1.5, 날 +1.5, 나이대 +1/-2, 답마다 정해진 작은 차이(같은 답이면 항상 같은 결과)
- `x`(제외 관계)에 걸리면 아예 뺀다. 예: 직장 동료에게 향수·잠옷은 추천하지 않는다.
- 3개씩 보여 줄 때 같은 종류가 겹치지 않게 하되, 점수가 2.5 넘게 낮으면 잘 맞는 쪽을 먼저 보여 준다.

## 디자인

- 포장지(사선 줄무늬) + 선물 태그 카드. 잉크색 굵은 테두리(#2b2420), 리본 빨강 #e5483d, 초록 버튼 #2f6d52
- 글꼴: 제목 Jua, 본문 Gowun Dodum (Google Fonts)
- `style.css`, `app.js`, `data.js`를 고치면 `index.html`의 `?v=` 숫자를 올린다 (브라우저 캐시 때문)

## 다음 할 일 후보

- 쿠팡 파트너스 최종 승인: 누적 판매 기준을 채우면 마이페이지에서 사이트 화면 캡처를 올린다
- 선물 목록 늘리기, 시즌(크리스마스·어버이날) 특집
- 네이버 서치어드바이저·구글 서치 콘솔 등록, 방문 통계 (사용자 가입 필요)
- 새 글을 올린 뒤 `python tools/indexnow.py`로 빙 등 검색 사이트에 알린다 (`public/<32자리>.txt`는 확인용 파일, 지우지 않는다)
