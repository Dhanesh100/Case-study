"""Builds home/v3/play/index.html. He comes from tools/painted-walk/him.js, so there is one drawing of him."""
from pathlib import Path

here = Path(__file__).resolve().parent
page = (here / "page.html").read_text()
page = page.replace("/*HIM*/", (here.parent / "painted-walk" / "him.js").read_text())
page = page.replace("/*PLAY*/", (here / "play.js").read_text())
out = here.parents[1] / "home" / "v3" / "play" / "index.html"
out.parent.mkdir(exist_ok=True)
out.write_text(page)
print(out, len(page))
