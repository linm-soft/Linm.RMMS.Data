# Harness — Tuần kiểm (hub hiện trường) (`tuan-kiem`)

> schemaVersion 2 · updatedAt 2026-12-04T16:34:58Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `tuan-kiem-context` · hạng mục Hợp đồng `04` (Tuần đường / tuần kiểm). Không có `specs/` cho alias này.
> ⚠ **2026-12-05:** vai Cục (`cuc`), view v2 và mọi route alias **đã xóa khỏi code** (MFE + BE; DB không đổi, view `cuc` cũ đọc thành `quan-ly`). Route `/cuc/*` cũ đổi thành route thật (`/dbvn`, `/tuan/*`, `/bao-cao/*`, `/khu/:k`, `/tai-san/kho`, `/nghiem-thu/phieu`…). Đoạn nào dưới đây nhắc vai Cục / v2 / alias / route `/cuc/*` là **cũ** — card đang stale, chờ dựng lại.

> 🆕 **2026-12-22 — Đoạn tuyến đặt tên** (`docs/plan/doan-tuyen-dat-ten/`): `OpenInspectPage` có ô «Đoạn» như Tuần đường; `start-options` / `POST sessions` dùng chung (`segmentCode` → BE chụp `SegmentName`). Sổ tuần kiểm in ô tuyến đầu sổ «{tên đoạn} — {tuyến}» (`src/print/official/inspectLogLine.ts`, `checkInOfficialPrint.ts` `coverRoute`; nhiều đoạn nối bằng «; »). Hub TK hiện tên đoạn trước.

## 1. Tóm tắt
Hub Tuần kiểm `/tuan-kiem` của web mobile RMMS: nhân viên tuần kiểm **mở đợt** (tuyến + lý trình + hình thức + ca), **ghi điểm tuần**, vào «Ca đang kiểm» với **6 việc tuần kiểm** (Bảo vệ kết cấu · Hư hỏng · ATGT · Nhật ký Mẫu 1 · Tần suất · Tạm dừng), ghi phát hiện và **sổ nhật ký tuần kiểm**; quản lý (`isDeclaredManager`) **ký sổ cuối tuần**. Vai Cục mở `/tuan-kiem` bị chuyển sang `/cuc/bao-cao/tuan-kiem`.
Cùng component `InspectHubPage` còn chạy ở `/cuc/tuan/tuan-kiem` (`src/index.tsx:1112`) và làm thân tab TK của `/cong-tac` (`layout="role-tab"` — xem card `cong-tac`).

## 2. Màn & route
Route khai ở `src/index.tsx:1438`–`:1449`; hằng đường dẫn `src/pages/WebRmmsMobileA/paths.ts:24`–`:43`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/tuan-kiem` — `src/index.tsx:1438` | `CucReportRedirect mod="inspect"` → `InspectHubPage` — `src/pages/WebRmmsMobileA/InspectHubPage.tsx:63` | `StaffSessionsPanel` (tab Nhân sự) — `InspectHubPage.tsx:391` · `HubManagerBooks kind="inspect"` — `InspectHubPage.tsx:451`, `src/pages/WebRmmsMobileA/HubManagerBooks.tsx:51`–`:54` |
| `/tuan-kiem/mo-dot` — `src/index.tsx:1441` | `OpenInspectPage` — `src/pages/WebRmmsMobileA/OpenInspectPage.tsx:66` | `RouteChainageField mode="span"` — `:281` · `ShiftPicker` — `:347` |
| `/tuan-kiem/diem-tuan` (draft offline) · `/tuan-kiem/:sessionId/diem-tuan` — `src/index.tsx:1442`, `:1444` | `CheckInSheet` (dùng chung TĐ; nhận diện TK theo path) — `src/pages/WebRmmsMobileA/CheckInSheet.tsx:454` | — |
| `/tuan-kiem/:sessionId` — `src/index.tsx:1443` | `PatrolDetailPage` (dùng chung TĐ) — `src/pages/WebRmmsMobileA/PatrolDetailPage.tsx:241` | lưới «Việc tuần kiểm» `INSPECT_GROUPS` — `PatrolDetailPage.tsx:752`–`:765`, `src/pages/WebRmmsMobileA/inspectGroups.ts:10` |
| `/tuan-kiem/:sessionId/ket-ca` (`?action=tam-dung` = Tạm dừng) — `src/index.tsx:1445` | `CloseSessionPage` (dùng chung) — `src/pages/WebRmmsMobileD/CloseSessionPage.tsx` | đường dẫn `paths.ts:30`–`:31` |
| `/tuan-kiem/:sessionId/nhom/:group` — `src/index.tsx:1446` | `InspectGroupPage` — `src/pages/WebRmmsMobileA/InspectGroupPage.tsx:102` | hành động theo nhóm `actionsFor` — `:41` |
| `/tuan-kiem/:sessionId/viec/:duty` — `src/index.tsx:1447` | `InspectDutyPage` — `src/pages/WebRmmsMobileA/InspectDutyPage.tsx:62` | `RouteChainageField mode="point"` — `:226` · `RouteCaptureControl` ≤ 4 ảnh — `:322` |
| `/tuan-kiem/:sessionId/so` — `src/index.tsx:1448` | `InspectBookPage` — `src/pages/WebRmmsMobileA/InspectBookPage.tsx:119` | `AfterPhotos` — `:58` · `PatrolOfficialPrintModal` (In mẫu 1) — `:378` |
| `/tuan-kiem/:sessionId/so/:findingId` (`moi` = thêm) — `src/index.tsx:1449` | `InspectJournalLinePage` — `src/pages/WebRmmsMobileA/InspectJournalLinePage.tsx:44` | — |
| `/tuan-kiem/phat-hien` — `src/index.tsx:1439` | `InspectFindingsPage` — `src/pages/WebRmmsInspectReports/InspectFindingsPage.tsx:93` | `inspectData.ts` |
| `/tuan-kiem/nhat-ky` — `src/index.tsx:1440` | `InspectJournalPage` — `src/pages/WebRmmsInspectReports/InspectJournalPage.tsx:66` | `inspectData.ts` |

### 6 ô «Việc tuần kiểm» (`inspectGroupTarget` — `src/pages/WebRmmsMobileA/inspectGroups.ts:30`)
| Ô | Đích |
|---|------|
| `bao-ve` Bảo vệ kết cấu | `/tuan-kiem/:id/nhom/bao-ve` → «Ghi vi phạm» `/phat-hien/:id/moi` (findingKind `vi-pham`) · «Danh sách biên bản» · mỗi phát hiện có «Lập biên bản» — `InspectGroupPage.tsx:43`–`:58`, `:205`–`:213` |
| `hu-hong` Hư hỏng | «Sự cố của đợt» `/van-de?sessionId=` · «Báo hư hỏng» `/phat-hien/:id/moi` · «Biển báo tạm» `/tuan-kiem/:id/viec/bien-bao-tam` — `InspectGroupPage.tsx:60`–`:81` |
| `atgt` An toàn giao thông | «Báo tai nạn» `viec/bao-tai-nan` · «Điểm tiềm ẩn» `viec/diem-tiem-an` — `InspectGroupPage.tsx:83`–`:97` |
| `nhat-ky` Nhật ký (Mẫu 1) | `/tuan-kiem/:id/so` — `inspectGroups.ts:33` |
| `tan-suat` Tần suất | `/tan-suat` (không cần đợt) — `inspectGroups.ts:27`, `:31` |
| `tam-dung` Tạm dừng | `/tuan-kiem/:id/ket-ca?action=tam-dung` — `inspectGroups.ts:34` |

Nhóm → `findingKind`: `bao-ve` = `vi-pham`; `hu-hong` = `hu-hong,xuong-cap,ngap-lut,bien-bao-tam`; `atgt` = `bao-tai-nan,diem-tiem-an,mat-an-toan` — `inspectGroups.ts:42`, `InspectGroupPage.tsx:18`.

### Hub — nhóm mục (`InspectHubPage`)
- «Hoạt động tuần kiểm»: Mở ca — `:242` · Ghi điểm tuần — `:252` · tab Ca của tôi / Nhân sự quản lý — `:365` · thẻ đợt đang kiểm (Mã ca · lượt check-in · số phát hiện) — `:289` · Tạm dừng — `:272` · tuyến được giao khi chưa mở ca — `:422`.
- «Quản lý» (chỉ tab Nhân sự): Mẫu 1 yêu cầu · Mẫu 8 kết quả BDTX · Giám sát tuần kiểm — `HubManagerBooks.tsx:51`–`:54`.
- «Báo cáo»: Sổ phát hiện · Nhật ký tuần kiểm · Biên bản `/bien-ban` · Tần suất — `:453`–`:489`.
- «Bản đồ»: `/tuan-kiem/ban-do` (`?sessionId=` khi có 1 đợt) — `:495`; route `src/index.tsx:1414` (`RoadMapPage`).
- «Giám sát» (ẩn khi role-tab + managerTab): Ký nhật ký tuần đường · Sổ đã ký — `:503`–`:531`.
- «Khác» (ẩn ở role-tab): Lưu trữ (số chờ / lỗi đồng bộ) — `:534`–`:565`.
- Deep link `?group=` (trang chủ, thông báo) → đích ô việc nếu có đúng 1 đợt — `:200`–`:221`.

## 3. Luồng dữ liệu
Base FE `/patrol/sessions` · `/patrol/findings` · `/patrol/check-ins` qua mobile BFF — `src/services/patrol/endpoint.ts:67`–`:69`, `:317`; BE route SSOT dưới `api/v1/`.

1. Mở hub → `GET api/v1/patrol/sessions?status=Đang tuần&patrolType=Tuần kiểm&audience=self&pageSize=50` — `InspectHubPage.tsx:121` · `endpoint.ts:244` · BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs:16`, `:30`–`:31`. Lỗi mạng → `netState.reportFail` (bật offline) — `InspectHubPage.tsx:134`.
2. Song song → `GET api/v1/patrol/sessions/start-options?patrolType=Tuần kiểm` (tuyến được giao / gần đây; `rememberAssignedRoutes` cho offline) — `InspectHubPage.tsx:154`, `:156` · `endpoint.ts:261` · BE `PatrolSessionsController.cs:66`.
3. Đúng 1 đợt → đếm phát hiện `GET api/v1/patrol/findings?sessionId=&pageSize=1` — `InspectHubPage.tsx:185` · `endpoint.ts:471` · BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolFindingsController.cs:15`, `:25`.
4. Mở đợt → prefill `start-options` (khi không có seed) — `OpenInspectPage.tsx:139`; Lưu → `GET sessions?status=Đang tuần&audience=self` kiểm trùng (cùng người + tuyến → toast, về hub) — `:210`–`:230`; rồi `POST api/v1/patrol/sessions` (`note` mã hoá km + mode + lý do, `fromKm/toKm`, `shiftStart/End`, `autoEndEnabled:false`) — `:232`–`:261` · `endpoint.ts:279` · BE `PatrolSessionsController.cs:105`–`:126` (409 khi trùng).
5. Chi tiết đợt → lưới 6 ô — `PatrolDetailPage.tsx:752`. Ghi điểm tuần dùng `CheckInSheet` (`patrolKind = 'inspect'` theo path, draft không ca đi đường hàng đợi) — `CheckInSheet.tsx:454`–`:459`, `:592`–`:594`.
6. Nhóm việc → `GET sessions/{id}` + `GET findings?sessionId=&findingKind=` — `InspectGroupPage.tsx:123`–`:131` · `endpoint.ts:274`.
7. Việc (biển báo tạm / tai nạn / điểm tiềm ẩn) → `GET sessions/{id}` lấy tuyến + đọc GPS — `InspectDutyPage.tsx:97`, `:108`; Lưu → `POST api/v1/patrol/findings` (`source:'tuan-kiem'`, `findingKind`=duty, `scope:'vuot-bdtx'`, `mediaIds`, số xe/chết/bị thương, `thiCongFlags` = đơn vị đã báo) — `:185`–`:203` · `endpoint.ts:489` · BE `PatrolFindingsController.cs:95`–`:99`. Xong → về nhóm `hu-hong` (biển báo) hoặc `atgt` — `:205`.
8. Sổ của đợt → song song `GET sessions/{id}` · `GET findings?sessionId=&pageSize=200&sort=asc` · `GET sessions/{id}/reviewed-journal-lines` · `GET sessions/{id}/check-ins` — `InspectBookPage.tsx:142`–`:147` · `endpoint.ts:323`, `:383` · BE `PatrolSessionsController.cs:216`. Ảnh sau: `photoGeoEndpoint.getObject` — `InspectBookPage.tsx:76`.
9. Ký cuối tuần → `POST api/v1/patrol/sessions/{id}/book-sign {comment}` — `InspectBookPage.tsx:189` · `endpoint.ts:285` · BE `PatrolSessionsController.cs:158` → `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSessionService.cs:884`.
10. Thêm dòng (`moi`) → đọc GPS → `POST findings` (`findingKind:'khac'`) rồi `PUT api/v1/patrol/findings/{id}/journal`; sửa dòng → `GET findings/{id}` + `PUT …/journal` — `InspectJournalLinePage.tsx:79`, `:126`–`:146` · `endpoint.ts:484`, `:503` · BE `PatrolFindingsController.cs:141`–`:145`.
11. Báo cáo Sổ phát hiện / Nhật ký → `GET sessions` (self + staff, gộp, tối đa `SESSION_CAP`) — `src/pages/WebRmmsInspectReports/inspectData.ts:62`–`:77`; phát hiện theo đợt (batch) — `:98`; in: `GET api/v1/patrol/check-ins?patrolType=Tuần kiểm` (≤ 20 trang × 500) — `:131` · BE `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolCheckInsController.cs:13`. Khoảng ngày ≤ 62 — `inspectData.ts:162`.

State giữa màn: không có store. `location.state {add:true}` / `{start: PatrolStartOption}` từ hub sang Mở đợt — `InspectHubPage.tsx:246`, `:434` · `OpenInspectPage.tsx:68`–`:69`; `state {source:'tuan-kiem', findingKind}` sang `/phat-hien/:id/moi` — `InspectGroupPage.tsx:50`, `:73`; tab hub giữ trong state (`workTabPick`) — `InspectHubPage.tsx:89`.

## 4. Quyền & luật nghiệp vụ
- Vai Cục: `CucReportRedirect` quyết định **một lần** khi hồ sơ tải xong; hồ sơ rỗng → giữ hub; Cục (v1 `mode==='cuc'`, v2 `role==='cuc'`) → `/cuc/bao-cao/tuan-kiem` — `src/pages/WebRmmsCuc/CucReportRedirect.tsx:22`–`:32`, `src/pages/WebRmmsCuc/moduleMenu.ts:134`, `:146`.
- Chỉ xem (`readOnly`): v1 theo pathname `/cuc/…`; v2 thiếu `rmms-mobile:finding:write` — `src/services/auth/v2Access.ts:43`–`:50`, mã `src/services/auth/rmmsMobilePerm.ts:15`. Nút «Mở ca» hiện khi `!readOnly || assigned.length > 0` — `InspectHubPage.tsx:231`, `:241`.
- «Ghi điểm tuần» bật khi đúng 1 đợt đang kiểm, hoặc offline (mở draft `/tuan-kiem/diem-tuan`) — `InspectHubPage.tsx:235`, `:254`–`:260`. Online, draft vẫn đòi mở ca khi Lưu — `CheckInSheet.tsx:457`.
- Tab «Nhân sự quản lý» khi `seesStaff(profile)` và không ở role-tab — `InspectHubPage.tsx:80`, `:111`; vai `quan-ly` mặc định tab Nhân sự — `src/pages/WebRmmsMobileA/hubWorkTab.ts:9`.
- Chi tiết đợt `/tuan-kiem/:id`: `inspectDetailAccess` → `write` (UI_PERMISSION_OFF hoặc ghi check-in TK) · `view` (xem ca / `rmms-mobile:inspect:read`) · `block` — `src/pages/WebRmmsMobileA/camCheckInAccess.ts:51`–`:56`, dùng ở `PatrolDetailPage.tsx:245`. 6 ô chỉ hiện đủ khi `showCheckIn` (ghi được + đợt chưa kết); không thì chỉ Nhật ký + Tần suất — `PatrolDetailPage.tsx:492`, `:754`–`:755`.
- Mở đợt — validate: tuyến bắt buộc — `OpenInspectPage.tsx:174`; người — `:178`; hình thức `dot-xuat` bắt buộc lý do — `:182`; cột KM từ + đến — `:186`–`:203`; giờ ca hợp lệ — `:204`; nút Mở đợt khoá khi giờ ca lỗi (trừ thiếu) — `:371`. Người = actor mặc định, chỉ đọc — `:111`, `:331`.
- Việc tuần kiểm — bắt buộc: lý trình (cột KM) + nội dung theo loại (biển báo: nội dung cảnh báo; tai nạn: ≥ 1 trường; điểm tiềm ẩn: mô tả) + GPS ok — `InspectDutyPage.tsx:126`–`:150`; khoá Lưu khi ảnh đang tải — `:151`, `:344`.
- Dòng sổ: bắt buộc Từ km · Đến km · Mô tả; thêm mới cần GPS — `InspectJournalLinePage.tsx:103`–`:107`.
- Ký sổ: FE `canSign = profile.isDeclaredManager && !ownBook && chưa DaKy`, nhận xét bắt buộc — `InspectBookPage.tsx:174`–`:186`; không ký được → «Chỉ quản lý ký. Tuần kiểm không ký hộ.» — `:334`. BE cùng luật: chỉ sổ «Tuần kiểm», `IsDeclaredManager`, không ký sổ của chính mình (theo mã NV / username), chưa `DaKy`, nhận xét bắt buộc — `PatrolSessionService.cs:891`–`:908`.
- BE quyền: đọc đợt `rmms-field:patrol-sessions:read | rmms-mobile:patrol:read | supervise:read` — `PatrolSessionsController.cs:30`, `:85`; tạo đợt `patrol-sessions:write | patrol:open | patrol:check-in` — `:105`; ghi phát hiện / dòng sổ `rmms-mobile:finding:write` — `PatrolFindingsController.cs:99`, `:145`; đọc phát hiện `patrol-sessions:read | finding:read | inspect:read` — `:25`. `start-options`, `book-sign`, `reviewed-journal-lines` **chưa thấy** `RequirePermission` trên action (book-sign chặn trong service) — `PatrolSessionsController.cs:66`, `:158`, `:216`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

Cây block:
- `InspectHubPage`: SectionLabel → cặp nút lớn (Mở ca · Ghi điểm tuần) → SegmentTabs (Ca của tôi · Nhân sự) → thẻ đợt (badge ca / Đang kiểm) hoặc skeleton / thẻ trống + danh sách tuyến được giao → nút Tạm dừng → nhóm Quản lý (tab Nhân sự) → ListRow Báo cáo ×4 → Bản đồ → Giám sát (thẻ ảnh + row) → Khác (row + badge số).
- `OpenInspectPage`: RouteChainageField (span) → Select Hình thức → Input Lý do (đột xuất) → ô chỉ đọc Người → DatePicker → ShiftPicker → ô chỉ đọc Loại/trạng thái → FormDock (Hủy · Mở đợt) + LeaveConfirm.
- Chi tiết đợt TK: hero «Ghi điểm tuần» → lưới 2 cột 6 ô màu.
- `InspectGroupPage`: meta đợt → nút hành động (nút đầu primary) → «Việc trên ca» list thẻ phát hiện (+ Lập biên bản cho Bảo vệ kết cấu).
- `InspectDutyPage`: RouteChainageField (point) → form theo loại (TextArea / datetime / checkbox đơn vị đã báo / số) → trạng thái GPS → chụp ảnh ≤ 4 → FormDock.
- `InspectBookPage`: thẻ đầu sổ + chip Chờ ký/Đã ký → Điểm tuần (n) → thẻ dòng sổ (+ ảnh sau, Sửa dòng) → thẻ đối chiếu tuần đường → thẻ Ký cuối tuần → FormDock cột (Ký · In mẫu 1 | Thêm dòng).

Native-only: GPS một lần (việc tuần kiểm, thêm dòng sổ, ghi điểm tuần) — `InspectDutyPage.tsx:108`, `InspectJournalLinePage.tsx:72` · camera chụp ảnh phát hiện — `InspectDutyPage.tsx:322` · offline: draft check-in + hàng đợi + nhớ tuyến được giao — `InspectHubPage.tsx:94`, `:156` · in Mẫu 1 — `InspectBookPage.tsx:378`.

## 6. Bẫy đã biết
Chưa có dòng `[tuan-kiem]` trong `docs/harness/LEARNINGS.md`. Dòng chung `[*]`: chưa có. Dòng liên quan:
- [cuc] 2026-12-04 · Chặn vai Cục khỏi hub làm việc phải bọc cả hub hiện trường `/tuan-duong`, `/tuan-kiem` (không chỉ `/cuc/tuan/*`): `appBack.ts` cho màn con (`/tuan-kiem/ban-do|phat-hien`) back cố định về hub hiện trường; ở v1 `UI_PERMISSION_OFF` tắt `foreignRolePath` nên không có lớp chặn khác (TK-20261203-0002).

Ghi chú từ code:
- `InspectHubPage` dùng chung cho `/tuan-kiem`, `/cuc/tuan/tuan-kiem` và tab TK của `/cong-tac` (`layout="role-tab"`) — sửa phải giữ cả 3 nhánh (`InspectHubPage.tsx:63`–`:67`).
- `PatrolDetailPage` / `CheckInSheet` / `CloseSessionPage` dùng chung với Tuần đường; nhánh TK nhận diện bằng `pathname.includes('/tuan-kiem/')` — đổi route phải giữ chuỗi này (`PatrolDetailPage.tsx:241`, `CheckInSheet.tsx:454`).
- Đợt không có `findingCount` → hub đếm bằng `GET findings?pageSize=1` (gap ghi trong code — `InspectHubPage.tsx:175`).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/InspectHubPage.tsx` | `547702117f75c572a6bc2e3ae089e4846216d23e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/OpenInspectPage.tsx` | `bc017c6bc57e5e41ed8f26711421dbe475f32e8e` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/InspectGroupPage.tsx` | `b4993b21c2a238448413d4c9bdb4e2ebaf95061a` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/InspectDutyPage.tsx` | `2504cc71842c1b09af329299962226a2672d5722` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/InspectBookPage.tsx` | `b847c624faa15c5e73433a61b8a1d02669bb1fde` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/InspectJournalLinePage.tsx` | `83a4b4fa6c6b43cc4fcdd40c89f00e946ef82952` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/inspectGroups.ts` | `a1dee38b6403c69ec71e21630e089d79063a7816` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsInspectReports/inspectData.ts` | `07b9c68f2d619365e06935daf92d4eb47c9a1fbc` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsInspectReports/InspectFindingsPage.tsx` | `a987ded7b8344b807e55c76f3b88a8159cdb140c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsInspectReports/InspectJournalPage.tsx` | `6d5afdeae2b0f2f2979579242e70445643f6e4eb` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×1, 12 dòng) | `eaed533ce45e335a856447b45ac16798ba4126ba` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/paths.ts` (neo ×1, 20 dòng) | `c00842b58e9f79967f951d191217010c382c4b1c` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×9, 16 dòng) | `02883c845f018b0218f6c6ccc3ee918892273581` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/PatrolDetailPage.tsx` (neo ×2, 12 dòng) | `550d4799913b3a1814c2dd8a06a450f3b4baf244` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/CheckInSheet.tsx` (neo ×2, 6 dòng) | `6a120a7b44af0d6c11dbc127b7a71345b43736ff` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/camCheckInAccess.ts` (neo ×1, 6 dòng) | `a1da969218ec8121f235704ed5920ec0e7b9e8cb` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/hubWorkTab.ts` (neo ×1, 3 dòng) | `ca24f42ab47c24ff7324ab22923650e486402a22` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/HubManagerBooks.tsx` (neo ×1, 5 dòng) | `4881e8ee586c0fa6105e78c6a2d42e7ee39a3793` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/CucReportRedirect.tsx` (neo ×1, 13 dòng) | `d0bbc774415f3c42c0ed0bdb6d7fbfe3e639fd89` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCuc/moduleMenu.ts` (neo ×2, 4 dòng) | `c4780c453e4cb4c79721fe1f4ce229c97194fa36` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/v2Access.ts` (neo ×1, 9 dòng) | `dce779d26ab627b5df940c33e440d78a1e8f0657` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/rmmsMobilePerm.ts` (neo ×2, 1 dòng) | `cc73f4b1b9a4f32fc72a738fda9afe98531b63a8` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo ×6, 2 dòng) | `a05708a7d1e039f14202b00e7c2f2112fdbcce0b` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolFindingsController.cs` (neo ×4, 5 dòng) | `89534e20e50295785c76eea203e60565427889ff` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolCheckInsController.cs` (neo ×1, 1 dòng) | `1b554a04cf044b0c4aa862960305d26391a8e2c0` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSessionService.cs` (neo ×1, 25 dòng) | `94ec2f1f71191c4755e1968275be31fd8840f9ef` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `58dffb67a448b1455b5e0085affc7dd6f14a7258` · `Linm.RMMS.WebService` @ `24cb72e5c44588252d42d1f2496558ca3ae24efa`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsInspectReports` (3 file). Màn TK còn lại nằm trong `src/pages/WebRmmsMobileA/` (dùng chung với Tuần đường) → không khai watchDir, chỉ băm từng file.

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/tuan-kiem-context.md` |
| L2 Demo | không | — |
| L3 Specs | không | không có `specs/` cho `tuan-kiem` |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsMobileA/Inspect*.tsx` · `OpenInspectPage.tsx` · `src/pages/WebRmmsInspectReports/` |
| L5 State | có | không có STATUS.md · không có store (`location.state` + query `?group=` + state component) |
| L6 API | có | `Linm.RMMS.WebService` `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/` |

**Tài liệu:** `docs/context/features/tuan-kiem-context.md` · `docs/context/features/web-rmms-ph-patrol-inspect.md` · `docs/tinh-nang/04-patrol/` · `ky-hop-bo/2026-11-06-trao-doi-rmms/tinh-nang/04-patrol/` · `rag_index.py feature patrol`
