# Phân quyền data RMMS — Feature Context

> **Slug:** `rmms-phan-quyen` · **Module:** Patrol / Integration · **Phase:** support (data scope tuần đường, tuần kiểm, sự cố, công việc)  
> **Status:** Context · ref khi implement phân quyền RMMS  
> **Chốt:** 2026-12-05 · viết lại theo code `PatrolDataScopeService.ResolveAsync` · phạm vi lấy từ **một nguồn** (chức danh hoặc ô xem tài khoản) và chỉ khi «Tôi là quản lý» · thêm chế độ «Xem theo tuyến quản lý» · bản ghi vẫn nối `UserId` + mã nhân viên  
> **Thay bản 2026-09-28:** luật «LEAD thấy TECH/PATROL cùng phòng ban» và «khối văn phòng cho trưởng/phó VP» **không còn** quyết định phạm vi (`VisibleToLead`, `PatrolOrgBlock`, `PatrolJobTier` không được gọi khi tính phạm vi).  
> **Menu user:** [`users.md`](users.md) · chức danh [`job-title.md`](job-title.md) · trang sơ đồ: `/integration/so-do-cap`  
> **Sơ đồ (prototype review):** https://claude.ai/artifact/P1w2kZKCWstnNyCZa6PZdD

## 1. Ba lớp độc lập

| Lớp | SSOT | Quyết định |
|-----|------|-----------|
| Phạm vi dữ liệu | `PatrolDataScope.cs` · `DataScopeRules.cs` · cột trên `rmms_users` + `rmms_job_titles` | Thấy bản ghi của **ai** |
| Quyền thao tác | Gói quyền Auth, mã `rmms-mobile:*` (`RmmsMobileRoleCatalog.cs`) | Được **làm gì** trên bản ghi thấy được (`incident:assign` giao việc · `finding:confirm` đánh giá · `book:sign` ký sổ…) |
| View điện thoại | Chức danh `EnabledViewCodes` / `ViewCode` (`RoleCapsResolver.cs`) | Tab nào hiện: `tuan-duong` · `tuan-kiem` · `quan-ly`. Mã cũ `cuc` · `ql-hat` · `hat` · `nghiem-thu` đọc thành `quan-ly` |

Gói quyền không mở rộng phạm vi. `MANAGER-RMMS` không phải admin.

## 2. Ai thấy data — thứ tự `ResolveAsync`

Dừng ở bước đầu tiên khớp. Tính một lần mỗi request (cache trong service).

| # | Điều kiện | Thấy |
|---|-----------|------|
| 0 | Chưa đăng nhập · không khớp `AppUser` | Không thấy dòng nào (không khớp `AppUser` → chỉ chính mình theo claim) |
| 1 | Admin nền tảng (role Admin, đăng nhập nền tảng) hoặc Admin hệ thống (role Admin, gói `ADMIN` / `ADMIN-RMMS`) | Toàn bộ · Giám sát nhóm theo `khu` |
| 2 | Tài khoản bật **«Xem theo tuyến quản lý»** (`ViewByManagedRoutes`) | Người có đoạn làm việc chồng đoạn quản lý của mình · chỉ tuyến + km đó · chỉ bản ghi có `CreatedAt` trong thời gian quản lý. Bỏ qua chức danh và ô xem |
| 3 | Không bật **«Tôi là quản lý»** (`IsDeclaredManager`) | Không có mức → sang #5 |
| 4 | Bật «Tôi là quản lý» → mức xem từ **một nguồn** `DataScopeSource`: `Title` = chức danh (`AllowUserDataAccess` + `UserDataAccess`) · `Account` = ô `ViewAllSystem/Org/Khu/VanPhong/PhongBan`. Không OR hai nguồn | `System` = cả công ty. Còn lại OR: cùng văn phòng · cùng khu · cùng tổ chức · cùng phòng ban (khóa rỗng không thêm ai). Mức rộng nhất quyết định nhóm Giám sát |
| 5 | Không mức nào | Chỉ bản ghi của mình (`SegmentScoped`) trên tuyến đoạn được giao |
| + | Bật «Tôi là quản lý» | Cộng người trong `ManagedUserIdsCsv` và người họ quản lý (đệ quy tối đa 8 cấp), không giới hạn thời gian, áp cả sau #2 |

Mức `UserDataAccess`: `None` · `PhongBan` · `VanPhong` · `Khu` · `Org` · `System` (enum `JobTitleUserDataAccess`).

### Gợi ý cấu hình theo chức vụ (chưa đối chiếu dữ liệu thật)

| Chức vụ (sơ đồ 4 tầng) | Cấu hình phạm vi | View |
|------------------------|------------------|------|
| Nhân viên tuần đường | Không «Tôi là quản lý» → của mình | Tuần đường |
| Hạt trưởng / Tổ trưởng BDTX | «Tôi là quản lý» + `PhongBan`, hoặc khai báo người quản lý | Quản lý (+ Tuần đường) |
| Cán bộ tuần kiểm (Văn phòng QLĐB) | «Tôi là quản lý» + `VanPhong`, hoặc «Xem theo tuyến quản lý» | Tuần kiểm |
| Trưởng Văn phòng QLĐB | «Tôi là quản lý» + `VanPhong` | Quản lý |
| Lãnh đạo Khu · Phòng QLBT | «Tôi là quản lý» + `Khu` | Quản lý |
| Lãnh đạo Cục | «Tôi là quản lý» + `Org` hoặc `System` (view Cục đã bỏ 2026-12-05) | Quản lý |

## 3. Khóa bản ghi — không khớp tên

Bản ghi lưu `UserId` (`AppUser.Id`) và `EmployeeCode` (`AppUser.Code`). List/get so hai cột này; `AssigneeCode` chỉ là fallback hàng cũ. Ghi qua `RequireActorAsync`: mã nhân viên → username → user gọi; người ngoài phạm vi → `ArgumentException`. Họ tên chỉ là nhãn.

**Phạm vi đi theo người ghi, không theo đơn vị.** Cột `ZoneOrgCode` / `VpOrgCode` trên sự cố, nghiệm thu không dùng để lọc phạm vi. Nhân viên chuyển văn phòng → dữ liệu cũ hiện theo văn phòng mới (trừ chế độ tuyến quản lý có mốc thời gian).

## 4. Chức danh và phòng ban

| Việc | Trang |
|------|--------|
| Chức danh: mức xem, view, xác nhận tuyến/tổ chức | `/mas/chuc-vu` · phone `/cau-hinh-chuc-vu` |
| Nhân viên: «Tôi là quản lý», nguồn phạm vi, ô xem, tuyến quản lý, người quản lý | `/integration/users` |
| Sơ đồ đơn vị + người | `/integration/so-do-cap` |

`titleGroup` (LEAD · TECH · PATROL) còn dùng cho view mặc định (`RoleCapsResolver`) và xác nhận tuyến (`RouteConfirmRules`), **không** dùng tính phạm vi.

## 5. Bề mặt dùng chung phạm vi

`IPatrolDataScope` được inject ở: `PatrolSessionService` · `PatrolJournalLineService` · `PatrolFindingService` · `PatrolPetitionService` · `PatrolSignBookService` · `PatrolDutyShiftService` · `PatrolFrequencyPlanService` · `PatrolBcThService` · `IncidentRecordService` · `WorkOrderService` (nghiệm thu qua `IWorkOrderScopeQuery`) · `NghiemThuService` · `NghiemThuDefectService` · `AttendanceLogService` · `GisService` · `RoadAssetService` · `ManagedRouteService`.

Endpoint hỗ trợ: `GET api/v1/patrol/data-scope/visible-routes` · `managed-assets` · `route-allowed`. User: `GET app-users/{id}/managed-tree` · `managed-by-title` · `managed-routes` · `managed-routes/convert-preview` (`BeforeCount` = phạm vi cũ theo mức xem + người khai báo).

**Sơ đồ cấp (2026-12-05):** `GET api/v1/integration/users/{id}/data-scope` (`UserDataScopeDto`) · `GET api/v1/integration/users/headcount?level=&key=&name=` (`UserHeadcountDto`), BFF `web-bff/api/v1/integration/users/...`. Tính bằng `IPatrolDataScope.ResolveForUserAsync` (chung thân `BuildAsync` qua `BuildForAsync`) + `UserDataScopeSummary`.
- `visibleCount` = người active (gồm ẩn khỏi tìm kiếm), trừ chính user, `HasActor` khớp — bỏ qua thời gian quản lý. Admin chỉ nhận qua role / gói trên dòng user.
- `units[]` (view người) đếm **đúng khóa của `ViewScopePeople`**: Tổ chức `OrgCode` · Khu `KhuCode` · Văn phòng `VanPhong` · Phòng ban `DepartmentId` (không có `DepartmentId` → không có ô Phòng ban) · Hệ thống = mọi người.
- `headcount` (nút cây Khu / Văn phòng) khớp lỏng như cây xếp người: Văn phòng = `VanPhong` (mã hoặc tên) hoặc `OrgCode` = mã VP. Nút phòng ban giả trên cây đếm ở FE từ thành viên đã xếp dưới nút (`countDeptMembers`), không gọi API.
- «Quản lý» khi đếm đơn vị = `IsDeclaredManager` hoặc `ManagedUserIdsCsv` có ≥1 id active khác chính mình (khớp cây Sơ đồ cấp).

## 6. Gap

| Mã | Gap |
|----|-----|
| ~~`GAP-PQ-01`~~ | **Đã có 2026-12-05:** `users/{id}/data-scope` (§5) |
| ~~`GAP-PQ-02`~~ | **Đã có 2026-12-05:** `users/headcount` theo khóa mức (§5); cây `org-units/tree` vẫn không trả số |
| `GAP-PQ-03` | Chú thích `PatrolAccess` còn ghi «Không bật ô xem: LEAD thấy khối chức danh» nhưng `VisibleToLead` không được gọi — cần chốt: sửa chú thích hay khôi phục luật |
| `GAP-PQ-04` | Phạm vi theo người ghi, không theo đơn vị sở hữu bản ghi (§3) — cần chốt nghiệp vụ khi nhân sự chuyển đơn vị |

## 7. Code

| Việc | Path |
|------|------|
| Phạm vi | `Linm.RMMS.WebService/api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolDataScope.cs` |
| Luật mức xem một nguồn | `.../Patrol/Services/DataScopeRules.cs` |
| Tuyến quản lý | `.../Integration/ManagedRoutes/*` |
| Mã quyền | `.../Integration/RmmsMobileRoleCatalog.cs` |
| View | `.../Integration/RoleCapsResolver.cs` |
| Chức danh | `rmms_job_titles` · `JobTitleEntity.AllowUserDataAccess` / `UserDataAccess` / `EnabledViewCodes` |

## 8. Khi implement tiếp

- Đọc file này trước khi thêm filter. Thêm bảng mới có dữ liệu theo người → dùng `IPatrolDataScope`, không tự viết luật.
- Khóa bản ghi là `UserId` + `EmployeeCode`. Không thêm nhánh so họ tên.
- Đổi thứ tự / luật trong `ResolveAsync` → sửa §2 và trang `/integration/so-do-cap` cùng lúc.
- Checker cũ `Linm.RMMS.Data/phan-quyen/index.html` mô tả luật 09/2026 — không dùng để kiểm luật hiện tại.
