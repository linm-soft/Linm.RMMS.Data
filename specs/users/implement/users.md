# Implement — users

| Field | Value |
|-------|-------|
| feature | `users` |
| this role | `dev` · `/agent-dev` |
| status | `done` |
| changeScope | `edit_page` |
| packKind | `list` |
| mfeStdUrl | `http://localhost:9314/integration/users` |
| mfeStdRoute | `/integration/users` |
| taskId | `task_a49a5149` |
| autoApprove | `ON` |
| updatedAt | `2026-09-18T16:40:00.000Z` |
| delta | chức vụ lookup `jobTitleCode` · GAP-F-USR-05 |
| cite | `job-title.md` §5b |

## KEEP

Prior A–D (route filter · CRUD · MultiSearchCsv · View `<dl>` · full-page) — **không rewrite**.

## Delta — job-title (T-*-JOB)

| id | status | notes |
|----|--------|-------|
| T-BE-JOB-01 | **done** | ADD `job_title_code` · DTO `JobTitleCode`+denorm `JobTitle` · `?jobTitleCode=` · soft ResolveName stub |
| T-BFF-JOB-01 | **done** | users QS forward (passthrough) · `JobTitlesBffController` proxy LKP |
| T-UI-JOB-01 | **done** | Zone B SearchInput Chức vụ · col Chức vụ ≠ roleCode · form SearchInput peer org · View `<dl>` |
| T-UI-LKP-JOB | **done** | `JOB_TITLE_LOOKUP_CONFIG` → `/integration/job-titles/search` · seed 19 fallback |
| T-QA-JOB-01 / QA-JOB-CRUD | **pending** | role QA (queued) |

## APIs

| Mode | API |
|------|-----|
| List+filter | `GET …/users?jobTitleCode=` |
| Create/Copy | `POST …/users` + `jobTitleCode` → denorm JobTitle |
| Edit | `PUT …/users/{id}` + `jobTitleCode` |
| View | `GET …/users/{id}` |
| LKP | `GET …/job-titles` + `/search` (stub seed · GAP-JOB-05) |
| Đổi phòng ban | `GET …/users/departments/review?fromCode=&toCode=` · `POST …/users/departments/replace` |
| Đổi khu, văn phòng hoặc tổ chức | `GET …/users/org-placements/sources?scope=khu\|office\|org` · `GET …/review?scope=&fromCode=&toCode=` · `POST …/replace` `{ scope, fromCode, toCode, deactivateSource, userIds }` |
| Đổi mã | `GET …/users/next-code` · `GET …/users/{id}/code/preview?newCode=` · `POST …/users/{id}/code/replace` |

## Verify

| Gate | Result |
|------|--------|
| MFE `yarn build` | **PASS** (webpack warnings size only) |
| BE `dotnet build` | **PASS** (0 error) |
| Đổi mã `yarn typecheck` | **PASS** 2026-11-17 |
| Đổi mã `dotnet build` API + Integration BFF | **PASS** (0 error) |
| Đổi khu, văn phòng `yarn typecheck` | **PASS** 2026-11-19 |
| Đổi khu, văn phòng `dotnet build` API + Integration BFF | **PASS** (0 error) 2026-11-19 |
| E2E | **cấm** role Dev · queued `/agent-qa*` |

## Notes — Khu hiện tên

View và list resolve `khuCode` qua cây org (`getTree` / `treeItems`). `REG-I` hiện «Khu Quản lý đường bộ I». List: cột **Khu** rồi **Văn phòng**. Văn phòng giữ chuỗi tên đã lưu. Không thêm cột DB.

## Notes — view đoạn tuyến tách dòng

`UsersFormPage` view: `filledSegments` render từng `segmentStamp` trong `.segmentLine` (flex column). Cấm nối ` · ` một dòng. Không đổi API `segments`.

## Notes — duyệt yêu cầu đăng ký

Trước đây `ApproveAsync` gán mật khẩu cứng `ChangeMe1!` (Auth) và `Password = null` (hồ sơ, service đổi thành `ChangeMe1!`). Nút **Duyệt** mở form nhân sự đã điền yêu cầu (`accountRequest`), mật khẩu sẵn `RMMS@2026` từ `personnelPassword.ts` (cùng nhập file). **Xác nhận** gọi `POST approve` body `{ password }`. **Từ chối** gửi `POST reject` body `{ reason }`. BFF vẫn chuyển nguyên body.

## Notes — đổi khu, văn phòng

Modal list: đổi phòng ban giữ replace cũ. Kiểu kia chọn một scope `khu`, `office`, hoặc `org`. Giá trị hồ sơ chỉ tính là trên cây khi khớp đúng kind của scope (`REG`, `VP`, hoặc `ORG`/`HQ`/`ADV`). `VP-I.4` nằm ở `OrgCode` là nguồn tổ chức không đúng loại và được đổi sang mã tổ chức đích. `deactivateSource` chỉ tắt node cùng kind, trừ `DRVN` và `REG`. Đổi khu chỉ ghi `KhuCode`. Đổi tổ chức chỉ ghi `OrgCode`. Đổi văn phòng ghi tên node đích và khu cha.

Phạm vi xem: khu chỉ khi `KhuCode` là `REG` active, văn phòng chỉ khi `VanPhong` đúng tên `VP` active, tổ chức chỉ khi `OrgCode` là node active và kind khác `VP`. Trưởng văn phòng theo chức danh cũng chỉ thấy người của node `VP` đó.

Form: chọn văn phòng ghi `vanPhong` = tên, không ghi `orgCode`.

Nhập file: `ResolveOrg` chỉ node `kind=VP`. `PlaceOffice` đi lên cây: `KhuCode` = `REG` (bỏ mã `REG`), `OrgCode` = `ORG`/`HQ`/`ADV`, `VanPhong` = tên `VP`. Thiếu khu hoặc tổ chức thì dòng blocked. Preview `orgs` chỉ `VP`. Plan và bảng xác nhận trả `orgName`, `khuName`.

## Notes — đổi mã nhân sự

View `UsersFormPage`: **Đổi mã**. **Tạo mã mới** gọi `NextPersonnelCodeAsync` (`UserImportCodes.Next`, tiền tố `IMP.`). Replace một transaction RMMS rồi `SetEmployeeIdAsync`. Auth lỗi thì rollback RMMS và hoàn `employee_id` đã ghi. Cột: `rmms_users.Code`, `rmms_user_account_requests.PersonnelCode`, `EmployeeCode` và `AssigneeCode` khi trùng mã cũ trên sự cố, lệnh công việc, tuần đường, chấm công, `rmms_patrol_journal_lines.EmployeeCode`, `rmms_nghiem_thu.AssigneeCode`, Auth `EmployeeId`. Username không đổi.

## Notes — public register cột lý trình

`UsersRegisterPage` list: header **Đoạn tuyến** và **Lý trình** là hai cột. `RouteChainageField` `part="route"` chỉ ô tuyến (effect nhớ km chạy ở part này). `part="chainage"` chỉ Từ km / Đến km. Nhiều đoạn: slot `min-height: 16rem` để hai cột thẳng hàng. Không đổi API segment.

## Debt / GAP

| ID | Note |
|----|------|
| GAP-JOB-05 | catalog master chưa live · stub OK |
| GAP-JOB-06 | ProfileTab out P1 |
| GAP-F-USR-01 | Auth permission P2 |

## Delta — sơ đồ cấp (2026-11-19)

| id | status | notes |
|----|--------|-------|
| T-UI-CHART-01 | done | Menu riêng **Sơ đồ cấp** `/integration/so-do-cap`. Danh sách nhân sự không nhúng sơ đồ. Ô SearchInput nhân sự: chọn người thì mở đúng nhánh và danh sách nhân sự quản lý. Vùng sơ đồ cuộn bên trong. |

## Xác nhận tổ chức — danh sách nhân sự

Danh sách nhân sự: `AppUserDto.OrgConfirmedAt` (không thêm migration) cho cột **Thời gian xác nhận quản lý**, format bằng `formatRouteConfirmedAt`, trống khi null. `OrgConfirmSlideout` bind `GET users/org-confirms?divergentOnly=true`, `GET users/{id}/org-confirms` và `POST users/{id}/org-confirms/apply` (lỗi 422 hiện message của API; thành công tải lại danh sách). `divergent` lấy từ API, cấm tính lại trên client. Nhãn `userDataAccess`: PhongBan, VanPhong, Khu, Org, System. Phone dùng `/toi/to-chuc` và `/toi/to-chuc/xac-nhan`. Chưa có `OrgConfirmedAt` thì shell tự mở form, cùng luật xác nhận tuyến: người không phải quản lý luôn vào, quản lý chỉ khi chức vụ bật `RequireOrgConfirm`. Hồ sơ nhân sự chỉ đổi khi admin áp dụng dòng lệch chưa ghi.

### Lọc theo cột lệch và ghi cả danh sách (2026-12-07)

`GET users/org-confirms` trả thêm `divergentFields` và `needsReview` cho từng người. Khóa cột: `org`, `khu`, `office`, `department`, `managerOff` (quản lý sang không quản lý), `managerOn` (không quản lý sang quản lý), `directManager`, `scopeSource`. Đổi cờ quản lý tính là một cột: quản lý trực tiếp và nguồn phạm vi xem đổi theo, không liệt kê lại. Luật ở `OrgConfirmRules.DivergentFields` · `NeedsReview` · `ListApplicable`.

Slideout: mỗi cột có người lệch là một chip kèm số người. Chọn chip thì chỉ hiện người lệch đúng các cột đã chọn (không lệch cột nào khác). API trả thêm `changes` (`field`, `from`, `to`): giá trị hồ sơ (cũ) và giá trị xác nhận (mới) theo tên hiển thị, mỗi dòng danh sách hiện «cột: cũ → mới». Đổi cờ quản lý kèm thêm dòng quản lý trực tiếp. Nút **Xem trước N người sẽ ghi** chỉ có khi đã chọn chip và có quyền ghi: danh sách thu lại đúng N người sẽ ghi (không gồm người **Cần xem**), ẩn chip và ô tìm, rồi mới tới **Xác nhận ghi N người** hoặc **Quay lại**. Gọi `POST users/org-confirms/apply-list` body `{ userIds, fields }`, quyền `rmms-integration:users:write`.

`managerOn` và `scopeSource` mở rộng phạm vi xem nên gắn nhãn **Cần xem**: không bao giờ ghi theo danh sách, admin bấm **Xem** rồi ghi từng người. API kiểm lại từng người lúc ghi: cần xem, lệch ngoài `fields`, hoặc văn phòng · khu · quản lý không còn hợp lệ thì bỏ qua và trả lý do trong `skipped`, người khác vẫn được ghi.

## Delta — import ô không bắt buộc + thêm tuyến (2026-12-03)

| id | status | notes |
|----|--------|-------|
| T-IMPORT-OPT-01 | done | `UserListImportService.BuildAsync`: văn phòng / chức danh trống không vào `catalog`. `PlaceOffice` trả phần tìm được, không null. `ready` không còn đòi `place`/`title`. |
| T-IMPORT-OPT-02 | done | `ResolveChain`: tuyến chưa khớp bỏ đoạn đó, ghi chú vào `Issues`, vẫn `PendingRoutes`. Không còn chặn dòng. |
| T-IMPORT-KHU-01 | done | Nguyên nhân thiếu khu: `UserRegistrationWorkbook.MapColumns` không có slot `khu` / `org`, cột **Khu quản lý** bị bỏ. Thêm `Person.Khu` / `Person.Organization`. `ResolveKhu` (tên · mã · alias · `UserImportPlaces.RomanTail`), `ResolveOrganization`, `PlaceOf`. Request `KhuMaps` · `OrganizationMaps` · `Fill`; preview `Khus` · `Organizations`; row `PendingKhu` · `PendingOrganization`. MFE: card map + khối **Điền cho ô trống**. |
| T-IMPORT-ROUTE-01 | done | `RouteMaps` = `UserListImportRouteMap { Label, Code, Create, ParentCode }`. `PlanNewRoutesAsync` sinh mã `IIdCodeService.GenerateAsync("SHARED","TUYEN",3)` rồi `UserImportCodes.Following`. `Plan.Routes` (`UserListImportRoutePlanDto`). `CreatePlannedRoutesAsync` gọi `IRoadRouteService.CreateAsync` trong commit và grant. MFE `UsersImportPage`: checkbox + SearchInput tuyến chính + bảng **Tuyến mới**. |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-dev |
| skillVersion | 2026.08.09.02 |
| workflowVersion | 2026.08.09.02 |
| rulesVersion | 2026.08.09.3 |
| contentHashAnaly | sha256:8bd9897e1ab2483fdb96e9a37492d87c38c7e709c2e3df118c7b884f5d4bb257 |
| generatedAt | 2026-09-18T16:40:00.000Z |
