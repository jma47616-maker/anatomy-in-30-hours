"""Downloads the lesson photos (Wikimedia Commons) and the two fonts into offline-assets/. Safe to re-run: skips what it has."""
import json, pathlib, re, time, urllib.parse, urllib.request, hashlib
root = pathlib.Path(__file__).resolve().parent.parent
out = root / "offline-assets"
UA = {"User-Agent": "AnatomyCourseOfflineBuilder/1.0 (personal study bundle; python-urllib)"}
FONT_UA = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36"}
def get(url, ua=UA):
    for attempt in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=ua), timeout=40) as r:
                return r.read(), r.headers.get("Content-Type", "")
        except Exception as e:
            err = e; time.sleep(3 * (attempt + 1))
    raise err
files = json.loads((out / "photos.json").read_text(encoding="utf-8"))
index = {}
if (out / "index.json").exists(): index = json.loads((out / "index.json").read_text(encoding="utf-8"))
bad = []
for f in files:
    if f in index and (out / "img" / index[f]["name"]).exists(): continue
    url = "https://commons.wikimedia.org/wiki/Special:FilePath/" + urllib.parse.quote(f.replace(" ", "_")) + "?width=900"
    try:
        data, ctype = get(url)
        ctype = ctype.split(";")[0].strip()
        if not ctype.startswith("image/"): raise ValueError("not an image: " + ctype)
        name = hashlib.md5(f.encode("utf-8")).hexdigest()[:12] + {"image/jpeg": ".jpg", "image/png": ".png", "image/gif": ".gif", "image/webp": ".webp", "image/svg+xml": ".svg"}.get(ctype, ".bin")
        (out / "img" / name).write_bytes(data)
        index[f] = {"name": name, "type": ctype, "bytes": len(data)}
        (out / "index.json").write_text(json.dumps(index, indent=1), encoding="utf-8")
        print("ok", f, flush=True); time.sleep(1.0)
    except Exception as e:
        bad.append((f, str(e)))
print("photos:", len(index), "of", len(files), "| total MB:", round(sum(v["bytes"] for v in index.values()) / 1e6, 1))
for b in bad: print("FAILED", b)

css, _ = get("https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@500;700&family=Plus+Jakarta+Sans:wght@400..800&display=swap", FONT_UA)
css = css.decode("utf-8")
faces = []
for comment, block in re.findall(r"/\*\s*([\w-]+)\s*\*/\s*(@font-face\s*\{[^}]+\})", css):
    if comment != "latin": continue
    url = re.search(r"url\((https://[^)]+\.woff2)\)", block).group(1)
    name = hashlib.md5(url.encode()).hexdigest()[:12] + ".woff2"
    if not (out / "font" / name).exists(): (out / "font" / name).write_bytes(get(url, FONT_UA)[0])
    faces.append(block.replace(url, "FONT:" + name))
(out / "fonts.css").write_text("\n".join(faces), encoding="utf-8")
print("font faces:", len(faces), "| files:", len(set(re.findall(r"FONT:(\w+\.woff2)", "\n".join(faces)))))
