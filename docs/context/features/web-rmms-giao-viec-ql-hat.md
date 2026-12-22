# Feature context — web-rmms-giao-viec-ql-hat

> **Slug:** `web-rmms-giao-viec-ql-hat` · **Wave:** Mobile QL_HAT giao việc  
> **Status:** draft → data_analy · **packKind:** `list` · **changeScope:** `edit_page`  
> **Demo:** N/A (**cấm** demo HTML / mock SSOT)  
> **MFE:** `Linm.Web.RMMS.Mobile` · khung phone `max-width` 430px · **cấm** MFE desktop Asset/Gis  
> **BE:** `Linm.RMMS.WebService` + Mobile.Bff `:5202` · **cấm ERP.*** / Domains/Master / web-bff  
> **mfeStdRoute:** `/web-rmms-giao-viec-ql-hat` (queue alias) · **product routes đã ship:** `/van-de` · `/van-de/:id` · `/tuan-duong/lich-su` · form giao · `/cong-viec`  
> **mfeStdUrl:** `http://localhost:9301/web-rmms-giao-viec-ql-hat`  
> **Delta cite:** `docs/plan/web-rmms-mobile/PLAN-3-VAI.md` § List enqueue #8 · **cấm** `new_page` · **cấm** route public mới · **cấm** iOS/Android  
> **Queue:** `/agent-qldb-workflow` · alias `web-rmms-giao-viec-ql-hat` · task `task_46b5e132`

## 1. Mục tiêu

Form **Giao việc xử lý** trên **chi tiết sự cố** và **báo cáo ca** — chỉ package **`QL_HAT`** (`HAT-TRUONG`, `HAT-PHO`). Người giao chọn người nhận, đơn vị bảo dưỡng, hạng mục; hệ thống **gợi ý hạn** theo Thông tư 41/2024 Phụ lục IV (sửa được). Sau giao → tạo work order · theo dõi `/cong-viec`. Danh sách sự cố/báo cáo ca **không lọc theo người tạo**.

## 2. changeScope HARD

| | |
|--|--|
| Scope | `edit_page` · form giao + CTA trên màn đã có (incident detail · báo cáo ca) |
| Cấm | `new_page` · host mới · tab thứ tư · đổi route public đã ship · invent product route slug |
| Peer | `web-rmms-role-gate` (package/caps) · `web-rmms-cam-incident` (CTA) · `web-rmms-work` / estimate (WO Live) |

## 3. Màn / zone (ids)

| Id | Surface | Việc |
|----|---------|------|
| GV-00 | phone ≤430 | Android 1-1 · Mobile.Bff only |
| GV-L-INC | `/van-de` | QL_HAT: **mọi** sự cố · lọc tuyến/loại/trạng thái/mức · **cấm** filter người tạo |
| GV-L-RPT | `/tuan-duong/lich-su` | QL_HAT: mọi báo cáo ca · cùng rule scope |
| GV-D-INC | `/van-de/:id` | Detail RO · nút **Giao việc xử lý** chỉ `QL_HAT` · không Đóng hộ · không hoàn thành hộ |
| GV-D-RPT | báo cáo ca detail (route đã ship) | Nguồn giao từ báo cáo · CTA chỉ `QL_HAT` |
| GV-F | Form giao (full page · DES-MOB-INC-DETAIL) | Người nhận · đơn vị · hạng mục · hạn gợi ý · ghi chú · nguồn sự cố/báo cáo RO |
| GV-W | `/cong-viec` (peer) | Theo dõi sau giao · **cấm** Hoàn thành hộ đơn vị từ form này |

**Out:** route mới · SLA mặc định 24 giờ · tiền Mục IV · chấm 100 điểm · Giao việc ngoài `QL_HAT` · iOS/Android · ERP.* · web-bff

## 4. Vai → Giao việc (HARD)

| Vai / package | Thấy form / CTA Giao việc | Ghi chú |
|---------------|---------------------------|---------|
| `QL_HAT` (`HAT-TRUONG`, `HAT-PHO`) | **yes** · mọi sự cố + báo cáo | **cấm** suy từ `MANAGER-RMMS` |
| Tuần đường | **no** | tạo sự cố peer cam-incident |
| Tuần kiểm | **no** | xác nhận đạt peer finding |
| Nghiệm thu | **no** | chỉ xem RO |
| `MANAGER-RMMS` (Đội trưởng / Trưởng VP) | **no** giao việc | giữ package; không = QL_HAT |

**Nút màn chi tiết `/cong-viec/:id` (chốt 22/12/2026, `docs/plan/web-rmms-giao-viec-ql-hat/ux-design-detail-actions.md`):** Chuyển tiếp chỉ `incident:assign` (việc `new`) · Xin gia hạn chỉ người được giao (cờ `canRequestExtension`) · Trao đổi ở header · thanh đáy ≤ 2 nút, nút dư cạnh hạn / người được giao.

## 5. Form giao — fields

> Viết lại 2026-12-11 theo `docs/plan/web-rmms-giao-viec-ql-hat/ux-design-assign-form.md` §3 (luật đã chốt với user 11/12) và §7 (seed). **Trạng thái:** đã code ở MFE `Linm.Web.RMMS.Mobile` + BE `Linm.RMMS.WebService`, **chưa commit**, **chưa chạy thử trên trình duyệt**, migration `Schema_AssignFormChecks` **chưa áp vào DB nào**. Chưa phát hành.

Form là một trang, tạo việc từ sự cố (`/cong-viec?mode=assign&incidentId=…`). Biến thể `?reportId=` (báo cáo ca) dùng chung form nhưng không có dòng kiểm tra: một thẻ hạng mục trống, không có khối «Cách giao».

Giao trực tiếp (`/cong-viec?mode=assign`, không `incidentId` / `reportId`, từ 18/12/2026) có ô «Loại việc»: Kiểm tra (mặc định, chỉ nhập nội dung công việc, người giao tự nhập hạn) · Sửa chữa · Khẩn cấp (giữ thẻ hạng mục). Loại việc gửi lên máy chủ qua `workType`; giao từ sự cố luôn là sửa chữa.

| Khối / ô | Rule |
|----------|------|
| 1 · Sự cố cần xử lý | Thẻ `IncidentListCard` (ảnh, tiêu đề, loại vấn đề · mã, tuyến · Km, lúc phát hiện, người báo). «Sửa tuyến, lý trình» mở `RouteChainageField` |
| 2 · Cách giao | «Giao chung» (mặc định) \| «Giao riêng từng hạng mục». **Chỉ hiện khi sự cố có từ 2 hạng mục** |
| 3 · Hạng mục cần làm | Mỗi dòng kiểm tra của sự cố một thẻ: Hạng mục (`DamageNameField`, điền sẵn từ seed; tìm · thêm · xóa) · Trường hợp (khi seed có nhiều mức; người giao phải chọn) · Thời gian cho phép |
| Hạng mục seed | Sinh từ cặp (loại vấn đề, dòng kiểm tra) của sự cố, bảng nằm trong code `AssignSeedRules` (`api/src/RMMS.Service.Api/Domains/Maintenance/Services/AssignSeedRules.cs`); nội dung bảng xem `ux-design-assign-form.md` §7 — không chép lại ở đây. **Không** mặc định «Vá ổ gà». Dòng «bình thường» và dòng nhóm BDTX không sinh thẻ. Cặp chưa có mục TT41 vẫn seed, không có thời gian; người giao nhập hạn. Bản ghi user thêm gắn vào dòng kiểm tra đang mở (cột `LineCode`), không có thời gian cho phép |
| Người nhận (`AssigneeName`) | SearchInput nhân sự, dòng có chức danh · phòng ban. Danh sách = người trong phạm vi dữ liệu của người giao, **không gồm người giao**. **Bắt buộc** |
| Tổ/Đơn vị bảo dưỡng (`TeamName`) | Nhãn đúng «Tổ/Đơn vị bảo dưỡng». Chọn Người nhận → ô tự hiện phòng ban của nhân sự. Ô là SearchInput, danh sách là phòng ban của nhân sự người giao quản lý; hiện cài đặt = phòng ban của những người nằm trong phạm vi dữ liệu của người giao (quyết định D6, xem `ux-design-assign-form.md` § 8 GAP-GV-F-04). **Bắt buộc** |
| Hạn `DueAt` | = lúc phát hiện + thời gian cho phép của hạng mục, **sửa được**. Lúc phát hiện = `requestedAt`, thiếu thì `createdAt`. Giao chung: lấy hạn **sớm nhất** trong các hạng mục. Hạng mục không có thời gian cho phép: người giao nhập. Hạn đã qua vẫn giao được, hiện «Quá hạn» |
| `SlaHours` | **cấm** default 24 · SLA = hạn vừa chốt (SA map) |
| Giao chung | Một khối Người nhận + Tổ/Đơn vị + Hạn cho cả sự cố → 1 việc |
| Giao riêng từng hạng mục | Khối Người nhận + Tổ/Đơn vị + Hạn nằm trong từng thẻ → n việc |
| Tuyến, lý trình | Lấy từ sự cố, gấp lại; khóa «Giao» nếu chưa chọn tuyến hoặc thiếu lý trình đầu (key `assign.lock.route`) |
| Ghi chú | Text optional |
| Thanh nút | «Hủy» (phụ, trái) · «Giao việc» / «Giao {n} việc» (chính, phải). Thiếu gì thì **khóa nút và hiện dòng lý do** trên thanh nút, không dùng toast sau khi bấm. Thứ tự lý do: chưa chọn hạng mục → chưa chọn «Trường hợp» → chưa chọn người nhận → chưa có Tổ/Đơn vị → chưa có hạn (giao riêng: theo từng hạng mục) → chưa chọn tuyến, lý trình |
| Submit | `POST api/v1/maintenance/work-orders/assign` (một request, `mode` = `joint` \| `split`, `orders[]` mỗi việc kèm `checks[]` có `lineCode` · `damageName` · `caseLabel` · `allowedMinutes`). Có `incidentId` thì FE còn gọi `POST incident/incidents/{id}/assign` như trước. Chỉ `QL_HAT` |

API phía sau form (BE `WorkOrdersController`): `GET api/v1/maintenance/work-orders/assign-seed?incidentId=` · `GET …/assign-recipients?search&departmentId` · `GET …/assign-departments?search` · `POST …/assign`. `GET/POST api/v1/maintenance/damage-names` nhận thêm `lineCode`. `GET maintenance/work-orders/{id}` trả thêm `checks[]`. Bảng mới `rmms_work_order_checks`, cột mới `LineCode` trên `rmms_damage_names` (migration `Schema_AssignFormChecks`). Sự cố tạo mới gửi `checks[].typeCode` để lần sau dò đúng dòng.

Các căn cứ thiết kế mà user chưa xác nhận riêng (D1–D7 trong `PLAN-assign-form.md`): seed nằm trong code; hạn «Cần xác nhận» (br-4, br-2, di-1, di-3, lt-2) dùng giá trị đề xuất.

## 5b. Cập nhật trạng thái — Bắt đầu / Kết thúc (HARD · bổ sung 2026-11-28)

Chỉ **đơn vị được giao** thao tác (Quản lý chỉ theo dõi `/cong-viec` · QL-GV-05). Màn `/cong-viec/progress` (peer `/work/progress`).

| Id | Rule |
|----|------|
| GV-ST-01 | **Bắt đầu** (`new` → `in_progress`): bắt buộc **≥ 1 ảnh chụp tại chỗ**. Chưa có `attachmentId` → nút Bắt đầu **disabled** |
| GV-ST-02 | **Kết thúc** (→ chờ đánh giá / `done`): bắt buộc **≥ 1 ảnh chụp tại chỗ** (ảnh sau xử lý) |
| GV-ST-03 | Ảnh = overlay `photo-geo-capture` (`files/init` → `PUT` → `files/commit`) · **cấm** chọn từ thư viện · kèm GPS (accuracy > 30 m cảnh báo, không chặn) |
| GV-ST-04 | Ảnh Bắt đầu và Kết thúc lưu **riêng** (`phase=start` / `phase=end`) để đối chiếu trước–sau · **cấm** dùng chung một ảnh cho hai mốc |
| GV-ST-05 | Ghi mốc thời gian: `StartedAt` · `FinishedAt` (UTC) · server đặt, **cấm** client gửi giờ |
| GV-ST-06 | Cập nhật tiến độ % giữa hai mốc: ảnh **optional**, cùng control chụp với Ghi điểm tuần |
| GV-ST-07 | Thiếu ảnh khi bấm: toast «Cần chụp ảnh tại hiện trường» + mở overlay chụp · **cấm** cho qua rồi bổ sung sau |

**GAP-GV-ST-BE-01 (đã đóng 2026-11-28):** `POST …/{id}/start` · `…/finish` · `…/review` · `progress` nhận `photoIds` · `GET {id}` trả `photos[]` · `startedAt` · `finishedAt` · `reviewResult` · `canReview`. Bảng `rmms_work_order_photos`.
**Còn mở:** `…/complete` cũ vẫn cho MFE desktop Field, bỏ qua đánh giá.

## 5c. Đánh giá hoàn thành (HARD · bổ sung 2026-11-28)

Nguồn: Báo cáo Tuần kiểm — chu trình *Kiểm tra → phát hiện → yêu cầu xử lý → theo dõi → kiểm tra lại → xác nhận hoàn thành* · báo cáo đánh giá RMMS 05/11/2026 § 4 · báo cáo Khu II 19/11 § 4 (mốc «thời điểm tiếp cận» / «xử lý xong»).

| Id | Rule | Ai |
|----|------|----|
| GV-EV-01 | Sau **Kết thúc**, việc vào trạng thái **Chờ xác nhận** · chưa `done` | Hệ thống |
| GV-EV-02 | Xác nhận **Đạt / Chưa đạt** đối chiếu ảnh Bắt đầu ↔ Kết thúc + hiện trường | Tuần kiểm (QL-GV-04) · Quản lý **không** xác nhận hộ |
| GV-EV-03 | So với hạn `DueAt` (Phụ lục IV TT41): Đạt trước/đúng hạn → «Đạt, trong hạn» · Đạt sau hạn → «Đạt, quá hạn» · Chưa đạt còn hạn → giữ hạn cũ · Chưa đạt quá hạn → «Chưa đạt, quá hạn» | Hệ thống tính |
| GV-EV-04 | Chưa đạt → quay về `in_progress` · bắt buộc lại ảnh Kết thúc mới (GV-ST-02) | Đơn vị được giao |
| GV-EV-05 | Kết quả đánh giá **chỉ ghi nhận**: **cấm** chấm 100 điểm · **cấm** tạm tính chi phí (Out, làm sau) | — |
| GV-EV-07 | Đạt và Chưa đạt đều cho **đính ảnh kiểm tra (optional)**, cùng control chụp với Ghi điểm tuần · không có ảnh vẫn bấm được | Tuần kiểm |
| GV-EV-08 | **Chưa đạt được nhiều lần**: Kết thúc → Chưa đạt → sửa → Kết thúc lại → đánh giá lại, không giới hạn số vòng · màn sửa hiện lần Chưa đạt **gần nhất** (người đánh giá, lý do, ảnh kiểm tra) · số lần Chưa đạt đếm từ bảng `rmms_work_order_statuses`, không có cột đếm riêng | Tuần kiểm · Đơn vị được giao |
| GV-EV-06 | Tuần kiểm góp ý được cả khi sự cố đã đóng (lỗi Khu II) | Tuần kiểm |

Trạng thái: `new` → `in_progress` (Bắt đầu + ảnh) → `awaiting_review` (Kết thúc + ảnh) → `done` (Đạt) / `in_progress` (Chưa đạt). Dòng thời gian `/cong-viec/log` hiện ảnh hai mốc.

## 6. Nguồn SSOT

| Source | Path |
|--------|------|
| Plan delta | `docs/plan/web-rmms-mobile/PLAN-3-VAI.md` § Giao việc QL_HAT · enqueue #8 |
| SCREENS | `docs/plan/web-rmms-mobile/SCREENS.md` · CreateWorkOrderRequest |
| Peer | `web-rmms-role-gate` · `web-rmms-cam-incident` · `web-rmms-work` · `web-rmms-estimate` |
| DOMAIN-MAP | Incident · Maintenance · Patrol · Integration users · Auth cite · **GAP** row slug này |
| BE / BFF | `Linm.RMMS.WebService` · `Linm.RMMS.Mobile.Bff` `:5202` `mobile-bff/api/v1` |

## 7. DoD data-analy

- control-hint + real-data §A+§B · compact handoff · `changeScope=edit_page` ghi rõ.  
- CTA + form fields + hạn TT41 · **cấm** SLA 24h · **cấm** Mục IV tiền.  
- **Cấm** invent controller ngoài Live DOMAIN-MAP cite.

## Implement tracking

| lane | phase | status | updatedAt |
|------|-------|--------|-----------|
| web | `done` | `done` | `2026-09-30T20:54:10.053Z` |
| mobile | — | — | — |

> 2026-12-11 — § 5 viết lại theo form giao mới (`ux-design-assign-form.md`). Code đã có nhưng chưa commit, chưa chạy thử trên trình duyệt, migration chưa áp vào DB. Bảng `web` ở trên là mốc cũ 2026-09-30, chưa phản ánh đợt này.
