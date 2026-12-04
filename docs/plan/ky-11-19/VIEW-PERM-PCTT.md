# View và quyền menu — App PCTT trên layout RMMS

> **Nguồn:** `ky-hop-bo/2026-11-19-trao-doi-rmms/tinh-nang/pctt/Đề án định hướng xây dựng App PCTT Đường bộ trên cơ sở Sổ tay vận hành, khai thác ngày 11.11.2026.pdf` (27 trang)
> **Raw:** `docs/context/_raw/files/ky-hop-bo__ky-11-19__Đề_án_định_hướng_…pdf.v1.20261124T045206Z.txt`
> **Peer:** `docs/context/so-tay-pctt-duong-bo.md` · `docs/plan/ky-11-19/MAP-PCTT-CONFIRM.md` · tờ `layout-10-11`
> **Code hôm nay:** `RoleCapsResolver` (4 view) · `RmmsMobileRoleCatalog` · hub `/cuc/thien-tai`
> Đây là phân tích định hướng. **Chưa sửa app.** Cột Confirm để trống khi chốt.

## 1. Ba lớp quyền (chốt cho menu)

| Lớp | Ký hiệu | Ai | Được làm | Không được |
|-----|---------|----|-----------|------------|
| **Truy cập** | `access` | Lãnh đạo Cục; các Phòng thuộc Cục (QL/TCGT, QLBT, KH-TC); Ban Chỉ huy PCTT&TKCN Cục. Sau này: Ban Chỉ huy PTDS Bộ (chỉ xem báo cáo đã chốt). | Xem chức năng và dữ liệu trong phạm vi ngành. Mở dashboard, bản đồ, báo cáo, văn bản, tra cứu. | Không tạo hồ sơ hiện trường. Không phê duyệt thay Khu / đơn vị tuyến (trừ khi tài khoản kiêm vai khác). |
| **Nghiệp vụ** | `ops` | Tuần đường; Tuần kiểm; nhà thầu BDTX / O&M / BOT; đơn vị quản lý tuyến (Văn phòng QLĐB, doanh nghiệp dự án, TMC tuyến — phần nhập và gửi). | Tạo, nhập, sửa, gửi hồ sơ / sự cố / nhật ký / cập nhật diễn biến trong phạm vi tuyến được giao. | Không phê duyệt báo cáo khu vực. Không xem toàn quốc như Cục. |
| **Phê duyệt** | `approve` | Lãnh đạo Khu QLĐB; các Phòng thuộc Khu; Ban QLDA thuộc Cục khi đóng vai khu vực. | Kiểm tra, xác nhận, phê duyệt / trả lại / bổ sung theo thẩm quyền. Duyệt báo cáo ngày khu vực; xác nhận lệnh hạn chế–đóng–mở khi thuộc thẩm quyền Khu. | Không sửa hộ bản ghi hiện trường của nhà thầu khác ngoài phạm vi. Không thay thẩm quyền pháp lý ngoài App. |

Đề án gốc còn chia **5 cấp** (hiện trường → đơn vị tuyến → Khu → Cục → Bộ) và tài khoản phối hợp chỉ xem. Ba lớp trên là cách **gom quyền menu** cho RMMS; cấp 5 của đề án map như sau:

| Cấp đề án | Lớp quyền menu | Ghi chú |
|-----------|----------------|---------|
| 1 Hiện trường | `ops` | Tạo, sửa bản ghi của mình |
| 2 Đơn vị quản lý tuyến | `ops` (+ một phần `approve` đơn vị) | Xác minh, đề xuất / quyết đóng–mở theo thẩm quyền đơn vị; duyệt số liệu đơn vị. Trên menu phone: vẫn nhóm **nghiệp vụ** khi đang nhập; nút duyệt đơn vị gắn cờ `approve` cục bộ |
| 3 Khu QLĐB | `approve` | Duyệt, trả lại, bổ sung khu vực |
| 4 Cục ĐBVN | `access` (+ chỉ đạo / chốt báo cáo ngành) | Đề án ghi «toàn quyền dữ liệu ngành». Menu mặc định: **xem + xuất + chỉ đạo**. Tạo sự cố hiện trường không phải việc chính của Cục |
| 5 Bộ Xây dựng | `access` hẹp | Chỉ xem báo cáo đã chốt, bản đồ tình hình |
| Phối hợp (CSGT, đê, KTTV…) | `access` địa bàn | Chỉ xem đóng/mở, phân luồng, điểm sự cố — không sửa |

**Nguyên tắc đề án giữ nguyên:** App hỗ trợ, không thay thẩm quyền. Ngưỡng chỉ đề xuất cấp. Lệnh hạn chế / đóng / mở cần người có thẩm quyền xác nhận trên App.

## 2. View đề xuất (khớp 3 lớp + 4 view RMMS đang có)

Hôm nay phone có 4 view: `tuan-duong` · `tuan-kiem` · `quan-ly` · `cuc`. Không thêm menu vai thứ năm trên phone. Map:

| View SSOT | Lớp quyền chính | Ai gán | Home / mặt mặc định |
|-----------|-----------------|--------|---------------------|
| `tuan-duong` | `ops` | Tuần đường, nhà thầu BDTX hiện trường | 4 nút lớn đề án: Báo sự cố · Sự cố của tôi · Tra cứu Sổ tay · Bản đồ |
| `tuan-kiem` | `ops` | Tuần kiểm | Cùng 4 nút lớn + đọc / xác nhận trên đoạn được giao (không ghi hộ nhật ký tuần đường) |
| `quan-ly` | `approve` (+ `ops` đơn vị khi LEAD tuyến) | Lãnh đạo Khu, Phòng Khu, Hạt / Đội khi `titleGroup=LEAD`; đơn vị quản lý tuyến khi duyệt số đơn vị | Giám sát, duyệt, lệnh đóng–mở theo thẩm quyền, báo cáo khu |
| `cuc` | `access` | Lãnh đạo Cục, Phòng Cục, Ban chỉ huy Cục | Mở `/cuc` · hub hoạt động · thiên tai: mặc định **Tình hình / bản đồ** và **Báo cáo / Kết quả** (N1 + N5 đề án) |

Một tài khoản một view đang active (catalog hiện tại). Cần nhiều lớp → `canPickRole` / nhiều `EnabledViewCodes` như job title đã hỗ trợ, không nhân bản menu.

## 3. Chín nhánh đề án × lớp quyền × layout Cục

Layout tờ `layout-10-11` **không thêm hàng**. Nhánh PCTT gắn vào hàng đã có (chủ yếu L5, L3, L7, L6).

| Nhánh đề án | Việc | `access` | `ops` | `approve` | Hàng layout Cục | Nút / route phone hôm nay |
|-------------|------|:--------:|:-----:|:---------:|-----------------|---------------------------|
| **N1** Tình hình và bản đồ | Bản đồ sự cố, đóng/mở đoạn, dashboard, timeline | Xem | Xem đoạn mình | Xem khối mình | L5 (nội dung) · peer `/ban-do` | `/ban-do` · `/ban-do-tuan` · `/giam-sat` |
| **N2** Báo cáo hiện trường | Ảnh, GPS, nhóm A–D, số đo, cập nhật trước–trong–sau | — | Tạo / sửa / gửi | Đọc để duyệt | L5 Hoạt động · L3 Tuần đường | Ghi nhận hư hỏng · Điểm tuần · Camera · `/van-de` |
| **N3** Cảnh báo và ngưỡng | Đề xuất cấp 1–4, nâng cấp, bản tin KTTV | Xem bảng / cảnh báo | Nhập số đo kích hoạt đề xuất | Xác nhận cấp | L5 Dự báo | Chưa có nút ngưỡng — Confirm |
| **N4** Điều hành ứng phó | Lệnh hạn chế/đóng/mở, phân luồng, vật tư, nhật ký chỉ huy | Xem | Đề xuất / cập nhật hiện trường | Quyết định theo thẩm quyền | L5 Hoạt động | Chưa có — gắn `/cong-viec` + giám sát |
| **N5** Báo cáo tổng hợp | Báo cáo nhanh / ngày / đợt, xuất file | Xem + xuất ngành | Gửi số liệu đơn vị | Duyệt khu vực | L5 Kết quả · L7 Báo cáo | Báo cáo phone còn mỏng; Cục dùng `/cuc/bao-cao` |
| **N6** Khắc phục, mở lại | M1–M3, 6 nhóm kiểm, tiến độ, hồ sơ thiệt hại | Xem | Cập nhật tiến độ hiện trường | Xác nhận M1/M2/M3 | L5 Kết quả · L5 Hoạt động | Hư hỏng / sự cố — Confirm |
| **N7** Tra cứu Sổ tay | DT, hỏi đáp, offline | Có | Có | Có | L5 Văn bản chỉ đạo (một phần) | Chưa có — Confirm mọi view |
| **N8** Dữ liệu nền | Điểm xung yếu, vật tư, danh bạ, tuyến thay thế | Xem | Cập nhật trước mùa (đơn vị tuyến) | Duyệt danh mục khu nếu cần | L5 Hoạt động · L2 Tài sản (peer) | Chưa có nút PCTT |
| **N9** Đào tạo, KPI, hậu kiểm | Diễn tập, KPI, rút kinh nghiệm | Xem KPI ngành | Tham gia diễn tập | Duyệt tuân thủ khu | L5 Kết quả · L9 ngoài tờ | Ngoài đợt layout |

### Home phone theo đề án (4 nút lớn) — chỉ `ops`

| Nút đề án | Nhánh | View | Map nút RMMS hiện có |
|-----------|-------|------|----------------------|
| Báo sự cố | N2 | `tuan-duong` · `tuan-kiem` | Ghi nhận hư hỏng / Ghi sự cố |
| Sự cố của tôi | N2 | cùng | Danh sách ghi nhận sự cố · `/van-de` |
| Tra cứu, hỏi Sổ tay | N7 | mọi view có quyền | Chưa có |
| Bản đồ | N1 | mọi view | `/ban-do` hoặc `/ban-do-tuan` |

Các nhánh N3–N6, N8–N9 **chỉ hiện trong menu** đúng lớp quyền — đúng câu đề án trang 5.

### Hub Cục `/cuc/thien-tai` (L5) — theo lớp

| Hàng tờ (giữ nhãn) | `access` (Cục) | `ops` (mở từ layout = xem hướng dẫn) | `approve` (Khu trên web/Cục twin) |
|--------------------|----------------|--------------------------------------|-----------------------------------|
| Văn bản chỉ đạo | Hiện — 845, 174, nguyên tắc | Hiện (tra cứu) | Hiện |
| Dự báo | Hiện — cấp, ngưỡng (chỉ xem) | Hiện bảng ngưỡng | Hiện + xác nhận cấp trên sự cố |
| Hoạt động | Hiện tổng hợp chuẩn bị / ứng phó (đọc) | Không deep-link tạo ca từ ô Cục | Hiện điều phối / duyệt lệnh |
| Kết quả | Hiện báo cáo đợt, KPI đọc | — | Hiện duyệt / trả lại |

Ô Cục **không** mở `/tuan-duong` / `/tuan-kiem` / `/nhat-ky` (luật `web-rmms-layout`). Việc `ops` làm trên view phone tương ứng.

### L3 Tuần đường / Tuần kiểm

| Thẻ tờ | Lớp | View phone |
|--------|-----|------------|
| Tuần đường | `ops` | `tuan-duong` |
| Tuần kiểm | `ops` | `tuan-kiem` |

Không thêm thẻ «PCTT». Việc PCTT là dòng / nút bên trong hub phone của từng view.

## 4. Ma trận menu — Confirm

Điền `giữ` / `bỏ` / `chuyển:`.

| Id | Menu / việc | View hiện | Lớp quyền | Hàng layout | Confirm |
|----|-------------|-----------|-----------|-------------|---------|
| V01 | Hub `/cuc` + hoạt động 6/7 hàng | `cuc` | `access` | L0 | |
| V02 | L5 bốn hàng thiên tai (chỉ đọc) | `cuc` | `access` | L5 | |
| V03 | N1 bản đồ tình hình mặc định khi vào PCTT (Cục) | `cuc` | `access` | L5 / `/ban-do` | |
| V04 | N5 báo cáo / kết quả mặc định thứ hai (Cục) | `cuc` | `access` | L5 Kết quả · L7 | |
| V05 | Home 4 nút lớn PCTT | `tuan-duong` | `ops` | — (phone) | |
| V06 | Home 4 nút lớn PCTT | `tuan-kiem` | `ops` | — | |
| V07 | N2 tạo / sửa sự cố thiên tai | `tuan-duong` | `ops` | L5 Hoạt động (chỉ mô tả) | |
| V08 | N2 Tuần kiểm tạo trên đoạn mình + đọc tuần đường | `tuan-kiem` | `ops` | L3 | |
| V09 | N3 đề xuất cấp từ số đo | `tuan-duong` · `quan-ly` | `ops` đề xuất · `approve` xác nhận | L5 Dự báo | |
| V10 | N4 lệnh đóng / mở / phân luồng | `quan-ly` | `approve` (+ `ops` đề xuất) | L5 Hoạt động | |
| V11 | N6 xác nhận M1–M3 mở lại | `quan-ly` · `tuan-kiem` | `approve` / `ops` cập nhật | L5 Kết quả | |
| V12 | N5 duyệt báo cáo ngày khu vực | `quan-ly` | `approve` | L5 Kết quả · L7 | |
| V13 | N7 tra cứu Sổ tay (mọi view) | cả bốn | cả ba lớp (đọc) | L5 Văn bản | |
| V14 | N8 điểm xung yếu / vật tư — cập nhật | `quan-ly` hoặc `tuan-duong` đơn vị | `ops` | L5 Hoạt động | |
| V15 | N8 / N1 xem điểm xung yếu | `cuc` | `access` | L5 | |
| V16 | N9 KPI / hậu kiểm đọc | `cuc` · `quan-ly` | `access` / `approve` | L5 Kết quả | |
| V17 | Tài khoản phối hợp chỉ xem đóng/mở | ngoài 4 view hoặc `cuc` hẹp | `access` địa bàn | — | |
| V18 | Dashboard đa thiên tai / BM-ICS đủ bộ / App 2027 | — | — | Không đặt lên tờ đợt này | |

## 5. Permission code đề xuất (chưa implement)

Giữ prefix `rmms-mobile:`. Bổ sung nhóm PCTT, không xóa mã tuần đường / tuần kiểm hiện có.

| Code | Lớp | Việc |
|------|-----|------|
| `rmms-mobile:pctt:read` | `access` + mọi lớp cần xem | Xem bản đồ / sự cố / báo cáo PCTT trong phạm vi |
| `rmms-mobile:pctt:write` | `ops` | Tạo / sửa / gửi sự cố thiên tai |
| `rmms-mobile:pctt:propose-level` | `ops` | Đề xuất cấp 1–4 từ số đo |
| `rmms-mobile:pctt:confirm-level` | `approve` | Xác nhận cấp |
| `rmms-mobile:pctt:command` | `approve` | Lệnh hạn chế / đóng / mở |
| `rmms-mobile:pctt:approve-report` | `approve` | Duyệt báo cáo ngày / đợt phạm vi Khu |
| `rmms-mobile:pctt:handbook` | cả ba | Tra cứu N7 |

Gắn vào catalog theo view:

| View | Thêm permission (đề xuất) | Menu PCTT thêm |
|------|---------------------------|----------------|
| `tuan-duong` | `pctt:read` · `pctt:write` · `pctt:propose-level` · `pctt:handbook` | Home 4 nút; không N4 quyết định |
| `tuan-kiem` | `pctt:read` · `pctt:write` (đoạn mình) · `pctt:handbook` | Như trên + đọc ca tuần đường đoạn mình |
| `quan-ly` | `pctt:read` · `pctt:confirm-level` · `pctt:command` · `pctt:approve-report` · `pctt:handbook` | Giám sát PCTT, duyệt, lệnh |
| `cuc` | `pctt:read` · `pctt:handbook` (+ xuất báo cáo ngành nếu có mã riêng sau) | `/cuc/thien-tai` đủ 4 hàng đọc; mặc định N1/N5 |

Phạm vi dữ liệu vẫn qua `PatrolDataScope` / org grant: `ops` và `approve` chỉ thấy đơn vị–tuyến được giao; `access` Cục thấy ngành (unrestricted hoặc grant khu vực).

## 6. Lệch app hôm nay

| Đề án / 3 lớp | Hiện trạng |
|---------------|------------|
| 4 nút lớn PCTT trên home phone | Home tuần đường: Điểm tuần + Ghi sự cố; chưa «Sự cố của tôi» / «Tra cứu Sổ tay» PCTT |
| Menu nhánh theo quyền | `RmmsMobileRoleCatalog` lọc theo 4 view; chưa mã `pctt:*` |
| Cục mặc định N1 + N5 | `StormHubPage` 4 hàng placeholder; chưa ưu tiên bản đồ / kết quả |
| Ngưỡng đề xuất, người duyệt | Có mức chữ sự cố; chưa cấp 1–4 + xác nhận |
| 5 cấp báo cáo ngày | Có báo cáo tuần đường / tuần kiểm; chưa chu trình PCTT 08:00 / 16:00 |
| View `quan-ly` = phê duyệt Khu | Đúng hướng `quan-ly-context`; chưa lệnh đóng–mở PCTT |

## 7. Việc không làm trong phân tích này

- Sửa `RmmsMobileRoleCatalog` / seed job title.
- Thêm hàng hub layout.
- Xây App PCTT 2027 tách repo.
- Auto đóng đường khi vượt ngưỡng.

## 8. Cách chốt

1. Điền Confirm bảng §4.  
2. Nếu `giữ` V05–V08 → prototype home `ops` trước.  
3. Nếu `giữ` V01–V04 → prototype hub L5 theo `access`.  
4. Permission §5 chỉ vào code sau Confirm + `/rmms-implement-new-layout-feature` hoặc task quyền riêng.
