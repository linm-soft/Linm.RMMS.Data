# Map xác nhận — sổ tay PCTT trên layout Cục và app điện thoại

> Tờ: `docs/img/layout/layout-10-11.jpg` · catalog `layout-10-11-screens.md`
> Nghiệp vụ: `docs/context/so-tay-pctt-duong-bo.md` (Quyết định 845/QĐ-CĐBVN)
> Đề án App + view/quyền: `docs/plan/ky-11-19/VIEW-PERM-PCTT.md` (3 lớp access / ops / approve)
> App: `Linm.Web.RMMS.Mobile` · khung phone 430px
> Cột **Confirm** để trống. Ghi `giữ`, `bỏ`, hoặc `chuyển: …`.

Layout không thêm hàng mới trên hub. Màn con giữ đúng nhãn tờ. Việc sổ tay nằm **bên trong** hàng đã có, dạng dòng phụ chờ xác nhận. Ô trong màn Cục không mở `/tuan-duong`, `/tuan-kiem`, `/nhat-ky`. Việc hiện trường làm trên app điện thoại, ở nút đã có.

Ngưỡng mưa, ngập, gió chỉ hiện để đối chiếu. App không tự đóng đường.

## Prototype theo tờ

### L0 — Hub hoạt động

Giữ bảy hàng tờ. Hàng liên quan sổ tay:

| Hàng tờ | Route | Prototype |
|---------|-------|-----------|
| Hoạt động Tuần đường và Tuần kiểm đường bộ | `/cuc/tuan` | Không thêm thẻ thứ ba |
| Phòng chống thiên tai | `/cuc/thien-tai` | Không thêm hàng thứ năm |
| Báo cáo, thống kê | `/cuc/bao-cao` | Không thêm ô thứ bảy |

### L5 — Phòng chống thiên tai

Hero và bốn hàng giữ nguyên. Bên trong mỗi hàng, prototype là danh sách dòng. Bấm dòng chỉ mở trang chữ «Đang chờ xác nhận», chưa có số liệu.

**Văn bản chỉ đạo** — Các văn bản, chỉ thị, hướng dẫn của Cục và Khu

| Dòng trong hàng | Nội dung |
|-----------------|----------|
| Quyết định 845/QĐ-CĐBVN | Sổ tay, hiệu lực 20/7/2026 |
| Thông báo 174/TB-CĐBVN | Việc sau bão Yagi: rào, barie, vật tư, quy chế nhà thầu |
| Bốn nguyên tắc sử dụng | Hướng dẫn kỹ thuật, không thay quyết định của người có thẩm quyền |

**Dự báo** — Thông tin dự báo khí tượng thủy văn, cảnh báo thiên tai

| Dòng trong hàng | Nội dung |
|-----------------|----------|
| Bốn cấp | Theo dõi, Cảnh báo, Nguy hiểm, Khẩn cấp |
| Bảng ngưỡng | Mưa, ngập, lưu tốc, gió, tầm nhìn, SWI, đá rơi, ITS lỗi |
| Ba chế độ | Nguy cơ, Kiểm soát chủ động, Khẩn cấp |

**Hoạt động** — Công tác chuẩn bị, ứng phó, khắc phục thiên tai

| Dòng trong hàng | Nội dung |
|-----------------|----------|
| Trước mùa | Điểm xung yếu, vật tư tối thiểu, sáu vùng SOP |
| Bảy bước | Tiếp nhận → xác minh → đánh giá → cảnh báo → kiểm soát giao thông → báo cáo → hậu kiểm |
| Đóng và mở | Theo dõi, hạn chế, đóng cục bộ, đóng đoạn, mở có kiểm soát, mở bình thường |
| Sau sự cố | M1 tiếp tục đóng, M2 thông xe tạm, M3 mở có theo dõi |

**Kết quả** — Tổng hợp, đánh giá kết quả xử lý, khắc phục

| Dòng trong hàng | Nội dung |
|-----------------|----------|
| Nhật ký đổi cấp | Mỗi lần nâng hoặc hạ cấp: giờ, người, cấp cũ, cấp mới |
| Sáu nhóm trước khi mở | Hiện tượng, mặt đường, công trình, thiết bị, nguy cơ thứ cấp, tổ chức giao thông |

### L3 — Tuần đường và tuần kiểm

Hai thẻ giữ nguyên ảnh và dòng phụ. Không thêm thẻ «PCTT».

Thẻ **Tuần đường** trỏ danh sách việc hiện trường của nhà thầu, tuần đường. Thẻ **Tuần kiểm** trỏ việc kiểm tra và xác nhận của cán bộ quản lý. Chi tiết nút nằm ở bảng map, vì các nút đó thuộc app điện thoại, không nhét vào ô Cục.

### L7 — Báo cáo

Sáu ô giữ nguyên, không dòng phụ. Nhật ký tuần đường và nhật ký tuần kiểm là chỗ xuất sổ sau này. Ô không mở sổ phone.

## Bảng map — chờ xác nhận

Phân hệ là người làm việc đó. «Cục» là người xem trên `/cuc`, không ghi hộ hiện trường.

| Id | Việc trong sổ tay | Hàng layout Cục | Phân hệ | Nút app điện thoại đang có | Confirm |
|----|-------------------|-----------------|---------|----------------------------|---------|
| P01 | Tiếp nhận: giờ, vị trí, loại nguy cơ, nguồn tin | L5 Hoạt động | Tuần đường | Điểm tuần · Ghi nhận hư hỏng | |
| P02 | Xác minh bằng mắt và ảnh tại chỗ | L5 Hoạt động | Tuần đường | Điểm tuần · Thu thập bằng camera | |
| P03 | Chọn nhóm A mưa–nước, B gió, C mái dốc, D tầm nhìn–cháy | L5 Hoạt động | Tuần đường | Ghi nhận hư hỏng | |
| P04 | Chọn cấp 1–4, có ô số đo nếu đang có (mưa, ngập, gió, tầm nhìn) | L5 Dự báo | Tuần đường | Ghi nhận hư hỏng | |
| P05 | Nâng cấp tại chỗ dù số chưa vượt ngưỡng | L5 Hoạt động | Tuần đường | Ghi nhận hư hỏng | |
| P06 | Cảnh báo, rào, chặn người và xe | L5 Hoạt động | Tuần đường | Ghi nhận hư hỏng | |
| P07 | Hạn chế, phân luồng, đóng làn hoặc đoạn | L5 Hoạt động | Tuần đường ghi · Quản lý quyết | Ghi nhận hư hỏng | |
| P08 | Báo cấp trên và tuần kiểm | L5 Hoạt động | Tuần đường | Danh sách ghi nhận sự cố | |
| P09 | Nhật ký mỗi lần đổi cấp | L5 Kết quả | Tuần đường ghi · Tuần kiểm đọc | Nhật ký tuần đường | |
| P10 | Đọc ca, ảnh, phiếu tuần đường trên đoạn mình | L3 Tuần kiểm | Tuần kiểm | Hư hỏng · Nhật ký | |
| P11 | Xác nhận M1 đóng tiếp, M2 thông xe tạm, M3 mở có theo dõi | L5 Kết quả | Tuần kiểm | Hư hỏng | |
| P12 | Tai nạn và điểm tiềm ẩn trong thiên tai | L6 An toàn giao thông | Tuần đường ghi · Tuần kiểm đã có nút | ATGT trên tuần kiểm · chưa có trên tuần đường | |
| P13 | Tạm dừng tuần khi nguy hiểm tính mạng | L3 Tuần kiểm | Tuần đường và Tuần kiểm | Tạm dừng (đang ở tuần kiểm) | |
| P14 | Danh mục điểm xung yếu và vật tư trước mùa | L5 Hoạt động | Cục xem · đơn vị cập nhật | Chưa có nút | |
| P15 | Bốn cấp và bảng ngưỡng để tra | L5 Dự báo | Cục và cả hai phân hệ, chỉ xem | Chưa có nút | |
| P16 | Văn bản 845 và 174 | L5 Văn bản chỉ đạo | Cục | Chưa có nút | |
| P17 | Xuất nhật ký theo tuyến và ngày | L7 Nhật ký Tuần đường · Nhật ký Tuần kiểm | Cục xuất · hai phân hệ là nguồn số | Nhật ký tuần đường · Sổ nhật ký tuần kiểm | |
| P18 | Dashboard đa thiên tai, 12 biểu BM-ICS, phần mềm 2027 | Không đặt lên tờ này | Ngoài đợt | Không gắn | |

## Việc không đưa vào prototype

- App tự đóng đường khi mưa hoặc ngập vượt số.
- Hàng hoặc thẻ mới trên `/cuc`, `/cuc/tuan`, `/cuc/thien-tai`, `/cuc/bao-cao`.
- Ô Cục mở thẳng ca tuần đường hoặc sổ tuần kiểm.
- Chấm điểm chất lượng và thanh toán BDTX.
- Nhận diện ảnh biển báo.

## Cách xác nhận

Điền cột Confirm. `giữ` là đồng ý hàng Cục, phân hệ và nút app trên dòng đó. `bỏ` là chưa làm. `chuyển:` ghi chỗ khác, ví dụ `chuyển: chỉ Tuần kiểm`.

P14 và P15 chưa có nút điện thoại. Nếu giữ, bước sau mới thêm một dòng trong màn đã có, không thêm hàng hub.
