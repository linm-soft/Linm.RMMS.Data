# UX design — In sổ Mẫu 8 (Ghi chép kết quả BDTX)

> **Skill:** `/ux-design` Step 4 · **Ngày chốt:** 2026-12-22
> **Prototype:** https://claude.ai/artifact/KPebPgz2121qk6hX8ZYszp · file `specs/csdl-so-08/ui/prototype/bdtx-mau8-print-prototype.html`
> **App:** `MFE-Source/Linm.Web.RMMS.Mobile` · `pages/WebRmmsQuanLy/BdtxBookPrintModal.tsx` · `bdtxBookPrint.ts`
> **Mẫu gốc:** `docs/tai-lieu/02-so-sach-bieu-mau/8. Ghi chép kết quả bảo dưỡng thường xuyên (2).docx` (Mẫu số 2 Phụ lục IV TT 41/2024)

## 1. Vấn đề

| # | Vấn đề |
|---|--------|
| 1 | Không có bìa (Quốc hiệu, tuyến, đoạn Km, nhà thầu, VP QLĐB, Khu QLĐB, bắt đầu / hết quyển) |
| 2 | A4 ngang, lề 2 cm — mẫu A4 dọc, lề T2 · P1,5 · D2 · Tr3 cm, Times New Roman 14 |
| 3 | 7 cột (thêm Khối lượng), tên cột rút gọn — mẫu 6 cột |
| 4 | Mọi tuyến một bảng — bìa mẫu chỉ ghi một tuyến |
| 5 | Word cùng lỗi 1–4 |

## 2. Chốt

| Mục | Chốt |
|-----|------|
| Phương án | **A — Mỗi tuyến một sổ**: «In sổ» → mỗi tuyến trong khoảng ngày = bìa + trang ghi chép. Không thêm bước chọn |
| Khối lượng | Ghép dòng cuối ô «Kết quả chủ yếu»: «Khối lượng: {qty}» (thay chốt 21/12 cột riêng) |
| Nguồn dòng | Giữ: sự cố BDTX đã ghi sổ + công việc giao từ sự cố BDTX (`GET incidents/bdtx-book?bookRecorded=true`) |
| Bìa | Tuyến = `routeName` · Km = nhỏ nhất → lớn nhất của nhóm · Nhà thầu = `assigneeOrgName` (sự cố) / `teamName` (công việc) · VP = `vpOrgName` / `vanPhongName` · Khu = `zoneOrgName` / `khuName` · Bắt đầu / Hết quyển = Từ / Đến ngày đang lọc · nơi lập = dòng chấm. Trống → dòng chấm |
| Bảng | 6 cột, tỉ lệ Word mẫu 711 · 1634 · 1658 · 1306 · 2751 · 1266 twips, hàng tiêu đề lặp |
| Bỏ phương án | B — Chọn tuyến rồi in: thêm một bước mỗi lần in; A in đủ mọi tuyến một lần |

## 3. `ux_component`

Không có control có sẵn vẽ khác: header modal (`pol-*`) giữ nguyên, chỉ thêm «· {n} tuyến» vào hint.

## 4. Gap

| ID | Gap |
|----|-----|
| GAP-M8-01 | Form tạo sự cố không gửi `zoneOrgName` / `vpOrgName` / `assigneeOrgName` → bìa dòng chấm với sự cố. Chưa chốt: FE gửi từ ca / người dùng hay BE tự điền |
| GAP-M8-02 | Cột Ghi chú = mã sự cố, chưa có ô nhập tay |
| GAP-M8-03 | Ghi chú hư hỏng từng hạng mục không vào cột «Công việc thực hiện» |
| GAP-M8-04 | In tối đa 200 dòng (`pageSize: 200`) |
