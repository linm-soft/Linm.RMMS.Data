# UX design — Vấn đề → Giao việc: bỏ bước dự toán, thêm khối lượng + đơn vị tính

> Chốt 17/12/2026 · phone web `Linm.Web.RMMS.Mobile` + `Linm.RMMS.WebService`
> Prototype: https://claude.ai/artifact/8YjNYkPBw3mNv2uBwMG5dH (khung A + Spec) · nguồn `scratchpad/ux-giao-viec/`
> Liên quan: `ux-design-assign-form.md` (form giao việc) · `../web-rmms-incident/ux-design.md` (chi tiết sự cố)

## 1. Mục đích

Người quản lý giao việc ngay từ một vấn đề, không phải lập và xác nhận dự toán trước. Khi giao, họ ghi **khối lượng + đơn vị tính** cho từng hạng mục; người nhận việc thấy con số đó và làm theo.

## 2. Vấn đề hiện tại

| # | Vấn đề | Bằng chứng |
|---|--------|-----------|
| 1 | Nhãn «Giao việc xử lý» có hai đường: từ Vấn đề vào thẳng form, từ Công việc lại sang màn Ước lượng | `IncidentDetailPage.tsx:528` · `WorkDetailPage.tsx:303` · `WorkListPage.tsx:518` |
| 2 | Ở màn Ước lượng phải «Xác nhận» dự toán mới giao việc được | `EstimateFormPage.tsx:686` |
| 3 | Form giao việc không có khối lượng | `AssignItemCard.tsx` |
| 4 | Khối lượng ước tính ở dòng sổ tuần kiểm không có đơn vị | `InspectJournalLinePage.tsx:192` · `PatrolFindingEntity.QtyEstimate` |
| 5 | Chi tiết công việc không hiện hạng mục của công việc dù API trả `checks` | `WorkDetailPage.tsx` |

## 3. Mục tiêu · ngoài phạm vi · điều phải tránh

- **Mục tiêu:** một đường giao việc duy nhất; khối lượng + đơn vị đi theo từng hạng mục của công việc; dòng sổ tuần kiểm có đơn vị.
- **Ngoài phạm vi:** đơn giá, thành tiền, tổng hợp khối lượng theo báo cáo; màn quản trị danh mục đơn vị; Android / iOS; web desktop.
- **Phải tránh:** xóa màn Ước lượng, route `/uoc-luong`, API hay bảng `ai-vision/estimates` (CONVERT-KEEP); bắt buộc nhập khối lượng; lưu khối lượng thành chữ trong mô tả.

## 4. Phương án

| Phương án | Nội dung | Kết quả |
|-----------|---------|---------|
| **Lưu — cột riêng** | Khối lượng + mã đơn vị trên từng hạng mục của công việc; bảng danh mục đơn vị | **Chọn** — cộng, lọc, in được |
| Lưu — ghi vào mô tả | Ghép «2 cái» vào mô tả | Bỏ — không tổng hợp được |
| Lưu — qua dòng dự toán ngầm | Tự tạo dự toán khi giao | Bỏ — giữ lại thứ cần bỏ |
| **Bố cục A** | Hai ô Khối lượng · Đơn vị tính nằm sẵn một hàng trong thẻ hạng mục | **Chọn** — thấy ngay, ít một lần bấm |
| Bố cục B | Một dòng gọn, bấm «Sửa» mở sheet | Bỏ |

## 5. Quyết định của người dùng

1. Không cần dự toán; mọi nút «Giao việc xử lý» vào thẳng form giao việc.
2. Ẩn nút «Ước lượng»; màn và API ước lượng giữ nguyên.
3. Khối lượng + đơn vị nhập ở form giao việc theo từng hạng mục; người nhận thấy trên công việc.
4. Ô đơn vị tính là ô **tìm và chọn** (`SearchInput`).
5. Danh sách đơn vị ban đầu: `m · m² · m³ · km · cái · bộ · cột · tấm`.
6. Khối lượng không bắt buộc; đã nhập số thì bắt buộc chọn đơn vị.
7. Dòng sổ tuần kiểm thêm ô Đơn vị tính, làm cùng đợt.

## 6. Thiết kế

### 6.1 Luồng

Chi tiết vấn đề · thẻ vấn đề · thẻ công việc «+» · chi tiết công việc → **form Giao việc** (`/cong-viec?incidentId=…&mode=assign`) → công việc. Vấn đề đã đóng: phải «Mở lại sự cố» trước (không đổi).

- `WorkDetailPage` nút `action.estimate` và `WorkListPage` nút «+»: đổi đích từ `paths.peerEstimate` sang `paths.assignFromIncident(incidentId)`. Không có `incidentId` → ẩn nút.
- `IncidentDetailPage`: bỏ nút `peer.estimate`; hàng nút phụ còn «Trao đổi». Nhánh `?peer=estimate` và route `/uoc-luong` giữ.

### 6.2 Form giao việc (khung A)

Trong `AssignItemCard`, sau ô Hạng mục / Trường hợp, trước dòng «Thời gian cho phép»: lưới hai cột bằng nhau, khoảng cách 8px.

| Ô | Control | Luật |
|---|---------|------|
| Khối lượng | `input` `inputMode="decimal"` | Trống được · số ≥ 0 · tối đa 3 chữ số thập phân |
| Đơn vị tính | `SearchInput` trên danh mục đơn vị | Bắt buộc khi Khối lượng có số |

- Có khối lượng mà chưa chọn đơn vị → nút giao khóa, lý do hiện ở `assign.lockReason`.
- **Điền sẵn:** vấn đề gắn với một dòng sổ tuần kiểm (`PatrolFinding.IncidentId`) có khối lượng → điền vào thẻ hạng mục đầu tiên, kèm gợi ý dưới ô cho tới khi người giao sửa.
- Chế độ giao chung hay giao riêng đều mang khối lượng theo từng hạng mục.

### 6.3 Chi tiết công việc

Mục mới «Hạng mục cần làm» giữa thẻ tóm tắt và «Thông tin vấn đề»: mỗi hạng mục một dòng — tên hạng mục + dòng kiểm tra bên trái, «khối lượng đơn vị» bên phải; không có số → «—». Công việc không có hạng mục → không hiện mục.

### 6.4 Dòng sổ tuần kiểm («Sửa dòng»)

Ô «Khối lượng ước tính» và ô mới «Đơn vị tính» nằm một hàng hai cột, cùng `SearchInput` và cùng luật «có số thì phải có đơn vị». Sổ in ra: cột «Ước tính khối lượng» in «số + đơn vị».

### 6.5 Nhãn mới (lookup + `labelOf`)

| Key | Nhãn |
|-----|------|
| `assign.qty` | Khối lượng |
| `assign.qtyUnit` | Đơn vị tính |
| `assign.qtyUnitPh` | Tìm đơn vị |
| `assign.qty.seed` | Lấy từ dòng sổ tuần kiểm. Sửa được trước khi giao. |
| `assign.lock.qtyUnit` | Chọn đơn vị tính cho khối lượng. |
| `work.detail.checks` | Hạng mục cần làm |
| `inspect.book.col.qtyUnit` | Đơn vị tính |

`data-field` mới: `assign.qty` · `assign.qtyUnit` · `assign.qty.seed` · `detail.checks` · `jl.qtyUnit`. Bỏ: `peer.estimate`.

### 6.6 Backend

| Việc | Nội dung |
|------|---------|
| Danh mục đơn vị tính | Bảng mới (tenant) `Code` · `Name` · `SortOrder` · `IsActive`; API tìm kiếm `api/v1/…` + BFF; seed 8 đơn vị ở mục 5 |
| Hạng mục công việc | `rmms_work_order_checks` thêm `Qty numeric(18,3)?` + `UnitCode?`; nhận ở `AssignCheckItem`, trả ở `WorkOrderCheckDto` kèm tên đơn vị |
| Dòng sổ tuần kiểm | `rmms_patrol_findings` thêm `QtyUnitCode?`; nhận / trả ở DTO dòng sổ; báo cáo sổ trả «số + đơn vị» |
| Seed form giao việc | `getAssignSeed(incidentId)` trả thêm khối lượng + đơn vị của dòng sổ gắn với vấn đề |
| Kiểm tra server | Có `Qty` mà thiếu `UnitCode`, `Qty < 0`, hoặc mã đơn vị không tồn tại → 422 |
| Migration | `Schema_*` (cột + bảng) và `Seed_*` (đơn vị) là hai migration riêng; không tự `database update` |

## 7. Variants · control

- **Variants:** một view duy nhất (RMMS web mobile không tách vai / v2).
- **Control vẽ khác bản đang chạy (`ux_component`):** không có. `SearchInput`, `input`, lưới hai cột đều là control / style đang dùng. Thẻ sự cố trên prototype vẽ gần đúng và không thuộc phần thay đổi.

## 8. Điểm người viết tự chốt (chưa hỏi người dùng)

| # | Điểm | Chốt |
|---|------|------|
| 1 | Mã đơn vị lưu trong DB | Mã ASCII + tên hiển thị: `m`→m · `m2`→m² · `m3`→m³ · `km`→km · `cai`→cái · `bo`→bộ · `cot`→cột · `tam`→tấm. Cùng cách viết với `UnitCode` chữ tự do của tài sản đường bộ («m2»); đợt này không nối hai bên |
| 2 | Một vấn đề có nhiều dòng sổ | Lấy dòng mới nhất có khối lượng; không cộng |
| 3 | Dòng sổ cũ có số, chưa có đơn vị | Vẫn điền số; ô đơn vị trống nên nút giao khóa tới khi chọn đơn vị hoặc xóa số |
| 4 | Chỗ khác đang hiện khối lượng ước tính | Mọi DTO trả `QtyEstimate` trả thêm mã + tên đơn vị; màn nào đang hiện con số (kể cả `InspectRequestPage`) thì hiện «số + đơn vị». Không thêm ô nhập ở các màn đó |
| 5 | Quyền gọi API tìm đơn vị | Mọi người dùng đã đăng nhập của công ty |
| 7 | Danh mục đơn vị theo công ty hay dùng chung | Dùng chung mọi công ty (như danh mục chức danh): đơn vị đo giống nhau ở mọi nơi, và migration seed không liệt kê được từng công ty. Thay cho chữ «tenant» ở mục 6.6 |
| 8 | Server có bắt «có số thì phải có đơn vị» ở dòng sổ không | Không. Server chỉ bắt ở giao việc (trường mới). Ở dòng sổ, app Android và bản web cũ đang gửi số không kèm đơn vị, bắt ở server sẽ làm chúng lỗi; form phone web tự bắt |
| 6 | Điền sẵn vào thẻ nào | Thẻ hạng mục đầu tiên: seed form dựng từ hạng mục kiểm tra của vấn đề, không có khóa nối với dòng sổ |

### 8.1 Chốt thêm khi làm (17/12/2026, sau lượt soát toàn bộ)

| # | Điểm | Chốt |
|---|------|------|
| 9 | Màn «Sửa dòng»: dòng cũ có số, chưa có đơn vị | Chưa đụng tới ô khối lượng thì vẫn lưu được (để người dùng điền các mục khác). Nhập mới hoặc đổi số mà thiếu đơn vị thì chặn và hiện thông báo. Khác điểm 3: điểm 3 chỉ áp dụng cho form giao việc |
| 10 | App cũ lưu lại dòng sổ có số, không gửi đơn vị | Server giữ đơn vị đã lưu, không xóa. Xóa số thì xóa luôn đơn vị |
| 11 | Số lẻ quá 3 chữ số ở dòng sổ | Server làm tròn 3 chữ số như trước đợt này (app cũ không bị lỗi). Ở giao việc thì từ chối |
| 12 | Đơn vị đã ngừng dùng | Không điền sẵn vào form giao việc (chỉ điền số). Dòng sổ đang mang đơn vị đó vẫn lưu lại được; không đổi sang một đơn vị ngừng dùng khác được |
| 13 | Khối lượng quá lớn | Từ 10¹⁵ trở lên: từ chối với «Khối lượng quá lớn.» |
| 14 | Dấu thập phân trên báo cáo sổ | Dấu phẩy («2,5 m²»), giống trên app |
| 15 | Gõ `1.500` | Hiểu là 1,5: dấu chấm và dấu phẩy đều là dấu thập phân, không có dấu ngăn nghìn. **Chờ người dùng quyết** có đổi không |

## 9. Để người làm quyết

- Tên bảng danh mục đơn vị và đường dẫn API tìm kiếm (theo mẫu danh mục có sẵn trong repo).
- Tên class lưới hai cột trong `WebRmmsWork/styles.module.css` (style giống `.kmPair` của `WebRmmsMobileA`; không import chéo module).
- Cách hiện số: bỏ số 0 thừa ở phần thập phân («2», «2,5»).
- Dữ liệu cũ: công việc và dòng sổ đã có giữ nguyên, đơn vị trống.
