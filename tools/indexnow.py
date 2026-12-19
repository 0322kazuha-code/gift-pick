"""sitemap.xml 의 주소를 IndexNow(빙 등)에 알린다. 글을 새로 올린 뒤에만:  python tools/indexnow.py
확인용 키는 비밀이 아니다. public/<키>.txt 로 공개되어 있어야 한다."""
import json
import re
import urllib.error
import urllib.request
from pathlib import Path

PUB = Path(__file__).resolve().parent.parent / "public"
HOST = "gift-pick.netlify.app"
key = next(p.stem for p in PUB.glob("*.txt") if re.fullmatch(r"[0-9a-f]{32}", p.stem))
urls = re.findall(r"<loc>(.*?)</loc>", (PUB / "sitemap.xml").read_text(encoding="utf-8"))
body = json.dumps({"host": HOST, "key": key, "keyLocation": f"https://{HOST}/{key}.txt", "urlList": urls}).encode()
req = urllib.request.Request("https://api.indexnow.org/indexnow", body, {"Content-Type": "application/json; charset=utf-8"})
try:
    print(len(urls), "urls ->", urllib.request.urlopen(req, timeout=20).status)
except urllib.error.HTTPError as err:
    print("failed", err.code, err.read()[:300].decode(errors="replace"))
