# Plan triển khai «Phương án giao diện RMMS» (Ver 18.12.2026)

Ngày lập: 2026-12-19 · Trạng thái: **chờ duyệt** · Ưu tiên: web mobile (`Linm.Web.RMMS.Mobile`) trước, web desktop sau.

## 1. Nguồn và cách đối chiếu

| Nguồn | Đã dùng thế nào |
|---|---|
| `Phương án giao diện RMMS (Ver 18.12.2026).pdf` (37 trang) | Đọc toàn bộ chữ + 14 hình điện thoại (trang 3, 5, 8, 11–14, 18, 21, 24, 27, 29, 32, 35). Hình web (trang 6–7, 9–10, 15–17, 19–20, 22–23, 25–26, 28, 30–31, 33–34, 36) **chưa phân tích** — để dành pha web. |
| `design/RMMS___…18_Phân_hệ….html` | Prototype **web desktop** (sidebar, chọn vai, bản đồ, biểu đồ). Mới xem cấu trúc, chưa dùng cho pha điện thoại. |
| Code `Linm.Web.RMMS.Mobile` nhánh `dev` | Liệt kê route trong `src/index.tsx` + dò từ khóa từng tính năng. |
| Harness `docs/harness` | `harness-check` 2026-12-19: 30/34 card **stale**, menu stale → chỉ dùng làm bản đồ, kết luận «đã có / chưa có» lấy từ code. |

Phân loại dưới đây dựa trên route và từ khóa, **chưa đọc sâu từng màn**. Bước `intake` của mỗi task sẽ xác nhận lại phạm vi trước khi làm.

## 2. Việc cần bạn quyết trước (chặn layout)

| # | Câu hỏi | Vì sao |
|---|---|---|
| Q1 | Thanh dưới 4 nút (Trang chủ · Giới thiệu · Hướng dẫn · Hỗ trợ) thay 5 tab hiện tại (Trang Chủ · Hoạt động · Vấn đề · Công việc · Tôi)? Nếu thay: «Tôi», «Vấn đề», «Công việc», «Chấm công», «Lưu trữ» đi đâu? | Câu trong PDF mục IV bị bỏ lửng. Đề xuất: Vấn đề/Công việc vào Tuần kiểm › Tồn tại BDTX; «Tôi» vào icon người ở header trang chủ; Chấm công, Lưu trữ vào «Tôi». |
| Q2 | Phần A «Thông tin» và C «Đường dây nóng» mở cho khách không đăng nhập? | Hiện `/thong-tin` → bắt đăng nhập. Mở công khai = đổi quyền API (mạng lưới, bản đồ, tài sản). |
| Q3 | «Tồn tại BDTX» = bản ghi «Vấn đề» (`van-de`) hiện có, đổi tên và thêm bước? Hay loại bản ghi mới? | Quyết định mô hình dữ liệu của N2, N4, N1, N8. Đề xuất: dùng lại `van-de` + `cong-viec`, thêm trường. |
| Q4 | Vai Cục đã bỏ ngày 05/12. Thiết kế mới cần 4 cấp xem Cục › Khu › Văn phòng › Hạt. Dựng lại theo **cấp đơn vị của tài khoản** (không phải «vai Cục»)? | Nền của B1 và mọi bộ lọc đơn vị. |
| Q5 | Các trình tự cần Cục xác nhận (PDF mục IV): 5 bước kế hoạch, 4 bước xử lý vi phạm, bước 1/bước 2 khắc phục thiên tai, trình tự thanh toán, 4 mức tình trạng tài sản, cách tính «độ phủ». | Plan ghi theo hình; chưa đối chiếu quy định. |

## 3. Nhóm L — đã có nghiệp vụ, chỉ bổ sung layout

Cách làm: trực tiếp bằng `/convert-layout-rmms` → `/rmms-implement-new-layout-feature` (kèm `/rmms-header-shared`, `/implement-web-mobile-card`). Không qua queue. Quy tắc 16: route và màn cũ giữ nguyên cho tới khi bạn xác nhận.

| ID | Màn thiết kế (trang PDF) | Hiện có | Việc layout |
|---|---|---|---|
| L1 | Trang chủ (3) | `/trang-chu` 3 cửa | Giữ nguyên. Thanh dưới theo Q1. |
| L2 | Menu Hoạt động 8 dòng (3) | `/dbvn` 7 ô | Đổi thành danh sách 8 dòng đúng thứ tự B1–B8, dòng phụ, badge đếm; thêm dòng B1 (trỏ N1). |
| L3 | A. Thông tin: 2 thẻ + 4 số (5) | `/thong-tin` 3 thẻ · `/mang-luoi` · `/ban-do-so` | Gộp còn 2 thẻ, thêm ảnh + 4 số liệu; danh sách tuyến thêm chip lọc; màn «Bản đồ số & tra cứu» 2 tab. |
| L4 | B2 hub 3 thẻ ảnh (11) | `/tuan` 3 ô (ô 3 = Vấn đề và công việc) | Ô 3 thành «Sổ nhật ký»; thẻ ảnh + badge. |
| L5 | Tuần đường hub, Trong ca, Kết ca (12) | `/tuan-duong`, mở ca, điểm tuần, kết ca, nhật ký, ký | Xếp lại: thẻ ca hôm nay, 2 nút lớn, nhóm «Tuần đường» / «Sự cố & tình huống khẩn cấp»; màn trong ca có thanh tiến độ. |
| L6 | Tuần kiểm hub, Đang tuần kiểm, Kết ca (14) | `/tuan-kiem`, mở đợt, nhóm/việc, sổ, ký | 3 ô số, 2 nút, nhóm «Tuần kiểm» / «Tồn tại BDTX, giao việc»; đánh giá Đạt/Chưa đạt theo hạng mục. |
| L7 | Sổ nhật ký 5 dòng (11) | 4 sổ đã có route | Gom vào 1 màn, chip kỳ, badge số chờ ký. Dòng «Sổ tuần hầm» → N5. |
| L8 | QLTS hub, Tra cứu, Chi tiết (18) | `/quan-ly-tai-san`, `/tai-san/tra-cuu{,/:id}` | Ô tìm + 4 số + 2 thẻ lối vào + lưới 7 nhóm; chi tiết thêm khối «Liên quan». |
| L9 | Nghiệm thu BDTX tháng, Ký biên bản (24) | `/nghiem-thu/*` lập phiếu, chấm, ký số | Bố cục thẻ theo hình; phần ĐTC/BOT, khối lượng, thanh toán → N8. |
| L10 | Hub Kế hoạch / ATGT / PCTT / Báo cáo (21, 27, 29, 32) | Hub có, phần lớn dòng là placeholder | Chỉ dựng khung hub + ô số; nội dung thuộc N7, N9, N10, N11. |

## 4. Nhóm N — chưa có, cần định nghĩa nghiệp vụ

Mỗi mục = 1 task chạy `yarn run-feedback` (lý do ở §6). «Nền» = code hiện có tận dụng được.

### N0. Cây đơn vị 4 cấp và phạm vi xem (làm trước)
- **Nghiệp vụ:** mỗi tài khoản thuộc 1 cấp (Cục / Khu / Văn phòng / Hạt); mở đúng cấp mình; cấp trên xem được cấp dưới, không ngược lại. Mọi số liệu tổng hợp lọc theo cây này.
- **UI:** breadcrumb `Cục › Khu II › VP II.4 › Hạt…` và chip chọn đơn vị dùng chung cho mọi màn.
- **BE:** API cây đơn vị theo tài khoản; chuẩn hóa tham số phạm vi cho các API tổng hợp. Nền: `IPatrolDataScope`, org-tree, `/khu/:khuKey`.
- **Chờ:** Q4.

### N1. B1 — Bảng dữ liệu điều hành (PDF 8)
- **Vai:** lãnh đạo Cục, Khu, Văn phòng; Hạt trưởng.
- **Luồng:** mở bảng cấp mình → bấm thẻ đơn vị xuống cấp dưới → bấm ô số mở danh sách đã lọc → Đôn đốc / Giải trình / Xem → xuất Excel, PDF.
- **Số liệu:** % ca tuần đúng tần suất, tồn tại đang mở, việc quá hạn, sự cố đang xử lý, nhật ký chờ ký, % tiến độ kế hoạch; thẻ đơn vị (ca x/y, đang xử lý, quá hạn); cảnh báo (bỏ ca, trễ quá 30 phút, sự cố lớn). Cấp Hạt: từng nhân viên tuần đường (trạng thái, độ phủ) + tồn tại của Hạt.
- **Quy tắc:** quá hạn tính theo hạn do người giao chọn; «Đôn đốc» gửi thông báo cho người được giao và ghi lịch sử; «Giải trình» bắt nhập lý do.
- **BE:** 1 API tổng hợp theo đơn vị + kỳ; API danh sách việc quá hạn; API đôn đốc; xuất file.
- **Nền:** `CucKhuPage`, `CucZoneBoardPage`, `CucOpsPage`, `tan-suat`, counts của `van-de` / `cong-viec`.
- **Phụ thuộc:** N0; số «tiến độ kế hoạch» cần N7 (trước đó ẩn ô).

### N2. Tuần đường — ghi tồn tại BDTX, việc được giao, khai báo nghỉ (PDF 12)
- **Ghi tồn tại BDTX trong ca:** ảnh (chụp hoặc chọn ảnh đã chụp có GPS + thời gian) → lý trình tự quy đổi từ GPS, sửa được, nhận dạng có chữ (Km354A) → vị trí Trái / Phải / Giữa-dải phân cách / Một điểm → nhóm hạng mục (phần đường, phần cầu, thoát nước, cột mốc-lộ giới, thiết bị-công trình khác, hệ thống ATGT) → hư hỏng chọn nhanh theo nhóm → ghi chú → «Lưu tồn tại – gửi Hạt trưởng».
- **Mất sóng:** lưu trên máy, tự đồng bộ; banner đếm số bản ghi chờ.
- **Hub:** «Việc được giao cho tôi» kèm hạn; «Ca gần đây».
- **Kết ca:** tóm tắt (thời gian, phạm vi, độ phủ, điểm tuần, tồn tại, sự cố); nhật ký tự điền, đoạn không có ghi nhận tự ghi «Không phát sinh»; ký rồi mới kết thúc.
- **Khai báo nghỉ, bàn giao lý trình:** chọn ngày/ca nghỉ + người thay; người thay nhận ca; Hạt trưởng thấy trên B1.
- **Nền:** `phan-anh` / `IncidentCreatePage`, `/input-ly-trinh`, `luu-tru`, kết ca + ký, bàn giao trong `CloseSessionPage`.
- **Chờ:** Q3, cách tính độ phủ (Q5).

### N3. Sự cố & tình huống khẩn cấp — vi phạm hành lang, đấu nối (PDF 13)
- **Màn hub:** 3 số (sự cố đang xử lý, vi phạm hành lang, đấu nối-lối mở); nút «Báo sự cố», «Ghi nhận vi phạm»; nhóm Sự cố giao thông (TNGT · chướng ngại vật, hỏng xe, cháy xe · sạt lở, ngập lụt, thời tiết) và Vi phạm kết cấu hạ tầng (hành lang ATĐB · đấu nối, lối mở trái phép).
- **Ghi nhận vi phạm:** vị trí GPS + trái/phải; loại (lấn chiếm, xây dựng trái phép, đấu nối-lối mở, họp chợ-buôn bán, quảng cáo, khác); khoảng cách tới mép đường; ảnh; mô tả; «Lưu – gửi Văn phòng QLĐB».
- **Quy tắc:** vi phạm đi 4 bước Phát hiện → Thông báo → Phối hợp xử lý → Đã giải tỏa; ghi nhận mới trùng vị trí đã giải tỏa → tự gắn nhãn «Tái vi phạm» và hiện lần trước; TNGT tự chuyển số liệu sang ATGT (N9).
- **BE:** entity vi phạm + lịch sử bước; phân loại sự cố theo TCCS 16; so khớp vị trí để phát hiện tái vi phạm.
- **Nền:** `tuan-duong/su-co`, `bien-ban` / kiến nghị hành lang.
- **Chờ:** 4 bước xử lý (Q5); bán kính coi là «cùng vị trí».

### N4. Tuần kiểm — tồn tại BDTX theo bước, hậu kiểm, yêu cầu xử lý ngay (PDF 14)
- **Vòng đời tồn tại:** Phát hiện, chờ giao việc → Đã giao, đang xử lý → Chờ hậu kiểm → Đạt (đóng) / Yêu cầu làm lại (quay về đang xử lý). Quá hạn là cờ tính từ hạn, không phải bước.
- **Màn:** 3 số (đang mở, đang xử lý, quá hạn); nút «Ghi tồn tại BDTX», «Giao việc xử lý»; danh sách theo bước; bản đồ tồn tại.
- **Hậu kiểm:** ảnh trước / sau cạnh nhau, dòng thời gian (phát hiện, giao, xử lý xong), nhận xét, «Xác nhận đạt» / «Yêu cầu làm lại» (bắt nhập lý do). Chỉ tuần kiểm xác nhận mới đóng.
- **Yêu cầu xử lý ngay:** nội dung, gửi tới (Hạt trưởng, lãnh đạo công ty, lãnh đạo VP), mức độ Khẩn / Trong ngày / Thường, thời hạn, biện pháp tạm thời; gửi kèm thông báo đẩy; theo dõi Đã gửi → Đã nhận → Đang xử lý.
- **BE:** thêm bước + hạn + ảnh sau xử lý vào `van-de` / `cong-viec`; API hậu kiểm; API yêu cầu xử lý ngay + notification.
- **Nền:** `van-de`, `cong-viec` (giao việc, tiến độ, trao đổi), `/add-notification`. Chưa có code hậu kiểm.
- **Chờ:** Q3.

### N5. Sổ tuần hầm
- Sổ ghi kết quả kiểm tra công trình hầm theo ca: giao việc, kết quả, ký. **Chưa có mẫu sổ** trong PDF → cần bạn cung cấp biểu mẫu trước khi định nghĩa trường.

### N6. Hiện trạng tài sản (PDF 18)
- **Nghiệp vụ:** mỗi tài sản có 1 trong 4 mức: Tốt / Trung bình / Kém / Hư hỏng nặng. Nhân viên cập nhật tại hiện trường: app tìm tài sản gần nhất theo GPS → chọn mức → bộ phận (theo loại tài sản) → ảnh → mô tả → «Gửi cập nhật – chờ duyệt». Lãnh đạo Văn phòng duyệt thì dữ liệu mới thay; từ chối bắt nhập lý do. Tài sản Kém / Hư hỏng nặng vào danh sách «Cần chú ý» và được gợi ý sang Kế hoạch bổ sung (N7).
- **UI:** thanh tỷ lệ 4 màu theo 7 nhóm; danh sách cần chú ý; form cập nhật; màn duyệt.
- **BE:** trường tình trạng + bảng đề nghị cập nhật (chờ duyệt / duyệt / từ chối) + lịch sử; API tổng hợp theo nhóm.
- **Nền:** `tai-san`, `/tai-san/dieu-chinh`, AssetService.
- **Chờ:** định nghĩa 4 mức, danh mục bộ phận theo loại (Q5).

### N7. B4 — Kế hoạch bảo trì (PDF 21)
- **6 loại:** QL-BDTX · sửa chữa định kỳ · sửa chữa đột xuất · PCTT, bão lũ · kiểm định và quan trắc · kế hoạch bổ sung.
- **Tổng quan:** % tiến độ (hạng mục xong / tổng), kinh phí giao, đã giải ngân; từng loại 1 dòng có %.
- **Công trình:** 5 bước Chuẩn bị → Thiết kế → Chọn thầu → Thi công → Nghiệm thu; mỗi bước có ngày kế hoạch và ngày thực tế; trễ → nhãn «Chậm N ngày». Chi tiết: giá trị, nhà thầu, khối lượng, giải ngân, tài sản liên quan, văn bản.
- **QL-BDTX:** lưới 12 tháng đã / đang / chưa nghiệm thu; tháng đang nghiệm thu lấy 3 chỉ số tự động (ca đúng tần suất, tồn tại xử lý đúng hạn, nhật ký đã ký); nút chuyển sang Nghiệm thu (N8).
- **Kế hoạch bổ sung:** VP đề xuất (từ gợi ý N6 hoặc nhập tay) → Khu xem → Cục chấp thuận.
- **BE:** entity kế hoạch năm, công trình, mốc bước, giải ngân, đề xuất bổ sung. Nền: work order chỉ đọc ở `/ke-hoach/thong-tin`.
- **Chờ:** nguồn dữ liệu kế hoạch và giải ngân (nhập tay hay import); 5 bước (Q5).

### N8. B5 — Nghiệm thu mở rộng và thanh toán (PDF 24)
- Tách tab Đầu tư công / Dự án BOT.
- **Đợt nghiệm thu BDTX tháng:** tự tổng hợp ca đúng tần suất, tồn tại đúng hạn, kết quả tuần kiểm, nhật ký-Sổ BDTX đã ký, tồn tại chưa xong → đánh giá chung + giá trị.
- **Bảng khối lượng:** dòng lấy từ Sổ theo dõi kết quả BDTX; mã hiệu, đơn giá tự điền theo hợp đồng; bấm dòng xem việc, ảnh, vị trí.
- **Ký biên bản:** lần lượt nhà thầu → cán bộ tuần kiểm → lãnh đạo VP; xuất PDF.
- **Thanh toán:** hồ sơ đề nghị; tiến trình Nhà thầu lập → VP kiểm tra → Khu phê duyệt → kiểm soát chi, thanh toán; hồ sơ kèm theo.
- **Nền:** `nghiem-thu` (phiếu BDTX, chấm tiêu chí, ký số), `Linm.RMMS.Contract`. Chưa có code thanh toán.
- **Chờ:** bảng mã hiệu-đơn giá theo hợp đồng; khác biệt BOT; trình tự thanh toán (Q5). **Phụ thuộc:** N4, N7.

### N9. B6 — An toàn giao thông (PDF 27)
- **Sự cố, TNGT:** số vụ / chết / bị thương so cùng kỳ; biểu đồ tháng; vụ việc lấy từ «Báo sự cố» của tuần đường (N3), cơ quan chức năng cập nhật nguyên nhân chính thức.
- **Điểm đen, điểm tiềm ẩn:** hồ sơ điểm (số vụ 12 tháng, giải pháp, % tiến độ), trạng thái Đề xuất → Đang xử lý → Đã xử lý, theo dõi 6 tháng sau xử lý.
- **Tổ chức giao thông:** đoạn hạn chế tốc độ, phân luồng đang áp dụng (tạm thời / cố định / theo thời tiết), đề xuất điều chỉnh chờ Khu duyệt.
- **Báo cáo ATGT:** tháng, quý, năm, xuất file (dùng khung N11).
- **Nền:** hub `/atgt` (2 dòng placeholder). **Phụ thuộc:** N3.

### N10. B7 — Phòng chống thiên tai (PDF 29)
- **Trạng thái ứng phó:** banner khi Khu kích hoạt; 3 số (điểm ách tắc, điểm sạt lở-ngập, điểm xung yếu).
- **Tình hình ứng phó:** danh sách điểm (Ách tắc / Hạn chế 1 làn / Cấm qua / Đã thông), dự kiến thông xe, phân luồng; chi tiết có diễn biến theo giờ, người-máy tại chỗ.
- **Báo cáo nhanh từ hiện trường:** GPS, loại thiệt hại, tình trạng giao thông, mức ngập-chiều dài, biện pháp đã làm, ảnh; gửi kèm thông báo đẩy tới VP, Khu, Cục.
- **Điểm xung yếu; Phương án PCTT và TKCN; Vật tư, phương tiện dự phòng** (tồn so định mức theo kho, điều động); **Lực lượng ứng trực**; **Thiệt hại, khắc phục** bước 1 (thông xe) / bước 2 (khôi phục) → chuyển đề xuất kinh phí sang Kế hoạch (N7).
- **Nền:** hub `/thien-tai` (4 dòng placeholder), `docs/tinh-nang/pctt`. **Chờ:** bước 1 / bước 2 (Q5), định mức vật tư.

### N11. B8 — Báo cáo, thống kê (PDF 32)
- **Báo cáo định kỳ:** 8 loại (QLBT tháng, tuần đường, tuần kiểm, ATGT, PCTT, kế hoạch, nghiệm thu, tổng kết năm); trạng thái Chưa đến kỳ → Đang tổng hợp → Đã tổng hợp → Đến hạn chờ ký → Đã gửi. Số liệu tự điền (ô xanh), người lập chỉ thêm nhận định-kiến nghị; ký số và gửi cấp trên; xuất Word, Excel, PDF.
- **Báo cáo nhanh** theo yêu cầu; **Thống kê theo chỉ tiêu** (chọn chỉ tiêu, phạm vi, thời gian, nhóm theo; lưu mẫu; gửi tự động theo lịch); **Báo cáo đã gửi**.
- **Nền:** `/bao-cao/thong-ke`, `/bao-cao/:mod`, `/implement-print-pdf-word`. **Phụ thuộc:** làm sau cùng vì lấy số từ N2–N10.
- **Chờ:** biểu mẫu báo cáo thật của Cục.

### N12. C — Đường dây nóng (PDF 35)
- **Người dân (không đăng nhập):** màn Đường dây nóng → «Gọi» mở bảng chọn nơi gọi, gợi ý đơn vị quản lý đoạn đang đứng theo GPS → sau cuộc gọi đề nghị gửi kèm ảnh, vị trí. «Gửi phản ánh»: nội dung, vị trí tự động, ảnh, mô tả, số điện thoại → nhận mã phản ánh → theo dõi tiến trình → xem kết quả có ảnh trước-sau và chấm sao.
- **Phía cơ quan:** tiếp nhận, hệ thống tự xác định đơn vị theo tọa độ → thông báo cán bộ VP (quá 2 giờ chưa xem thì báo Khu) → phân loại thành tồn tại BDTX / sự cố / vi phạm hành lang / không thuộc phạm vi → giao Hạt + hạn → tuần kiểm hậu kiểm → tự báo kết quả cho người gửi.
- **BE:** API công khai (giới hạn tần suất, chống spam), bảng phản ánh + mã + tiến trình, nhật ký cuộc gọi, danh bạ đường dây nóng theo đơn vị, quy đổi tọa độ → đơn vị.
- **Nền:** `HotlinePage` hiện chỉ có 1 số điện thoại cố định. **Phụ thuộc:** N0, N4. **Chờ:** Q2.

## 5. Thứ tự đề xuất

| Đợt | Nội dung | Ghi chú |
|---|---|---|
| 0 | Trả lời Q1–Q5 | Chặn L1–L2 và N0. |
| 1 | L1–L10 | Dựng khung mới, nghiệp vụ cũ chạy nguyên. |
| 2 | N0 → N4 → N2 → N3 | Lõi hiện trường; N4 trước vì bước + hạn là nền của N1, N8, N12. |
| 3 | N1 → N12 | Điều hành và đường dây nóng dùng dữ liệu đợt 2. |
| 4 | N6 → N9 → N10 | |
| 5 | N7 → N8 → N11 → N5 | Cần nhiều dữ liệu và biểu mẫu từ Cục nhất. |
| 6 | Web desktop | Phân tích hình web trong PDF + file HTML, lập plan riêng. |

PDF mục IV nêu các lỗi nghiêm trọng (mất dữ liệu, phân quyền, luồng giao việc, quy đổi lý trình, hiệu năng) phải xong trước. Danh sách đó nằm ở `ky-hop-bo/yeu-cau-khac-phuc`. Phần Tuần đường – Tuần kiểm (sửa phản ánh trước, rồi N0, N2 – N5 chi tiết hơn) đã gộp ở `docs/plan/tuan-duong-tuan-kiem/PLAN.md` (20/12/2026).

## 6. Chạy bằng workflow nào

| Nhóm | Workflow | Lý do |
|---|---|---|
| L1–L10 | Làm trực tiếp trong chat: `/convert-layout-rmms` → `/rmms-implement-new-layout-feature` | Không đổi nghiệp vụ, không cần BE. |
| N0–N12 | `yarn run-implement --pack plan --plan <file này>` (mode mới, 2026-12-19) | Scan các heading `### N…` ở §4 thành task queue `qlbd`, MFE `Linm.Web.RMMS.Mobile`. Chuỗi Data-analy → PO → Design → (duyệt) → SA → TL → Dev → QA; approve và verify trên board `/qldb-workflow` như `run-implement`. |
| Pha web desktop | `yarn run-implement` (queue `qlbd`) qua `/add-task` | Chuỗi demo → real cho màn web. |

Lệnh (chạy trong `AI-AutoCode`):

```
yarn run-implement --pack plan --plan "D:/AI-QLBD/Linm.RMMS.Data/ky-hop-bo/new-lay-out-2.0/PLAN.md" --features n0,n4 --target web
```

- Mỗi task vào queue ở trạng thái chờ Approve; bấm Approve trên board thì mới bắt đầu phân tích.
- Tắt «Auto approve all» trên board để tự duyệt bước design trước khi code.
- Bỏ `--features` = cả 13 mục; thêm `--enqueue-only` = chỉ xếp hàng, không mở dashboard / worker.
