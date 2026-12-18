// 뭐 사주지? - 내용 파일
// 질문과 선물 목록은 이 파일만 고치면 된다.

// ===== 질문 6개 =====
// a: [보기 글, 코드]
const QUESTIONS = [
  { id: "rel", q: "누구에게 줄 선물인가요?", a: [
    ["친구", "friend"], ["연인", "lover"], ["가족 (부모님·형제)", "family"],
    ["직장 동료·상사", "coworker"], ["선생님·지인", "acquaint"],
  ] },
  { id: "age", q: "그 사람 나이대는요?", a: [
    ["10대", "teen"], ["20대", "20s"], ["30대", "30s"], ["40~50대", "4050"], ["60대 이상", "60p"],
  ] },
  { id: "occ", q: "어떤 날이에요?", a: [
    ["생일", "bday"], ["기념일", "anniv"], ["집들이", "house"],
    ["감사·답례", "thanks"], ["응원·위로", "cheer"], ["크리스마스·연말", "xmas"],
  ] },
  { id: "budget", q: "예산은 얼마 정도예요?", a: [
    ["1만 원 이하", "b1"], ["1~3만 원", "b2"], ["3~5만 원", "b3"], ["5~10만 원", "b4"], ["10만 원 이상", "b5"],
  ] },
  { id: "taste", q: "그 사람, 쉬는 날엔 주로?", a: [
    ["집에서 뒹굴뒹굴", "home"], ["카페·맛집 탐방", "food"], ["운동·바깥 활동", "active"],
    ["꾸미고 사진 찍기", "style"], ["게임·덕질·취미 생활", "hobby"], ["일·공부로 바쁨", "work"],
    ["잘 모르겠어요", "any"],
  ] },
  { id: "vibe", q: "받으면 더 좋아할 쪽은?", a: [
    ["오래 쓰는 실용템", "practical"], ["마음이 담긴 감성템", "emotional"],
    ["맛있는 먹을거리", "edible"], ["재밌는 놀거리", "fun"],
  ] },
];

// 결과 제목에 쓰는 짧은 말
const LABELS = {
  rel: { friend: "친구", lover: "연인", family: "가족", coworker: "직장 동료", acquaint: "지인" },
  occ: { bday: "생일", anniv: "기념일", house: "집들이", thanks: "감사", cheer: "응원", xmas: "연말" },
  budget: { b1: "1만 원 이하", b2: "1~3만 원", b3: "3~5만 원", b4: "5~10만 원", b5: "10만 원 이상" },
};

// ===== 선물 목록 =====
// gift(이름, 종류, 가격대, 추천 이유, 쿠팡 검색어, 태그)
//   가격대: b1~b5 (여러 개면 띄어쓰기)
//   태그 t=쉬는 날, v=선물 느낌, r=관계, o=날, a=나이대 (비워 두면 "누구나")
//         x=이 관계에는 추천하지 않음, i=그림을 종류 대신 따로 지정 (app.js의 catIcon)
//   link: 쿠팡 파트너스 링크. 비어 있으면 쿠팡 검색 결과로 연결된다 (수수료 없음).
//         파트너스 가입 후 여기에 링크를 넣으면 수수료가 생긴다.
function gift(name, cat, price, why, q, tags, link) {
  const sp = (s) => (s ? s.split(" ") : []);
  tags = tags || {};
  return {
    name, cat, price: sp(price), why, q, link: link || "", icon: tags.i || cat,
    t: sp(tags.t), v: sp(tags.v), r: sp(tags.r), o: sp(tags.o), a: sp(tags.a), x: sp(tags.x),
  };
}

const GIFTS = [
  // 향·뷰티
  gift("고급 핸드크림 세트", "beauty", "b1 b2", "매일 손에 바를 때마다 생각나는 무난한 선물", "핸드크림 선물세트",
    { t: "style work", v: "practical emotional" }, "https://link.coupang.com/a/jAlZPLQNfo"),
  gift("디퓨저", "scent", "b2 b3", "방에 두기만 해도 분위기가 달라지는 은은한 향", "디퓨저 선물",
    { i: "bottle", t: "home style", v: "emotional", o: "house bday thanks" }, "https://link.coupang.com/a/jAl2XroF52"),
  gift("향초 (캔들)", "scent", "b1 b2", "불을 켜는 순간 힐링 타임이 시작돼요", "향초 캔들 선물",
    { t: "home", v: "emotional", o: "bday xmas cheer" }, "https://link.coupang.com/a/jAl6yAFiYC"),
  gift("향수", "scent", "b4 b5", "그 사람의 분위기를 완성해 주는 특별한 선물", "향수 선물",
    { i: "bottle", t: "style", v: "emotional", r: "lover friend", a: "20s 30s", x: "coworker acquaint" }, "https://link.coupang.com/a/jAl7sUOF5w"),
  gift("립밤 세트", "beauty", "b1", "부담 없는 가격에 센스는 확실하게", "립밤 세트",
    { t: "style", v: "practical", a: "teen 20s 30s", r: "friend coworker acquaint" }, "https://link.coupang.com/a/jAl8mFWTp6"),
  gift("바디워시·로션 세트", "beauty", "b2 b3", "좋은 향으로 하루를 마무리하게 해 줘요", "바디 선물세트",
    { t: "home style", v: "emotional practical" }, "https://link.coupang.com/a/jAl9gmrYuO"),
  gift("고데기", "beauty", "b3 b4", "꾸미는 걸 좋아한다면 진짜 매일 쓰는 선물", "고데기",
    { t: "style", v: "practical", a: "teen 20s 30s", x: "coworker acquaint" }, "https://link.coupang.com/a/jAmeaE0dps"),
  gift("셀프 젤네일 키트", "beauty", "b1 b2", "집에서 하는 네일, 의외로 재밌어요", "젤네일 키트",
    { t: "style home", v: "fun", a: "teen 20s 30s" }, "https://link.coupang.com/a/jAmhVajY0i"),

  // 전자기기
  gift("무선 이어폰", "tech", "b4 b5", "출퇴근, 운동할 때 매일 쓰는 필수템", "무선 이어폰",
    { t: "active work hobby", v: "practical", a: "teen 20s 30s" }, "https://link.coupang.com/a/jAmmNtsUkC"),
  gift("보조배터리", "tech", "b2 b3", "한 번 받으면 늘 들고 다니는 실용템", "보조배터리 고속충전",
    { i: "battery", t: "work active style", v: "practical" }, "https://link.coupang.com/a/jAmookdHUq"),
  gift("스마트워치", "tech", "b5", "운동, 건강, 알림까지 손목 위에서 해결", "스마트워치",
    { i: "watch", t: "active work", v: "practical", r: "lover family", a: "20s 30s 4050" }, "https://link.coupang.com/a/jAmpN9Etd6"),
  gift("게임 컨트롤러", "tech", "b3 b4", "게임 좋아하는 사람 손에 딱 맞는 선물", "게임 컨트롤러",
    { t: "hobby", v: "fun", a: "teen 20s 30s" }, "https://link.coupang.com/a/jAmqQpwfh6"),
  gift("즉석카메라", "tech", "b4 b5", "찍는 순간이 바로 추억이 되는 카메라", "즉석카메라",
    { i: "camera", t: "style hobby", v: "emotional fun", r: "friend lover", a: "teen 20s 30s" }, "https://link.coupang.com/a/jAmrSmWSUS"),
  gift("미니 빔프로젝터", "tech", "b5", "내 방이 영화관으로 변신해요", "미니 빔프로젝터",
    { i: "speaker", t: "home hobby", v: "fun", r: "lover friend family", a: "20s 30s" }, "https://link.coupang.com/a/jAmsT17fxc"),
  gift("블루투스 스피커", "tech", "b3 b4", "어디서든 내 플레이리스트를 크게", "블루투스 스피커",
    { i: "speaker", t: "home active hobby", v: "fun practical" }, "https://link.coupang.com/a/jAmtVskqqW"),
  gift("무선 충전 패드", "tech", "b2", "책상 위 충전 선을 깔끔하게 정리", "무선충전기",
    { i: "battery", t: "work", v: "practical" }, "https://link.coupang.com/a/jAmuW6n9dA"),
  gift("스마트폰 삼각대", "tech", "b1 b2", "사진, 영상 찍는 사람에게 은근 필수", "스마트폰 삼각대",
    { i: "camera", t: "style hobby", v: "practical fun", a: "teen 20s 30s" }, "https://link.coupang.com/a/jAmvYtUhYi"),
  gift("이북리더기", "tech", "b5", "책 좋아하는 사람을 위한 끝판왕 선물", "이북리더기",
    { i: "book", t: "work home hobby", v: "practical" }, "https://link.coupang.com/a/jAmynV0gzQ"),

  // 집·주방
  gift("무드등", "home", "b2 b3", "잠들기 전 방 분위기를 책임지는 조명", "무드등 수면등",
    { t: "home", v: "emotional", a: "teen 20s 30s" }, "https://link.coupang.com/a/jAmz2B6qbI"),
  gift("극세사 담요", "home", "b2", "소파 위에서 뒹굴 때 필수품", "극세사 담요",
    { t: "home", v: "practical emotional", o: "xmas bday house" }, "https://link.coupang.com/a/jAmBH04ixU"),
  gift("미니 가습기", "home", "b2 b3", "건조한 계절, 책상이나 침대 옆에 하나", "미니 가습기",
    { t: "home work", v: "practical", o: "xmas house" }, "https://link.coupang.com/a/jAmElO2lqe"),
  gift("호텔 수건 세트", "home", "b2 b3", "집들이 선물의 국룰, 실패가 없어요", "호텔 수건 세트",
    { v: "practical", o: "house thanks" }, "https://link.coupang.com/a/jAmF0QhLOu"),
  gift("포토 액자", "home", "b2", "함께한 순간을 벽에 걸어 둘 수 있게", "포토 액자",
    { v: "emotional", r: "lover family friend", o: "anniv bday", x: "coworker acquaint" }, "https://link.coupang.com/a/jAmHGx7qdU"),
  gift("전기방석", "home", "b3", "추위 타는 분께 겨울 내내 고마운 선물", "전기방석",
    { t: "home", v: "practical", r: "family", a: "4050 60p", o: "xmas" }, "https://link.coupang.com/a/jAmJDtePHU"),
  gift("무선청소기", "home", "b5", "집안일을 확 줄여 주는 큰 선물", "무선청소기",
    { v: "practical", r: "family lover", a: "30s 4050 60p", o: "house" }, "https://link.coupang.com/a/jAmLhOupRA"),
  gift("머그컵 세트", "kitchen", "b1 b2", "집들이 선물로 무난하고 예뻐요", "머그컵 세트",
    { t: "home", v: "practical emotional", o: "house" }, "https://link.coupang.com/a/jAmMV8SN7A"),
  gift("보온 텀블러", "kitchen", "b2 b3", "매일 들고 다니며 생각나는 선물", "보온 텀블러",
    { t: "work active", v: "practical" }, "https://link.coupang.com/a/jAmOA6rrO0"),
  gift("와인잔 세트", "kitchen", "b2 b3", "홈파티 좋아하는 사람에게 딱", "와인잔 세트",
    { t: "food home", v: "emotional", a: "20s 30s 4050", o: "house anniv" }, "https://link.coupang.com/a/jAmQfZ16c0"),
  gift("에어프라이어", "kitchen", "b4 b5", "자취생 삶의 질이 수직 상승해요", "에어프라이어",
    { t: "food home", v: "practical", a: "20s 30s", o: "house" }, "https://link.coupang.com/a/jAmRVk0S3F"),
  gift("전기포트", "kitchen", "b2 b3", "자취 시작한 사람에게 꼭 필요한 기본템", "전기포트",
    { v: "practical", a: "20s 30s", o: "house" }, "https://link.coupang.com/a/jAmTzNMZKC"),
  gift("유리 밀폐용기 세트", "kitchen", "b2", "살림하는 사람에게 진짜 쓸모 있는", "유리 밀폐용기 세트",
    { t: "food home", v: "practical", a: "30s 4050 60p", o: "house" }, "https://link.coupang.com/a/jAmVd6toIK"),
  gift("핸드드립 커피 세트", "kitchen", "b3 b4", "집에서 카페 놀이를 시작하게 해 줘요", "핸드드립 세트",
    { t: "food home", v: "fun practical", a: "20s 30s 4050" }, "https://link.coupang.com/a/jAmWSqreG4"),

  // 먹을거리·건강
  gift("드립백 커피 세트", "food", "b1 b2", "커피 좋아하는 사람이면 무조건 성공", "드립백 커피 선물세트",
    { t: "food work home", v: "edible", o: "thanks house cheer" }, "https://link.coupang.com/a/jAmYxbLobc"),
  gift("쿠키 선물세트", "food", "b1 b2", "달달하게, 같이 나눠 먹기도 좋아요", "쿠키 선물세트",
    { t: "food", v: "edible", r: "coworker friend acquaint", o: "thanks cheer bday" }, "https://link.coupang.com/a/jAm0czLfB6"),
  gift("초콜릿 선물세트", "food", "b1 b2", "달콤하게 마음을 전하는 정석", "초콜릿 선물세트",
    { t: "food", v: "edible emotional", o: "anniv xmas thanks" }, "https://link.coupang.com/a/jAm1RkPV6a"),
  gift("과자 꾸러미", "food", "b1 b2", "받자마자 웃음이 터지는 간식 폭탄", "과자 선물세트",
    { t: "food hobby home", v: "edible fun", r: "friend", a: "teen 20s" }, "https://link.coupang.com/a/jAm3wqYJHg"),
  gift("티(차) 선물세트", "food", "b1 b2", "따뜻한 차 한 잔의 여유를 선물해요", "티 선물세트",
    { t: "home work", v: "edible emotional", r: "coworker acquaint family", o: "thanks cheer xmas" }, "https://link.coupang.com/a/jAm5bVuVpY"),
  gift("견과류 선물세트", "food", "b2 b3", "건강까지 챙겨 주는 센스 있는 먹을거리", "견과류 선물세트",
    { t: "food work", v: "edible practical", r: "family coworker acquaint", a: "30s 4050 60p", o: "thanks xmas" }, "https://link.coupang.com/a/jAm6Ry8sCW"),
  gift("과일 선물세트", "food", "b3 b4", "부모님, 어른께 실패 없는 선물", "과일 선물세트",
    { t: "food", v: "edible", r: "family acquaint coworker", a: "4050 60p", o: "thanks xmas" }, "https://link.coupang.com/a/jAm8wjDWQS"),
  gift("홍삼 스틱", "health", "b3 b4", "바쁜 사람의 기운을 챙겨 주는 선물", "홍삼스틱 선물세트",
    { t: "work", v: "practical edible", r: "family coworker acquaint", a: "30s 4050 60p", o: "cheer thanks" }, "https://link.coupang.com/a/jAnabLqIjA"),
  gift("종합비타민", "health", "b2 b3", "건강 챙기라는 마음을 담아서", "종합비타민",
    { t: "work active", v: "practical", r: "family lover coworker", a: "30s 4050 60p", o: "cheer" }, "https://link.coupang.com/a/jAnbQRNjyu"),
  gift("목·어깨 마사지기", "health", "b4 b5", "뭉친 어깨를 풀어 주는 효도템", "목어깨 마사지기",
    { t: "work home", v: "practical", r: "family lover", a: "30s 4050 60p" }, "https://link.coupang.com/a/jAndvdFuW4"),
  gift("온열 안대", "health", "b1 b2", "지친 눈에 따뜻한 휴식을 선물해요", "온열 안대",
    { t: "work home", v: "practical emotional", o: "cheer" }, "https://link.coupang.com/a/jAne9ByCWG"),

  // 취미·놀이
  gift("레고", "hobby", "b3 b4 b5", "만드는 재미에, 완성하면 인테리어까지", "레고",
    { t: "hobby home", v: "fun", a: "teen 20s 30s" }, "https://link.coupang.com/a/jAngOnCmhU"),
  gift("1000피스 퍼즐", "hobby", "b2", "집에서 푹 빠져드는 몰입의 시간", "직소퍼즐 1000피스",
    { t: "home hobby", v: "fun" }, "https://link.coupang.com/a/jAnitx6G0O"),
  gift("보드게임", "hobby", "b2 b3", "모이면 무조건 꺼내게 되는 놀잇감", "보드게임",
    { t: "hobby home", v: "fun", r: "friend lover family", o: "xmas bday house" }, "https://link.coupang.com/a/jAnj8OYr36"),
  gift("DIY 만들기 키트", "hobby", "b1 b2", "손으로 만들며 쉬어 가는 힐링 시간", "DIY 키트",
    { t: "home hobby", v: "fun emotional" }, "https://link.coupang.com/a/jAnlNLGink"),
  gift("대형 인형", "doll", "b2 b3", "꼭 안고 자면 생각나는 선물", "대형 인형",
    { v: "emotional fun", r: "lover friend", a: "teen 20s", x: "coworker acquaint" }, "https://link.coupang.com/a/jAnnscwiXs"),
  gift("캐릭터 키링", "doll", "b1", "부담 없이 귀엽게 마음 전하기", "키링",
    { t: "style hobby", v: "fun emotional", r: "friend", a: "teen 20s" }, "https://link.coupang.com/a/jAno74WgQC"),

  // 운동·바깥 활동
  gift("요가매트", "sports", "b2", "홈트를 시작하는 사람에게 딱", "요가매트",
    { t: "active home", v: "practical" }, "https://link.coupang.com/a/jAnqMOvN00"),
  gift("폼롤러", "sports", "b1 b2", "운동 후 뭉친 근육을 시원하게", "폼롤러",
    { t: "active", v: "practical" }, "https://link.coupang.com/a/jAnsrGL0Vw"),
  gift("캠핑 랜턴", "sports", "b2 b3", "캠핑, 차박 감성을 완성하는 조명", "캠핑 랜턴",
    { t: "active hobby", v: "emotional fun", a: "20s 30s 4050" }, "https://link.coupang.com/a/jAnt7DEpem"),
  gift("골프공 선물세트", "sports", "b2 b3", "골프 치는 어른께 무난하고 반가운", "골프공 선물세트",
    { t: "active", v: "practical", r: "family coworker acquaint", a: "4050 60p" }, "https://link.coupang.com/a/jAnvMrtwQe"),
  gift("여행용 파우치 세트", "travel", "b1 b2", "짐 쌀 때마다 쓰는 정리 필수템", "여행용 파우치 세트",
    { t: "active style", v: "practical" }, "https://link.coupang.com/a/jAnxrQ43rh"),

  // 옷·소품
  gift("스포츠 양말 세트", "fashion", "b1", "운동하는 사람은 양말이 늘 부족해요", "스포츠 양말 세트",
    { t: "active", v: "practical" }, "https://link.coupang.com/a/jAny61zoaa"),
  gift("니트 목도리", "fashion", "b2 b3", "겨울에 받으면 매일 하고 다니는", "목도리",
    { v: "practical emotional", r: "lover family friend", o: "xmas bday" }, "https://link.coupang.com/a/jAnALzRJhQ"),
  gift("터치 장갑", "fashion", "b1 b2", "손 시린 출퇴근길의 구원템", "터치 장갑",
    { t: "work active", v: "practical", o: "xmas" }, "https://link.coupang.com/a/jAnCp4kI4y"),
  gift("잠옷 세트", "fashion", "b2 b3", "집순이·집돌이의 최애 선물", "잠옷 세트",
    { t: "home", v: "practical emotional", r: "lover family friend", x: "coworker acquaint" }, "https://link.coupang.com/a/jAnD4NLCgu"),
  gift("반지갑", "fashion", "b4 b5", "오래 쓰는 물건으로 오래 기억돼요", "반지갑",
    { i: "wallet", t: "style work", v: "practical", r: "lover family", a: "20s 30s 4050", o: "bday anniv" }, "https://link.coupang.com/a/jAnFJS4YEw"),

  // 책상·문구
  gift("다이어리·플래너", "stationery", "b1 b2", "새해, 새 출발을 응원하는 선물", "다이어리 플래너",
    { i: "book", t: "work style", v: "practical emotional", a: "teen 20s 30s", o: "xmas cheer" }, "https://link.coupang.com/a/jAnHpm0hGK"),
  gift("각인 볼펜", "stationery", "b2 b3 b4", "이름을 새기면 더 특별해지는 선물", "고급 볼펜 각인",
    { t: "work", v: "practical", r: "coworker acquaint family", a: "20s 30s 4050" }, "https://link.coupang.com/a/jAnI4db81s"),
  gift("에세이 책", "stationery", "b1", "마음을 담은 한 권, 짧은 편지와 함께", "베스트셀러 에세이",
    { i: "book", t: "home work", v: "emotional", o: "cheer thanks" }, "https://link.coupang.com/a/jAnKJvFWGi"),
  gift("노트북 거치대", "stationery", "b2", "목 건강을 지켜 주는 업무 필수템", "노트북 거치대",
    { t: "work", v: "practical", r: "coworker friend", a: "20s 30s 4050" }, "https://link.coupang.com/a/jAnMoCxWG4"),
  gift("손목 보호 마우스패드", "stationery", "b1", "하루 종일 컴퓨터 하는 사람에게", "손목보호 마우스패드",
    { t: "work", v: "practical", r: "coworker friend" }, "https://link.coupang.com/a/jAnN25Bf0C"),

  // 식물·꽃
  gift("미니 화분", "plant", "b1 b2", "책상 위 작은 초록이로 힐링", "미니 화분",
    { t: "home work", v: "emotional", o: "house cheer thanks" }, "https://link.coupang.com/a/jAnPHI9pXo"),
  gift("프리저브드 플라워", "plant", "b2 b3", "시들지 않는 꽃으로 오래 남는 마음", "프리저브드 플라워",
    { v: "emotional", r: "lover family acquaint", o: "anniv bday thanks" }, "https://link.coupang.com/a/jAnRmE4ESa"),
];
