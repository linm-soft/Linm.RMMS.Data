# SOURCE-TRACKING — tài liệu khách → feature (SSOT)

> **Đọc file này trước** mọi `@` / `Read` binary trong `Linm.RMMS.Data/docs`.  
> Mọi file còn trong `docs/` được index. File đã có raw UTF-8 nằm ở `archive_raw/` (cùng cấp `docs/`, giữ path tương đối). Cursor bỏ qua `archive_raw/`; chỉ đọc lại khi lệch hash hoặc user yêu cầu. Extract = `analyzed/` và `context/_rag/`. Pipeline feature = [`FEATURE-TRACKING.md`](../context/FEATURE-TRACKING.md).  
> **Cập nhật:** 2026-11-24 · gốc đã có raw → `archive_raw/` · prior 2026-09-18 SRC-ANCO-ITS

## Legend

| Status | Ý nghĩa | Agent |
|--------|---------|-------|
| `analyzed` | Đã extract UTF-8 — **cấm** đọc lại gốc trừ lệch hash / user `--force` | Dùng extract + context |
| `partial` | Có context/API map nhưng chưa extract hết file gốc | Đọc extract; gốc chỉ khi thiếu cột |
| `pending` | Chưa phân tích | Được `Read` gốc lần đầu → ghi extract |
| `skip` | Demo / archive / dump — không phải nguồn khách mới | Không index |

**Kind:** `customer` = khách gửi · `internal` = extract nội bộ · `dump` = gov import.

---

## Index — file khách (docs/)

| ID | File gốc | Kind | Status | Feature slug | Extract / context |
|----|----------|------|--------|--------------|-------------------|
| SRC-KCT-CV | `archive_raw/tinh-nang/Cung cấp thông tin phần mềm.doc` | customer | analyzed | `kcht-cong-trinh` | [Cung-cap-thong-tin-phan-mem.md](../tinh-nang/Cung-cap-thong-tin-phan-mem.md) · [kcht-cong-trinh.md](../context/features/kcht-cong-trinh.md) |
| SRC-KCT-GN03 | `docs/Hồ sơ xin ý kiến chuẩn hóa sổ sách/Sổ chi tiết theo dõi từng dự án và biểu tổng hợp báo cáo giải ngân (03 sheet).xlsx` | customer | analyzed | `kcht-cong-trinh` PH4+PH5 | [kcht-giai-ngan-03-sheet.md](analyzed/kcht-giai-ngan-03-sheet.md) · wave [kcht-wave-ph2-ph4.md](analyzed/kcht-wave-ph2-ph4.md) |
| SRC-CSDL-41 | `docs/Hồ sơ xin ý kiến chuẩn hóa sổ sách/4.1. In_Mẫu biểu_Cơ sở dữ liệu.xlsx` | customer | analyzed | `csdl-so-sach` · `pavement-section` | [11-CSDL-SO-SACH-DATABASE-API.md](../context/11-CSDL-SO-SACH-DATABASE-API.md) |
| SRC-CSDL-SO | `archive_raw/Hồ sơ xin ý kiến chuẩn hóa sổ sách/3. Mẫu sổ.docx` | customer | analyzed | `csdl-so-sach` · `patrol` | [11-CSDL…](../context/11-CSDL-SO-SACH-DATABASE-API.md) §3 |
| SRC-CSDL-BIA | `archive_raw/Hồ sơ xin ý kiến chuẩn hóa sổ sách/4. Bìa_Cơ sở dữ liệu.docx` | customer | pending | `csdl-so-sach` | — |
| SRC-HDSD | `archive_raw/tai-lieu/Hướng dẫn sử dụng phần mềm.docx` (copy `mobile-legacy/` · `_extract/`) | customer | partial | hub 18 phân hệ · `15-SCREEN-AI-MAP` | [15-SCREEN-AI-MAP.md](../context/15-SCREEN-AI-MAP.md) · features/* |
| SRC-GIAI-PHAP | `archive_raw/tai-lieu/RMMS_Giaiphap_tinhnang.docx` | customer | partial | backlog 18 PH | [features/README.md](../context/features/README.md) |
| SRC-TUAN-DC | `archive_raw/tinh-nang/Dự thảo Đề cương Thiết kế Web-App Tuần Đường.pdf` | customer | analyzed | `patrol` · `road-route` | [24-TUAN-DUONG-DUONG-BO.md](../context/24-TUAN-DUONG-DUONG-BO.md) |
| SRC-NKTD-PDF | `archive_raw/tinh-nang/Nhat Ky Tuan duong.pdf` (4 trang scan · 23MB) | customer | analyzed | `csdl-so-02` · `rpt-nhat-ky-tuan-duong` | [nhat-ky-tuan-duong-pdf.md](analyzed/nhat-ky-tuan-duong-pdf.md) · CR `specs/_cr/nktd-pdf-20260917/` |
| SRC-PMC-66 | `archive_raw/gioi-thieu-ung-dung/tai-lieu-ky-thuat/5. Danh mục phong may chu_03092026 v2.doc` | customer | analyzed | infra on-prem | [29-ONPREM-SERVER-STT66.md](../context/29-ONPREM-SERVER-STT66.md) · **gửi khách** [danh-gia-phong-may-chu-rmms-gui-khach.md](../gioi-thieu-ung-dung/tai-lieu-ky-thuat/danh-gia-phong-may-chu-rmms-gui-khach.md) |
| SRC-DEM-XE | `archive_raw/tinh-nang/Đếm xe tự động.docx` | customer | pending | `rpt-dem-xe` · `its-anpr-overload` | — |
| SRC-ANCO-ITS | `archive_raw/tai-lieu/Anco-6. Tài liệu tích hợp cho bên thứ 3.docx` | customer | analyzed | `its-anco-signal` | [anco-its-integrate.md](analyzed/anco-its-integrate.md) · [its-anco-signal.md](../context/features/its-anco-signal.md) |
| SRC-HS-01 | `docs/Hồ sơ…/1_Phiếu trình Lãnh đạo Cục xin ý kiến góp ý.docx` | customer | pending | `csdl-so-sach` | — |
| SRC-HS-02 | `docs/Hồ sơ…/2_Cục. 4930- Xin ý kiến chuẩn hóa mẫu sổ sách.pdf` | customer | pending | `csdl-so-sach` | — |
| SRC-HS-05 | `docs/Hồ sơ…/5_P. BT (sửa 1)- Chuẩn hoá hồ sơ quản lý, bảo dưỡng.docx` | customer | pending | `csdl-so-sach` · `maintenance` | — |
| SRC-HS-06 | `docs/Hồ sơ…/6_Khu I. 1539. Báo cáo sổ ghi chép BDTX.pdf` | customer | pending | `csdl-so-sach` | — |
| SRC-HS-07 | `docs/Hồ sơ…/7_Khu II. So hoa cac so QLBDTX.pdf` | customer | pending | `csdl-so-sach` | — |
| SRC-HS-08 | `docs/Hồ sơ…/8_Khu III. 1462- Báo cáo rà soát số sách.pdf` | customer | pending | `csdl-so-sach` | — |
| SRC-HS-09 | `docs/Hồ sơ…/9_Khu IV. 1862- Báo cáo rà soát sổ ghi chép và số hóa.pdf` | customer | pending | `csdl-so-sach` · Khu IV sổ (≠ QLDA) | — |
| SRC-HS-10 | `docs/Hồ sơ…/10_Cục. 111-TB KL của CT Cục ĐBVN.pdf` | customer | pending | `csdl-so-sach` | — |
| SRC-HS-11 | `docs/Hồ sơ…/11_Cục. 3858- Rà soát đánh giá sự thống nhất….pdf` | customer | pending | `csdl-so-sach` | — |
| SRC-MAU-IMP | `docs/Mẫu import/temp_*.xlsx` (18 file) | skip | skip | demo archive | [import-gov-ssot.md](../context/features/import-gov-ssot.md) |
| SRC-GOV-VN | `data-import/Sau-sat-nhap/gov/*.xlsx` | dump | skip | `asset` · `road-route` | [import-gov-ssot.md](../context/features/import-gov-ssot.md) — **không** khu-2/khu-4 |
| SRC-NT-TT41 | `docs/plan/nghiem-thu-mau/extract/tt41-2024-phuluc-iv-mau-01.md` | internal | analyzed | `nghiem-thu` · `nghiem-thu-mau` | [plan](../plan/nghiem-thu-mau/README.md) · Công báo PDF 302/403 |
| SRC-NT-TCVN | `docs/plan/nghiem-thu-mau/extract/tcvn-14182-2024-cong-viec-bdtx.md` | internal | analyzed | `nghiem-thu-mau` | TCVN 14182 §4.1 |
| SRC-NT-CV6553 | `docs/plan/nghiem-thu-mau/extract/cv-6553-bgtvt-cqlxd-2022-bm.md` | internal | analyzed | `kcht-cong-trinh` (OUT NT field) | QLDA BM 01–04 |

---

## Feature web ↔ nguồn khách

| Slug | Nguồn SSOT (đọc extract, không đọc lại gốc) | Pipeline (STATUS) | Ghi chú |
|------|---------------------------------------------|-------------------|---------|
| `kcht-cong-trinh` | SRC-KCT-CV · **SRC-KCT-GN03** | Wave 1 done · **PH2–PH4** `task_399151e1` data_analy | QLDA Khu IV · PH5 park · **không** = 12 biểu CSDL |
| `csdl-so-sach` | SRC-CSDL-41 · SRC-CSDL-SO | `data_analy` / pending | 12 biểu + 8 sổ · Khu I–IV PDF vẫn `pending` |
| `pavement-section` | SRC-CSDL-41 Biểu 1 | done | Deep form Biểu 1 |
| `asset` · `asset-kcht-32` | SRC-GOV-VN + 12 biểu | asset `data_analy` draft · 32 design confirm | Catalog ≠ dump |
| `patrol` · `tuan-duong-web` | SRC-TUAN-DC · HDSD | patrol Dev leftover | TT 04 |
| `csdl-so-02` | SRC-NKTD-PDF · SRC-CSDL-SO · T-SO-02 | done · **CR pdf-align** | Form tạo nhật ký — **trước** report live |
| `rpt-nhat-ky-tuan-duong` | SRC-NKTD-PDF · `11-CSDL` §3.1 | done seed · **CR live-source** | Kind E **cấm** CRUD · đọc `patrol-logs` |
| `nghiem-thu` · `nghiem-thu-mau` | **SRC-NT-TT41** · SRC-NT-TCVN | mobile `edit_page` pending `/add-task` | 10 công việc BDTX · **≠** QLDA CV6553 · **≠** `csdl-so-08` |
| `contract` | HDSD / giải pháp · **không** = parent CT | done (mỏng) | Child HĐ của `kcht-cong-trinh` |
| `reports` + `rpt-*` | HDSD GOVOne | done (hub P1) | **≠** PHỤ LỤC 03 giải ngân Khu IV |
| `incident` | HDSD | `dev` / in_progress | — |
| Còn lại 18 PH | SRC-HDSD · SRC-GIAI-PHAP · FEATURE-TRACKING Index | xem tracking | Không đọc lại docx 13MB |
| `its-anco-signal` | SRC-ANCO-ITS | context / none | Anco đọc-only · cam+đếm peer · **cấm** đọc lại docx |

**Khu 4 = hai việc khác nhau**

| | QLDA công trình (`kcht-cong-trinh`) | Sổ sách BDTX (file 9) |
|--|-------------------------------------|------------------------|
| Nguồn | Công văn `/KQLĐBIV-QLBT` + workbook 03 sheet | `9_Khu IV. 1862-…pdf` |
| Domain | Vốn SCĐK / SCTX / đột xuất · giải ngân KBNN | Ghi chép sổ nội nghiệp |
| Status nguồn | analyzed | **pending** |

---

## Hash / lần quét

| ID | size | scannedAt | hashMode |
|----|------|-----------|----------|
| SRC-KCT-GN03 | 135537 | 2026-08-29 | size+mtime · unzip 3 sheet |
| SRC-ANCO-ITS | 31222 | 2026-09-18 | size+mtime · word/document.xml |
| SRC-KCT-CV | 81920 (.doc) | 2026-08-27 | extract UTF-8 đã có |
| SRC-NKTD-PDF | 23347991 | 2026-09-17 | 4 scan · OCR bìa · extract UTF-8 |

Đổi size/mtime → bump extract version · **không** re-read nếu Unchanged.
