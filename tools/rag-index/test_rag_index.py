"""Test trên thư mục tạm — không chạy trên kho thật.  python -m unittest tools/rag-index/test_rag_index.py"""
import io
import json
import shutil
import sys
import tempfile
import unittest
from contextlib import redirect_stdout
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import rag_index as ri  # noqa: E402

CFG = json.loads((Path(__file__).resolve().parent / "config.json").read_text(encoding="utf-8"))
CFG["refRepos"] = []


def make_docx(path: Path, text: str):
    import docx
    path.parent.mkdir(parents=True, exist_ok=True)
    d = docx.Document()
    d.add_paragraph(text)
    d.save(str(path))


class RagIndexTest(unittest.TestCase):
    def setUp(self):
        self.root = Path(tempfile.mkdtemp())
        (self.root / "tools" / "rag-index").mkdir(parents=True)
        (self.root / "tools" / "rag-index" / "config.json").write_text(json.dumps(CFG), encoding="utf-8")
        make_docx(self.root / "archive_raw" / "Thông tư 41 tuần đường.docx", "Nhật ký tuần đường ghi ý kiến xử lý của lãnh đạo")
        (self.root / "local-script" / "x").mkdir(parents=True)
        shutil.copy(self.root / "archive_raw" / "Thông tư 41 tuần đường.docx",
                    self.root / "local-script" / "x" / "Thông tư 41 tuần đường.docx")
        make_docx(self.root / "ref-repo" / "Mẫu sổ sách BDTX.docx", "Sổ trực bảo đảm giao thông và xử lý sự cố")
        (self.root / "docs").mkdir(exist_ok=True)
        (self.root / "docs" / "readme.md").write_text("Mẫu sổ sách BDTX.docx dùng cho demo", encoding="utf-8")

    def tearDown(self):
        shutil.rmtree(self.root, ignore_errors=True)

    def run_cmd(self, *argv):
        buf = io.StringIO()
        with redirect_stdout(buf):
            ri.main(["--root", str(self.root), *argv])
        return buf.getvalue()

    def plan(self):
        return json.loads((self.root / "docs/context/_rag/archive-plan.json").read_text(encoding="utf-8"))

    def test_dedupe_keep_and_category(self):
        self.run_cmd("index")
        p = self.plan()
        dups = {m["src"] for m in p["dup"]}
        self.assertIn("local-script/x/Thông tư 41 tuần đường.docx", dups)
        ing = {m["src"]: m["dst"] for m in p["ingest"]}
        self.assertEqual(ing["archive_raw/Thông tư 41 tuần đường.docx"],
                         "docs/tai-lieu/01-van-ban-phap-ly/Thông tư 41 tuần đường.docx")

    def test_referenced_file_is_kept(self):
        self.run_cmd("index")
        kept = {m["src"] for m in self.plan()["kept"]}
        self.assertIn("ref-repo/Mẫu sổ sách BDTX.docx", kept)

    def test_gate_no_reextract(self):
        self.run_cmd("index")
        out = self.run_cmd("index")
        self.assertIn("changed 0", out)

    def test_search_without_diacritics(self):
        self.run_cmd("index")
        out = self.run_cmd("search", "truc bao dam giao thong")
        self.assertIn("Mẫu sổ sách BDTX.docx", out)
        out = self.run_cmd("search", "y kien xu ly lanh dao")
        self.assertIn("Thông tư 41", out)

    def test_apply_and_undo(self):
        self.run_cmd("index")
        self.run_cmd("apply", "--yes")
        dst = self.root / "docs/tai-lieu/01-van-ban-phap-ly/Thông tư 41 tuần đường.docx"
        self.assertTrue(dst.exists())
        self.assertTrue((self.root / "_archive/dup/local-script/x/Thông tư 41 tuần đường.docx").exists())
        log = sorted((self.root / "docs/context/_rag").glob("moves-log-*.json"))[-1]
        self.run_cmd("undo", log.relative_to(self.root).as_posix())
        self.assertFalse(dst.exists())
        self.assertTrue((self.root / "archive_raw/Thông tư 41 tuần đường.docx").exists())

    def test_ky_hop_bo_protected_and_feature(self):
        rel = "ky-hop-bo/2026-11-06-trao-doi-rmms/tinh-nang/04-patrol/Thông tư 41.docx"
        self.assertTrue(ri.is_protected(rel, CFG))
        self.assertEqual(ri.feature_of(rel), "patrol")
        self.assertEqual(ri.feature_of("ky-hop-bo/2026-11-19-trao-doi-rmms/tinh-nang/pctt/a.pdf"), "pctt")
        self.assertEqual(ri.feature_of("ky-hop-bo/2026-11-19-trao-doi-rmms/dau-vao/a.pdf"), "")
        self.assertEqual(ri.feature_of("docs/tinh-nang/03c-camera-connect/camera.md"), "camera-connect")
        self.assertEqual(ri.feature_of("docs/tinh-nang/fpt-app.jpg"), "")


if __name__ == "__main__":
    unittest.main()
