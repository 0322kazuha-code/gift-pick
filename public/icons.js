// 선물 종류별 색과 아이콘 그림 (첫 화면과 글 페이지가 같이 쓴다)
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
    fish: '<path d="M8 32c8-14 28-16 38-2l10-8v20l-10-8c-10 14-30 12-38-2z" fill="#a6d4ff"' + S + '/><circle cx="20" cy="29" r="2.6" fill="' + INK + '"/><path d="M30 25q4 7 0 14" fill="none"' + S + '/>',
    meat: '<path d="M12 34c0-14 12-22 26-20 12 2 16 12 12 20-4 9-12 8-18 14-8 7-20-2-20-14z" fill="#ff8f8f"' + S + '/><circle cx="38" cy="25" r="5" fill="#fff"' + S + '/><path d="M20 34q6-2 8-8M24 42q6-2 9-8" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round"/>',
    fruit: '<path d="M32 22c-6-5-19-3-19 11 0 12 9 21 19 18 10 3 19-6 19-18 0-14-13-16-19-11z" fill="#ff7b6b"' + S + '/><path d="M32 22V12" fill="none"' + S + '/><path d="M33 15c3-6 9-7 13-5-2 6-8 8-13 5z" fill="#6cc070"' + S + '/>',
    jar: '<rect x="18" y="10" width="28" height="9" rx="3" fill="#ffd34f"' + S + '/><rect x="14" y="19" width="36" height="35" rx="8" fill="#f3a83c"' + S + '/><rect x="21" y="29" width="22" height="14" rx="3" fill="#fff"' + S + '/>',
    projector: '<rect x="8" y="22" width="48" height="26" rx="7" fill="#fff"' + S + '/><circle cx="24" cy="35" r="8" fill="#ffd34f"' + S + '/><path d="M42 31h6M42 38h6M16 48v5M48 48v5"' + S + '/>',
    jewel: '<path d="M14 10c0 18 8 26 18 28 10-2 18-10 18-28" fill="none"' + S + '/><path d="M32 36l8 8-8 11-8-11z" fill="#a6d4ff"' + S + '/>',
    scarf: '<path d="M14 14h36v12H14z" fill="#ff8f8f"' + S + '/><path d="M34 26h13v28H34z" fill="#ff8f8f"' + S + '/><path d="M34 44h13"' + S + '/>',
    frame: '<rect x="8" y="14" width="48" height="36" rx="5" fill="#fff"' + S + '/><path d="M14 44l12-14 9 9 6-6 9 11z" fill="#9fe0c9"' + S + '/><circle cx="42" cy="24" r="3.5" fill="#ffd34f"/>',
    record: '<circle cx="32" cy="32" r="22" fill="#2b2420"' + S + '/><circle cx="32" cy="32" r="8" fill="#e5483d"/><circle cx="32" cy="32" r="2" fill="#fff"/>',
    snow: '<circle cx="32" cy="27" r="18" fill="#dff1ff"' + S + '/><path d="M18 44h28l4 11H14z" fill="#e5483d"' + S + '/><path d="M32 16l8 18H24z" fill="#6cc070"' + S + '/>',
    game: '<rect x="6" y="18" width="52" height="28" rx="8" fill="#fff"' + S + '/><rect x="20" y="23" width="24" height="18" rx="2" fill="#a6d4ff"' + S + '/><circle cx="51" cy="28" r="2.4" fill="#e5483d"/><path d="M13 28v8M9 32h8"' + S + '/>',
    stationery: '<g transform="rotate(35 32 32)"><rect x="26" y="6" width="12" height="38" rx="2" fill="#ffd34f"' + S + '/><path d="M26 44l6 12 6-12z" fill="#ffe3c2"' + S + '/><rect x="26" y="6" width="12" height="7" rx="2" fill="#ff8fa3"' + S + '/></g>',
    plant: '<path d="M32 34c-1-10 4-17 14-18 0 10-6 16-14 18zM32 34c1-8-3-13-11-14 0 8 4 13 11 14z" fill="#6cc070"' + S + '/><path d="M20 36h24l-3 18H23z" fill="#e58f5b"' + S + '/>',
  };
  return '<svg viewBox="0 0 64 64" aria-hidden="true">' + (icons[cat] || icons.hobby) + "</svg>";
}
