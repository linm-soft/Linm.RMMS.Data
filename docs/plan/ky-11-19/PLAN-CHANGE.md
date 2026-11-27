# Plan thay đổi — feedback Khu I (13/11) và Khu II (19/11/2026)

> Nguồn:
> - Khu II: `Linm.RMMS.Data/ky-hop-bo/2026-11-19-trao-doi-rmms/dau-vao/khu-II-2026.11.19 Báo cáo phục vụ họp phần mềm RMMS (S).docx`
> - Khu I: `Linm.RMMS.Data/ky-hop-bo/2026-11-19-trao-doi-rmms/dau-vao/khu-I-2026.11.13_Khu I. 257- Báo cáo tình hình triển khai phần mềm RMMS.pdf` (6 trang, số 257/KQLĐBI-QLBT, Phó Giám đốc Bùi Xuân Trường)
> - Sổ tay PCTT: `docs/context/so-tay-pctt-duong-bo.md` (tóm tắt Quyết định 845/QĐ-CĐBVN, 11/11/2026). Context nghiệp vụ. Không đưa vào lát 26/11 và không thêm slug tracking.
> Đối chiếu: `Linm.Web.RMMS.Mobile` · `Linm.RMMS.WebService` · catalog `data-import/Sau-sat-nhap/gov/sets/gov-vn/road_routes.csv`
> Đây là backlog thay đổi cho app hiện trường. Cột «Trả lời» ở cuối phục vụ họp, không viết thành công văn trong file này.

**Mục tiêu:** hết các lỗi chặn dùng thử (đăng nhập, quyền theo đơn vị, tuyến được giao, sửa dữ liệu sai, sự cố trôi), rồi mới đổi sổ nhật ký và ca.

**Mốc Khu I:** Thông báo 176/TB-CĐBVN yêu cầu hoàn thiện trước **26/11/2026**. Văn phòng I.4 nghiệm thu tuần đường trên phần mềm từ 15/11/2026. Văn phòng I.1, I.2, I.3 từ **01/12/2026**, căn cứ dữ liệu trên hệ thống. Hôm nay 21/11, lát cắt trước 26/11 chỉ gồm Wave 0 và Wave 1. Wave 2–4 và nhận diện ảnh không cam kết trong mốc đó.

**Ngoài phạm vi đợt này:** app native, track GPS liên tục, công thức tiền Mục IV, chữ ký số cơ quan nhà nước (USB token / CA). «Chữ ký điện tử» trong báo cáo map vào sổ ký đã có trên ca (`PatrolSignBook`), ảnh chữ ký người dùng.

## Cách làm đã chốt

| Cách | Đánh đổi | Chọn |
|------|----------|------|
| Sửa nhãn và thêm nút trên form hiện có | Nhanh, Khu II vẫn thấy hai loại việc lẫn nhau | Bỏ |
| Tách «tồn tại BDTX» và «sự cố bất thường», giữ API `incident` + dòng nhật ký | Đúng TCCS 16 và lời họ viết, đụng form + lọc | **Chọn** |
| Làm lại sổ tuần đường thành mẫu in mới, bỏ form ca hiện tại | Khớp phụ lục, vỡ `tuan-kiem-context` đang chạy | Bỏ. Sổ in đọc dòng đã có, thêm cột còn thiếu |

Quyết định kèm theo, ghi để sửa nếu lệch:

1. Khóa thiết bị = một tài khoản một máy đang gắn, admin gỡ được. Check-in từ máy khác bị từ chối. Đăng nhập web quản trị không khóa theo máy.
2. Tuần đường được mở đúng hai việc họ nêu: báo TNGT và điểm tiềm ẩn. Các phiếu tuần kiểm khác (phiếu phát hiện, sổ tuần kiểm, xác nhận đạt) vẫn của Tuần kiểm.
3. Sự cố hiện trên danh sách theo đoạn tuyến được giao cho người đó. Quản lý Khu / Văn phòng vẫn xem cả khối mình phụ trách.
4. Tuyến thiếu trong catalog không bịa mã. Khu nào nêu tên tuyến thì gửi danh sách tên + lý trình rồi mới import.
5. Điện thoại giữ ba view: Tuần đường, Tuần kiểm, Quản lý. Khu I liệt kê thêm lãnh đạo Khu, lãnh đạo Văn phòng, nhà thầu, Hạt trưởng, Đội trưởng. Những chức danh đó không thêm menu. Phạm vi dữ liệu theo đơn vị: nhà thầu, đội, hạt, văn phòng, khu.
6. Chấm điểm chất lượng và tiền Mục IV không đưa vào đợt này. Khu I xin «chấm điểm theo thời hạn và chất lượng» — đợt này chỉ nối hạn xử lý và trạng thái xong. Công thức tiền vẫn ngoài `quan-ly-context`.

## Hiện trạng ngắn

| Việc họ nói | Trong code hôm nay |
|-------------|-------------------|
| Check-in, sự cố, điểm tiềm ẩn, TNGT cho Tuần kiểm | Có. TNGT và điểm tiềm ẩn nằm route `/tuan-kiem/:sessionId/viec/bao-tai-nan` và `diem-tiem-an`. Menu Tuần đường không có hai route này (`RmmsMobileRoleCatalog.TuanDuongMenus`). |
| «Ghi sự cố» và «Ghi nhận hư hỏng» | Hai nhãn: Home `qaIncidentNew` = Ghi sự cố. Hub tuần đường `quick.reflect` = Ghi nhận hư hỏng. Cùng hướng phiếu hiện trường. |
| Loại trên dòng nhật ký | `PatrolJournalLineService` đã có `tngt`, `un-tac`, `xe-hong`, `chuong-ngai`, `chay`, `thoi-tiet`, `atgt`, `kcht`, `hanh-lang`. Hạng mục: `mat`, `nen`, `cau`, `cong`, `ngam`, `moc`, `thiet-bi`, `atgt`. Chưa có mốc «tiếp cận» / «xử lý xong», chưa có 6 nhóm BDTX. |
| Vị trí trái / phải / dải phân cách | Chiều đường là `chieu-di` / `chieu-ve` / `hai-chieu`. Chưa có mép tuyến. |
| Ca 2–3 / giờ vào ca | Không có bảng ca. Có mở–đóng `patrol/sessions` và job đóng ca quên (`PatrolSessionDayCloseRunner`). |
| Ký | `patrol/sign-book` lưu chữ ký người dùng. Quản lý có quyền `book:sign`. Chưa bắt buộc ký khi Tuần đường tự kết ca. |
| Tuần kiểm xem lại sổ | Hub có khối «Đã kết thúc hôm nay» (`InspectHubPage`). Không có xuất file sổ sau ngày đó. Menu Tuần kiểm không có `/nhat-ky` của Tuần đường. |
| Giao việc | `AssignFormPage`: người nhận là ô tìm user, «Đơn vị bảo dưỡng» là ô gõ tự do. Caller nằm trong danh sách nên Hạt trưởng giao cho chính mình được. Không có cấp Tổ / đội trong cây tổ chức giao việc. |
| Ai thấy sự cố | `PatrolAccess.WhereVisibleIncidents`: admin thấy hết; người không bật ô xem chỉ thấy dòng của mình; quản lý thấy theo grant người, không theo đoạn tuyến. Đúng với câu «thấy sự cố tuyến khác». |
| Chuông | Có `/thong-bao` và overview trên shell. Chưa có đẩy khi Tuần đường chuyển sự cố cho Hạt trưởng / Tuần kiểm. |
| Góp ý sau khi đóng | Chưa thấy cổng chặn comment theo status trong Incident domain. Giữ là lỗi cần tái hiện trên tài khoản thật trước khi sửa. |
| Đăng nhập / 1 máy | App không có bước đổi mật khẩu lần đầu. `DeviceId` trên dòng check-in chỉ ghi máy đã gửi, không khóa tài khoản. |
| Tuyến | Catalog có QL.14, QL.14B/C/D/E/G/H và `QL.HOCHIMINHNHANHTAYTPHUE`, `QL.HOCHIMINHNHANHTAY-QUANGTRI`. Không có dòng nhánh Đông, không có Tránh Huế, đường vòng chân cầu Tuần, nhánh cầu Trường Tiền, nhánh công viên Lý Thái Tổ. |
| Mất sóng | Hàng đợi mất sóng có trên app (`offlineQueueStore`, câu check-in «Mất sóng — đã lưu vào hàng đợi»). Khu I nói chưa đủ cho cả phiếu khi miền núi mất mạng. Hàng đợi đang gắn điểm tuần, chưa thấy cùng cơ chế cho mọi dòng nhật ký và phiếu sự cố. |
| Sửa / hủy | API sự cố có `UpdateAsync` và `SoftDeleteAsync`. Form dòng nhật ký có «Sửa dòng» (`JournalFormPage`). App điện thoại không gọi hủy phiếu sự cố. `PatrolJournalLineService` không ghi ai sửa, sửa trường nào. |
| Quyền vị trí | App là trang web. Khu I ghi quyền «vị trí» nằm ở trình duyệt, lực lượng hiện trường không định vị được. |

Context đang mở, không làm lại: `tuan-kiem-context` (chuỗi sự cố–sổ–báo cáo, code đã có, migration apply còn bỏ qua), `quan-ly-context` (draft, giao việc và ký thuộc Quản lý).

## Khu I thêm so với Khu II

Khu I không lập bảng 5 nhóm kỹ thuật như Khu II. Phần I–II là chỉ đạo và tiến độ. Phần III–V là việc phải sửa. Trùng và lệch:

| Ý Khu I | So với plan Khu II |
|---------|-------------------|
| Đăng nhập chập chờn ở miền núi, thiếu ghi khi mất mạng rồi đồng bộ | Mở rộng W1, không chỉ đổi mật khẩu. Check-in đã có hàng đợi. |
| Quyền vị trí của trang web | Mục mới W1-08. Khu II không nêu. |
| Sửa, hủy nội dung / lý trình / hạng mục sai, có lưu vết | Mục mới W1-09. Khu II không nêu. |
| Tuần kiểm chưa thấy đủ việc tuần đường để kiểm tra và yêu cầu khắc phục | Khớp hướng `tuan-kiem-context` (Tuần kiểm xem và đối chiếu). Thành W1-10, đọc trên đúng đoạn tuyến. |
| Nhà thầu BDTX xem được tuyến và việc của nhà thầu khác | Siết W1-06: đơn vị nhà thầu, không chỉ «theo người». Khu và Văn phòng vẫn xem khối mình. |
| Chức danh Khu, Văn phòng, Hạt trưởng, Đội trưởng, nhà thầu, tuần đường, tuần kiểm chưa khớp việc | Giữ ba view. Phạm vi theo đơn vị. Đội trưởng dùng view Quản lý trong đội của mình (W2-04). |
| Danh mục hạng mục khi giao việc còn thiếu | W2-05. Xin danh mục từ Khu I. Không tự điền công việc. |
| Phát hiện → giao → nhận → tiến độ → xác nhận chưa liền | W2-06. Chấm chất lượng và tiền để sau. |
| Thiếu thống kê theo ngày, tuyến và xuất sổ để nghiệm thu, thanh toán | Xuất sổ từ dữ liệu đang có đưa lên W1-11 cho mốc 01/12. Mẫu phụ lục và biểu thanh toán vẫn W4. |
| Nhận diện biển báo và hư hỏng mặt đường chưa đủ, cần ảnh thực tế | W5. Khu I cung cấp ảnh. Không chặn dùng thử và không chặn nghiệm thu 01/12. |
| Dữ liệu thử chưa gắn khu hoặc đơn vị, dễ trùng | W0-04. |
| Thu thập dữ liệu KCHT theo công văn 7625/CĐBVN-QLBT ngày 09/11/2026 | Việc phối hợp dữ liệu, không thành tính năng trong plan này. |
| Tập huấn, duy trì dùng thử | Việc triển khai của Khu, không thành mục code. |

---

## Wave 0 — vận hành và dữ liệu, không đụng form

| Id | Việc | Xong khi |
|----|------|----------|
| W0-01 | Rà tài khoản Khu II báo sai mật khẩu. Cấp lại, bắt đổi mật khẩu ở lần vào đầu. Mật khẩu mặc định `RMMS@2026` không giữ sau lần đó. | Danh sách số điện thoại lỗi = 0, hoặc từng số có lý do (sai SĐT, chưa có user). |
| W0-02 | Xin Khu II bảng tuyến thiếu: tên, mã nếu có, lý trình đầu–cuối, đơn vị quản lý. Tối thiểu: Tránh Huế, đường vòng chân cầu Tuần, nhánh cầu Trường Tiền, nhánh công viên Lý Thái Tổ, Hồ Chí Minh nhánh Đông (nhánh Tây đã có mã). | File CSV cùng cột `road_routes.csv`. Chưa có file thì không import. |
| W0-03 | Đối chiếu đoạn tuyến gán trên tài khoản Tuần đường với tài khoản Quản lý và Tuần kiểm cùng Văn phòng. | Cùng một đoạn thì cả ba vai thấy cùng tên tuyến. |
| W0-04 | Khu I: liệt kê bản ghi thử chưa có khu, tuyến hoặc đơn vị thực hiện. Gắn đúng hoặc gỡ khỏi dữ liệu nghiệm thu. | Báo cáo nghiệm thu không còn dòng «không rõ đơn vị». |
| W0-05 | Khu I gửi danh mục hạng mục còn thiếu trong giao việc (tên việc, đơn vị nào dùng). Chưa có danh sách thì không thêm mã. | File danh mục, mỗi dòng một việc. |

## Wave 1 — chặn dùng thử

### W1-01 Đổi mật khẩu lần đầu

- **Đổi:** Auth trả cờ phải đổi mật khẩu khi mật khẩu còn là mật khẩu cấp. App điện thoại chặn mọi route cho đến khi đổi xong.
- **Chạm:** gói auth (cờ trên user), `Linm.Web.RMMS.Mobile` màn đổi mật khẩu trước shell.
- **Xong khi:** user mật khẩu mặc định không mở được Trang chủ. User đã đổi vào bình thường.

### W1-02 Một tài khoản, một máy check-in

- **Đổi:** Lần check-in đầu gắn `deviceId` vào tài khoản. Check-in máy khác trả 403 và câu «Tài khoản đang gắn máy khác». Quản lý có nút gỡ máy trên hồ sơ user.
- **Chạm:** bảng gắn máy (migration `Schema_UserPatrolDevice`), check-in trong Patrol, màn hồ sơ quản trị. Không chặn đăng nhập quản trị.
- **Xong khi:** máy B check-in hộ tài khoản đang gắn máy A thì thất bại. Sau khi gỡ, máy B check-in được và thành máy đang gắn.

### W1-03 Tuần kiểm xuất lại nhật ký sau khi hết ca

- **Đổi:** Danh sách ca Tuần kiểm đã kết thúc lọc theo ngày, không chỉ «hôm nay». Mỗi ca mở sổ đã ghi và xuất file (cùng nguồn phiếu / dòng đối chiếu của `tuan-kiem-context`). Hết ca thì chỉ xem và xuất, không sửa dòng.
- **Chạm:** `InspectHubPage`, API list session theo khoảng ngày, export đã có phía báo cáo nhật ký tuần kiểm nếu đọc được sổ `DaKy`; ca chưa ký vẫn xuất bản nháp ghi «Chưa ký».
- **Xong khi:** ca kết thúc hôm qua vẫn mở được và ra file.

### W1-04 Tuần đường báo TNGT và điểm tiềm ẩn

- **Đổi:** Trên ca Tuần đường, hai lối «Báo tai nạn» và «Điểm tiềm ẩn tai nạn» gọi cùng form `InspectDutyPage` (`bao-tai-nan`, `diem-tiem-an`), ghi vào dòng nhật ký loại `tngt` / `atgt` của ca Tuần đường. Thêm hai path vào menu `tuan-duong`. Quyền mới: `rmms-mobile:patrol:accident` và `rmms-mobile:patrol:black-spot`, chỉ hai việc này.
- **Chạm:** `RmmsMobileRoleCatalog`, `index.tsx` route dưới `/tuan-duong/:sessionId/viec/:duty`, hub ca Tuần đường.
- **Xong khi:** tài khoản Tuần đường tạo được hai phiếu và thấy lại trên nhật ký ca. Tài khoản đó không mở phiếu phát hiện hay xác nhận đạt.

### W1-05 Quản lý thấy check-in và tiến độ Hạt trưởng

- **Đổi:** Home Quản lý (`menuMode === 'quan-ly'`) có một thẻ: check-in Tuần đường và Tuần kiểm trong ngày theo tuyến của khối, và việc Hạt trưởng đã giao / chưa xong. Đọc `giam-sat` và danh sách giao việc đã có. Không thêm vai mới.
- **Chạm:** `SuperviseHomeCard`, list check-in theo scope Quản lý, list công việc theo người giao là LEAD.
- **Xong khi:** tài khoản Phòng QLBT Khu và lãnh đạo Văn phòng mở thẻ này không cần vào từng ca.

### W1-06 Sự cố và ca chỉ trong đơn vị và đoạn tuyến được giao

- **Đổi:** `WhereVisibleIncidents` và list ca tuần thêm điều kiện đơn vị thực hiện cộng đoạn tuyến, khi caller không phải unrestricted. Nhà thầu BDTX chỉ thấy ca, điểm tuần, sự cố và việc của nhà thầu mình trên tuyến được giao. Tuần đường và Tuần kiểm không thấy tuyến ngoài đoạn gán. Lãnh đạo Khu và Văn phòng giữ phạm vi khối.
- **Nguồn:** Khu II (thấy sự cố tuyến khác) và Khu I mục III.3, kiến nghị 6 (nhà thầu xem chéo nhau).
- **Chạm:** `PatrolDataScope.cs`, test hai nhà thầu trên cùng khu.
- **Xong khi:** nhà thầu A không mở được ca và sự cố của nhà thầu B. Văn phòng quản lý cả hai vẫn thấy cả hai.

### W1-07 Gán tuyến thống nhất

- **Đổi:** Màn gán đoạn tuyến cho chức danh / user dùng một danh mục. Nhánh Tây hiện bằng mã `QL.HOCHIMINHNHANHTAY*`. Sau W0-02, nhánh Đông và tuyến nhánh Huế vào cùng danh mục và gán cho cả ba vai cùng đơn vị.
- **Chạm:** import `road_routes` + đoạn, màn gán tuyến hồ sơ. Không hard-code tên Huế trong UI.
- **Xong khi:** ba tài khoản mẫu cùng Văn phòng Huế thấy cùng tập tên tuyến.

### W1-08 Quyền vị trí trên trình duyệt

- **Nguồn:** Khu I mục III.1. App là trang web, quyền định vị do trình duyệt cấp.
- **Đổi:** Trước điểm tuần và phiếu cần GPS, nếu quyền vị trí đang tắt thì hiện các bước bật vị trí cho đúng trang và chặn lưu cho đến khi có tọa độ. Có tọa độ thì đi tiếp như hiện tại.
- **Chạm:** màn check-in và form phiếu trên `Linm.Web.RMMS.Mobile`.
- **Xong khi:** máy từ chối vị trí không tạo được điểm tuần «không có tọa độ». Sau khi bật, điểm tuần lưu được.

### W1-09 Sửa và hủy có lưu vết

- **Nguồn:** Khu I kiến nghị 2. Sai lý trình, sai hạng mục, sai nội dung.
- **Đổi:** Người tạo được sửa hoặc hủy dòng nhật ký và phiếu sự cố khi ca còn mở và phiếu chưa giao. Quản lý đoạn đó sửa hoặc hủy khi đã giao. Mỗi lần ghi người, lúc, trường cũ, trường mới. Hủy là `IsActive = false`, dòng vẫn truy được trong lịch sử. Phiếu đã dùng cho nghiệm thu thì khóa sửa, chỉ Quản lý khối được hủy kèm lý do.
- **Chạm:** `PatrolJournalLineService`, `IncidentRecordService.UpdateAsync` / `SoftDeleteAsync`, nút Sửa / Hủy trên điện thoại (hủy phiếu hiện chưa có nút), bảng lịch sử `Schema_FieldEditLog`.
- **Xong khi:** sửa lý trình một dòng thì sổ hiện lý trình mới và lịch sử còn lý trình cũ cùng tên người sửa.

### W1-10 Tuần kiểm đọc đủ ca tuần đường trên đoạn mình

- **Nguồn:** Khu I mục III.2 và kiến nghị 4. `tuan-kiem-context` đã giao Tuần kiểm xem và đối chiếu, không giao việc.
- **Đổi:** Trên đoạn được giao, Tuần kiểm mở được ca, điểm tuần, dòng nhật ký và phiếu do Tuần đường ghi. Chỉ đọc. Nút xác nhận đạt / chưa đạt và yêu cầu khắc phục giữ trên phiếu tuần kiểm hiện có.
- **Chạm:** menu Tuần kiểm thêm lối «Nhật ký tuần đường» lọc theo đoạn của caller. `PatrolDataScope` cho phép đọc ca tuần đường cùng đoạn, không cho `JournalWrite`.
- **Xong khi:** Tuần kiểm mở một ca tuần đường cùng đoạn và thấy điểm tuần với ảnh. Bấm ghi nhật ký hộ thì bị từ chối.

### W1-11 Xuất sổ đang có cho nghiệm thu đầu tháng 12

- **Nguồn:** Khu I kiến nghị 5. Văn phòng I.1–I.3 nghiệm thu từ 01/12/2026 dựa trên dữ liệu hệ thống.
- **Đổi:** Xuất file theo tuyến, đơn vị và khoảng ngày từ ca, điểm tuần, dòng nhật ký và sự cố đang có. Đủ cho đối chiếu nghiệm thu. Mẫu phụ lục đủ mục «Không phát sinh» vẫn là W4-04. Biểu thanh toán BDTX chưa có mẫu trong báo cáo, không tự thiết kế trong W1.
- **Chạm:** báo cáo tuần đường / tuần kiểm đã có, thêm lọc đơn vị và ngày.
- **Xong khi:** một Văn phòng xuất được sổ một tuyến trong một tuần, file có giờ, lý trình, ảnh, người ghi.

### W1-12 Hàng đợi khi mất mạng

- **Nguồn:** Khu I mục III.1, miền núi mất Internet.
- **Đổi:** Điểm tuần đã vào hàng đợi. Cùng hàng đợi cho dòng nhật ký và phiếu sự cố tạo tại hiện trường. Có mạng thì gửi, giữ thứ tự, báo dòng nào lỗi. Đăng nhập server chập chờn không xử lý bằng hàng đợi.
- **Chạm:** `offlineQueueStore` và màn «Lưu trữ».
- **Xong khi:** máy tắt mạng, ghi một điểm tuần và một phiếu, bật mạng, cả hai lên server một lần và không nhân đôi.

## Wave 2 — giao việc và báo

### W2-01 Chuyển sự cố Tuần đường → Hạt trưởng và Tuần kiểm

- **Đổi:** Trên phiếu sự cố của Tuần đường, nút «Chuyển». Người nhận mặc định là Quản lý đoạn đó và Tuần kiểm cùng đoạn. Phiếu nhận hiện ở `/thong-bao` và trên `/van-de` của người nhận, có cờ nguồn «từ tuần đường».
- **Chạm:** Incident status hoặc bảng chuyển (một hàng: ai chuyển, ai nhận, lúc nào). Không tạo phiếu thứ hai.
- **Xong khi:** Tuần kiểm thấy phiếu vừa chuyển trong thông báo mà không cần biết mã.

### W2-02 Chuông khi có sự cố mới

- **Đổi:** Tạo phiếu hoặc chuyển phiếu thì tăng overview thông báo của người nhận trong cùng đoạn (Quản lý, Tuần kiểm). Shell đã gọi `fetchNotificationOverview`. Số trên chuông tăng không cần kéo lại app.
- **Chạm:** ghi thông báo lúc tạo / chuyển, poll overview sẵn có. Đẩy nền (FCM/APNs) để sau, không chặn wave này.
- **Xong khi:** máy Tuần kiểm đang mở app thấy số chuông tăng sau khi Tuần đường bấm chuyển.

### W2-03 Góp ý sau khi đóng

- **Đổi:** Tái hiện bằng tài khoản Tuần kiểm trên phiếu Hạt trưởng đã đóng. Nếu API từ chối, cho Tuần kiểm gửi một góp ý gắn phiếu đóng. Góp ý không mở lại phiếu và không sửa hạng mục. Nếu không tái hiện được, đóng mục này kèm bước đã thử.
- **Xong khi:** hoặc góp ý trên phiếu đóng lưu được và hiện dưới phiếu, hoặc có biên bản không tái hiện.

### W2-04 Cấp Tổ, đội khi giao việc

- **Đổi:** Ô «Đơn vị bảo dưỡng» thành chọn Tổ / đội thuộc Hạt, lấy từ cây tổ chức. Hạt trưởng không còn là người nhận mặc định của chính mình. Vẫn sửa được người nhận nếu Tổ có nhiều người.
- **Chạm:** `AssignFormPage`, API người nhận theo đơn vị con của Hạt. Cây chưa có Tổ / đội thì W0 bổ sung dữ liệu tổ chức trước, form không cho gõ tên tự do.
- **Xong khi:** Hạt có hai tổ thì danh sách người nhận là người của tổ đã chọn. Giao cho đúng mình phải chủ động chọn lại.

### W2-05 Danh mục hạng mục giao việc

- **Nguồn:** Khu I mục III.2 và kiến nghị 3. Khác sáu nhóm BDTX của Khu II (W3-03).
- **Đổi:** Ô hạng mục trên `AssignFormPage` dùng danh mục W0-05. Việc Khu I chưa nêu tên thì không thêm.
- **Xong khi:** form giao việc chọn được từng việc trong file Khu I gửi. Hết việc gõ tự do cho hạng mục.

### W2-06 Nối phát hiện với giao việc và xác nhận xong

- **Nguồn:** Khu I kiến nghị 3 và nhiệm vụ 5.
- **Đổi:** Phiếu tuần đường hoặc tuần kiểm bấm giao thì tạo một việc gắn phiếu đó. Người nhận thấy việc. Hết hạn chưa xong thì hiện quá hạn. Xác nhận xong ghi trên cùng phiếu. Không tính điểm chất lượng và không tính tiền.
- **Chạm:** `AssignAsync` gắn id phiếu nguồn. Màn công việc của người nhận.
- **Xong khi:** từ một phiếu tuần đường giao được việc, người nhận báo xong, phiếu gốc hiện «đã xác nhận» và ngày xác nhận.

## Wave 3 — tên và loại việc

### W3-01 Hai tên, hai việc

- **Đổi:** Nút Home và hub tuần đường «Ghi nhận hư hỏng» đổi thành «Ghi tồn tại BDTX». Giữ một lối riêng «Sự cố bất thường». Không dùng chữ «Ghi sự cố» cho tồn tại BDTX.
- **Nhãn qua** `useFormOptions` / lookup static đang dùng (`lookupStatic.ts`). Không hard-code thêm chuỗi rải ở component.
- **Xong khi:** Home Tuần đường không còn chữ «Ghi sự cố». Hai lối tạo ra hai loại phiếu phân biệt được ở danh sách.

### W3-02 Sự cố bất thường

- **Đổi:** Một mục, các loại đúng TCCS 16 đã có mã: TNGT, hỏng xe, chướng ngại, cháy, tắc đường, thời tiết cực đoan. Thêm «Hư hỏng đột xuất» (ngoài BDTX) như một loại, không nhét vào 6 nhóm BDTX.
- **Thêm trên phiếu:** thời điểm tiếp cận, thời điểm xử lý xong, dấu «xử lý ngay». Phiếu quá hạn chưa xử lý xong hiện biểu tượng cảnh báo trên danh sách (một icon, không phải khung chat).
- **Chạm:** DTO incident hoặc dòng nhật ký, migration `Schema_*` riêng cho cột thời điểm. Seed loại nếu thêm mã mới.
- **Xong khi:** phiếu TNGT lưu đủ hai mốc giờ. Phiếu quá hạn hiện icon. Phiếu BDTX thường không hiện icon đó.

### W3-03 Sáu nhóm BDTX

- **Đổi:** Form «Ghi tồn tại BDTX» chọn một trong sáu nhóm, rồi mới tới hạng mục con đang có:

| Nhóm họ yêu cầu | Hạng mục đang có gom vào |
|------------------|--------------------------|
| Phần đường | `mat`, `nen` |
| Phần cầu | `cau` |
| Hệ thống thoát nước | `cong`, `ngam` |
| Cột mốc lộ giới | `moc` |
| Thiết bị và công trình khác | `thiet-bi` |
| Hệ thống ATGT | `atgt` |

- Hạng mục con giữ nguyên để sổ và báo cáo cũ không gãy. Nhóm là lớp chọn phía trên.
- **Xong khi:** form không liệt kê từng mã `mat`/`nen` ở cấp đầu. Danh sách lọc được theo nhóm.

## Wave 4 — ca, ký, sổ tuần đường

Làm sau wave 1–3. `tuan-kiem-context` giữ sổ tuần kiểm. Wave này chỉ sổ và ca của Tuần đường.

### W4-01 Ca trong ngày

- **Đổi:** Quản lý đơn vị QLKT đặt 2 hoặc 3 ca và giờ vào ca cho đơn vị mình. Tuần đường mở ca trong một khung giờ đó. Ngoài khung vẫn mở được nếu chọn «Đột xuất».
- **Chạm:** bảng cấu hình ca theo đơn vị, `POST patrol/sessions` kiểm tra khung. Migration `Schema_PatrolShift`.
- **Xong khi:** đơn vị đặt 2 ca thì app hiện 2 khung. Ca thứ ba không hiện. Đột xuất vẫn mở và ghi cờ đột xuất.

### W4-02 Hai chế độ tuần đường

- **Thường:** thời tiết, lý trình, ảnh tại điểm tuần. Không mở cả cây hạng mục.
- **Đột xuất:** khi có sự cố bất thường hoặc tồn tại BDTX. Form đầy đủ của wave 3.
- Điểm tuần GPS giữ như điểm có mặt. Không gộp điểm tuần vào phiếu sự cố.

### W4-03 Ký khi kết ca

- **Đổi:** Tuần đường bấm kết ca thì phải đã có chữ ký trong `sign-book`. Chưa có thì đưa tới màn ký rồi mới đóng ca. Job đóng ca quên (`PatrolSessionDayCloseRunner`) đóng ca và đánh dấu «Đóng hộ, chưa ký», không giả chữ ký.
- **Xong khi:** kết ca chủ động không có chữ ký thì ca vẫn mở. Ca bị job đóng thì sổ ghi chưa ký.

### W4-04 Sổ nhật ký tuần đường một mẫu

Thứ tự trang:

1. Tên tuyến một lần ở đầu.
2. Đầu ca và điểm tuần.
3. Công tác quản lý.
4. Tình trạng công trình.
5. Hệ thống ATGT.
6. Công tác ĐBGT – TNGT.

- Thêm vị trí: trái tuyến, phải tuyến, dải phân cách giữa. Giữ chiều đi / về.
- Mục không có dòng thì in «Không phát sinh», không bắt gõ.
- Quản lý QLKT mở sổ đã có chữ ký Tuần đường, gõ nhận xét một lần, ký xác nhận, xuất file. Nhận xét ghi vào sổ. Không nhập lại lý trình và hạng mục đã có trên dòng.
- **Chạm:** cột vị trí trên dòng nhật ký (`Schema_JournalLaneSide`), mẫu in tuần đường, màn nhận xét dùng `BookSignComment` đã có trên session.
- **Xong khi:** một ca chỉ thời tiết + điểm tuần xuất ra đủ 4 mục nghiệp vụ với chữ «Không phát sinh», và một ca có TNGT thì mục ĐBGT hiện nội dung đó.

## Wave 5 — nhận diện ảnh

### W5-01 Biển báo và hư hỏng mặt đường

- **Nguồn:** Khu I mục III.2, kiến nghị 8. Khu I thu ảnh thực tế theo nhiệm vụ 7.
- **Đổi:** Khi có bộ ảnh Khu I giao (biển báo, hư mặt đường, mỗi ảnh có nhãn đúng), mới hiệu chỉnh nhận diện. Không thu ảnh thay họ và không chặn Wave 1.
- **Xong khi:** một lô ảnh họ giao được chấm đúng hoặc sai so với nhãn, có số liệu trước và sau hiệu chỉnh.

## Lát cắt trước 26/11/2026

Làm: W0-01, W0-03, W0-04, W1-06, W1-08, W1-09, W1-10, W1-11.

Để sau 26/11: W1-01, W1-02, W1-04, W1-05, W1-07, W1-12, Wave 2, Wave 3, Wave 4, Wave 5. W1-03 gộp vào W1-10 và W1-11 nếu cùng màn sổ. W0-02 và W0-05 chờ file của Khu, không có file thì không làm phần import và danh mục.

## Thứ tự và phụ thuộc

```
W0 (tài khoản, file tuyến, đối chiếu gán, dữ liệu không rõ đơn vị, danh mục việc)
  → lát 26/11: W1-06, W1-08, W1-09, W1-10, W1-11
  → sau đó: W1-01, W1-02, W1-04, W1-05, W1-07, W1-12
W2-01 → W2-02
W2-03, W2-04, W2-05, W2-06               W2-04 chờ cây Tổ/đội · W2-05 chờ W0-05
W3-01 → W3-02, W3-03
W4-01 → W4-02 → W4-03 → W4-04
W5                                       chờ bộ ảnh Khu I
```

Wave 4 không bắt đầu khi wave 3 chưa chốt tên. Làm sổ phụ lục trước sẽ in lại đúng chữ «Sự cố» mà Khu II yêu cầu bỏ. Xuất sơ bộ cho nghiệm thu 01/12 là W1-11, đọc dữ liệu hiện có.

## Trả lời từng kiến nghị (để dùng khi họp)

| # | Kiến nghị | Trả lời |
|---|-----------|---------|
| 1 | Sửa đăng nhập, buộc đổi mật khẩu, 1 tài khoản 1 máy | Làm ở W0-01, W1-01, W1-02. Máy quản trị không bị khóa. Admin gỡ máy khi đổi điện thoại. |
| 2 | Tuần kiểm xem lại nhật ký; Tuần đường có TNGT và điểm tiềm ẩn; Quản lý xem check-in và tiến độ; đủ tuyến nhánh; đồng bộ Hồ Chí Minh Đông/Tây | W1-03 đến W1-07. Nhánh Tây đã có trong catalog. Nhánh Đông và các nhánh Huế chờ bảng của Khu II. |
| 3 | Luồng chuyển, chuông, góp ý sau khi đóng, cấp Tổ đội, chỉ thấy tuyến mình | W2 và W1-06. |
| 4 | Đổi tên BDTX, thêm hư hỏng đột xuất và sự cố bất thường, 6 nhóm | W3. Mã hạng mục con giữ để sổ cũ không mất. |
| 5 | 2–3 ca, ký khi kết ca, hai chế độ tuần, mẫu sổ, Quản lý ký và xuất | W4. Ký là chữ ký trên app, không phải chứng thư số cơ quan. |

### Khu I — kiến nghị 1 đến 10

| # | Kiến nghị | Trả lời |
|---|-----------|---------|
| 1 | Hoàn thiện trước 26/11/2026 theo Thông báo 176 | Lát cắt Wave 0 và W1-06, W1-08, W1-09, W1-10, W1-11. Các việc còn lại sau mốc. |
| 2 | Giao diện đơn giản, sửa và hủy có lưu vết | W1-09. API sự cố đã sửa và xóa mềm. Thiếu nút hủy trên điện thoại và lịch sử sửa. |
| 3 | Đủ hạng mục giao việc, nối tiến độ, chấm điểm hạn và chất lượng | Danh mục chờ file W0-05 rồi W2-05. Nối phiếu với việc là W2-06. Chấm chất lượng và tiền chưa làm. |
| 4 | Tuần kiểm thấy đủ nội dung tuần đường, xác nhận kết quả | W1-10, chỉ đọc trên đoạn được giao. |
| 5 | Thống kê, trích xuất sổ và biểu BDTX | W1-11 xuất từ dữ liệu đang có trước 01/12. Mẫu phụ lục đầy đủ là W4-04. Biểu thanh toán chờ mẫu. |
| 6 | Mỗi nhà thầu một phạm vi, Khu và Văn phòng giám sát khối mình | W1-06. |
| 7 | Chuẩn hóa tuyến, lý trình, tài sản, gỡ dữ liệu không rõ đơn vị | W0-04. Tuyến thiếu tên cụ thể thì Khu gửi bảng như W0-02. |
| 8 | Nhận diện biển báo và hư mặt đường | W5, sau khi có ảnh thực tế. |
| 9 | Phối hợp thu thập dữ liệu KCHT theo công văn 7625 | Trao đổi cấu trúc dữ liệu, không mở thêm màn trong plan này. |
| 10 | Tiếp tục dùng thử, tập huấn, lấy ý kiến các Khu | Giữ dùng thử. Không thành mục code. |

## Chưa làm trong plan này

- Enqueue queue `qlbd` / `qlbd-mobile`.
- Sửa `FEATURE-TRACKING.md`. Khi bắt đầu một wave, upsert slug tương ứng.
- Apply hai migration tuần kiểm đang bỏ qua (`Schema_TuanKiemBook`, `Schema_TuanKiemJournalInspect`) — việc của `tuan-kiem-context`, nhắc khi triển khai W1-11 nếu xuất sổ đọc các cột đó.
- Công văn 7625 và đợt thu thập dữ liệu KCHT. Plan chỉ nhận dữ liệu đã chuẩn hóa.
- Chấm điểm chất lượng và thanh toán tiền BDTX.
