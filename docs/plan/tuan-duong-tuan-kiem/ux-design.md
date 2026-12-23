# UX design — Tuần đường, Tuần kiểm

`/ux-design` · 2026-12-20 · Trạng thái: **đã chốt phương án cả 9 bộ khung (Step 4, 20/12)** — xem §5. Code theo `STATUS.md`.
Prototype (Design canvas, riêng tư): https://claude.ai/artifact/4SrLPmcNaps9k444cVK2Ve — dựng 20/12/2026 từ working tree mobile ngày 20/12.
Plan việc: [`PLAN.md`](PLAN.md). Step 0 (`ux_brainstorm`): chưa hỏi — bỏ vòng hỏi mở vì yêu cầu đã có bằng văn bản của 3 Khu; nếu bạn muốn chạy brainstorming thì nói trước khi dựng prototype.

## 1. Yêu cầu, viết lại

Người tuần đường và tuần kiểm dùng điện thoại ngoài hiện trường, nhiều đoạn mất sóng, có đoạn cao tốc không được dừng lâu. Họ cần: mở ca nhanh, ghi cái mình thấy theo cách gọi của nghề (tình trạng công trình, sự cố, vi phạm), biết chắc đã lưu, và cuối ca có sổ đúng mẫu để ký. Người quản lý (Hạt trưởng, Văn phòng, Khu) cần thấy đúng người của mình, giao việc ngay từ cái vừa được ghi, được báo khi có việc và khi quá hạn. Các Khu phản ánh: không biết đã lưu chưa, không thấy dữ liệu cấp dưới, giao việc đứt giữa chừng, tên gọi «sự cố» sai nghĩa, sổ in dàn trải và tách ca qua đêm, màn hình khó nhận biết hơn bản trước.

**Câu hỏi mở (một câu):** trong một ca, người tuần đường của bạn ghi nhiều nhất là cái gì — điểm tuần để chứng minh đã đi, hay tồn tại để giao xử lý? Câu trả lời quyết định nút nào to nhất ở màn trong ca.

## 2. Vấn đề theo màn

Số dòng ở HEAD mobile `36d554b`. «Đã mở» = tôi tự đọc; còn lại lấy từ card harness 04/12 (card đang stale) và lượt rà 19/12 — mở lại trước khi vẽ.

| # | Màn | Vấn đề | Bằng chứng | Phản ánh |
|---|---|---|---|---|
| 1 | Hub tuần đường — khi có mạng là `/cong-tac?vai=td` (`/tuan-duong` tự chuyển sang đây, `roleTabs.ts:109-124`; layout cũ chỉ còn khi mất sóng) | Bốn nhóm xếp dọc (Hoạt động · Báo cáo · Bản đồ · Khác) + ô «Chung» (Lưu trữ, Chấm công); nút «Mở ca» to ngang «Ghi điểm tuần» dù đang trong ca | `PatrolHubPage.tsx` `layout="role-tab"`, `CongTacPage.tsx` (đã mở 20/12) | Lỗi 51 |
| 2 | Hub tuần đường | Số bản ghi chờ gửi nằm cuối màn, trong ô «Lưu trữ» của nhóm «Chung» | `CommonTiles.tsx` (đã mở 20/12) | Lỗi 1, 2, 36 |
| 3 | Hub tuần đường | Thẻ ca hiện «Độ phủ %» luôn là 0 | `PatrolHubPage.tsx:198`, app gửi 0 ở `:288` | Lỗi 28 |
| 4 | Hub tuần đường | Nút đỏ «Ghi nhận hư hỏng» dẫn tới phiếu gọi là «sự cố» | `PatrolHubPage.tsx:370-382` | Lỗi 50 |
| 5 | Hub tuần đường | Tải ca không lọc loại → đợt tuần kiểm đang chạy có thể thành thẻ chính | `PatrolHubPage.tsx:153,189` | — |
| 6 | Hub | Không khóa «Mở ca», «Ghi điểm tuần» với tài khoản chỉ xem | `PatrolHubPage.tsx:115` | Lỗi 11 |
| 7 | Trong ca `/tuan-duong/:id` | Hai tab Thao tác · Chi tiết ca; nội dung kiểm tra phải đi qua «Ghi điểm tuần» hoặc «Ghi nhận sự cố», không có lối ghi theo nhóm công trình | `PatrolDetailPage.tsx:777-886` | Lỗi 46, 49; Khu I |
| 8 | Trong ca | Kết ca gọi thẳng API, không qua màn tóm tắt; màn `ket-ca` (bàn giao, tạm dừng) không có nút dẫn tới từ hub hay chi tiết ca | `PatrolDetailPage.tsx:414-434`; card §6 | Lỗi 41, 47 |
| 9 | Ghi điểm tuần | Một form gánh cả bằng chứng có mặt (GPS, cột Km, ảnh) lẫn nội dung kiểm tra (sự cố có / không, xử lý tại chỗ) | `CheckInSheet.tsx:1155-1180` | Lỗi 49 |
| 10 | Ghi điểm tuần, phiếu tồn tại | Không chọn được trái / phải / dải phân cách; phiếu ép Từ Km – Đến Km | Bộ chọn chỉ có ở phát hiện tuần kiểm | Lỗi 32, 33 |
| 11 | Mọi form TĐ – TK | Lỗi hiện nguyên văn «API request failed» | 19 màn in `err.message` | Lỗi 26 |
| 12 | Việc tuần kiểm, dòng sổ, sổ của đợt | Rời màn không hỏi, gõ dở mất | Ba file không có `useLeaveConfirm` (đã mở, grep 20/12) | Lỗi 1 |
| 13 | Hub tuần kiểm `/tuan-kiem` | Nhãn «Mở ca», «Mã ca», mã `TD-` cho đợt tuần kiểm | `InspectHubPage.tsx:242`; `PatrolSessionService.cs:1830` | K4 |
| 14 | Hub tuần kiểm | Không có danh sách «Chờ kiểm tra kết quả»; yêu cầu của tuần kiểm mở form giao việc trống | `InspectRequestPage.tsx:179-184` | Lỗi 12, 18, 22 |
| 15 | Đợt tuần kiểm | Sáu ô việc; dòng sổ thiếu cột của Mẫu 01 (ý kiến đơn vị BDTX, mức độ, thời gian hoàn thành) | `inspectGroups.ts:10`; `InspectJournalLinePage.tsx:103-107` | Lỗi 37, 38 |
| 16 | Phiếu tồn tại | Kết quả đánh giá của tuần kiểm không hiện trên phiếu; không có ảnh trước – sau cạnh nhau | — | Lỗi 24 |
| 17 | Nhật ký tuần đường, bản in | Bảng in liền một mạch (xếp theo người → ca nhưng không có dòng ngăn ca, không khối ký cuối ca); in theo ngày thì ca qua đêm bị cắt ở 0 giờ vì máy chủ lọc theo giờ điểm tuần; cột 1 lấy ngày từ chuỗi ISO nhưng giờ theo máy (`formatViWhen`); tên tuyến lặp từng dòng; cột Ghi chú luôn trống; 6 cột HTML chia đều, khác bản Word. Màn hình thì ca không bị tách (đã đọc lại 20/12) | `RoadJournalPage.tsx:119-141,171-196`; `PatrolOfficialForm.tsx:62-63,139-144` | Lỗi 37 |

## 3. Luồng trạng thái (Step 1b)

Luật bằng chứng theo `example/status-flow.md`: mốc Bắt đầu và Kết thúc bắt ảnh chụp tại chỗ + GPS, thiếu ảnh thì nút khóa; người đánh giá khác người làm.

### 3.1 Ca tuần đường

| Mốc | Ai bấm | Điều kiện mở nút | Bằng chứng bắt buộc | Trạng thái sau | Hiện có? |
|---|---|---|---|---|---|
| Mở ca | Tuần đường (vai thật) | Có đoạn được giao, chưa có ca cùng đoạn | GPS; ảnh đầu ca — **gap: hiện chỉ có GPS** | Đang tuần | Có, thiếu ảnh |
| Ghi điểm tuần | Tuần đường | Đang tuần | GPS + cột Km + ≥ 1 ảnh chụp tại chỗ | Đang tuần | Có; ảnh chỉ bắt khi «có sự cố» |
| Ghi nội dung theo nhóm | Tuần đường | Đang tuần | Lý trình; ảnh khi là hư hỏng, tồn tại | Đang tuần (+ tồn tại «Mới phát hiện») | Chưa (N2) |
| Báo khẩn | Tuần đường | Đang tuần | Ảnh + GPS | Đang tuần (+ cảnh báo) | Chưa (N3) |
| Kết ca | Tuần đường | Đang tuần, hết bản ghi chờ gửi | Chữ ký đã đăng ký; ảnh cuối ca — **gap** | Đã kết, chờ ý kiến | Có, không ký, không ảnh |
| Tự kết ca | Máy chủ | Quá giờ ca + ngưỡng | — (sổ ghi «tự kết thúc») | Đã kết | Có một phần (F4.7) |
| Ý kiến và ký | Hạt trưởng, không phải người ghi | Đã kết | Nhận xét | Đã ký | Có ở màn giám sát |
| Ghi bổ sung | Tuần đường | Đã kết, trong 7 ngày | Lý do | Giữ nguyên, dòng có nhãn «bổ sung» | Chưa |

Hai chỗ lệch với phản ánh, cần bạn quyết trước khi vẽ: (a) luật «ảnh chụp tại chỗ, không chọn thư viện» đối với Lỗi 30 — đề xuất ở D4 của plan; (b) có bắt ảnh ở Mở ca và Kết ca không — các Khu không yêu cầu, cao tốc khó dừng. Đề xuất: Mở ca và Kết ca chỉ GPS + giờ, không bắt ảnh; ghi rõ đây là ngoại lệ so với luật chung.

### 3.2 Tồn tại (dùng chung tuần đường, tuần kiểm)

| Mốc | Ai bấm | Điều kiện mở nút | Bằng chứng bắt buộc | Trạng thái sau | Hiện có? |
|---|---|---|---|---|---|
| Ghi | Tuần đường, tuần kiểm, quản lý | — | ≥ 1 ảnh hiện trạng + lý trình | Mới phát hiện | Có |
| Giao xử lý | Hạt trưởng, lãnh đạo nhà thầu, tuần kiểm, VP | Mới phát hiện | Người nhận + hạn | Đã giao | Có, đứt giữa phiếu và việc (F3.2) |
| Nhận việc | Người được giao | Đã giao | — | Đang xử lý | Việc: có; phát hiện: không có mốc này |
| Báo hoàn thành | Người được giao (hoặc lãnh đạo thay) | Đang xử lý | ≥ 1 ảnh sau xử lý chụp tại chỗ, khác ảnh hiện trạng | Chờ kiểm tra | Có ở việc; còn đường tắt `complete` (F3.6) |
| Xin gia hạn | Người được giao, lãnh đạo nhà thầu | Đang xử lý, chưa báo xong | Nhóm lý do + lý do + hạn mới | Chờ duyệt gia hạn | Chưa (N4) |
| Duyệt gia hạn | Tuần kiểm, VP, Phòng QLBT | Chờ duyệt gia hạn | Ý kiến | Đang xử lý (hạn mới hoặc cũ) | Chưa |
| Đánh giá | Tuần kiểm, VP — không phải người làm | Chờ kiểm tra | Đối chiếu ảnh trước ↔ sau; Chưa đạt bắt lý do | Đạt / Đang xử lý | Có ở phát hiện (`dat` / `chua-dat`), chưa hiện trên phiếu |
| Đôn đốc, chỉ đạo | Tuần kiểm, VP, Phòng QLBT, lãnh đạo Khu | Chưa đóng | Nội dung | Không đổi, ghi lịch sử | Chưa |
| Hủy | Tuần kiểm | Chưa đóng | Lý do | Đã hủy | Có ở việc |

Quá hạn là cờ tính từ hạn, không phải một trạng thái.

### 3.3 Đợt tuần kiểm

| Mốc | Ai bấm | Điều kiện | Bằng chứng | Trạng thái sau | Hiện có? |
|---|---|---|---|---|---|
| Mở đợt | Tuần kiểm, lãnh đạo VP | Có đoạn thuộc VP | GPS | Đang kiểm | Có |
| Thêm dòng | Tuần kiểm | Đang kiểm | Lý trình + mô tả; ảnh khi yêu cầu sửa chữa | Đang kiểm (+ tồn tại nguồn «Tuần kiểm») | Có, thiếu cột, chưa tự sinh việc |
| Kết đợt | Tuần kiểm | Đang kiểm | — | Chờ ký | Có |
| Ý kiến cuối tuần | Lãnh đạo VP, không phải người ghi | Chờ ký | Nhận xét | Đã ký | Có |

## 4. Khung (Step 3) — cả 9 bộ đã dựng trên canvas

Mỗi màn 2 – 3 phương án cạnh nhau, khung 390 × 844, vẽ đúng token / class / icon của app, kèm khung Spec. Dữ liệu mẫu lấy từ response thật, không bịa số.

| Bộ | Màn | Phương án | Thuộc |
|---|---|---|---|
| P1 | Hub tuần đường | A: thẻ ca + 2 nút lớn + «Việc được giao cho tôi» (theo PDF layout 2.0 trang 12) · B: giữ thứ tự hiện tại, chỉ gom «Khác» và đưa nhãn chờ gửi lên đầu | F1.6, F6.2, L5 |
| P2 | Trong ca tuần đường | A: lưới 6 nhóm Khu I + hàng Sự cố · Công tác quản lý · Hư hỏng đột xuất + nút Báo khẩn · B: lưới 13 nhóm kiểu Khu II · C: hiện tại + đổi nhãn | N2, D1 |
| P3 | Ghi một dòng (tồn tại) | A: một trang cuộn · B: 3 bước Vị trí → Nội dung → Ảnh. Có khung khóa nút khi thiếu ảnh, khung mất sóng «đã lưu vào máy» | F4.2, F4.3, N2 |
| P4 | Phiếu sự cố TCCS 16 + Báo khẩn | A: phiếu đầy đủ · B: báo nhanh 3 trường, bổ sung sau | N3 |
| P5 | Kết ca | Tóm tắt → ký → đã kết; khung còn bản ghi chờ gửi (nút khóa) | N2, D6 |
| P6 | Chi tiết tồn tại | Đủ khung mọi mốc ở §3.2, bấm được: Mới phát hiện · Đã giao · Đang xử lý · thiếu ảnh sau (khóa) · Chờ kiểm tra (ảnh trước ↔ sau) · Chưa đạt · Xin gia hạn | F3.2 – F3.6, N4 |
| P7 | Hub tuần kiểm | A: 4 thẻ Đợt đang ghi · Chờ kiểm tra · Đề nghị gia hạn · Lịch sử · B: 3 ô số + 2 nút (PDF trang 14) | N19, L6 |
| P8 | Dòng tuần kiểm Mẫu 01 | Một phương án + khung «tự sinh việc» | N19 |
| P9 | Sổ nhật ký tuần đường, xem trước bản in | A: đúng Mẫu 2 · B: gọn theo ca (đề nghị Khu I) | F5.1 – F5.3, D8 |

Thứ tự dựng đề xuất: P1, P3, P6, P9 trước (đủ cho pha 1), rồi P2, P4, P5, P7, P8.

**Điều đã rút ra khi dựng (20/12):** (a) form ghi tồn tại mở bằng màn chọn loại tài sản, tiêu đề «Phản ánh hiện trường», nút «Tạo vấn đề», chưa có ô mặt cắt, chưa có người nhận, lưu lúc mất sóng chỉ có toast rồi chuyển trang; (b) luồng Bắt đầu → Kết thúc (ảnh bắt buộc, nút khóa) → Đánh giá Đạt / Chưa đạt (cặp ảnh) **đã có** ở màn «Cập nhật trạng thái» của công việc — phần thiếu là phiếu tồn tại không cho thấy mốc, người giữ, hạn, cặp ảnh và kết quả đánh giá; (c) bản in như dòng 17 ở §2. Bản vẽ giữ nguyên ô ảnh (`photoSlot` + sheet chụp, chỉ chụp) và ô vị trí hiện có, nên ba câu hỏi dưới đây chỉ còn áp cho P2, P4, P5.

**Điều đã rút ra khi dựng P2, P4, P5, P7, P8 (20/12):** (a) «Kết ca» ở màn trong ca gọi PUT đóng ca ngay, không hỏi lại; màn `ket-ca` (`WebRmmsMobileD/CloseSessionPage.tsx`: Kết ca · Bàn giao · Tạm dừng) có sẵn nhưng tuần đường không có nút nào dẫn tới, toàn chuỗi viết cứng, không `data-testid`; mất sóng chỉ báo «Không có mạng · không kết ca»; màn trong ca chưa đọc `isPaused`, chưa có «Tiếp tục ca». (b) Ca không trả số tồn tại, sự cố — chỉ có điểm tuần; «Sự cố đã ghi» mở danh sách chung, không lọc theo ca. (c) Khi có mạng `/tuan-kiem` tự chuyển sang `/cong-tac?vai=tk`; đợt tuần kiểm bị gọi là «ca» ở gần hết nhãn, mã đợt dùng tiền tố `TD-` (`TK-` là mã phát hiện); hub không có «Chờ kiểm tra kết quả», trong `src/` không có chữ nào về gia hạn. (d) Form dòng tuần kiểm: thiếu ý kiến đơn vị BDTX, mức độ, loại ý kiến; ba ô kết quả của nhà thầu lại cho người tuần kiểm nhập; thiếu trường bắt buộc thì nút «Lưu dòng» không phản hồi; lưu = 2 lệnh gọi rời (hỏng lệnh sau, bấm lại sinh dòng trùng), tạo phát hiện loại `khac`, không giao ai; «Ý kiến tuần kiểm» lưu vào `RecheckNote`, «Yêu cầu xử lý» vào `FeedbackNote` — trùng chỗ với kết quả của nhà thầu. (e) P4 không có khung «hiện tại» vì app chưa có phiếu sự cố TCCS 16 và báo khẩn. (f) P5 dựng một phương án như bảng trên (tóm tắt → ký → đã kết) kèm khung khóa khi còn bản ghi chờ gửi. Ô ảnh và ô vị trí ở các khung mới vẫn dùng control hiện có (`photoSlot` + sheet chụp, `RouteChainage`), nên ba câu hỏi dưới đây chưa hỏi; hỏi ở Step 4.

**Đã chốt 20/12 — «Đoạn lý trình» (dùng chung, F4.3):** mọi form có lý trình (ghi tồn tại P3, phiếu sự cố P4-A, dòng tuần kiểm P8) dùng một ô tích «Đoạn lý trình», mặc định bỏ tích = một điểm, tiêu đề ô là «Lý trình». Tích thì tiêu đề đổi thành «Đoạn lý trình» và hiện «Từ km» · «Đến km» (`RouteChainageField mode="span"` có sẵn). Bỏ các nhãn «Sự cố trên đoạn», «Tồn tại theo đoạn», «Chỉ một điểm (không có Đến km)». Nhãn lấy từ một khóa lookup chung `chainage.segment` thay `incident.chainage.segment`. Nơi hiển thị (thẻ, chi tiết) ghi «Lý trình» cho bản ghi một điểm và «Đoạn lý trình» cho bản ghi theo đoạn; cột của biểu mẫu in giữ đúng chữ của Mẫu.

**Cần trả lời trước khi vẽ tiếp** (theo skill): kiểu ô ảnh (`/input-image` → `image_layout`), kiểu ô vị trí (`/input-location-map` → `location_layout`, mặc định `icon`), kiểu ô trong sheet lọc (`/web-mobile-filter-sheet` → `filter_input`). Thanh nút theo `example/button-dock.md`: hai nút một hàng, phụ trái, chính phải.

## 5. Chốt (Step 4) — 2026-12-20

Người dùng chọn trên canvas ngày 20/12. Khung đã chốt là nguồn duy nhất cho phần code; sửa bố cục sau này thì sửa khung trước.

| Bộ | Chọn | Bỏ, và lý do | Ghi chú khi code |
|---|---|---|---|
| P1 Hub tuần đường | **B** — giữ thứ tự hiện tại, gom «Khác», nhãn chờ gửi lên đầu | A (thẻ ca + 2 nút lớn + «Việc được giao cho tôi»): đổi nhiều hơn mức cần cho các phản ánh pha 1 | Khung «tài khoản chỉ xem» dùng cho F2.7 |
| P2 Trong ca tuần đường | **B** — lưới 13 nhóm kiểu Khu II | A (6 nhóm Khu I), C (giữ + đổi nhãn) | Trả lời **D1**. Danh sách 13 nhóm lấy theo HDSD Khu II; cần danh mục chuẩn trước khi code N2 |
| P3 Ghi tồn tại | **A** — một trang cuộn | B (3 bước) | Ô tích «Đoạn lý trình» như đã chốt ở §4 |
| P4 Phiếu sự cố | **Ghép A + B** — mở báo nhanh (B) trước, nút «Nhập đầy đủ» mở phiếu A, mang theo loại, ảnh, vị trí đã nhập | Chỉ A, chỉ B | Khung báo nhanh đã thêm nút. «Bổ sung ngay» sau khi gửi cũng mở phiếu A |
| P5 Kết ca | Như bản vẽ: tóm tắt → ký → «Đã kết, chờ ý kiến»; còn bản ghi chờ gửi thì nút khóa; không bắt ảnh | — | Trả lời **D6**: kết ca là ký |
| P6 Chi tiết tồn tại | **B** — thẻ mốc dạng danh sách dọc, **mốc chưa có dữ liệu thì ẩn** | A (thanh 5 bước + 2 ô «Đang giữ», «Hạn xử lý») | Khung B đã sửa: chỉ còn mốc đã qua và mốc hiện tại; không dùng `.railOff` |
| P7 Hub tuần kiểm | **A** — thẻ đợt đang ghi + 3 thẻ có số đếm | B (3 ô số + 2 nút) | |
| P8 Dòng tuần kiểm | Như bản vẽ: đủ cột Mẫu 01, «Yêu cầu sửa chữa» bắt hạn + ảnh và tự tạo tồn tại giao nhà thầu của đoạn; bỏ 3 ô kết quả của nhà thầu | — | |
| P9 Bản in nhật ký | **A** — giữ đúng Mẫu 2 | B (gọn theo ca, đề nghị Khu I): khác mẫu | Trả lời **D8**: không đổi trình bày khỏi Mẫu 2 |

**`ux_variants` — áp cùng:** mọi màn dùng chung component đổi theo: hub cũ lúc mất sóng (`/tuan-duong`, `/tuan-kiem`), bản chỉ xem của Cục (`/tuan/tuan-kiem`), form `/van-de/moi`.

**`ux_component` — control có sẵn:**

| Control | Chọn | Nghĩa |
|---|---|---|
| Ô ảnh (`photoSlot` + sheet chụp, chỉ chụp) | `current` | Giữ như app; bản vẽ đã vẽ đúng control này. Lấy ảnh có sẵn vẫn chờ D4 |
| Ô lý trình (`RouteChainageField`, nút «Lấy vị trí») | `current` | Giữ; chỉ thêm ô tích «Đoạn lý trình» đã chốt |
| Ô trong sheet lọc | `current` | Giữ |

Ba câu `image_layout`, `location_layout`, `filter_input` vì vậy không cần hỏi riêng.

### 5.1 P4 — trường theo từng loại sự cố (20/12)

Đã chốt 20/12: thêm loại **Ùn tắc**; **TNGT có người chết hoặc bị thương thì hiện gợi ý «Gửi Báo khẩn ngay»**. Còn lại trong bảng là đề xuất, chờ chốt.

Tra từ tài liệu trong kho. Canvas: khung «Trường theo loại» (bấm đổi loại) và bảng «Bảng trường × loại sự cố», cùng hàng P4. ● bắt buộc · ○ không bắt buộc · — không hiện. Tích «Xử lý ngay tại chỗ» thì chỉ còn phần chung bắt buộc + «Kết quả xử lý» (đề nghị Khu I).

| Trường | TNGT | Hỏng xe | Cháy xe | Chướng ngại vật | Sạt lở, ngập | Ùn tắc | Khác | Nguồn |
|---|---|---|---|---|---|---|---|---|
| Loại · ảnh · tuyến + lý trình («Đoạn lý trình») · hướng tuyến · mô tả | ● | ● | ● | ● | ● | ● | ● | Khu I |
| Làn bị ảnh hưởng, chọn nhiều (Làn 1–3, làn dừng khẩn cấp, lề, dải phân cách) | ● | ● | ● | ● | ● | ● | ● | Khu I (làn 1–3); 3 giá trị sau là đề xuất |
| Thời điểm phát hiện (tự ghi) · thời điểm tiếp cận hiện trường | ● | ● | ● | ● | ● | ● | ● | Khu I, Khu II, Đề cương NV §10 |
| Tình trạng giao thông (thông suốt · ùn ứ · đóng làn · đóng đường) | ● | ● | ● | ● | ● | ● | ○ | Đề cương NV §10 |
| Đã báo cho (Trung tâm điều hành · CSGT · cứu hộ · cứu hỏa · y tế · chính quyền) + giờ | ● | ○ | ● | ○ | ○ | ○ | ○ | TT41 Đ19.3a, TT72 mục 1.5 |
| Biện pháp đã làm (cảnh báo · phân luồng · sơ cứu · bảo vệ hiện trường · thu dọn) | ○ | ○ | ○ | ○ | ○ | ○ | ○ | Đề cương NV §4–7 |
| Thời điểm kết thúc · kết quả, tình trạng sau xử lý | ○ | ○ | ○ | ○ | ○ | ○ | ○ | Khu I, NV §10 |
| Phương tiện, lặp được (loại xe · biển số · biển số rơ moóc) | ○ | ● | ○ | ○ | — | — | — | Khu I |
| Số người chết · số người bị thương | ○ | — | ○ | — | — | — | — | TT41 Đ19.3d, Mẫu 5 |
| Số phương tiện hư hỏng | ○ | — | — | — | — | — | — | Mẫu 5 |
| Kết cấu hạ tầng hư hỏng (hộ lan · lan can cầu · cột tiêu · biển báo · mặt đường · khác) + mô tả | ○ | — | ○ | ○ | ○ | — | ○ | TT41 Đ19.3c |
| Biên bản xác nhận thiệt hại (đã lập · chưa lập · không có thiệt hại) | ○ | — | ○ | — | — | — | — | TT41 Đ19.3c, TT72 1.5 |
| Nguyên nhân theo kết luận Công an · giá trị thiệt hại (bổ sung sau) | ○ | — | — | — | — | — | — | Mẫu 5 (TCVN 14182:2024) |
| Xe đang dừng ở (trên làn · làn dừng khẩn cấp · lề) · cứu hộ (không cần · đã gọi · đã đến) + giờ đến | — | ●/○ | — | — | — | — | — | Đề cương NV §5 |
| Lực lượng chữa cháy (đã báo 114 · đã đến · tự dập) + giờ đến | — | — | ○ | — | — | — | — | Đề cương NV §7 |
| Loại vật cản ● · kích thước, khối lượng · cách xử lý (tự thu dọn · chờ hỗ trợ) · biển số xe làm rơi | — | — | — | ●/○ | — | — | — | Đề cương NV §6 |
| Hiện tượng (sạt taluy dương · taluy âm · sụt nền · đá rơi · ngập) ● · ngập: sâu, dòng chảy, số giờ · sạt: m³, dài ảnh hưởng, dự kiến thông xe | — | — | — | — | ●/○ | — | — | Sổ tay PCTT (QĐ 845), nhật ký TĐ đang có |
| Thời tiết (6 giá trị F5.4) | ○ | ○ | ○ | ○ | ● | ○ | ○ | Đề cương NV §8 |
| Nguyên nhân ùn tắc (do TNGT · xe hỏng · thi công · lưu lượng cao · thời tiết · khác) ● · mức ùn (đi chậm · đứng yên từng đợt · đứng yên hoàn toàn) ● · phiếu sự cố gốc · chiều dài hàng xe (km) · thời gian ùn (phút) · dự kiến thông xe | — | — | — | — | — | ●/○ | — | Khu II (tắc đường); trường riêng là đề xuất |
| Gợi ý «Gửi Báo khẩn ngay» khi số người chết hoặc bị thương > 0 | ● | — | — | — | — | — | — | TT72 mục 1.5 (báo ngay) — chốt 20/12 |
| Tên sự cố | — | — | — | — | — | — | ● | — |

Ghi chú khi code:
- Nhật ký tuần đường đã có nhóm trường TNGT và ngập (`accidentVehicles`, `accidentDeaths`, `accidentInjuries`, `accidentVehicleCount`, `accidentAsset`, `floodDepth`, `floodSpeed`, `floodHours`, `caseRecord`). Dùng lại tên trường và danh mục đó, không đặt mới.
- «Sạt lở, ngập» mặc định tích «Đoạn lý trình».
- TNGT có người chết hoặc bị thương (> 0) thì hiện khung gợi ý «Gửi Báo khẩn ngay» ngay dưới ô nhập; gửi Báo khẩn không đóng phiếu, phiếu vẫn nhập tiếp. Chỉ áp cho TNGT (chốt 20/12).
- Ùn tắc: nhật ký chỉ có loại `un-tac`, chưa có trường riêng; danh mục nguyên nhân và mức ùn là đề xuất, chờ tài liệu.
- **Chưa đối chiếu:** toàn văn TCCS 16:2016/TCĐBVN mục 5.2 chưa có trong kho. Danh mục loại xe, làn và thời hạn xử lý phải đối chiếu khi có.
- «Thời tiết cực đoan» hiện gộp vào «Sạt lở, ngập».

**Câu phụ đã chốt 20/12 (đợt 2):**

| Bộ | Câu | Chốt |
|---|---|---|
| P3 | Dòng «Gửi tới» | Hiện và **cho đổi người nhận**. Cần API định tuyến theo đoạn (F3.1) + ô chọn người → làm cùng F3.1, không vào đợt 2. Khung P3 cần vẽ lại dòng này |
| P6 | Nút «Đóng sự cố» | Ẩn khi phiếu còn mở; phiếu đóng khi việc được đánh giá Đạt. Giữ API, hộp xác nhận cho «xử lý tại chỗ» |
| P7 | Nút chính hub tuần kiểm | ~~«Thêm dòng» thay «Ghi điểm tuần»~~ — **user sửa 21/12: giữ «Ghi điểm tuần»** (nút trên cùng «Mở đợt», «Ghi điểm tuần»); bỏ «Tạm dừng» khỏi hub (vẫn còn trong đợt) |
| P9 | Ngày in | In đúng Mẫu 2; hộp «In sổ» cho chọn **theo ca** hoặc **theo ngày**, **mặc định theo ca**. Máy chủ lấy ca theo giờ mở ca, không cắt ca qua nửa đêm. Cột 6 «Ghi chú» cần migration → để đợt có migration |
| P1 | Bắt đầu tuần đường (mới) | Tuần đường bắt đầu từ «Mở ca»: «Ghi điểm tuần» khóa cho tới khi có ca đang mở, giống tuần kiểm khóa khi chưa có đợt mở. **Ngoại lệ mất sóng (chốt 20/12):** khi mất sóng mà chưa có ca, «Ghi điểm tuần» vẫn mở bản nháp như hiện tại |
| D3 | Hạn xử lý | Gợi ý theo TT72 PL III Mẫu 05, người ghi sửa được (bảng hạn chờ Cục duyệt) |
| P8 | «Xử lý vi phạm» | Chỉ ghi dòng, chưa mở form biên bản |
| P10 | Form ghi theo 13 nhóm (Ghi-nhom), bảng chọn «Gửi tới» (Gui-toi), spec phần còn thiếu (Thieu-spec) | **Duyệt khung 20/12.** Code khi có `danhmuc.json` 13 nhóm / 49 quan sát (Khu II); form Vi phạm HLĐB chờ nghị định + mẫu biên bản; «Gửi tới» làm cùng F3.1 / F3.3 |

**Câu phụ P10 đã chốt 20/12:**

| Câu | Chốt |
|---|---|
| Nhóm thêm | Thêm «Mốc lộ giới, GPMB» và «Hư hỏng đột xuất» vào lưới nhóm (13 nhóm Khu II + 2) |
| «Gửi tới» mặc định | Mặc định là **quản lý của người ghi** (đã xác nhận); người ghi đổi được. Định tuyến theo đoạn (F3.1) về sau chỉ thay giá trị gợi ý, vẫn cho đổi |
| Bảng chọn người | Mỗi người hiện **vai trò + đơn vị**, giống bảng chọn người nhận ở giao việc (`GET work-orders/assign-recipients`) |

## 6. Hiện trường — Thời tiết · Vị trí trên mặt cắt (`/ux-design` 2026-12-21)

Prototype (Design canvas, riêng tư): https://claude.ai/artifact/72VLPrUPc37moCxM2qd7pY — khung Hiện tại · A · B · C · **C2 (chốt)** · Spec.

**Vấn đề:** (1) Thời tiết 6 ô dính liền ~60px, khó bấm; (2) thời tiết dùng thanh Có/Không; (3) mặt cắt pill 3+2 rộng không đều, cao 40px; (4) nhãn mặt cắt in đậm khác các ô khác.

**Chốt C2:**
- Thời tiết: một hàng `.issueSwitch` Nắng · Mưa · Không mưa · Khác. «Khác» sáng khi mã ∈ khac/mu/bao/lu; chọn Khác mở hàng phụ Mù · Bão · Lũ. Bấm lại mục phụ → về `khac`; bấm lại Khác → bỏ chọn.
- Mặt cắt: hình mặt đường cao 44px (Trái · Dải phân cách giữa · Phải), «Hai bên» tô cả hai làn; dưới là 2 nút Hai bên · Khác. Không có dòng ghi chú chiều tuyến.
- «Không mưa» (`khong-mua`) thành mã **chính thức** của danh mục chung `PatrolWeatherCatalog` (7 mã: nang, mua, khong-mua, mu, lu, bao, khac) — áp cho điểm tuần, nhật ký, phiếu sự cố đường.

**Bỏ:** A (lưới 3 cột — vẫn tốn 2 hàng), B (icon mới, cao 64px), C bản đầu (hình 72px, cao hơn nút).

**Variants:** Tuần đường · Tuần kiểm (cùng `CheckInSheet`).

**ux_component:**

| Control | Chọn | Ghi chú |
|---|---|---|
| `CrossSectionField` | `layout` — cả hai màn | Đổi mặc định sang hình mặt đường: `CheckInSheet` + `IncidentCreatePage` |
| Thanh thời tiết `CheckInSheet` | `layout` | Riêng màn này |

**Tác dụng phụ:** phiếu sự cố đường (`RoadIncidentFormPage`) vẽ pill khi ≤ 6 lựa chọn (`PILL_MAX`) — 7 mã → hiện dropdown. Native iOS/Android chưa có mã `khong-mua` trong ô chọn (ngoài phạm vi).

**Plan:**

| # | Việc | File |
|---|---|---|
| 1 | BE: thêm `khong-mua` vào `PatrolWeatherCatalog.Codes` + test | `PatrolWeatherCatalog.cs` · `PatrolCheckInFieldRulesTests.cs` |
| 2 | FE lookup: thêm «Không mưa» vào hai lookup thời tiết; tách nhóm chính / phụ | `services/patrol/lookupStatic.ts` · `WebRmmsMobileA/lookupStatic.ts` · `checkInFields.test.ts` |
| 3 | Thanh thời tiết C2 | `CheckInSheet.tsx` · `styles.module.css` |
| 4 | `CrossSectionField` hình mặt đường | `CrossSectionField.tsx` · `.module.css` |
| 5 | Verify: `yarn typecheck` · test FE · `dotnet build` + test BE | — |

**Trạng thái 21/12:** đã code web (task 1–5). Verify: `yarn typecheck` sạch · test FE `checkInFields` 3/3, `checkInLayout` 6/6 (sửa regex testid theo markup mới), `checkInOffline`, `checkInOfficialPrint`, `roadIncidentRules` qua · BE `PatrolCheckInFieldRulesTests` + nhóm Weather/RoadIncident/JournalLine 17/17. Lệch prototype: 0 — riêng form Ghi nhận vấn đề dùng chiều cao `--rmms-fr-control-h` (48px) của form đó thay vì 44px. Chưa commit.

## 7. Thiết kế bổ sung — cần xác nhận (2026-12-22)

Prototype (Design canvas, riêng tư): https://claude.ai/artifact/HZgQHyA8iCV9CMvpKGg71u — 4 hàng P3 · P4 · P5 · P7, mỗi hàng: Hiện tại · Đề xuất · thẻ «Cần xác nhận».

| Bộ | Trạng thái | Chốt |
|---|---|---|
| P3 «Gửi tới» (form ghi tồn tại) | **Duyệt 22/12** — theo khung `P3-de-xuat` | (1) Dòng «Gửi tới» ngay **dưới** ô ảnh hiện trường. (2) Chọn **một** người nhận (khung `P3-chon-nhieu` không làm). (3) Người gợi ý theo đoạn tuyến (F3.1 `PatrolFindingRouting`) có nhãn «Theo đoạn tuyến»; không có đoạn thì mặc định quản lý của người ghi; người ghi bấm «Đổi» mở bảng chọn (vai trò · đơn vị, như `work-orders/assign-recipients`). Thay khung «Hạt trưởng phụ trách đoạn» chỉ đọc ở `Ghi-A` cũ |
| P4 khối thu gọn · «Gọi Hạt trưởng» · loại «Xe đi ngược chiều» | Một phần — **khối thu gọn duyệt 22/12** | (1) Có khối thu gọn («Thông tin riêng · {loại}», «Xử lý và giao thông»), **mặc định mở**; bấm tiêu đề để thu; khi thu, tiêu đề giữ dòng tóm tắt («Đã nhập 4/10 · 1 xe · 2 người bị thương»). Còn chờ: vị trí và người thay của «Gọi Hạt trưởng»; nhóm loại sự cố (hàng «P4 — Loại sự cố theo nhóm» trên canvas) |
| P4 Loại sự cố theo nhóm (khung «P4 — Bản chốt 22/12») | **Duyệt 22/12 — 3 nhóm + «Khác» ở hàng chính** | Hàng chính: **TNGT · Sự cố xe · Sự cố đường · Khác** («Khác» chọn thẳng mã `khac`, không hàng phụ — user sửa 22/12). Sự cố xe → Xe đi ngược chiều · Hỏng xe · Cháy xe. Sự cố đường → Chướng ngại vật · Ùn tắc · Sạt lở, ngập. Nhóm sáng khi đã chọn loại con; bấm nhóm chưa chọn loại thì nhắc «Chọn loại cụ thể»; khối «Thông tin riêng · loại» hiện sau khi có loại. Mã gửi API không đổi; nhóm là hằng `ROAD_INCIDENT_KIND_GROUPS` trong app; mã mới từ API rơi vào Sự cố đường. Bỏ nhãn «đề xuất» (theo yêu cầu 21/12). Nhãn loại giữ như API (chưa đổi «Vật cản», «Tắc đường») |
| P5 «Ghi bổ sung» sau kết ca | **Đã duyệt 22/12** (luật + luồng đề nghị → quản lý duyệt hủy ký → ký lại) | (1) Trong **7 ngày từ giờ kết ca** thực tế. (2) Ca / đợt chưa có ý kiến, chưa ký sổ: người tuần ghi bổ sung thẳng (lý do bắt buộc, dòng nhãn «Bổ sung»). (3) Đã có ý kiến / người nhận đã ký sổ: **khóa**; người tuần gửi «Đề nghị ghi bổ sung» (lý do) → **báo quản lý** → quản lý duyệt = xác nhận **hủy ký** để bổ sung → người tuần được ghi bổ sung → người nhận / quản lý **ký lại**. Lịch sử ký, hủy ký, ký lại **giữ đầy đủ**. (4) Áp cho **cả tuần đường và tuần kiểm** (dòng Mẫu 01). |
| P7 dải 7 ngày hub tuần kiểm | Chờ xác nhận | — |


**Canvas phần còn lại (22/12):** https://claude.ai/artifact/KPgSgPdZc6arQGV2yZMsmu — chỉ các phần chưa thực hiện: F2.7 hub chỉ xem (một phần), P3 «Gửi tới» ở form Phản ánh (`/phan-anh`, `/van-de/moi`), P4 «Gọi Hạt trưởng», P5 «Ghi bổ sung», P7 dải 7 ngày, P2 + P10 13 nhóm (chờ dữ liệu).

**Chốt 22/12 — P2 + P10 «Ghi theo 13 nhóm», kiểu danh sách:** dùng chung danh sách nhóm gập như màn «Chọn loại tài sản» phương án **C** (https://claude.ai/artifact/AFdWy8xogtLDskAtA4JLHG, đã code ở `WebRmmsIncident/assetTypeGroups.ts`): ô tìm trên toàn bộ quan sát · «Dùng nhiều nhất» · nhóm gập. Thay lưới nhóm ở khung `Ghi-nhom` cũ. Gom phần chung thành một module/component dùng cho cả hai màn, không đổi hành vi màn chọn loại tài sản. Vẫn chờ danh mục 13 nhóm / 49 quan sát của Khu II.

**Canvas review còn lại sau đợt 11 (22/12):** https://claude.ai/artifact/4NxFnkqR4A5wg6QhPTDXiK — hàng 1–4 thiết kế đã vẽ chưa code (P3 «Gửi tới» form Phản ánh · P4 «Gọi Hạt trưởng» · P7 dải 7 ngày · P2+P10 13 nhóm), hàng 5–12 câu hỏi A/B (Gửi tới bắt buộc · người nhận inspect-line · chọn người nhận không quyền giao việc · danh sách đề nghị ghi bổ sung · khóa ghi điểm tuần sau kết ca · tài khoản chỉ xem mở link · giờ in điểm offline · D2). Chờ user chọn.
