#!/usr/bin/env python3
"""RAG index tài liệu RMMS — Python + SQLite FTS5.

Chạy từ repo root Linm.RMMS.Data:  python tools/rag-index/rag_index.py <lệnh>
Lệnh: index · report · apply [--yes] · undo <log> · search · feature · features · pending-images · describe
Spec: docs/superpowers/specs/2026-11-24-rag-index-design.md (+ bổ sung ingest docs/tai-lieu 2026-11-25).
"""
from __future__ import annotations

import argparse
import datetime as dt
import fnmatch
import hashlib
import json
import os
import re
import shutil
import sqlite3
import subprocess
import sys
import unicodedata
import zipfile
from pathlib import Path

TOOL_DIR = Path(__file__).resolve().parent
SCHEMA = "docs-rag-pack-v1"

try:
    sys.stdout.reconfigure(encoding="utf-8")  # type: ignore[attr-defined]
    sys.stderr.reconfigure(encoding="utf-8")  # type: ignore[attr-defined]
except Exception:
    pass


# ---------------------------------------------------------------- helpers

def load_config(root: Path) -> dict:
    cfg_path = root / "tools" / "rag-index" / "config.json"
    if not cfg_path.exists():
        cfg_path = TOOL_DIR / "config.json"
    return json.loads(cfg_path.read_text(encoding="utf-8"))


def rel_of(root: Path, p: Path) -> str:
    return p.relative_to(root).as_posix()


def fold(text: str) -> str:
    """Bỏ dấu + đ→d, chữ thường. Dùng cho phân loại và truy vấn."""
    text = text.replace("đ", "d").replace("Đ", "D")
    text = unicodedata.normalize("NFD", text)
    text = "".join(c for c in text if unicodedata.category(c) != "Mn")
    return text.lower()


def fts_text(text: str) -> str:
    """FTS5 unicode61 remove_diacritics không đổi đ→d; đổi trước khi index."""
    return text.replace("đ", "d").replace("Đ", "D")


def sha256_of(p: Path) -> str:
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def slug(rel: str) -> str:
    s = re.sub(r"[^a-zA-Z0-9._-]+", "__", rel)
    if len(s) > 120:  # Windows MAX_PATH
        s = s[:100] + "__" + hashlib.sha1(rel.encode("utf-8")).hexdigest()[:10] + Path(rel).suffix
    return s


def under(rel: str, prefix: str) -> bool:
    return rel == prefix or rel.startswith(prefix.rstrip("/") + "/")


def now_iso() -> str:
    return dt.datetime.now(dt.timezone.utc).strftime("%Y-%m-%dT%H:%M:%S.%f")[:-3] + "Z"


def today() -> str:
    return dt.date.today().isoformat()


def is_skipped_dir(rel_dir: str, cfg: dict) -> bool:
    name = rel_dir.rsplit("/", 1)[-1]
    if name in (".git", "node_modules", "_archive", "bin", "obj"):
        return True
    return any(under(rel_dir, s) for s in cfg["skipDirs"])


def walk(root: Path, top: str, cfg: dict):
    base = root / top
    if not base.exists():
        return
    for dirpath, dirnames, filenames in os.walk(base):
        rd = rel_of(root, Path(dirpath))
        dirnames[:] = [d for d in dirnames if not is_skipped_dir(f"{rd}/{d}", cfg)]
        for fn in filenames:
            if fn.startswith("~$"):
                continue
            p = Path(dirpath) / fn
            if p.suffix.lower() in cfg["skipExts"]:
                continue
            yield p


def kind_of(p: Path, cfg: dict) -> str:
    ext = p.suffix.lower()
    if ext in cfg["ingestExts"]:
        return "office"
    if ext in cfg["textExts"]:
        return "text"
    if ext in cfg["imageExts"]:
        return "image"
    return "other"


def category_of(rel: str, cfg: dict) -> str:
    canon = cfg["canonRoot"].rstrip("/") + "/"
    if rel.startswith(canon) and "/" in rel[len(canon):]:
        return rel[len(canon):].split("/", 1)[0]
    f = fold(rel)
    for cat in cfg["categories"]:
        if any(m in f for m in cat["match"]):
            return cat["dir"]
    return cfg["uncategorized"]


def feature_of(rel: str) -> str:
    parts = rel.split("/")
    if parts[0] == "specs" and len(parts) > 2:
        return parts[1]
    if rel.startswith("docs/context/features/") and rel.endswith(".md"):
        return Path(rel).stem
    # ky-hop-bo/{yyyy-mm-dd}-{ky}/tinh-nang/{ma-hang-muc}-{slug}/… → slug
    if parts[0] == "ky-hop-bo" and len(parts) > 4 and parts[2] == "tinh-nang":
        return re.sub(r"^\d{2}[a-z]?-", "", parts[3])
    # docs/tinh-nang/{ma-hang-muc}-{slug}/… → slug
    if rel.startswith("docs/tinh-nang/") and len(parts) > 3:
        return re.sub(r"^\d{2}[a-z]?-", "", parts[2])
    return ""


def is_protected(rel: str, cfg: dict) -> bool:
    if any(under(rel, d) for d in cfg["protectDirs"]):
        return True
    return any(fnmatch.fnmatch(rel, g) for g in cfg["protectGlobs"])


# ---------------------------------------------------------------- extract

def extract(p: Path) -> tuple[str, str, int]:
    """Trả (text, status, pages). status: text · empty · unavailable."""
    ext = p.suffix.lower()
    try:
        if ext == ".pdf":
            try:
                import pymupdf as fitz  # type: ignore
            except ImportError:
                import fitz  # type: ignore
            with fitz.open(str(p)) as doc:
                pages = doc.page_count
                text = "\n".join(page.get_text() for page in doc)
            return text, ("text" if text.strip() else "empty"), pages
        if ext == ".docx":
            import docx  # type: ignore
            d = docx.Document(str(p))
            lines = [para.text for para in d.paragraphs]
            for t in d.tables:
                for row in t.rows:
                    lines.append(" | ".join(c.text for c in row.cells))
            text = "\n".join(lines)
            return text, ("text" if text.strip() else "empty"), 0
        if ext == ".pptx":
            out = []
            with zipfile.ZipFile(p) as z:
                names = sorted(n for n in z.namelist() if re.match(r"ppt/slides/slide\d+\.xml$", n))
                for n in names:
                    xml = z.read(n).decode("utf-8", "ignore")
                    out.append(" ".join(re.findall(r"<a:t>(.*?)</a:t>", xml)))
            text = "\n".join(out)
            return text, ("text" if text.strip() else "empty"), len(out)
        if ext == ".doc":
            return "", "unavailable", 0
    except Exception as e:  # noqa: BLE001
        return f"[extract error] {e}", "unavailable", 0
    return "", "unavailable", 0


VN_MARK = re.compile(r"[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]", re.I)


def quality(text: str, pages: int) -> str:
    letters = sum(1 for c in text if c.isalpha())
    if letters < 50:
        return "scan-ocr"  # PDF ảnh, không có lớp chữ
    if pages and letters / pages < 150:
        return "it-chu"
    ratio = len(VN_MARK.findall(text)) / max(letters, 1)
    if ratio < 0.04:
        return "loi-font"  # tiếng Việt mất dấu / OCR kém
    return "ok"


def read_text_file(p: Path, cfg: dict) -> str:
    if p.stat().st_size > cfg["maxTextFileBytes"]:
        return ""
    t = p.read_text(encoding="utf-8", errors="ignore")
    if p.suffix.lower() in (".html", ".htm"):
        t = re.sub(r"<script.*?</script>|<style.*?</style>", " ", t, flags=re.S | re.I)
        t = re.sub(r"<[^>]+>", " ", t)
    return t


# ---------------------------------------------------------------- stores

class Store:
    def __init__(self, root: Path):
        self.root = root
        self.rag = root / "docs" / "context" / "_rag"
        self.rag.mkdir(parents=True, exist_ok=True)
        (self.rag / "files").mkdir(exist_ok=True)
        self.manifest_path = self.rag / "manifest.json"
        if self.manifest_path.exists():
            self.manifest = json.loads(self.manifest_path.read_text(encoding="utf-8"))
        else:
            self.manifest = {"schema": SCHEMA, "dataRoot": str(root), "createdAt": now_iso(), "files": {}, "counts": {}}
        self.desc_path = self.rag / "image-desc.json"
        self.desc = json.loads(self.desc_path.read_text(encoding="utf-8")) if self.desc_path.exists() else {}
        self.db = sqlite3.connect(str(self.rag / "index.sqlite"))
        self.db.executescript(
            """
            CREATE TABLE IF NOT EXISTS docs(id INTEGER PRIMARY KEY, rel TEXT UNIQUE, kind TEXT, feature TEXT, category TEXT,
              sha256 TEXT, size INTEGER, mtime REAL, raw_path TEXT, status TEXT, quality TEXT, pages INTEGER, chars INTEGER);
            CREATE VIRTUAL TABLE IF NOT EXISTS docs_fts USING fts5(rel UNINDEXED, title, body,
              tokenize='unicode61 remove_diacritics 2');
            """
        )

    MAX_BODY = 400_000  # ký tự đưa vào FTS / file

    @property
    def files(self) -> dict:
        return self.manifest.setdefault("files", {})

    def save(self):
        self.manifest["schema"] = SCHEMA
        self.manifest["updatedAt"] = now_iso()
        self.manifest_path.write_text(json.dumps(self.manifest, ensure_ascii=False, indent=2), encoding="utf-8")
        self.desc_path.write_text(json.dumps(self.desc, ensure_ascii=False, indent=2), encoding="utf-8")
        parts = sorted({e.get("part", k) for k, e in self.files.items()})
        (self.rag / "parts.json").write_text(json.dumps(parts, ensure_ascii=False, indent=2), encoding="utf-8")
        by_date: dict[str, list[str]] = {}
        for k, e in self.files.items():
            by_date.setdefault(e.get("versionDate", ""), []).append(k)
        (self.rag / "by-date.json").write_text(json.dumps(by_date, ensure_ascii=False, indent=2), encoding="utf-8")
        self.db.commit()

    def upsert(self, rel: str, row: dict, title: str, body: str):
        self.drop(rel)
        cur = self.db.execute(
            "INSERT INTO docs(rel,kind,feature,category,sha256,size,mtime,raw_path,status,quality,pages,chars) "
            "VALUES(?,?,?,?,?,?,?,?,?,?,?,?)",
            (rel, row["kind"], row["feature"], row["category"], row["sha256"], row["size"], row["mtime"],
             row.get("raw_path", ""), row.get("status", ""), row.get("quality", ""), row.get("pages", 0), len(body)),
        )
        self.db.execute("INSERT INTO docs_fts(rowid, rel, title, body) VALUES(?,?,?,?)",
                        (cur.lastrowid, rel, fts_text(title), fts_text(body[: self.MAX_BODY])))

    def row(self, rel: str):
        cur = self.db.execute("SELECT size, mtime, sha256 FROM docs WHERE rel=?", (rel,))
        return cur.fetchone()

    def drop(self, rel: str):
        hit = self.db.execute("SELECT id FROM docs WHERE rel=?", (rel,)).fetchone()
        if hit:
            self.db.execute("DELETE FROM docs_fts WHERE rowid=?", (hit[0],))
            self.db.execute("DELETE FROM docs WHERE id=?", (hit[0],))


def write_raw(store: Store, rel: str, entry: dict, text: str) -> str:
    name = f"{slug(rel)}.v{entry['version']}.{entry['versionDate']}.txt"
    header = (
        f"# source: {rel}\n# part: {entry.get('part', rel)}\n# role: source\n"
        f"# version: {entry['version']}\n# versionDate: {entry['versionDate']}\n# sha256: {entry['sha256']}\n\n"
    )
    (store.rag / "files" / name).write_text(header + text, encoding="utf-8")
    return f"docs/context/_rag/files/{name}"


# ---------------------------------------------------------------- index

def collect(root: Path, cfg: dict) -> dict[str, Path]:
    found: dict[str, Path] = {}
    for top in cfg["scan"]:
        for p in walk(root, top, cfg):
            found[rel_of(root, p)] = p
    for top in cfg["ingestRoots"]:
        for p in walk(root, top, cfg):
            if p.suffix.lower() in cfg["ingestExts"]:
                found[rel_of(root, p)] = p
    return found


def cmd_index(root: Path, cfg: dict, args) -> int:
    store = Store(root)
    found = collect(root, cfg)
    stats = {"scanned": len(found), "changed": 0, "extracted": 0, "unavailable": 0, "removed": 0}
    known = {r for (r,) in store.db.execute("SELECT rel FROM docs")}
    for rel in sorted(known - set(found)):
        store.drop(rel)
        stats["removed"] += 1
    for i, (rel, p) in enumerate(sorted(found.items())):
        try:
            st = p.stat()
            k = kind_of(p, cfg)
            old = store.row(rel)
            if old and old[0] == st.st_size and abs(old[1] - st.st_mtime) < 2:
                continue
            stats["changed"] += 1
            digest = sha256_of(p)
            row = {"kind": k, "feature": feature_of(rel), "category": category_of(rel, cfg) if k == "office" else "",
                   "sha256": digest, "size": st.st_size, "mtime": st.st_mtime}
            body = ""
            if k == "office":
                entry = store.files.get(rel)
                same = entry and entry.get("sha256") == digest and entry.get("rawPath") and (root / entry["rawPath"]).exists()
                if same:
                    raw = (root / entry["rawPath"]).read_text(encoding="utf-8", errors="ignore")
                    body = raw.split("\n\n", 1)[-1]
                    pages = entry.get("pages", 0)
                    status = entry.get("extract", "text")
                else:
                    body, status, pages = extract(p)
                    stats["extracted"] += 1
                    if status == "unavailable":
                        stats["unavailable"] += 1
                    version = (entry.get("version", 0) + 1) if entry else 1
                    entry = {**(entry or {}), "sha256": digest, "mtimeMs": st.st_mtime * 1000, "size": st.st_size,
                             "version": version, "versionDate": today(), "scannedAt": now_iso(), "part": rel,
                             "role": "source", "extract": status, "pages": pages}
                    if status == "text":
                        entry["rawPath"] = write_raw(store, rel, entry, body)
                    store.files[rel] = entry
                q = quality(body, pages) if status == "text" else ("scan-ocr" if status == "empty" else "khong-doc")
                store.files[rel]["quality"] = q
                store.files[rel]["category"] = row["category"]
                row.update(raw_path=store.files[rel].get("rawPath", ""), status=status, quality=q, pages=pages)
            elif k == "text":
                body = read_text_file(p, cfg)
            elif k == "image":
                body = store.desc.get(rel, "")
                row["status"] = "described" if body else "pending"
            title = Path(rel).stem
            store.upsert(rel, row, title, body)
            if stats["changed"] % 300 == 0:
                store.db.commit()
                print(f"  … {stats['changed']} file", flush=True)
        except Exception as exc:  # noqa: BLE001
            stats.setdefault("errors", []).append(f"{rel}: {type(exc).__name__}")

            print(f"  ! {rel}: {type(exc).__name__}", flush=True)
    for (rel,) in store.db.execute("SELECT rel FROM docs WHERE kind='office'").fetchall():
        store.db.execute("UPDATE docs SET category=? WHERE rel=?", (category_of(rel, cfg), rel))
    store.manifest["counts"] = {"total": len(store.files)}
    plan = build_plan(root, cfg, store)
    store.save()
    write_report(root, cfg, store, plan)
    print(f"scanned {stats['scanned']} · changed {stats['changed']} · extracted {stats['extracted']} · "
          f"unavailable {stats['unavailable']} · removed {stats['removed']}")
    print(f"plan: ingest→{cfg['canonRoot']} {len(plan['ingest'])} · dup→_archive {len(plan['dup'])} · "
          f"kept (referenced/protected) {len(plan['kept'])} · dirty {len(plan['dirty'])}")
    print("plan file: docs/context/_rag/archive-plan.md · report: docs/context/_rag/load-report.md")
    return 0


# ---------------------------------------------------------------- plan

def git_dirty(root: Path) -> set[str]:
    try:
        out = subprocess.run(["git", "-c", "core.quotepath=off", "status", "--porcelain"], cwd=root,
                             capture_output=True, text=True, encoding="utf-8").stdout
    except Exception:
        return set()
    dirty = set()
    for line in out.splitlines():
        path = line[3:].split(" -> ")[-1].strip().strip('"')
        dirty.add(path)
    return dirty


def referenced_names(root: Path, cfg: dict, names: set[str]) -> dict[str, str]:
    """basename → file tham chiếu đầu tiên tìm thấy (Data repo + refRepos)."""
    hits: dict[str, str] = {}
    if not names:
        return hits
    lowered = {n.lower(): n for n in names}
    enc = {n: [n.lower(), n.lower().replace(" ", "%20")] for n in names}
    skip_rag = ("docs/context/_rag", "docs/context/_raw", "tools/rag-index")
    bases = [(root, True)] + [(Path(r), False) for r in cfg["refRepos"]]
    for base, is_data in bases:
        if not base.exists():
            continue
        for dirpath, dirnames, filenames in os.walk(base):
            dirnames[:] = [d for d in dirnames if d not in (".git", "node_modules", "_archive", "data", "dist", "build", "bin", "obj", ".next")]
            if is_data:
                rd = Path(dirpath).relative_to(root).as_posix()
                if any(under(rd, s) for s in skip_rag):
                    dirnames[:] = []
                    continue
            for fn in filenames:
                if Path(fn).suffix.lower() not in cfg["refScanExts"]:
                    continue
                fp = Path(dirpath) / fn
                try:
                    if fp.stat().st_size > cfg["maxTextFileBytes"]:
                        continue
                    t = fp.read_text(encoding="utf-8", errors="ignore").lower()
                except Exception:
                    continue
                for n, variants in enc.items():
                    if n in hits:
                        continue
                    if any(v in t for v in variants):
                        hits[n] = str(fp)
    _ = lowered
    return hits


def keep_rank(rel: str, cfg: dict) -> tuple:
    pri = cfg["keepPriority"]
    idx = next((i for i, pfx in enumerate(pri) if under(rel, pfx)), len(pri))
    return (idx, len(rel), rel)


def build_plan(root: Path, cfg: dict, store: Store) -> dict:
    canon = cfg["canonRoot"]
    rows = store.db.execute("SELECT rel, sha256, category FROM docs WHERE kind='office' OR kind='image'").fetchall()
    office = {r: (s, category_of(r, cfg)) for r, s, c in rows if Path(r).suffix.lower() in cfg["ingestExts"]}
    images = {r: s for r, s, c in rows if Path(r).suffix.lower() in cfg["imageExts"]}
    dirty = git_dirty(root)
    plan = {"createdAt": now_iso(), "ingest": [], "dup": [], "kept": [], "dirty": []}

    groups: dict[str, list[str]] = {}
    for r, (s, _) in office.items():
        groups.setdefault(s, []).append(r)
    for r, s in images.items():
        if (root / r).exists() and (root / r).stat().st_size > 1024:
            groups.setdefault(s, []).append(r)

    candidates: dict[str, dict] = {}
    for sha, rels in groups.items():
        rels = sorted(rels, key=lambda x: keep_rank(x, cfg))
        keep = rels[0]
        dirs = {Path(x).parent.as_posix() for x in rels}
        if len(rels) > 1 and len(dirs) > 1:
            for r in rels[1:]:
                candidates[r] = {"op": "dup", "src": r, "dst": f"_archive/dup/{r}", "sha256": sha, "dupOf": keep}
        if keep in office and not under(keep, canon):
            cat = office[keep][1] or cfg["uncategorized"]
            candidates[keep] = {"op": "ingest", "src": keep, "dst": f"{canon}/{cat}/{Path(keep).name}", "sha256": sha,
                                "category": cat}

    refs = referenced_names(root, cfg, {Path(r).name for r in candidates})
    taken: set[str] = set()
    for r, mv in sorted(candidates.items()):
        name = Path(r).name
        if is_protected(r, cfg):
            plan["kept"].append({**mv, "reason": "thư mục protect"})
            continue
        if name in refs:
            plan["kept"].append({**mv, "reason": f"đang được tham chiếu: {refs[name]}"})
            continue
        if r in dirty:
            plan["dirty"].append({**mv, "reason": "có thay đổi chưa commit"})
            continue
        if mv["op"] == "ingest":
            dst = mv["dst"]
            n = 2
            while dst in taken or (root / dst).exists():
                stem, ext = os.path.splitext(mv["dst"])
                dst = f"{stem} ({n}){ext}"
                n += 1
            mv["dst"] = dst
            taken.add(dst)
        plan[mv["op"]].append(mv)

    (store.rag / "archive-plan.json").write_text(json.dumps(plan, ensure_ascii=False, indent=2), encoding="utf-8")
    lines = [f"# Archive / ingest plan — {plan['createdAt']}", "",
             f"Chuẩn hoá: PDF/office gom về `{canon}/<nhóm>/` (nguồn chính). Bản trùng → `_archive/dup/`.",
             "Chạy `python tools/rag-index/rag_index.py apply` (hoặc `apply-archive.cmd`) sau khi user confirm.", ""]
    for key, title in (("ingest", "Gom về docs/tai-lieu"), ("dup", "Trùng → _archive/dup"),
                       ("kept", "Giữ lại (protect / đang dùng)"), ("dirty", "Bỏ qua (chưa commit)")):
        lines += [f"## {title} ({len(plan[key])})", "", "| Nguồn | Đích | Ghi chú |", "|---|---|---|"]
        for mv in plan[key]:
            note = mv.get("reason") or mv.get("dupOf", "") and f"trùng với `{mv.get('dupOf')}`" or mv.get("category", "")
            lines.append(f"| `{mv['src']}` | `{mv['dst']}` | {note} |")
        lines.append("")
    (store.rag / "archive-plan.md").write_text("\n".join(lines), encoding="utf-8")
    return plan


# ---------------------------------------------------------------- report

def write_report(root: Path, cfg: dict, store: Store, plan: dict | None = None) -> str:
    rows = store.db.execute(
        "SELECT rel, category, status, quality, pages, chars FROM docs WHERE kind='office' ORDER BY category, rel").fetchall()
    total = store.db.execute("SELECT kind, COUNT(*) FROM docs GROUP BY kind").fetchall()
    imgs = store.db.execute("SELECT status, COUNT(*) FROM docs WHERE kind='image' GROUP BY status").fetchall()
    plan = plan or json.loads((store.rag / "archive-plan.json").read_text(encoding="utf-8"))
    dst = {mv["src"]: mv["dst"] for mv in plan["ingest"]}
    dup = {mv["src"]: mv["dupOf"] for mv in plan["dup"]}
    qlabel = {"ok": "OK", "loi-font": "Lỗi font / OCR kém", "scan-ocr": "PDF scan — cần OCR", "it-chu": "Ít chữ",
              "khong-doc": "Không đọc được"}
    qcount: dict[str, int] = {}
    for r in rows:
        qcount[r[3] or "khong-doc"] = qcount.get(r[3] or "khong-doc", 0) + 1
    out = [f"# Báo cáo nạp dữ liệu RAG — {now_iso()}", "",
           "## Tổng", "", "| Loại | Số file |", "|---|---|"]
    out += [f"| {k} | {n} |" for k, n in total]
    out += ["", "## Chất lượng chữ PDF/office", "", "| Chất lượng | Số file |", "|---|---|"]
    out += [f"| {qlabel.get(k, k)} | {n} |" for k, n in sorted(qcount.items())]
    out += ["", f"Ảnh: " + " · ".join(f"{s or '—'} {n}" for s, n in imgs), "",
            "## Từng tài liệu", "", "| Tài liệu | Nhóm | Trang | Ký tự | Chất lượng | Chuẩn hoá |", "|---|---|---|---|---|---|"]
    for rel, cat, status, q, pages, chars in rows:
        cat = category_of(rel, cfg)
        if rel in dup:
            norm = f"trùng → _archive (giữ `{dup[rel]}`)"
        elif rel in dst:
            norm = f"→ `{dst[rel]}`"
        elif under(rel, cfg["canonRoot"]):
            norm = "đã chuẩn"
        else:
            norm = "giữ chỗ cũ"
        out.append(f"| `{rel}` | {cat} | {pages or ''} | {chars} | {qlabel.get(q, q)} | {norm} |")
    text = "\n".join(out) + "\n"
    (store.rag / "load-report.md").write_text(text, encoding="utf-8")
    return text


def cmd_report(root: Path, cfg: dict, args) -> int:
    store = Store(root)
    text = write_report(root, cfg, store)
    if args.full:
        print(text)
    else:
        print("\n".join(text.splitlines()[:40]))
        print("… đầy đủ: docs/context/_rag/load-report.md")
    return 0


# ---------------------------------------------------------------- apply / undo

def cmd_apply(root: Path, cfg: dict, args) -> int:
    store = Store(root)
    plan_path = store.rag / "archive-plan.json"
    if not plan_path.exists():
        print("Chưa có plan. Chạy index trước.")
        return 1
    plan = json.loads(plan_path.read_text(encoding="utf-8"))
    moves = plan["ingest"] + plan["dup"]
    print(f"Plan {plan['createdAt']}: ingest {len(plan['ingest'])} · dup {len(plan['dup'])}")
    if not args.yes:
        if input("Di chuyển theo plan? [y/N] ").strip().lower() != "y":
            print("Bỏ qua.")
            return 0
    dirty = git_dirty(root)
    log = []
    for mv in moves:
        src, dst = root / mv["src"], root / mv["dst"]
        if not src.exists() or dst.exists() or mv["src"] in dirty or sha256_of(src) != mv["sha256"]:
            print(f"skip {mv['src']}")
            continue
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.move(str(src), str(dst))
        log.append({"src": mv["src"], "dst": mv["dst"], "sha256": mv["sha256"], "op": mv["op"]})
        entry = store.files.pop(mv["src"], None)
        if entry is not None:
            entry["movedFrom"] = mv["src"]
            if mv["op"] == "dup":
                entry["dupOf"] = mv.get("dupOf")
                entry["movedTo"] = mv["dst"]
                entry["status"] = "dup"
            else:
                entry["status"] = "canon"
            store.files[mv["dst"]] = entry
    if not log:
        print("moved 0 — không ghi log (plan đã chạy rồi?). Chạy lại index.")
        return 0
    ts = dt.datetime.now(dt.timezone.utc).strftime("%Y%m%dT%H%M%S%fZ")
    log_path = store.rag / f"moves-log-{ts}.json"
    n = 2
    while log_path.exists():  # không bao giờ ghi đè log cũ
        log_path = store.rag / f"moves-log-{ts}-{n}.json"
        n += 1
    log_path.write_text(json.dumps(log, ensure_ascii=False, indent=2), encoding="utf-8")
    store.save()
    print(f"moved {len(log)} · log {log_path.relative_to(root).as_posix()}")
    print(f"undo: python tools/rag-index/rag_index.py undo {log_path.relative_to(root).as_posix()}")
    print("Tiếp: chạy lại index. Commit tay: git add -A docs archive_raw ref-repo ky-hop-bo data-import")
    return 0


def cmd_undo(root: Path, cfg: dict, args) -> int:
    store = Store(root)
    log = json.loads((root / args.log).read_text(encoding="utf-8"))
    n = 0
    for mv in reversed(log):
        src, dst = root / mv["dst"], root / mv["src"]
        if src.exists() and not dst.exists():
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.move(str(src), str(dst))
            entry = store.files.pop(mv["dst"], None)
            if entry is not None:
                for key in ("movedFrom", "movedTo", "dupOf"):
                    entry.pop(key, None)
                entry.pop("status", None)
                store.files[mv["src"]] = entry
            n += 1
    store.save()
    print(f"restored {n}. Chạy lại index.")
    return 0


# ---------------------------------------------------------------- query

def fts_query(q: str) -> str:
    words = re.findall(r"\w+", fold(q))
    return " ".join(f'"{w}"' for w in words) or '""'


def cmd_search(root: Path, cfg: dict, args) -> int:
    store = Store(root)
    sql = ("SELECT d.rel, d.feature, d.category, d.raw_path, d.quality, "
           "snippet(docs_fts, 2, '[', ']', ' … ', 40) FROM docs_fts JOIN docs d ON d.rel = docs_fts.rel "
           "WHERE docs_fts MATCH ?")
    params: list = [fts_query(args.q)]
    if args.feature:
        sql += " AND d.feature = ?"
        params.append(args.feature)
    if args.pdf_first:
        sql += " ORDER BY (d.kind != 'office'), bm25(docs_fts) LIMIT ?"
    else:
        sql += " ORDER BY bm25(docs_fts) LIMIT ?"
    params.append(args.limit)
    hits = store.db.execute(sql, params).fetchall()
    if args.json:
        print(json.dumps([dict(zip(["rel", "feature", "category", "rawPath", "quality", "snippet"], h)) for h in hits],
                         ensure_ascii=False, indent=2))
        return 0
    for rel, feat, cat, raw, q, snip in hits:
        tag = " · ".join(x for x in (feat, cat, q) if x)
        print(f"- {rel}" + (f"  [{tag}]" if tag else ""))
        if raw:
            print(f"  raw: {raw}")
        print(f"  {re.sub(r'\s+', ' ', snip)[:300]}")
    if not hits:
        print("Không có hit. Thử từ khoá khác hoặc chạy lại index.")
    return 0


def all_features(root: Path) -> list[str]:
    names = set()
    specs = root / "specs"
    if specs.exists():
        names |= {d.name for d in specs.iterdir() if d.is_dir()}
    feats = root / "docs" / "context" / "features"
    if feats.exists():
        names |= {f.stem for f in feats.glob("*.md")}
    return sorted(names)


def cmd_features(root: Path, cfg: dict, args) -> int:
    for f in all_features(root):
        print(f)
    return 0


def cmd_feature(root: Path, cfg: dict, args) -> int:
    store = Store(root)
    rows = store.db.execute("SELECT rel, kind FROM docs WHERE feature=? ORDER BY rel", (args.name,)).fetchall()
    print(f"# {args.name} — {len(rows)} file")
    for rel, k in rows[:60]:
        print(f"- {rel} ({k})")
    seed = ""
    for cand in (root / "specs" / args.name / "po" / "requirement.md", root / "docs" / "context" / "features" / f"{args.name}.md"):
        if cand.exists():
            heads = re.findall(r"^#+\s*(.+)$", cand.read_text(encoding="utf-8", errors="ignore"), flags=re.M)
            seed = " ".join(heads[:3])
            break
    if seed:
        words = [w for w in re.findall(r"\w+", fold(seed)) if len(w) > 2][:8]
        q = " OR ".join(f'"{w}"' for w in words)
        hits = store.db.execute(
            "SELECT d.rel, d.raw_path FROM docs_fts JOIN docs d ON d.rel=docs_fts.rel WHERE docs_fts MATCH ? "
            "AND d.kind='office' ORDER BY bm25(docs_fts) LIMIT 10", (q,)).fetchall()
        print("\n## Tài liệu nguồn liên quan (PDF/office)")
        for rel, raw in hits:
            print(f"- {rel}" + (f"  raw: {raw}" if raw else ""))
    return 0


def cmd_pending_images(root: Path, cfg: dict, args) -> int:
    store = Store(root)
    sql = "SELECT rel FROM docs WHERE kind='image' AND status='pending'"
    params: tuple = ()
    if args.feature:
        sql += " AND feature=?"
        params = (args.feature,)
    rows = store.db.execute(sql + " ORDER BY rel LIMIT 200", params).fetchall()
    for (rel,) in rows:
        print(rel)
    return 0


def cmd_describe(root: Path, cfg: dict, args) -> int:
    store = Store(root)
    text = Path(args.file).read_text(encoding="utf-8") if args.file else (args.text or "")
    rel = args.path.replace("\\", "/")
    store.desc[rel] = text.strip()
    p = root / rel
    if p.exists():
        st = p.stat()
        store.upsert(rel, {"kind": "image", "feature": feature_of(rel), "category": "", "sha256": sha256_of(p),
                           "size": st.st_size, "mtime": st.st_mtime, "status": "described"}, Path(rel).stem, text)
    store.save()
    print(f"described {rel}")
    return 0


# ---------------------------------------------------------------- main

def main(argv=None) -> int:
    ap = argparse.ArgumentParser(prog="rag_index")
    ap.add_argument("--root", default=".")
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("index")
    r = sub.add_parser("report")
    r.add_argument("--full", action="store_true")
    a = sub.add_parser("apply")
    a.add_argument("--yes", action="store_true")
    u = sub.add_parser("undo")
    u.add_argument("log")
    s = sub.add_parser("search")
    s.add_argument("q")
    s.add_argument("--feature")
    s.add_argument("--limit", type=int, default=10)
    s.add_argument("--json", action="store_true")
    s.add_argument("--pdf-first", action="store_true", help="xếp PDF/office (nguồn chính) lên trước md")
    sub.add_parser("features")
    f = sub.add_parser("feature")
    f.add_argument("name")
    pi = sub.add_parser("pending-images")
    pi.add_argument("--feature")
    d = sub.add_parser("describe")
    d.add_argument("path")
    d.add_argument("text", nargs="?")
    d.add_argument("--file")
    args = ap.parse_args(argv)
    root = Path(args.root).resolve()
    cfg = load_config(root)
    handlers = {"index": cmd_index, "report": cmd_report, "apply": cmd_apply, "undo": cmd_undo,
                "search": cmd_search, "features": cmd_features, "feature": cmd_feature,
                "pending-images": cmd_pending_images, "describe": cmd_describe}
    return handlers[args.cmd](root, cfg, args)


if __name__ == "__main__":
    sys.exit(main())
