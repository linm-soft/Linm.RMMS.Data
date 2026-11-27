# Sổ ký tuần đường

Một chữ ký active trên tab Tôi. Mã mặc định 4 số, độ dài đọc `Patrol:SignPinLength` (4–8). Ký một ca một lần: máy chủ chụp các điểm, chép ảnh chữ ký, lưu mã băm. Ca đã ký không thêm điểm và không sửa nhật ký. Hủy ký mở lại ca. Danh sách đã ký lọc theo ngày, người, và trả thời điểm ký cùng nội dung ký.

| # | Hạng mục | Xong khi |
|---|----------|----------|
| 1 | Đăng ký / đổi chữ ký active + mã | `PUT api/v1/patrol/sign-book/signature`, màn `/toi/chu-ky` |
| 2 | Xem trước ca, tick đã rà, nhập mã, ký một ca hoặc mọi ca chưa ký của người đó | `GET/POST api/v1/patrol/sign-book` |
| 3 | Khóa sửa | Thêm điểm hoặc sửa nhật ký của ca `signed` bị từ chối |
| 4 | Hủy ký | `POST api/v1/patrol/sign-book/{id}/revoke` mở khóa các điểm của sổ |
| 5 | Danh sách đã ký | `GET` lọc `from` `to` `q` trên máy chủ, màn `/giam-sat/so-da-ky` |
| 6 | In sổ | Hết hàng trắng chèn thêm; chữ ký một lần ở cuối khối ca, không lặp trong từng dòng |
