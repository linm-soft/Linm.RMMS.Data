# -*- coding: utf-8 -*-
"""Build HTML app embedding full core JSON datasets."""
import json
from pathlib import Path


def load(name):
    return json.loads(Path(name).read_text(encoding="utf-8"))


segments = load("segments_data.json")
bridges = load("bridges_data.json")
tunnels = load("tunnels_data.json")
routes = load("routes_data.json")
manifest = load("data_manifest.json")

shell = Path("app_shell.html").read_text(encoding="utf-8")
js_body = Path("_app_logic.js").read_text(encoding="utf-8")

replacements = {
    "__SEGMENTS__": json.dumps(segments, ensure_ascii=False, default=str),
    "__BRIDGES__": json.dumps(bridges, ensure_ascii=False, default=str),
    "__TUNNELS__": json.dumps(tunnels, ensure_ascii=False, default=str),
    "__ROUTES__": json.dumps(routes, ensure_ascii=False, default=str),
    "__MANIFEST__": json.dumps(manifest, ensure_ascii=False, default=str),
}
for k, v in replacements.items():
    if k not in js_body:
        raise SystemExit(f"Missing placeholder {k} in _app_logic.js")
    js_body = js_body.replace(k, v)

out = shell + "<script>\n" + js_body + "\n</script>\n</body>\n</html>\n"
Path("gemini-code-1795427133615.html").write_text(out, encoding="utf-8")
size = Path("gemini-code-1795427133615.html").stat().st_size
print(
    f"wrote gemini-code-1795427133615.html ({size:,} bytes) "
    f"seg={len(segments)} bridge={len(bridges)} tunnel={len(tunnels)} route={len(routes)}"
)
