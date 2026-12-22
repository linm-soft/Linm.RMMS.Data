# Plan thực hiện — Báo cáo vận hành RMMS theo 03 giai đoạn (Phòng QLBT, 17/12/2026)

> Nguồn: `Linm.RMMS.Data/ky-hop-bo/noi-dung-trao-doi/Bao cao van hanh RMMS .docx` — dự thảo báo cáo của Phòng Quản lý, bảo trì gửi Phó Cục trưởng Nguyễn Thanh Hoài (chưa có số, chưa có ngày ký; sửa lần cuối 17/12/2026). Căn cứ: Văn bản 8076/CĐBVN-QLBT ngày 23/11/2026, Quyết định 1710/QĐ-CĐBVN ngày 01/12/2026, báo cáo dùng thử của Khu I, II, III, IV từ 01/12/2026.
> Đối chiếu code ngày 18/12/2026: `MFE-Source/Linm.Web.RMMS.Mobile` (HEAD `44955ed`, 17/12) · `Linm.RMMS.WebService` · gói quyền `API-CORE/Linm.Platform.Authentication/data/navigation/sets/rmms-mobile`.
> Plan trước: `docs/plan/ky-11-19/PLAN-CHANGE.md`. Mục nào ở đó đã lên plan mà code hôm nay vẫn chưa có thì ghi rõ ở cột «Hiện trạng».
> Viết tắt đường dẫn: `M` = `Linm.Web.RMMS.Mobile/src` · `WS` = `Linm.RMMS.WebService/api`.

## Báo cáo yêu cầu gì

| Giai đoạn | Mốc | Phạm vi | Điều kiện |
|-----------|-----|---------|-----------|
| 1 | Từ 01/01/2027 | Thông tin hệ thống đường bộ · tuần đường, tuần kiểm · ghi tồn tại BDTX, sự cố · giao việc – xử lý – hậu kiểm · nhật ký điện tử | 13 nội dung Mục II đạt kiểm thử tại 04 Khu |
| 2 | Trước 01/3/2027 | Dữ liệu công trình, tài sản · kế hoạch bảo trì · bình đồ, bản đồ số · liên thông dữ liệu | Các Khu xác nhận dữ liệu · kiểm thử đạt |
| 3 | Trước 15/4/2027 | Nghiệm thu, thanh toán · báo cáo · bảng điều hành 04 cấp · hầm · PCTT · ATGT · camera | Cục có hướng dẫn về hồ sơ điện tử · kiểm thử đạt |

Việc báo cáo giao cho Công ty (Mục V):

1. Khắc phục, hoàn thiện 13 nội dung Mục II theo lộ trình.
2. Công bố phiên bản và danh mục lỗi đã sửa.
3. Bố trí đầu mối hỗ trợ thường trực, có thời hạn phản hồi.
4. Lập kế hoạch chi tiết Giai đoạn 2, Giai đoạn 3 gửi Cục **trước 25/12/2026**.

Nguyên tắc của báo cáo: chức năng nào chưa đạt kiểm thử thì chuyển sang giai đoạn sau. Đến hết Giai đoạn 3 nghiệm thu, thanh toán vẫn theo hồ sơ giấy, dữ liệu RMMS chỉ để đối chiếu.

Tiêu chí kiểm thử do Phòng KHCN, MT và HTQT cùng Trung tâm KT và CNĐB phía Bắc xây dựng. Cột «Xong khi» dưới đây là đề xuất của mình để gửi họ, chưa phải tiêu chí chính thức.

## Tổng hợp 13 nội dung Giai đoạn 1

Còn 14 ngày đến 01/01/2027. Mức: **Có** = code đã đáp ứng · **Một phần** · **Chưa**.

| TT | Nội dung | Mức | Thiếu chính |
|----|----------|-----|-------------|
| 1 | Toàn vẹn dữ liệu | Một phần | Dòng nhật ký, phiếu tuần kiểm, form đang gõ mất khi đóng tab · chưa có lưu nháp |
| 2 | Tài khoản, phân quyền | Một phần | Phạm vi lọc theo người, không theo nhà thầu / đoạn tuyến · chưa có cấp Hạt · cờ mở quyền giao diện còn bật |
| 3 | Luồng giao việc khép kín | Một phần | Chưa chuyển việc Công ty → Hạt · tuần kiểm chưa có quyền giao · đóng không cần ảnh sau xử lý và xác nhận |
| 4 | Thông báo, cảnh báo | Một phần | Chưa có thông báo đẩy · bộ lọc «Quá hạn» tính sai (đã tìm ra nguyên nhân) · hộp thư chung cả công ty |
| 5 | Làm việc khi mất sóng | Một phần | Dòng nhật ký và phiếu tuần kiểm chưa vào hàng đợi |
| 6 | Định vị, lý trình | Một phần | Không nhập được Km354A · vị trí trái/phải/dải phân cách thiếu ở nhật ký tuần đường và phiếu tồn tại |
| 7 | Thuật ngữ, danh mục | Một phần | «Tồn tại BDTX» và «Sự cố» còn chung một phiếu, một danh sách · danh mục BDTX là danh sách cứng trong code |
| 8 | Nhật ký điện tử | Một phần | Mẫu in chưa có giờ ca · chưa có «nội dung giao việc» · kết ca không buộc ký |
| 9 | An toàn tác nghiệp trên cao tốc | Chưa | Ảnh thư viện đang bị từ chối có chủ đích · chưa có đánh dấu nhanh |
| 10 | Hiệu năng, thiết bị | Một phần | Chưa công bố cấu hình thiết bị tối thiểu · chưa có số đo tải |
| 11 | Hướng dẫn, hỗ trợ | Một phần | Chưa có đầu mối và thời hạn phản hồi bằng văn bản |
| 12 | Giao diện, cây chức năng | Một phần | Lỗi 404 đã tìm ra nguyên nhân · còn ô «Tính năng đang phát triển» · cây chức năng chưa theo dự thảo 2.0 |
| 13 | Sao lưu, an toàn dữ liệu | Chưa | Không có job sao lưu, không có quy trình khôi phục · nhật ký thao tác chỉ phủ vài phân hệ · chưa có hồ sơ cấp độ |

Không nội dung nào đạt trọn. Hai nội dung đang ở mức «Chưa» là 9 và 13.

---

## Chi tiết Giai đoạn 1

### G1-01 Toàn vẹn dữ liệu

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Không mất nhật ký, check-in, tồn tại, dữ liệu BDTX khi thoát app hoặc đăng nhập lại | Điểm tuần và phiếu tồn tại/sự cố lưu qua hàng đợi thì còn (localStorage theo user, ảnh ở IndexedDB; đăng xuất không xóa; cùng user đăng nhập lại thì đồng bộ tiếp) — `M/services/offlineQueue/store.ts:77-83`, `ownerCleanup.ts:11-33`. Dòng nhật ký, phiếu tuần kiểm và mọi form chưa bấm lưu thì mất. Đăng nhập user khác trên cùng máy sẽ xóa hàng đợi của user trước. | Đưa dòng nhật ký và phiếu tuần kiểm vào cùng hàng đợi (chung với G1-05). Trước khi xóa hàng đợi của user trước phải cảnh báo còn bao nhiêu bản ghi chưa gửi. |
| Tự lưu nháp | Chỉ form tồn tại/sự cố có nháp, ghi `sessionStorage`, chỉ đọc lại sau khi quay về từ màn chụp — đóng tab là mất (`IncidentCreatePage.tsx:231-301`). Form nhật ký, giao việc, tuần kiểm, check-in chỉ có hộp hỏi khi rời trang. | Nháp theo user + form, ghi `localStorage` khi gõ, khôi phục khi mở lại, xóa khi lưu xong. Áp cho: phiếu tồn tại/sự cố, dòng nhật ký, giao việc, phiếu tuần kiểm. |
| Ca tuần tự kết thúc theo cấu hình | Có: `PatrolShiftAutoEndRunner` kết ca tuần đường tại giờ hết ca + 30 phút, chạy 15 phút/lần, bật/tắt bằng `Patrol:ShiftAutoEnd*` (cấu hình chung toàn hệ thống). Đợt tuần kiểm không tự kết. | Kiểm tra giá trị đang bật trên production. Hỏi Phòng QLBT: «theo cấu hình» là một mức chung hay từng đơn vị tự đặt; có áp cho tuần kiểm không. |

**Xong khi:** đang gõ dở một dòng nhật ký, tắt hẳn trình duyệt, mở lại thì nội dung còn. Đăng xuất rồi đăng nhập lại, bản ghi chưa gửi vẫn lên server đúng một lần.

### G1-02 Tài khoản, phân quyền

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Mô hình Cục – Khu – Văn phòng – Nhà thầu/BOT – Hạt – nhân viên | Cây đơn vị có ORG, HQ, ADV, REG (Khu), VP, SU, ROOM. Đối tác có SO_GTVT, BOT, DOANH_NGHIEP. **Chưa có cấp Hạt / tổ đội.** Tài khoản chỉ giữ chữ (`OrgCode`, `KhuCode`, `VanPhong`…), không có liên kết tới nhà thầu — `OrgUnitService.cs:16-25`, `AppUserEntity.cs:25-34`. | Thêm cấp Hạt dưới nhà thầu. Gắn tài khoản với nhà thầu/BOT và Hạt bằng khóa, không bằng chữ. Cần migration `Schema_*` + nhập lại dữ liệu tổ chức từ danh sách các Khu. |
| Mỗi tài khoản chỉ thấy dữ liệu trong phạm vi | Ca tuần, tồn tại/sự cố, công việc đang lọc **theo người** (grant). Không lọc theo nhà thầu, không kiểm đoạn tuyến trên bản ghi; trưởng nhóm còn thấy mọi việc chưa giao — `PatrolDataScope.cs:213-238, 1188-1235`, `WorkOrderService.cs:1291-1400`. Cờ `UI_PERMISSION_OFF = true` (`M/services/auth/uiPermission.ts:6`) đang mở nút giao, đóng, công việc, tuần ở khoảng 15 file; API vẫn kiểm quyền. W1-06 của plan 11-19 chưa vào code. | Lọc theo đơn vị (nhà thầu/Hạt) + đoạn tuyến được giao. Tắt `UI_PERMISSION_OFF` sau khi rà gói quyền từng vai, nếu không người dùng sẽ thấy nút mà API từ chối. |
| Nhà thầu liên kết đúng Văn phòng phụ trách | Danh mục đã có `PartnerUnit.VpOrgCode` và đoạn tuyến gán cho đối tác dưới Văn phòng, nhưng code phạm vi không đọc. Văn phòng chỉ thấy người nhà thầu khi ô chữ `VanPhong` của tài khoản trùng tên. | Cho phạm vi của Văn phòng đọc quan hệ nhà thầu → Văn phòng đã có trong danh mục. Rà dữ liệu `VpOrgCode` cho 22 nhà thầu Khu I và các Khu còn lại. |
| Liên kết tài khoản tuần kiểm với tuần đường | Có khi bật «xem theo tuyến quản lý»: đoạn tuyến tuần kiểm quản lý kéo theo mọi người có đoạn làm việc trùng — `ManagedRouteScope.cs:13-37`. Gói RMMS-TUAN-KIEM thiếu `supervise:read`; màn đang hiện nhờ cờ mở quyền. | Thêm `supervise:read` vào gói tuần kiểm trước khi tắt cờ. Bật «xem theo tuyến quản lý» và khai đoạn tuyến cho tài khoản tuần kiểm của 04 Khu. |

**Xong khi:** nhà thầu A không mở được ca, tồn tại, việc của nhà thầu B cùng Khu; Văn phòng phụ trách cả hai thấy cả hai; tuần kiểm mở được ca tuần đường trên đoạn mình. Thử với cờ mở quyền đã tắt.

### G1-03 Luồng giao việc khép kín

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Giao việc ngay từ bản ghi tồn tại | Có: nút «Giao việc xử lý» trên chi tiết, việc lưu `IncidentId` — `IncidentDetailPage.tsx:515-523`. | Không. |
| Người giao chọn thời hạn | Có: hạn tự điền theo thời gian TT 41, có «Sửa hạn»; BE bắt buộc — `AssignDueBox.tsx:39-92`. | Không. |
| Nhiệm vụ cấp Công ty đến được cấp Hạt | Chưa: giao tiếp trên một việc sẽ tạo **việc mới** cùng tồn tại, không có liên kết việc cha. BE có `PUT` đổi người nhận nhưng app không gọi. Tên tổ là chữ tự do. | Nút «Chuyển cho Hạt» trên việc: đổi người nhận, giữ một việc, ghi lịch sử chuyển. Phụ thuộc cấp Hạt ở G1-02. |
| Tuần kiểm, lãnh đạo Văn phòng, Khu chỉ đạo trực tiếp | Quyền `incident:assign` chỉ có ở MANAGER-RMMS, ADMIN. Tuần kiểm không giao được. API giao việc trên công việc lại kiểm bộ quyền khác (`work:complete`…) nên tuần đường gọi được còn quản lý có thể không — hai cổng lệch nhau. | Thống nhất một mã quyền giao việc cho cả hai API. Cấp cho tuần kiểm, lãnh đạo Văn phòng, Khu. |
| Chỉ đóng sau khi có ảnh sau xử lý và tuần kiểm xác nhận | Chưa: đóng tồn tại chỉ kiểm không còn việc mở, quyền chỉ cần `incident:read`; tồn tại không có việc thì đóng không cần ảnh, không cần xác nhận. Đường Báo xong (bắt ảnh) → chờ duyệt → «Đạt» đã có, nhưng `POST /complete` bỏ qua cả ảnh lẫn duyệt — `IncidentRecordService.cs:597-622`, `WorkOrderService.cs:726-785`. | Chặn đóng khi chưa có ảnh sau xử lý + xác nhận «Đạt» của tuần kiểm. Đóng tồn tại cần mã quyền riêng. Khóa hoặc bỏ `POST /complete`. |

**Xong khi:** từ một tồn tại giao cho Công ty, Công ty chuyển xuống Hạt, Hạt báo xong kèm ảnh, tuần kiểm xác nhận, tồn tại mới đóng. Thử đóng trước bước xác nhận thì bị từ chối.

### G1-04 Thông báo, cảnh báo

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Thông báo đẩy khi phát sinh tồn tại, sự cố, được giao việc | Có thông báo trong app theo người (giao việc, chuyển việc, có tồn tại mới gửi quản lý) qua `Linm.Platform.Notification.Client`, hiện ở chuông khi bật `VITE_ENABLE_NOTIFICATION`. **Không có đẩy nền** (không Web Push / FCM / APNs). Hộp thư `/thong-bao` cũ liệt kê chung cả công ty, cờ đã đọc dùng chung, API để ẩn danh — `NotificationInboxService.cs:49, 237-261`. | Web Push qua service worker. Trên iPhone chỉ nhận được khi người dùng đã «Thêm vào màn hình chính» — phải ghi trong hướng dẫn. Hộp thư lọc theo người nhận, đã đọc theo người, bỏ ẩn danh. |
| Cảnh báo quá hạn tính đúng theo hạn đã giao | Lỗi đã rõ: điều kiện là `DueAt <` 0 giờ ngày kế tiếp của ngày «đến» trong bộ lọc, không so với giờ hiện tại. Bộ lọc mặc định và ô ở hub đều đặt từ = đến = hôm nay, nên việc hạn 17 giờ hôm nay đã bị đếm «Quá hạn» từ sáng. Nhãn trên từng thẻ lại so với giờ hiện tại nên hai chỗ lệch nhau — `WorkOrderService.cs:135-147, 1166-1173`, `CucDashboardRules.cs:52-68`. | Đổi điều kiện thành `DueAt <` giờ hiện tại ở cả danh sách và số đếm bảng điều hành. Sửa nhỏ, làm ngay. |

**Xong khi:** việc hạn 17:00 hôm nay không nằm trong «Quá hạn» lúc 10:00 và có lúc 17:01. Máy khóa màn hình vẫn nhận báo khi được giao việc.

### G1-05 Làm việc khi mất sóng

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Lưu dữ liệu, ảnh, tọa độ, thời gian thực tế khi không có mạng | Vào hàng đợi: điểm tuần (tuần đường, tuần kiểm), tồn tại/sự cố, ảnh. Mở ca tự dựng từ điểm tuần sớm nhất khi đồng bộ. **Dòng nhật ký và phiếu tuần kiểm chỉ chạy khi có mạng** — `InspectDutyPage.tsx:185`, `InspectJournalLinePage.tsx:150`. Giờ ghi và tọa độ lúc lưu được giữ; server chỉ kẹp giờ tương lai. Ảnh lưu tọa độ nhưng không lưu giờ chụp. W1-12 của plan 11-19 mới xong một nửa. | Đưa dòng nhật ký và phiếu tuần kiểm vào hàng đợi. Lưu giờ chụp cho từng ảnh. |
| Tự đồng bộ khi có mạng | Có: tự chạy khi có mạng, cũ trước, `clientRequestId` chống trùng, từng mục ghi lỗi và số lần thử, có màn thử lại — `syncBind.ts:603-660`. | Không. |
| Qua nửa đêm | Điểm tuần ghi lúc mất sóng sau 0 giờ được gom theo ngày, có thể bị mở thành ca mới của ngày hôm sau — `syncBind.ts:317-328`. | Gom theo ca đang mở, không theo ngày (chung với G1-08). |
| Kiểm thử thực tế trên đoạn miền núi | Chưa có biên bản thử. | Thử cùng một Khu trên đoạn mất sóng thật (Khu II, III có đường Hồ Chí Minh nhánh Tây), ghi số bản ghi tạo / số lên server. |

**Xong khi:** tắt mạng, ghi 1 điểm tuần, 1 tồn tại, 1 dòng nhật ký, 1 phiếu tuần kiểm kèm ảnh; bật mạng, cả bốn lên server một lần, giờ và tọa độ là lúc ghi.

### G1-06 Định vị, lý trình

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Tự quy đổi GPS sang lý trình | Có API `GET map/km-resolve`. Chỉ màn check-in tự điền khi GPS dịch ≥ 10 m. Các form khác phải bấm «Định vị» rồi chọn — `RouteChainageField.tsx:312`. | Tự điền lý trình khi mở form nhật ký, tồn tại/sự cố, tuần kiểm; vẫn cho sửa tay. |
| Lý trình có ký tự (Km354A) | Chưa: ô nhập là số, parser `\d+`, BE lưu `int Post` — `routeChainage.ts:57-61`, `KmParts.cs:7, 53`. | Thêm hậu tố chữ cho cột km: ô nhập, parser, BE, cột DB (migration `Schema_*`, liên quan 9 bảng đã có cặp cột KM + mét của `input-ly-trinh`, trong đó 2 migration còn chưa apply — `GAP-LT-01`), sắp xếp và quy đổi GPS. Việc lớn nhất của mục này. |
| Trái tuyến, phải tuyến, dải phân cách giữa | Danh sách Trái/Phải/Giữa/Hai bên/Khác chỉ có ở phiếu tuần kiểm. Nhật ký tuần đường và phiếu tồn tại/sự cố không có ô này. W4-04 của plan 11-19 chưa làm. | Thêm ô vị trí vào hai form còn lại, đổi nhãn đúng chữ báo cáo. Cột mới cần migration. |
| Vị trí điểm đơn | Mỗi form cố định một kiểu: nhật ký chỉ điểm, phiếu tuần kiểm chỉ đoạn, tồn tại tùy loại tài sản. | Cho chọn điểm đơn hoặc đoạn trên phiếu tồn tại và phiếu tuần kiểm. |
| Tải được ảnh chụp dọc | Không có giới hạn chiều ảnh trong code; ảnh thu nhỏ về cạnh dài 2560. Chưa tái hiện được lỗi Khu báo. | Xin Khu máy, trình duyệt và ảnh lỗi rồi tái hiện. Chưa tái hiện thì chưa sửa. |

**Xong khi:** nhập và lưu được «Km354A+200», danh sách sắp đúng thứ tự giữa Km354 và Km355; phiếu tồn tại lưu được «phải tuyến» và in ra đúng.

### G1-07 Thuật ngữ, danh mục

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Tách «Tồn tại BDTX» với «Sự cố» theo TCCS 16 | BDTX là một giá trị `Kind` trong cùng phiếu «Vấn đề», chung form và danh sách. Chữ «Tồn tại BDTX» chưa có ở đâu trong app. W3-01, W3-02 của plan 11-19 chưa làm; plan `docs/plan/web-rmms-incident/implement-plan.md` (17/12) đang mở cùng vùng này. | Hai lối vào, hai danh sách, hai nhãn: «Tồn tại BDTX» và «Sự cố (TCCS 16)». Giữ một bảng và API `incident`, tách bằng `Kind`. Nhãn qua lookup, không gõ cứng. |
| Thống nhất danh mục hạng mục BDTX | Một danh mục chung nhưng là danh sách cứng trong C# theo loại tài sản (`IncidentChecklistRules.cs:233-257`), còn ô «Tự ghi hạng mục». Nghiệm thu dùng danh mục TT 41 riêng. | Chuyển thành danh mục trong DB, nhóm theo 6 phần (đường, cầu, thoát nước, mốc lộ giới, thiết bị và công trình khác, ATGT), dùng chung cho ghi tồn tại, giao việc, nghiệm thu. Nội dung danh mục phải do Cục chốt — mình không tự đặt. |

**Xong khi:** trang ca tuần đường có hai nút riêng; danh sách «Tồn tại BDTX» không lẫn TNGT, chướng ngại; bốn Khu chọn cùng một danh mục hạng mục.

### G1-08 Nhật ký điện tử

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Mẫu gọn, đủ thời gian ca | Mẫu in chỉ có «Bắt đầu ngày / Hết quyển ngày» và giờ từng điểm tuần; giờ vào ca, kết ca chỉ hiện trên màn hình — `PatrolOfficialForm.tsx:62-63`. | In giờ bắt đầu – kết thúc từng ca trên mẫu. |
| Không tách ca qua 00h00 | Server không tách ca lúc nửa đêm. Riêng điểm tuần ghi khi mất sóng sau 0 giờ có thể thành ca mới (xem G1-05). | Sửa cách gom hàng đợi. Xin Khu một ca bị tách cụ thể để đối chiếu, vì có thể họ gặp đúng trường hợp này. |
| Có ghi chú, nội dung giao việc, nhận xét | Có ghi chú và nhận xét (người nhận, người duyệt, ghi chú khi ký). **Chưa có «nội dung giao việc»** trên nhật ký; việc giao chỉ nằm ở công việc. | Nhật ký hiện các việc đã giao trong ca (đọc từ công việc theo ca), không thêm ô gõ tay. |
| Xem và xuất lại sau khi kết thúc ca | Có: cả hai nhật ký xem theo khoảng ngày đến 62 ngày, xuất Word và in / lưu PDF — `RoadJournalPage.tsx`, `InspectJournalPage.tsx`. Chưa xuất Excel. Nhật ký tuần đường dựng từ điểm tuần, không từ dòng nhật ký. | Xác nhận với Phòng QLBT có cần Excel không. Đưa dòng nhật ký vào bản xuất. |
| Ký xác nhận trên phần mềm | Người duyệt ký bằng ảnh chữ ký đã đăng ký + PIN, ký xong khóa sổ. Kết ca không buộc ký; tuần đường chưa tự ký. W4-03 của plan 11-19 chưa làm. | Tuần đường ký khi kết ca; ca bị tự kết thì ghi «chưa ký», không giả chữ ký. |

**Xong khi:** ca 22:00 – 06:00 ra một ca trên sổ, bản in có giờ vào ca, kết ca, các việc đã giao, chữ ký tuần đường và người xác nhận.

### G1-09 An toàn tác nghiệp trên cao tốc

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Cho tải ảnh đã chụp có tọa độ GPS và thời gian | Ngược lại: app **cố ý từ chối** ảnh thư viện («Chỉ nhận ảnh chụp trực tiếp bằng camera»), không đọc EXIF, EXIF bị bỏ khi thu nhỏ — `nativeCapture.ts:48-52, 72-78`. | Cho chọn ảnh thư viện, đọc tọa độ và giờ từ EXIF, lưu kèm nguồn «ảnh tải lên». Ảnh không có tọa độ trong EXIF thì từ chối. |
| Đánh dấu nhanh, hoàn thiện tại vị trí dừng an toàn | Chưa có trạng thái «chưa hoàn thiện» cho điểm tuần, tồn tại, dòng nhật ký. | Nút đánh dấu nhanh: lưu tọa độ + giờ + loại, trạng thái «cần bổ sung»; hoàn thiện sau, giữ tọa độ và giờ lúc đánh dấu. |
| Không buộc dừng đỗ liên tục trên làn xe chạy | Không có luật khoảng cách tới điểm. Check-in không cần GPS; tồn tại online cần có GPS bất kỳ; dòng nhật ký luôn cần GPS. Luật 30 m chỉ ở màn nhận diện ảnh. | Không sửa luật. Hai việc trên là đủ. |

Cần chốt trước khi làm: luật «chỉ nhận ảnh chụp trực tiếp» là để chống ảnh cũ, ảnh giả. Báo cáo chỉ nêu yêu cầu cho tuyến cao tốc. Đề xuất mở ảnh thư viện theo cấu hình tuyến cao tốc, tuyến còn lại giữ như hiện nay — cần Phòng QLBT đồng ý bằng văn bản vì ảnh hưởng giá trị chứng cứ của nhật ký.

**Xong khi:** trên tuyến cao tốc, đánh dấu nhanh khi xe đang chạy, tới trạm dừng mở lại bổ sung ảnh từ thư viện; bản ghi giữ tọa độ, giờ lúc đánh dấu và tọa độ, giờ của ảnh.

### G1-10 Hiệu năng, thiết bị

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Tải ảnh, gửi dữ liệu, giao việc ổn định, không treo | Ảnh được nén trước khi tải (JPEG 0,85, cạnh dài 2560, ảnh ≤ 2 MB giữ nguyên), tối đa 10 ảnh, 10 MB, có thử lại — `shrinkPhoto.ts`, `mediaUpload.ts`. Chưa có số đo trên máy và mạng thực tế. | Xin Khu II, IV thao tác và máy cụ thể bị treo. Đo thời gian tải 10 ảnh trên 3G. Có số rồi mới quyết sửa gì. |
| Công bố cấu hình thiết bị tối thiểu | Chưa có. Trang cài đặt HDSD chỉ có ảnh Safari/Chrome trên iOS 18/26. | Thử trên dải máy các Khu đang dùng, công bố phiên bản iOS, Android, trình duyệt, RAM tối thiểu trên trang hướng dẫn. Thêm cảnh báo trong app khi trình duyệt dưới mức đó. |

### G1-11 Hướng dẫn, hỗ trợ

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Tài liệu và video theo từng vai | Có trang HDSD (`docs/hdsd/`) và bộ dựng video. Chưa rà đủ theo từng vai của bản sẽ vận hành 01/01. | Dựng lại sau khi chốt giao diện G1-12, không trước. |
| Tập huấn | Việc phối hợp với các Khu. | Lịch tập huấn 04 Khu trong tuần cuối tháng 12. |
| Đầu mối hỗ trợ thường trực, có thời hạn phản hồi | Trong app có «Góp ý» (`/toi/gop-y`). Chưa có tên, số điện thoại, thời hạn phản hồi bằng văn bản. | Văn bản nêu đầu mối, kênh, giờ trực, thời hạn phản hồi theo mức độ. Việc của Công ty, không phải code. |

### G1-12 Giao diện, cây chức năng

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Trang chủ 03 lối vào | Có: Thông tin về hệ thống đường bộ · Hoạt động quản lý, bảo trì đường bộ · Đường dây nóng — `PublicHomePage.tsx:30-45`. | Không. |
| Cây chức năng theo dự thảo 2.0 | `/dbvn` đang có 7 ô. Dự thảo 2.0 có 9 mục theo trình tự công việc: Bảng điều hành · Kế hoạch bảo trì · Quản lý tài sản KCHT · Tuần đường – Tuần kiểm · Tồn tại BDTX · Sự cố (TCCS 16) · Sổ nhật ký điện tử · Nghiệm thu, Thanh toán · Báo cáo, thống kê; nhóm chuyên đề: PCTT · ATGT · Hầm. Tab đáy: Trang chủ · Việc của tôi · «+» · Thông báo · Tôi. | Sắp lại hub theo 9 mục + nhóm chuyên đề. Đổi tab đáy. Phụ thuộc G1-07 (tách hai mục Tồn tại / Sự cố). |
| Tên gọi thống nhất | Còn «Vấn đề», «Hoạt động», «Công việc» lệch với tên trong dự thảo. | Đổi nhãn qua lookup. |
| Ẩn mục chưa có màn hình | Đang hiện «Tính năng đang phát triển»: 12 dòng Khu × BDTX/SCĐK/SCĐX ở `/ke-hoach` · Thanh toán ở `/nghiem-thu` · 4 dòng `/thien-tai` · 2 dòng `/atgt` · Báo cáo định kỳ, đột xuất ở `/bao-cao`. | Ẩn các dòng này cho đến giai đoạn của chúng. |
| Sửa lỗi 404 «Biểu đồ, phân tích» | Nguyên nhân: ô mở `/bao-cao/khu` chạy được; bấm một Khu thì đi `/cuc/{mã}`, route đó đã gỡ ngày 05/12, route đúng là `/khu/:khuKey` — `M/pages/WebRmmsCuc/paths.ts:1, 7-12`, `CucZoneBoardPage.tsx:87`. Hai nút «Vận hành», «Hạ tầng» trong `CucKhuPage.tsx:119-120` hỏng cùng kiểu. | Sửa ba hàm dựng đường dẫn trong `paths.ts`. Sửa nhỏ, làm ngay. |

**Xong khi:** đi hết mọi ô từ trang chủ bằng tài khoản từng vai, không gặp 404 và không gặp «Tính năng đang phát triển».

### G1-13 Sao lưu, an toàn dữ liệu

| Yêu cầu | Hiện trạng | Việc phải làm |
|---------|-----------|---------------|
| Sao lưu định kỳ, phương án khôi phục | Không có job, script, workflow sao lưu trong các repo. Chỉ có một dòng việc chưa tích ở `docs/context/29-ONPREM-SERVER-STT66.md:127`. | Job sao lưu hằng ngày cho DB và kho file, lưu bản ở nơi khác máy chủ chính. Viết quy trình khôi phục và **khôi phục thử một lần**, ghi thời gian. |
| Nhật ký thao tác người dùng | `DocumentHistoryService` (bảng `rmms_document_histories`) chỉ ghi cho tài khoản, chức vụ, ca tuần, ký sổ. Tồn tại/sự cố có lịch sử riêng. Công việc, dòng nhật ký, phiếu tuần kiểm chưa ghi. | Mở rộng ghi lịch sử cho công việc, dòng nhật ký, phiếu tuần kiểm, đăng nhập. |
| Xác định cấp độ an toàn hệ thống thông tin | Tài liệu thiết kế máy chủ nhắm cấp độ 2 (NĐ 85/2016, TT 12/2022), chưa có hồ sơ đề xuất cấp độ được duyệt. | Lập hồ sơ đề xuất cấp độ. Chủ quản hệ thống là Cục nên Cục phê duyệt; Công ty soạn thuyết minh. Mốc 01/01 chỉ kịp nộp hồ sơ, không kịp có quyết định. |

**Xong khi:** có bản sao lưu của ngày hôm trước, có biên bản khôi phục thử, hồ sơ cấp độ đã nộp.

---

## Thứ tự làm Giai đoạn 1

| Đợt | Việc | Lý do |
|-----|------|-------|
| A — sửa ngay | G1-04 bộ lọc «Quá hạn» · G1-12 lỗi 404 và ẩn mục placeholder · G1-13 job sao lưu + khôi phục thử | Nhỏ, nguyên nhân đã rõ, hai lỗi đầu được nêu đích danh trong báo cáo |
| B — chặn vận hành | G1-02 phạm vi theo đơn vị + tắt cờ mở quyền · G1-03 chặn đóng khi thiếu ảnh và xác nhận, quyền giao việc · G1-01 lưu nháp · G1-05 nhật ký và phiếu tuần kiểm vào hàng đợi | Báo cáo gọi tên: mất dữ liệu, phân quyền sai địa bàn, chu trình chưa khép kín |
| C — tên và form | G1-07 tách Tồn tại / Sự cố · G1-12 cây chức năng 2.0 · G1-06 vị trí trái/phải, tự điền lý trình · G1-08 mẫu in, ký khi kết ca | G1-12 chờ G1-07; mẫu in chờ tên gọi chốt |
| D — việc lớn | G1-02 cấp Hạt + G1-03 chuyển việc xuống Hạt · G1-06 Km354A · G1-04 thông báo đẩy · G1-09 ảnh thư viện + đánh dấu nhanh · G1-07 danh mục BDTX trong DB | Đụng schema hoặc đổi luật đang có; cần Cục chốt đầu vào |
| E — không phải code | G1-10 cấu hình tối thiểu, đo tải · G1-11 tài liệu, tập huấn, đầu mối · G1-13 hồ sơ cấp độ | Làm song song |

```
A  ──────────────────────────────► phát hành ngay, ghi vào danh mục lỗi đã sửa
B  G1-02 phạm vi ─► tắt UI_PERMISSION_OFF ─► G1-03 quyền giao / chặn đóng
   G1-01 nháp, G1-05 hàng đợi (cùng vùng code offlineQueue)
C  G1-07 tách tên ─► G1-12 cây 2.0 ─► G1-11 dựng lại HDSD, video
   G1-06 vị trí ─► G1-08 mẫu in
D  G1-02 cấp Hạt ─► G1-03 chuyển xuống Hạt
   G1-06 Km354A (apply 2 migration GAP-LT-01 trước)
```

Đợt A, B, C là phần có thể nhắm cho 01/01/2027. Đợt D gồm năm việc khó xong và kiểm thử kịp trong 14 ngày: cấp Hạt, Km354A, thông báo đẩy, ảnh thư viện, danh mục BDTX. Báo cáo cho phép chức năng chưa đạt chuyển sang giai đoạn sau, nhưng cả năm đều nằm trong 13 điều kiện bắt buộc — nếu không kịp phải báo Phòng QLBT sớm, không để tới ngày kiểm thử.

Migration: mọi thay đổi bảng theo `dotnet ef migrations add Schema_*` (cặp `.cs` + `.Designer.cs`). Hai migration `input-ly-trinh` và hai migration tuần kiểm (`Schema_TuanKiemBook`, `Schema_TuanKiemJournalInspect`) còn chưa apply — apply trước khi thêm cột mới.

---

## Giai đoạn 2 — trước 01/3/2027

| Nội dung báo cáo | Hiện trạng | Việc phải làm |
|------------------|-----------|---------------|
| Bổ sung dữ liệu tài sản còn thiếu (cầu, mặt đường, hầm) · «Tra cứu thông tin tài sản» · «Hiện trạng tài sản» · chuẩn hóa danh mục | Có màn thật: `/tai-san/tra-cuu`, danh sách theo loại (cầu, hầm…), `/tai-san/ket-cau`, `/giam-sat/tai-san`. Chưa có màn tên «Hiện trạng tài sản»; tình trạng mặt đường chỉ có ở MFE Report. | Màn «Hiện trạng tài sản» trên điện thoại. Nhập dữ liệu thiếu — phụ thuộc file các Khu gửi và xác nhận. |
| Đủ tuyến nhánh quốc lộ · thống nhất tên, ký hiệu (nhánh Đông, nhánh Tây đường Hồ Chí Minh, cao tốc) · phân định đường trực tiếp quản lý, BOT, quốc lộ phân cấp | Catalog có nhánh Tây, chưa có nhánh Đông và các nhánh Huế (W0-02 plan 11-19 chờ file Khu). Chưa có thuộc tính phân định ba loại. | Nhận bảng tuyến từ các Khu rồi import; không tự đặt mã. Thêm thuộc tính loại quản lý cho tuyến/đoạn. |
| Kế hoạch bảo trì: lập, phê duyệt, theo dõi BDTX, SCĐK, SCĐX theo Khu | `/ke-hoach`: 12 dòng Khu là placeholder; «Thông tin chung» chỉ liệt kê công việc. Chưa có lập, duyệt. | Phân hệ mới. Cần mẫu kế hoạch và quy trình duyệt của Cục. |
| Bình đồ tuyến, bản đồ số · cập nhật tài sản bằng nhận diện ảnh | Có: bình đồ duỗi thẳng (`StraightPlanView`) + bản in, `/ban-do`, `/ban-do-so`, nhận diện ảnh tài sản `/tai-san/ai` có bước người duyệt. | Kiểm thử với dữ liệu thật của 04 Khu. Độ chính xác nhận diện phụ thuộc ảnh thực tế (W5 plan 11-19). |
| Liên thông CSDL tài sản KCHT đường bộ và trạm đếm xe | Chưa có tích hợp nào. | Cần Cục cung cấp đặc tả kết nối, tài khoản, mẫu dữ liệu hai hệ thống. Chưa có thì chưa ước lượng được. |

Điều kiện tiên quyết của báo cáo: các Khu rà soát, xác nhận dữ liệu tài sản, tuyến trước khi vận hành. Mốc nhận dữ liệu từ Khu phải nằm trong kế hoạch gửi Cục.

## Giai đoạn 3 — trước 15/4/2027

| Nội dung báo cáo | Hiện trạng | Việc phải làm |
|------------------|-----------|---------------|
| Nghiệm thu, thanh toán: Sổ theo dõi kết quả BDTX tự liên kết từ việc đã xong · mã hiệu công việc, đơn giá · tách biểu mẫu đầu tư công và BOT | Sổ kết quả BDTX đã tự dựng từ tồn tại và công việc (`BdtxBookRules.cs`). Phiếu nghiệm thu dùng danh mục TT 41. Chưa có đơn giá, chưa tách mẫu BOT. Thanh toán là placeholder. | Mã hiệu + đơn giá, hai bộ biểu mẫu, phân hệ thanh toán. Cần biểu mẫu và đơn giá của Cục. |
| Báo cáo định kỳ, đột xuất theo biểu mẫu Khu và Cục · xuất Excel, Word, PDF | Điện thoại: thống kê chạy, định kỳ và đột xuất là placeholder. MFE Report có khoảng 20 báo cáo xuất Excel. Word/PDF mới có cho nhật ký và bình đồ. | Cần bộ biểu mẫu báo cáo của Khu và Cục. |
| Bảng điều hành 04 cấp có khoan sâu, cộng dồn · giám sát dạng cây đến từng nhân viên | Có Cục → Khu (phần khoan sâu đang hỏng, sửa ở G1-12). Chưa có cấp Văn phòng, đơn vị, chưa có cây tới nhân viên. | Thêm hai cấp + cây giám sát. Dựa trên cây tổ chức của G1-02. |
| Phân hệ hầm: sổ tuần hầm, biểu mẫu nội nghiệp | Có mục kiểm tra hầm trong phiếu tồn tại và danh sách tài sản hầm. Chưa có sổ tuần hầm. | Phân hệ mới, cần mẫu sổ. |
| PCTT · ATGT (TNGT, điểm đen, vi phạm hành lang, phiếu kiểm tra cầu) · camera | PCTT, ATGT trên điện thoại là placeholder; MFE Report có trang TNGT, vi phạm hành lang, kiểm tra cầu. Camera có `/camera-tuan`, `/giam-sat/ban-do-camera`. PCTT đã có context và plan view/quyền ở `docs/plan/ky-11-19/`. | Dựng màn điện thoại cho PCTT, ATGT. |
| 02 – 03 ca/ngày · tuần đường đột xuất · khai báo nghỉ, bàn giao lý trình · 01 tài khoản 01 thiết bị | Có ghi chú bàn giao khi kết ca và danh sách thiết bị ở `/toi/thiet-bi`. Chưa có cấu hình số ca theo đơn vị, khai báo nghỉ, bàn giao lý trình, khóa một máy. Plan giờ ca ở `docs/plan/patrol-shift-hours/plan.md`; W1-02, W4-01 plan 11-19 chưa làm. | Theo hai plan đã có. |

Điều kiện tiên quyết của báo cáo: Cục có văn bản hướng dẫn về giá trị sử dụng của nhật ký, hồ sơ điện tử. Việc này của Cục; Công ty góp phần mô tả kỹ thuật (ký bằng ảnh chữ ký + PIN, khóa sổ sau ký, lịch sử sửa).

---

## Việc phải gửi Cục trước 25/12/2026

| # | Tài liệu | Lấy từ |
|---|----------|--------|
| 1 | Kế hoạch chi tiết Giai đoạn 2, Giai đoạn 3 | Hai bảng trên + mốc nhận dữ liệu, biểu mẫu từ Cục và các Khu |
| 2 | Phiên bản và danh mục lỗi đã sửa | Bắt đầu bằng đợt A |
| 3 | Đầu mối hỗ trợ, kênh, thời hạn phản hồi | G1-11 |
| 4 | Danh sách đầu vào cần Cục, Khu cung cấp | Mục dưới |

## Cần Cục và các Khu cung cấp

| # | Nội dung | Cho việc | Từ ai |
|---|----------|----------|-------|
| 1 | Danh sách Hạt, tổ đội của từng nhà thầu và Văn phòng phụ trách | G1-02, G1-03 | 04 Khu |
| 2 | Danh mục hạng mục BDTX thống nhất | G1-07 | Phòng QLBT |
| 3 | Đồng ý bằng văn bản cho ảnh thư viện trên tuyến cao tốc | G1-09 | Phòng QLBT |
| 4 | Ca bị tách qua 0 giờ, ảnh dọc không tải được, thao tác bị treo: máy, tài khoản, thời điểm cụ thể | G1-06, G1-08, G1-10 | Khu I, II, IV |
| 5 | «Tự kết thúc theo cấu hình»: mức chung hay từng đơn vị | G1-01 | Phòng QLBT |
| 6 | Tiêu chí và kịch bản kiểm thử 13 nội dung | Toàn bộ Giai đoạn 1 | Phòng KHCN, MT và HTQT · Trung tâm KT và CNĐB phía Bắc |
| 7 | Bảng tuyến thiếu, dữ liệu tài sản đã xác nhận | Giai đoạn 2 | 04 Khu |
| 8 | Đặc tả kết nối CSDL tài sản KCHT và trạm đếm xe | Giai đoạn 2 | Cục |
| 9 | Biểu mẫu kế hoạch bảo trì, báo cáo, nghiệm thu – thanh toán (đầu tư công, BOT), đơn giá, sổ tuần hầm | Giai đoạn 2, 3 | Cục |

## Chưa làm trong plan này

- Chưa sửa code, chưa tạo migration, chưa enqueue queue `qlbd` / `qlbd-mobile`.
- Chưa sửa `FEATURE-TRACKING.md`. Khi bắt đầu một đợt thì upsert slug tương ứng.
- Chưa ước lượng ngày công từng việc.
- File báo cáo đang ở `ky-hop-bo/noi-dung-trao-doi/`, ngoài quy ước `{yyyy-mm-dd}-trao-doi-rmms/dau-vao/` của `ky-hop-bo/README.md`. Chưa chuyển, chưa thêm dòng vào bảng «Các kỳ», chưa chạy lại `rag_index.py index`.
- Báo cáo của Khu III, Khu IV kỳ tháng 12 chưa có trong repo; plan này chỉ đọc bản tổng hợp của Phòng QLBT.
