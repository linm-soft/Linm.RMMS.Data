# RAG index tài liệu RMMS — Python 1 click

**Ngày:** 2026-11-24 · **Repo:** `Linm.RMMS.Data` · **Trạng thái:** design (chờ duyệt)

## 1. Mục đích

Kho `Linm.RMMS.Data` có ~70k file. Khi Claude làm một tính năng (trước mắt: các màn hình còn thiếu của web mobile Cục `/m/cuc` trong `MFE-Source/Linm.Web.RMMS.Mobile`), nó cần tìm đúng tài liệu nghiệp vụ / spec tương ứng mà **không** duyệt lại cả cây thư mục.

Cần một công cụ Python chạy 1 click:

1. Index chữ của tài liệu → Claude tra bằng một lệnh search, theo từ khóa hoặc theo tính năng.
2. Dọn kho: file **trùng nội dung ở các thư mục khác nhau** → `_archive/`.
3. Tài liệu gốc / ảnh **đã đọc, đã có nội dung trong index** → `archive_raw/`.

Sau dự án này mới làm dự án B: rà các thẻ "coming soon" của `/cuc` (`WebRmmsActivity/HubCards.tsx`, `WebRmmsActivity/lookupStatic.ts`, `WebRmmsCucPublic/lookupStatic.ts`) và đối chiếu với tài liệu qua index này.

## 2. Hiện trạng

| Thứ | Trạng thái |
|-----|-----------|
| `D:/AI-QLBD/local-script/docs-rag-pack.mjs` | Node, ghi `docs/context/_rag/` (`manifest.json` schema `docs-rag-pack-v1`, `parts.json`, `by-date.json`, `files/*.txt`). Skip khi mtime+size khớp. Extract docx/pdf qua `python -c` (python-docx / pypdf). |
| Skill `/build-rag-data-context` | Mô tả luồng trên; `example/paths.md` trỏ vào script Node. |
| `archive_raw/` | ~65 docx/pdf đã chuyển ra từ `docs/` — cấu trúc `archive_raw/<path dưới docs>`. Manifest đã có entry key `archive_raw/...` với `status: archived`. |
| `docs/` | 2.4k file, chỉ còn **1** file office; 566 ảnh. |
| `specs/` | 11k file (270 thư mục tính năng), ~3k ảnh (phần lớn screenshot QA nhúng trong md). |
| `.gitignore` | Bỏ `_archive/`, `local-script/`, `data/` ảnh/nhãn. |
| Python | 3.12; có `docx`, `pypdf`, `fitz` (PyMuPDF); **không** có `python-pptx`, `pywin32`. |

## 3. Mục tiêu / Không làm / Thất bại nếu

**Mục tiêu**
- Bấm đúp 1 file → index cập nhật (chỉ đọc file mới/đổi), in tóm tắt.
- Claude tra được: `search "<từ khóa>"` và `feature <tên-thư-mục-spec>` → danh sách file + đoạn trích + đường dẫn raw.
- Phát hiện file trùng, dọn sang `_archive/`; chuyển tài liệu/ảnh đã index sang `archive_raw/`.
- Giữ tương thích định dạng `_rag/` hiện có để skill cũ không gãy.

**Không làm**
- Không đụng `data/` (dữ liệu train) và mọi `.xls` / `.xlsx` / `.csv` — không index, không di chuyển.
- Không tìm theo nghĩa (embedding), không gọi API LLM trong script.
- Không tự "hiểu" ảnh — mô tả ảnh do Claude viết rồi nạp vào bằng lệnh.
- Không làm phần rà màn hình thiếu (dự án B).

**Thất bại nếu (dù chạy được)**
- Di chuyển làm gãy ảnh/link đang được `.md`/`.html` nhúng (HDSD, user-doc, QA screens).
- Di chuyển mà không khôi phục được.
- Mất file: bản "trùng" bị chuyển đi nhưng nội dung khác.
- Claude vẫn phải mở cây nguồn vì index thiếu / không tin được.

## 4. Các cách đã cân nhắc

| Cách | Đánh đổi | Chọn |
|------|----------|------|
| **1. Python + SQLite FTS5 (từ khóa)** | Nhẹ, offline, stdlib; tìm theo từ, không theo nghĩa | ✅ user chọn |
| 2. Như 1 + embedding | Tìm theo nghĩa; tải model vài trăm MB, index chậm; lợi ít với tài liệu nhiều thuật ngữ cố định | ✗ |
| 3. Giữ Node + thêm `.cmd` + dedupe | Ít việc; nhưng user muốn Python, và không có lệnh search cho Claude | ✗ |

## 5. Thiết kế

### 5.1 Vị trí & cách chạy

```
Linm.RMMS.Data/
├── index-docs.cmd               ← bấm đúp: index + lập kế hoạch dọn (không di chuyển)
├── apply-archive.cmd            ← bấm đúp: thực hiện kế hoạch dọn đã lập (hỏi y/N)
└── tools/rag-index/
    ├── rag_index.py             ← CLI
    ├── README.md                ← cách dùng cho người + Claude
    └── (module phụ tùy builder)
```

`tools/` được git theo dõi (`local-script/` bị ignore nên không đặt ở đó). Các `.cmd` chạy `python tools/rag-index/rag_index.py ...` với cwd = repo root, `pause` ở cuối để cửa sổ không tắt.

Lệnh CLI:

| Lệnh | Việc |
|------|------|
| `index` | Quét + extract + cập nhật FTS + `manifest/parts/by-date` + lập `archive-plan.md`/`.json`. Không di chuyển gì. |
| `apply [--yes]` | Thực hiện `archive-plan.json` mới nhất; ghi `moves-log-<ts>.json`. |
| `undo <moves-log>` | Chuyển ngược theo log. |
| `search "<q>" [--feature f] [--limit n]` | Top kết quả: rel path, tính năng, đoạn trích, rawPath. |
| `feature <name>` | Mọi file thuộc tính năng (theo path) + top hit liên quan từ `docs/`. |
| `features` | Liệt kê tính năng đã biết. |
| `describe <path> "<text>"` / `describe <path> --file <md>` | Nạp mô tả ảnh (Claude viết) vào index. |
| `pending-images [--feature f]` | Ảnh chưa có mô tả. |

Output search dạng text gọn, dễ cho Claude đọc (một dòng tiêu đề + đoạn trích ≤ ~300 ký tự / hit). Có `--json` cho máy.

### 5.2 Phạm vi quét

- **Gồm:** `docs/`, `specs/`, `archive_raw/` (đọc để index; `archive_raw` không bị di chuyển tiếp).
- **Bỏ:** `data/`, `_archive/`, `.git`, `node_modules`, `docs/context/_rag/`, `docs/context/_raw/`, `docs/superpowers/`, file `~$*`, đuôi `.xls/.xlsx/.csv`.
- Các thư mục gốc khác (`ref-repo`, `local-script`, `tools`, `bao-gia`, …) ngoài phạm vi.

### 5.3 Extract chữ

| Đuôi | Cách |
|------|------|
| `.md .txt .json .yaml .yml .html` | Đọc UTF-8 (html: bỏ thẻ) |
| `.docx` | python-docx (đoạn + bảng) |
| `.pdf` | PyMuPDF (`fitz`), fallback pypdf |
| `.pptx` | stdlib `zipfile` đọc `ppt/slides/*.xml`, lấy `<a:t>` |
| `.doc` (cũ, vài file) | Word COM qua PowerShell nếu có Word; không thì `extract: unavailable` |
| ảnh `.png .jpg .jpeg .webp` | Không extract; chỉ metadata + mô tả do `describe` nạp |

Raw text ghi `docs/context/_rag/files/` theo quy ước tên + header của script Node hiện tại (giữ nguyên để tương thích). Chỉ ghi raw cho file office/pdf/pptx/doc (md/txt đã là chữ — chỉ đưa vào FTS, không nhân bản).

Gate tăng dần: mtime + size khớp manifest → không đọc lại. Lần đầu tính `sha256` cho mọi file trong phạm vi (cần cho dedupe).

### 5.4 Index & tính năng

- `docs/context/_rag/index.sqlite`: bảng `docs(rel, feature, kind, sha256, raw_path, status, ...)` + bảng FTS5 `docs_fts(title, body)` với tokenizer `unicode61 remove_diacritics 2` để gõ không dấu vẫn ra ("nhat ky tuan duong" ≈ "nhật ký tuần đường"). Ảnh: body = mô tả (nếu có) + tên file + alt text từ md đang nhúng ảnh.
- File sqlite tái tạo được → thêm vào `.gitignore`. `manifest/parts/by-date.json` + `files/*.txt` vẫn commit như hiện nay.
- **Tính năng** = tên thư mục cấp 1 trong `specs/` (vd `web-rmms-mobile-a`, `csdl-cuc-2026`) và `docs/context/features/*.md`. File dưới `specs/<f>/**` gắn `feature=f`. File trong `docs/` / `archive_raw/` không gắn cứng; lệnh `feature` trả thêm top hit FTS dùng tiêu đề + heading của `specs/<f>/po/requirement.md` (nếu có) làm truy vấn.
- `manifest.json` giữ schema `docs-rag-pack-v1` + trường mới (`kind`, `feature`, `dupOf`, `movedTo`, `describedAt`); bỏ qua trường lạ khi đọc → script Node cũ vẫn đọc được.
- **Độ phủ JSON:** `manifest/parts/by-date.json` (đang commit, ~1.3k entry) chỉ chứa **đúng tập con như script Node** (office/pdf + md define: STATUS, requirement, design, `docs/context/**`, `docs/plan/**`, ảnh layout) **cộng** mọi file bị di chuyển (để giữ dấu vết). Toàn bộ ~14k file còn lại chỉ nằm trong `index.sqlite`. Tránh JSON commit phình ×10 và đổi mỗi lần chạy.
- **Tên tính năng:** `features` = hợp tên thư mục `specs/*` và tên file `docs/context/features/*.md` (bỏ `.md`). Trùng tên = cùng một tính năng (gộp). Không có bảng map tay; tên lệch chỉ hiện như 2 tính năng riêng.

### 5.5 Dọn: file trùng → `_archive/`

- Nhóm theo `sha256`. Chỉ áp cho **office/pdf/pptx/doc và ảnh** có kích thước > 1 KB. **Không** dedupe `.md/.txt/.json/.yaml/.html` (template STATUS/requirement giống nhau giữa các spec là hợp lệ, chuyển đi sẽ phá cấu trúc spec).
- Chỉ tính là "trùng" khi các bản nằm ở **thư mục khác nhau**.
- Bản giữ lại: ưu tiên `docs/` > `specs/` > `archive_raw/`; cùng nhóm → đường dẫn ngắn nhất; hòa → mtime cũ nhất.
- Bản bị chuyển → `_archive/dup/<rel path gốc>`; manifest ghi `dupOf=<bản giữ>`, `movedTo`.
- Bản bị nhúng bởi md/html (xem 5.7) → không chuyển; ghi vào plan mục "trùng nhưng đang được dùng".

### 5.6 Đã đọc → `archive_raw/`

- **Office/pdf/pptx/doc** dưới `docs/` hoặc `specs/` có `extract: text` (raw đã ghi) → chuyển. `docs/X` → `archive_raw/X` (đúng quy ước hiện có); `specs/X` → `archive_raw/_specs/X`.
- **Ảnh**: chỉ chuyển khi đã có mô tả (`describe`) **và** không bị md/html nào nhúng.
- File `extract: unavailable` / `pending` → giữ nguyên, liệt kê trong plan.
- Manifest: key đổi sang path mới, `status: archived`, giữ `rawPath` (như các entry `archive_raw/...` hiện có).

### 5.7 Bảo vệ link

Ba lớp, file dính bất kỳ lớp nào → không bao giờ vào plan di chuyển:

1. **Thư mục không bao giờ di chuyển** (danh sách trong `tools/rag-index/config.json`, sửa được): `docs/img/**` (gồm `docs/img/layout` — ảnh define), `docs/hdsd/**`, `docs/user-doc/**`, `docs/guide/**`, `docs/gov-icon/**`, `specs/**/qa/**`, `specs/**/ui/**`.
2. **Tham chiếu trong Data repo:** quét `.md .html .json .js .mjs .ts .css .yaml` dưới cả `Linm.RMMS.Data` (trừ `data/`, `_archive/`, `.git`, `node_modules`) — gồm cả `local-script/` — lấy `![](..)`, `[](..)`, `src=`/`href=`, và mọi chuỗi trông như path có đuôi file trong phạm vi (tương đối hoặc tuyệt đối `D:/AI-QLBD/Linm.RMMS.Data/...`, decode `%20`, so khớp không phân biệt `\`/`/`). Bắt dư (khớp theo tên file) chấp nhận được — thà không chuyển còn hơn gãy.
3. ~~Tham chiếu từ repo khác~~ — **bỏ (user chốt 2026-11-25):** chỉ quét trong `Linm.RMMS.Data`; `refRepos` trong `config.json` để trống.

Sau `apply`, ghi `movedTo` để search vẫn trả về path mới.

### 5.8 An toàn

- `index` không bao giờ di chuyển; chỉ ghi `docs/context/_rag/archive-plan.md` (người đọc: số lượng + danh sách theo nhóm) và `archive-plan.json`.
- `apply` đọc plan, kiểm lại sha256 + tồn tại từng file trước khi chuyển (file đổi sau khi lập plan → bỏ qua), hỏi `y/N` trừ khi `--yes`, dùng move (không copy+xóa), không ghi đè file đích đã tồn tại.
- Mỗi lần `apply` → `docs/context/_rag/moves-log-<UTC ts>.json` (src, dst, sha256). `undo` dùng log đó.
- Lưu ý: `_archive/` bị gitignore → bản trùng chuyển vào đó hiện trong git là "deleted"; khôi phục bằng `undo` hoặc copy tay từ `_archive/`.
- **Git:** `apply` **không** tự commit. Cây làm việc được phép bẩn (hiện đang có ~65 rename staged), nhưng `apply` bỏ qua — và báo — mọi file trong plan đang có thay đổi chưa commit (`git status --porcelain` theo path). Cuối `apply` in gợi ý lệnh `git add -A archive_raw docs specs` để user tự commit.

### 5.9 Claude dùng index thế nào

- `tools/rag-index/README.md`: lệnh search/feature/describe, quy ước "search trước, chỉ mở rawPath khi cần, không duyệt cây nguồn".
- Rules repo: cập nhật `common/skill/build-rag-data-context/example/paths.md` (lệnh Python thay Node; lệnh search) và Step 3 của skill trỏ sang `rag_index.py search|feature`. **Task cuối, riêng repo, riêng commit** — chỉ làm sau khi tool chạy ổn trên kho thật; theo quy trình rules repo (`review-skill` trước khi Write, Sync Set nếu cần).
- `docs-rag-pack.mjs`: thêm dòng đầu file "deprecated → tools/rag-index"; không xóa.

## 6. Phần để builder quyết

- Cấu trúc module trong `tools/rag-index/`, cách parse html, giới hạn đoạn trích, xếp hạng FTS (bm25 mặc định là được).
- Cách gọi Word COM cho `.doc` (hoặc bỏ qua nếu phức tạp — chỉ 3 file).
- Định dạng chi tiết `archive-plan.md`.
- Test: tối thiểu cho dedupe chọn bản giữ, bảo vệ link, gate mtime+size, undo — chạy trên thư mục tạm, không chạy trên kho thật.

## 7. Quyết định Claude tự đặt (user kiểm tra)

1. Tách 2 file bấm: `index-docs.cmd` (an toàn) và `apply-archive.cmd` (di chuyển).
2. Không dedupe md/txt/json/html; chỉ office/pdf/ảnh > 1 KB.
3. Ưu tiên giữ: `docs/` > `specs/` > `archive_raw/`, rồi path ngắn nhất.
4. File đang bị md/html nhúng không bao giờ bị chuyển.
5. `specs/X` → `archive_raw/_specs/X`.
6. Tìm không dấu (remove_diacritics) bật mặc định.
7. `index.sqlite` gitignore; json + raw txt vẫn commit.
8. JSON commit giữ tập con như script Node; toàn bộ còn lại chỉ trong SQLite.
9. Bảo vệ link 3 lớp: thư mục cấm di chuyển (`docs/img`, `hdsd`, `user-doc`, `guide`, `gov-icon`, `specs/**/qa`, `specs/**/ui`) + quét tham chiếu toàn Data repo (cả json/js/script) + quét `MFE-Source`, `Linm.RMMS.Page.Index`.
10. `apply` không tự commit; bỏ qua file đang có thay đổi chưa commit.
11. Cập nhật skill rules repo là task cuối, commit riêng.
12. Tên tính năng: thư mục `specs` và `docs/context/features` cùng tên thì gộp, không có bảng map tay.
