# rag-index — tra tài liệu RMMS

PDF/office là nguồn chính, gom về `docs/tai-lieu/<nhóm>/`. Index: SQLite FTS5 ở `docs/context/_rag/index.sqlite` (tái tạo được, không commit).

## Bấm 1 lần

| File | Việc |
|------|------|
| `index-docs.cmd` | Quét, đọc chữ, lập plan chuẩn hoá, in báo cáo nạp. **Không** di chuyển file. |
| `apply-archive.cmd` | Thực hiện plan (hỏi y/N), rồi index lại. Có `moves-log` để `undo`. |

## Lệnh (chạy từ repo root)

```text
python -W ignore tools/rag-index/rag_index.py index
python -W ignore tools/rag-index/rag_index.py report [--full]
python -W ignore tools/rag-index/rag_index.py search "so truc bao dam giao thong" --pdf-first
python -W ignore tools/rag-index/rag_index.py feature web-rmms-mobile-a
python -W ignore tools/rag-index/rag_index.py apply [--yes]
python -W ignore tools/rag-index/rag_index.py undo docs/context/_rag/moves-log-<ts>.json
```

Gõ không dấu được, kể cả `đ` → `d`.

## Cho Claude

1. Search trước, chỉ mở `rawPath` khi cần. Không duyệt cây `docs/` / `specs/` khi index có hit.
2. Hit có chất lượng `loi-font` / `scan-ocr` → nói rõ chữ có thể sai, không trích như chắc chắn.
3. Không tự `apply`: show báo cáo + plan cho user, chờ đồng ý.

## Luật

- Nhóm tài liệu, thư mục quét, thư mục cấm di chuyển: `config.json`.
- Không đụng `data/`, `.xls/.xlsx/.csv`.
- File đang được tham chiếu trong Data repo (chỉ quét `Linm.RMMS.Data`, `refRepos` trong `config.json` để trống) hoặc có thay đổi chưa commit → không di chuyển.
- Bản trùng → `_archive/dup/<path gốc>` (không xoá).

Test: `python -m unittest tools/rag-index/test_rag_index.py`.
