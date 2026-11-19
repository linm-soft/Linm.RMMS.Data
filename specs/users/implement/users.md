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

## Verify

| Gate | Result |
|------|--------|
| MFE `yarn build` | **PASS** (webpack warnings size only) |
| BE `dotnet build` | **PASS** (0 error) |
| E2E | **cấm** role Dev · queued `/agent-qa*` |

## Notes — Khu hiện tên

View và list resolve `khuCode` qua cây org (`getTree` / `treeItems`). `REG-I` hiện «Khu Quản lý đường bộ I». List: cột **Khu** rồi **Văn phòng**. Văn phòng giữ chuỗi tên đã lưu. Không thêm cột DB.

## Notes — view đoạn tuyến tách dòng

`UsersFormPage` view: `filledSegments` render từng `segmentStamp` trong `.segmentLine` (flex column). Cấm nối ` · ` một dòng. Không đổi API `segments`.

## Notes — public register cột lý trình

`UsersRegisterPage` list: header **Đoạn tuyến** và **Lý trình** là hai cột. `RouteChainageField` `part="route"` chỉ ô tuyến (effect nhớ km chạy ở part này). `part="chainage"` chỉ Từ km / Đến km. Nhiều đoạn: slot `min-height: 16rem` để hai cột thẳng hàng. Không đổi API segment.

## Debt / GAP

| ID | Note |
|----|------|
| GAP-JOB-05 | catalog master chưa live · stub OK |
| GAP-JOB-06 | ProfileTab out P1 |
| GAP-F-USR-01 | Auth permission P2 |

## Xác nhận tổ chức — danh sách nhân sự

Danh sách nhân sự: `AppUserDto.OrgConfirmedAt` (không thêm migration) cho cột **Thời gian xác nhận quản lý**, format bằng `formatRouteConfirmedAt`, trống khi null. `OrgConfirmSlideout` bind `GET users/org-confirms?divergentOnly=true`, `GET users/{id}/org-confirms` và `POST users/{id}/org-confirms/apply` (lỗi 422 hiện message của API; thành công tải lại danh sách). `divergent` lấy từ API, cấm tính lại trên client. Nhãn `userDataAccess`: PhongBan, VanPhong, Khu, Org, System. Phone dùng `/toi/to-chuc` và `/toi/to-chuc/xac-nhan`. Hồ sơ nhân sự chỉ đổi khi admin áp dụng dòng lệch chưa ghi.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-dev |
| skillVersion | 2026.08.09.02 |
| workflowVersion | 2026.08.09.02 |
| rulesVersion | 2026.08.09.3 |
| contentHashAnaly | sha256:8bd9897e1ab2483fdb96e9a37492d87c38c7e709c2e3df118c7b884f5d4bb257 |
| generatedAt | 2026-09-18T16:40:00.000Z |
