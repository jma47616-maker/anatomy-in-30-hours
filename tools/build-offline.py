"""Packs the whole app (styles, scripts, lessons, photos, fonts) into one HTML file that works with no internet.
Run tools/fetch-assets.py first. Needs Pillow (pip install pillow)."""
import base64, json, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
assets = root / "offline-assets"
b64 = lambda p: base64.b64encode(p.read_bytes()).decode("ascii")
read = lambda rel: (root / rel).read_text(encoding="utf-8")
js_safe = lambda s: s.replace("</script", "<" + chr(92) + "/script")

html = read("index.html")
fonts = re.sub(r"FONT:(\w+\.woff2)", lambda m: "data:font/woff2;base64," + b64(assets / "font" / m.group(1)), (assets / "fonts.css").read_text(encoding="utf-8"))
css = fonts + "\n" + read("css/tokens.css") + "\n" + read("css/app.css")
html, n = re.subn(r"<link rel=\"preconnect\"[^>]*>\s*", "", html); assert n == 2
html, n = re.subn(r"<link href=\"https://fonts\.googleapis\.com[^>]*>\s*", "", html); assert n == 1
html, n = re.subn(r"<link rel=\"stylesheet\" href=\"css/tokens\.css[^>]*>\s*", "", html); assert n == 1
html, n = re.subn(r"<link rel=\"stylesheet\" href=\"css/app\.css[^>]*>", lambda m: "<style>\n" + css + "\n</style>", html); assert n == 1

index = json.loads((assets / "index.json").read_text(encoding="utf-8"))
def photo(v, width=900, quality=74):
    """Re-encode a photo as WebP (white behind any transparency) so the single file stays small."""
    import io
    from PIL import Image
    im = Image.open(assets / "img" / v["name"])
    if im.mode in ("P", "LA", "RGBA"):
        im = im.convert("RGBA"); bg = Image.new("RGB", im.size, (255, 255, 255)); bg.paste(im, mask=im.split()[3]); im = bg
    else: im = im.convert("RGB")
    if im.width > width: im = im.resize((width, round(im.height * width / im.width)), Image.LANCZOS)
    buf = io.BytesIO(); im.save(buf, "WEBP", quality=quality, method=6)
    return "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode("ascii")
imgs = {f: photo(v) for f, v in index.items()}
scripts = re.findall(r"<script src=\"([^\"?]+)(?:\?[^\"]*)?\"></script>", html)
assert scripts[0] == "js/core.js" and scripts[-1] == "js/app.js" and len(scripts) == 33, scripts
body = "window.ANAT_IMG = " + json.dumps(imgs, ensure_ascii=False) + ";\n" + "\n;\n".join(read(s) for s in scripts)
html, n = re.subn(r"<script src=\"js/core\.js.*<script src=\"js/app\.js[^>]*></script>", lambda m: "<script>\n" + js_safe(body) + "\n</script>", html, flags=re.S); assert n == 1
assert "<script src" not in html and "fonts.googleapis" not in html
out = root / "Anatomy-in-30-Hours.html"
out.write_text(html, encoding="utf-8")
print(out.name, round(out.stat().st_size / 1e6, 1), "MB,", len(imgs), "photos embedded")
