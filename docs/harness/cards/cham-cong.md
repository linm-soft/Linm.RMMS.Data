# Harness — Chấm công (`cham-cong`)

> schemaVersion 2 · updatedAt 2026-12-04T17:14:50Z · status fresh · lane web
> MFE = `Linm.Web.RMMS.Mobile` (`dev`) · BE = `Linm.RMMS.WebService` (`dev`). Path `src/…` tương đối MFE; path `api/…` tương đối BE.
> slug `web-rmms-attendance` (context `docs/context/features/web-rmms-attendance.md` · specs `specs/web-rmms-attendance`) · hạng mục Hợp đồng `05` (`docs/tinh-nang/05-attendance/`).

## 1. Tóm tắt
Chấm công theo định vị cho nhân viên hiện trường đã đăng nhập: hub lấy GPS + tuyến của ca tuần đường đang mở, bấm «Chấm vào» tạo một bản ghi `attendance-logs`. Xem lịch sử 7 ngày gần đây (gộp theo ngày **phía client**), «Báo cáo» theo ngày, danh sách lần chấm trong ngày và chi tiết một lần chấm (chỉ đọc). Mở từ ô «Chấm công» ở `/cong-tac` và hub Tuần đường.

## 2. Màn & route
Route khai báo — `src/index.tsx:1338`–`:1342` (lazy chunk `cham-cong` — `src/index.tsx:878`–`:930`). Hằng path — `src/pages/WebRmmsAttendance/paths.ts:2`–`:18`. Layout chung `WebRmmsAttendanceLayout` (tiêu đề shell «Chấm công», `useFormOptions('web-rmms-attendance')`) — `src/pages/WebRmmsAttendance/WebRmmsAttendanceLayout.tsx:8`–`:23`.

| Route | Page component | Con chính |
|-------|----------------|-----------|
| `/cham-cong` | `AttendanceHubPage` — `src/pages/WebRmmsAttendance/AttendanceHubPage.tsx:52` | banner lỗi — `:307` · hero (trạng thái · vị trí · nút Chấm vào / Báo cáo) — `:333` · list 7 ngày — `:379` · modal GPS deny — `:398` · cổng khách — `:276` |
| `/cham-cong/report` | `AttendanceReportPage` — `src/pages/WebRmmsAttendance/AttendanceReportPage.tsx:30` | list theo ngày — `:86` |
| `/cham-cong/day/:key` | `AttendanceDayPage` — `src/pages/WebRmmsAttendance/AttendanceDayPage.tsx:27` (`key` = `yyyy-mm-dd`) | list lần chấm — `:76` |
| `/cham-cong/log/:id` | `AttendanceLogPage` — `src/pages/WebRmmsAttendance/AttendanceLogPage.tsx:27` | thẻ chi tiết — `:74` |
| `/field/attendance{,/report,/day/:key,/log/:id}` | alias native SCREENS → `Navigate replace` sang `/cham-cong…` — `src/pages/WebRmmsAttendance/aliasRedirects.tsx:6`–`:22`, `src/index.tsx:1370`–`:1382` | — |

Lối vào: ô «Chấm công» trong `CommonTiles` của `/cong-tac` — `src/pages/WebRmmsCongTac/CommonTiles.tsx:48`–`:49`; dòng «Chấm công» ở hub Tuần đường khi **không** ở layout `role-tab` — `src/pages/WebRmmsMobileA/PatrolHubPage.tsx:681`–`:686`. Shell coi `/cham-cong` là FIELD_ROOT (thắp tab Tuần đường) — `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx:94`, hằng `src/pages/WebRmmsShell/paths.ts:30`.
Back (`appBack`): `/cham-cong` → `entry()` (trang trước, không có thì trang chủ vai) · `report` / `day/:key` / `log/:id` → `/cham-cong` — `src/router/appBack.ts:148`–`:151`.

## 3. Luồng dữ liệu
Base FE: mobile BFF (`…/mobile-bff/api/v1`) + `'/patrol/attendance-logs'` — `src/services/attendance/endpoint.ts:11`–`:12`; BE `[Route("api/v1/patrol/attendance-logs")]` — `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/AttendanceLogsController.cs:13`.

1. Mở hub (có token) → song song — `AttendanceHubPage.tsx:126`–`:137`:
   - `GET api/v1/patrol/attendance-logs?page=1&pageSize=200` — FE `endpoint.ts:125`–`:135` · BE `AttendanceLogsController.cs:23`–`:45` (sắp `CheckInAt` giảm dần — `AttendanceLogService.cs:84`).
   - `GET api/v1/patrol/sessions?status=Đang tuần&audience=self&page=1&pageSize=50` — `AttendanceHubPage.tsx:128`–`:129`, FE `src/services/patrol/endpoint.ts:243`–`:260` · BE `PatrolSessionsController.cs:16`, `:30`. Lỗi → `items: []` (`AttendanceHubPage.tsx:130`).
   - Tuyến gợi ý = `routeCode ?? route` của ca `Tuần đường` (không có thì ca đầu), không có ca thì của log mới nhất, không có thì «—» — `AttendanceHubPage.tsx:141`–`:146` (hằng `src/services/patrol/types.ts:877`, `:879`).
2. Cùng lúc đọc GPS trình duyệt (`enableHighAccuracy`, timeout 12 s, `maximumAge 0`) — `AttendanceHubPage.tsx:160`, `src/shared/device/webDevicePermission.ts:45`–`:49`, `:396`. Hero hiện `Vị trí: lat · lng · ±m` + `Ca · {tuyến}` — `AttendanceHubPage.tsx:183`–`:195`.
3. Lịch sử 7 ngày: `aggregateByDay(logs, 7)` gộp phía client (không có API báo cáo) — `AttendanceHubPage.tsx:73`, `endpoint.ts:63`–`:108`; dòng: «T2 dd/mm» · giờ đầu – giờ cuối · badge. «Đã chấm vào» khi có log trùng ngày hôm nay — `endpoint.ts:110`–`:113`.
4. Bấm «Chấm vào» → kiểm tra (mục 4) → `POST api/v1/patrol/attendance-logs` body `{ userName, route, routeCode: route, assigneeCode, checkInAt: now ISO, lat, lng, inZone: true, status: «Đúng tuyến» }` — `AttendanceHubPage.tsx:248`–`:259`, FE `endpoint.ts:142`–`:145` · BE `AttendanceLogsController.cs:67`–`:84`, `AttendanceLogService.cs:140`–`:181`. `userName` / `assigneeCode` lấy từ claim đã lưu (không gọi API) — `src/services/auth/profile.ts:21`–`:42`. Thành công → toast «Đã chấm vào» + tải lại — `AttendanceHubPage.tsx:260`–`:265`; lỗi → toast «Không chấm được. Thử lại.» — `:266`–`:270`.
5. «Báo cáo» → `/cham-cong/report` — `AttendanceHubPage.tsx:364` → cùng `GET …?page=1&pageSize=200` + `aggregateByDay(…, 7)` — `AttendanceReportPage.tsx:39`, `:48`; dòng `dd/mm/yyyy` · «n lần · badge» — `:87`–`:103`.
6. Bấm dòng ngày (hub / báo cáo) → `/cham-cong/day/{yyyy-mm-dd}` — `AttendanceHubPage.tsx:385`, `AttendanceReportPage.tsx:96` → `GET …?page=1&pageSize=200` rồi `logsForDay` lọc theo ngày ICT — `AttendanceDayPage.tsx:46`–`:47`, `endpoint.ts:115`–`:120`; dòng: giờ · tuyến · km · trạng thái — `AttendanceDayPage.tsx:78`–`:89`.
7. Bấm lần chấm → `/cham-cong/log/{id}` — `AttendanceDayPage.tsx:85` → `GET api/v1/patrol/attendance-logs/{id}` — `AttendanceLogPage.tsx:43`, FE `endpoint.ts:137`–`:140` · BE `AttendanceLogsController.cs:47`–`:65`. Hiện Người (`userDisplayName` → `userName`) · Tuyến · Km · Thời gian · Tọa độ (3 số lẻ) · Trạng thái · Ghi chú — `AttendanceLogPage.tsx:74`–`:122`.

State giữa màn: không có store; mỗi màn tự gọi lại list. Ngày truyền qua `:key` trên URL — `paths.ts:9`. Trạng thái online theo sự kiện `online` / `offline` — `AttendanceHubPage.tsx:163`–`:172`.

## 4. Quyền & luật nghiệp vụ
- Không có token → hub chỉ hiện cổng khách «Đăng nhập để dùng Chấm công.», nút «Đăng nhập» → `/trang-chu` — `AttendanceHubPage.tsx:276`–`:290`, `paths.ts:4`. Màn con chỉ bỏ gọi API khi không có token — `AttendanceReportPage.tsx:42`, `AttendanceDayPage.tsx:40`, `AttendanceLogPage.tsx:37`. FE **không** kiểm tra permission code.
- `GET` list / `GET {id}`: `rmms-field:attendance:read` | `rmms-mobile:attendance:read` (Any) — `AttendanceLogsController.cs:23`, `:47`.
- `POST` / `PUT`: `rmms-field:attendance:write` | `rmms-mobile:patrol:check-in` (Any); `DELETE` chỉ `rmms-field:attendance:write` — `AttendanceLogsController.cs:67`, `:86`, `:109`. FE chỉ dùng POST (không sửa / xoá).
- Phạm vi dữ liệu: list lọc theo `IPatrolDataScope` (`access.ToFilter`) — `AttendanceLogService.cs:53`–`:54`; FE không gửi bộ lọc người. Chi tiết ngoài phạm vi → 404 — `AttendanceLogService.cs:134`, `:228`–`:238`; khác đơn vị không có trong claim `allowed_company_ids` → 403 «Bạn không có quyền truy cập dữ liệu đơn vị cơ sở này.» — `:108`–`:128`, `AttendanceLogsController.cs:61`–`:64`.
- `patrol/sessions` list: `rmms-field:patrol-sessions:read` | `rmms-mobile:patrol:read` | `rmms-mobile:supervise:read` — `PatrolSessionsController.cs:30`; thiếu quyền → FE nuốt lỗi, tuyến lấy từ log gần nhất.
- Nút «Chấm vào» luôn bật, chỉ `disabled` khi đang lưu (Pattern B) — `AttendanceHubPage.tsx:197`, `:352`. Bấm → gom lỗi vào banner `role=alert` + cuộn tới — `:198`–`:243`:
  - offline → «Mất sóng — không giả thành công» — `:204`–`:208`;
  - chưa có GPS fix → đọc lại; vẫn lỗi → «Cần định vị trước khi Chấm vào» + mở modal GPS — `:210`–`:224`. Modal tự mở khi đọc GPS chỉ với lỗi bị chặn quyền (không phải timeout / thiếu độ chính xác) — `:106`;
  - thiếu tuyến → «Thiếu tuyến — mở ca tuần đường trước» — `:226`–`:235`.
- FE gửi cố định `inZone: true`, `status: «Đúng tuyến»` — `AttendanceHubPage.tsx:257`–`:258`, `src/services/attendance/types.ts:68`; chưa thấy trong code kiểm tra zone phía client.
- BE bắt buộc `userName` · tuyến · `status` → 422 — `AttendanceLogService.cs:266`–`:274`, `AttendanceLogsController.cs:80`–`:83`. Tuyến phải là `Code` của `RoadRoutes` đang hiệu lực; `status` ∈ {Đúng tuyến, Lệch zone, Thiếu điểm} — `AttendanceLogService.cs:18`–`:19`, `:276`–`:287`. Actor qua `RequireActorAsync(assigneeCode, userName)` — `:145`.
- Mã bản ghi `CC-yyyyMMdd-NNN` theo đơn vị — `AttendanceLogService.cs:240`–`:258`. BE `pageSize` chỉ 50/100/200/500 (khác → 50) — `:16`, `:51`.
- Badge ngày: 0 log «Nghỉ» · 1 «1 lần» · ≥ 2 «Đủ công» — `endpoint.ts:54`–`:61`.

## 5. Chuyển native
Bảng component web → native: xem [`docs/html-to-native-map.md`](../../html-to-native-map.md) (link, không copy).

- `AttendanceHubPage`: OfflineBanner → ValidationBanner (list lỗi + «Đóng») → HeroCard (eyebrow «Chấm công theo định vị» · trạng thái · dòng vị trí ±m + «Ca · tuyến» · nút «Chấm vào» / «Báo cáo») → SectionLabel «7 ngày gần đây» → List row (thứ dd/mm · giờ · badge) / EmptyState → Modal GPS deny («Làm mới định vị» · «Để sau»). Khách: Guest gate + nút.
- `AttendanceReportPage`: SectionLabel → List row (dd/mm/yyyy · «n lần · badge» · badge) / EmptyState.
- `AttendanceDayPage`: List row (giờ · tuyến · km · trạng thái) / EmptyState.
- `AttendanceLogPage`: Card label/value 7 dòng (Người · Tuyến · Km · Thời gian · Tọa độ · Trạng thái badge · Ghi chú) / EmptyState.

Native-only: GPS độ chính xác cao + quyền vị trí OS (từ chối → modal, timeout → chỉ ghi ở hero) — `webDevicePermission.ts:45`–`:49`, `AttendanceHubPage.tsx:89`–`:107` · theo dõi trạng thái mạng · lưu token an toàn (claim `employeeId` / `fullName` cho body POST — `profile.ts:21`–`:35`).

## 6. Bẫy đã biết
- Chưa có dòng `[cham-cong]` / `[*]` trong `docs/harness/LEARNINGS.md`.
- Thấy khi dựng card: lịch sử, báo cáo và màn ngày đều chỉ lấy **200 log mới nhất** rồi gộp phía client; báo cáo cũng chỉ 7 ngày. Ngày cũ hơn hoặc tài khoản có phạm vi rộng (nhiều log của người khác) có thể hiện «Nghỉ» / trống dù có dữ liệu (`AttendanceHubPage.tsx:127`, `AttendanceReportPage.tsx:39`, `AttendanceDayPage.tsx:46`).
- Thấy khi dựng card: FE không lọc theo người — nếu `IPatrolDataScope` cho tài khoản xem cả người khác (quản lý), hero «Đã chấm vào» và badge 7 ngày gộp cả log của họ (`endpoint.ts:110`–`:113`, `AttendanceLogService.cs:54`).
- Thấy khi dựng card: 7 ngày dựng theo ngày **giờ máy** (`new Date()` + `setHours(0)`), còn log gom theo ngày **ICT** (`ictDayKey`) — máy để múi giờ khác ICT sẽ lệch ngày (`endpoint.ts:37`–`:39`, `:68`–`:86`).
- Thấy khi dựng card: tuyến gửi lên là `routeCode ?? route` của ca; BE đòi đúng `Code` của `RoadRoutes` đang hiệu lực — ca chỉ có tên tuyến (không có mã) sẽ bị 422 «Tuyến … không tồn tại…», FE chỉ hiện toast chung «Không chấm được. Thử lại.» (`AttendanceHubPage.tsx:144`, `:266`–`:270`, `AttendanceLogService.cs:276`–`:282`).
- Thấy khi dựng card: không có «ra ca» — chỉ POST một lần chấm; ô ở `/cong-tac` ghi «Vào ca · ra ca» (`CommonTiles.tsx:56`).
- Thấy khi dựng card: `userName` lấy từ claim đã lưu, ưu tiên `fullName` (họ tên) rồi mới `username`; không có claim → gửi «—» (`profile.ts:24`–`:29`, `:41`).
- Thấy khi dựng card: cổng khách ở hub bấm «Đăng nhập» chỉ về `/trang-chu`, không mở đăng nhập (`AttendanceHubPage.tsx:284`); màn báo cáo khi chưa đăng nhập vẫn hiện tiêu đề mục + «Chưa có dữ liệu báo cáo» dưới cổng khách (`AttendanceReportPage.tsx:68`–`:84`).
- Thấy khi dựng card: `attendanceLogsEndpoint.getById` dùng chung với chi tiết giám sát `/giam-sat/:id` (fallback) — sửa endpoint ảnh hưởng cả màn đó (`src/pages/WebRmmsSupervise/SuperviseDetailPage.tsx:101`).

## 7. Nguồn
| Repo | Branch | Path | sha1 |
|------|--------|------|------|
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAttendance/AttendanceHubPage.tsx` | `526a1c528871d6f765208dc3cfef95d28e0303b2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAttendance/AttendanceReportPage.tsx` | `097248d84b37f1c71d73a8244d104011ae6189ef` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAttendance/AttendanceDayPage.tsx` | `345fb835b5ae048539ab41b6d9c4af39a3e95654` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAttendance/AttendanceLogPage.tsx` | `5ee66da3a16bb567a5669180a3470a2a58808a99` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAttendance/paths.ts` | `0c9f08cc03b6240083775294d533558b12525ce2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAttendance/aliasRedirects.tsx` | `d4a500e3c0f81f6ed82f90625486999f0b0fe11f` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsAttendance/WebRmmsAttendanceLayout.tsx` | `db094e8265f3802b8d9f281dbdd942709739f267` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/attendance/endpoint.ts` | `53320384c8c88efbf490702900295f6e4719abc2` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/attendance/types.ts` | `7a42fb7152041e079acf89b6f3818259f8192129` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/index.tsx` (neo ×5, 5 dòng) | `b854744a685e3fae2e56d0a1f1e9560d2a42b034` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/router/appBack.ts` (neo ×1, 4 dòng) | `2d1ab952291ffb1680b32e5182bf0680db2e5f27` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/paths.ts` (neo ×1, 1 dòng) | `2a9ff78527c01b9b3f69ff063563a1bb2570e912` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsShell/WebRmmsShellLayout.tsx` (neo ×1, 1 dòng) | `1918606f62dfdd42c5bc9aa8737f01057e4b2da3` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsCongTac/CommonTiles.tsx` (neo ×1, 2 dòng) | `aa7dd6fdedb6ff5726404e9bd06de93433d85dd0` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsMobileA/PatrolHubPage.tsx` (neo ×1, 2 dòng) | `71ecd2e6799bc63bd10bbd4ea3112e3c745652ab` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/auth/profile.ts` (neo ×2, 15 dòng) | `79cc7a21f4060117636195217b9bb5a4ed20fe79` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/endpoint.ts` (neo ×1, 18 dòng) | `cc2c1cd857542c97de5f4e72dcfd0bd4eda48c51` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/services/patrol/types.ts` (neo ×2, 1 dòng) | `fa7e5d40098dc5f0878a5a000795a2927c31a3ed` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/shared/device/webDevicePermission.ts` (neo ×2, 5 dòng) | `f857374fc1ab609d39db071b6509c2cf50630fe6` |
| `Linm.Web.RMMS.Mobile` | `dev` | `src/pages/WebRmmsSupervise/SuperviseDetailPage.tsx` (neo ×1, 1 dòng) | `b80d15bbbc14ed5c9774594e243492938c128bb4` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/AttendanceLogsController.cs` | `fb726d432f2bfafdacdbd44ab360125499ea9238` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Services/AttendanceLogService.cs` | `64177d957ca28517a3892a138f406cacd5a1cad1` |
| `Linm.RMMS.WebService` | `dev` | `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (neo ×2, 2 dòng) | `cce1ba45b39f09b4e783be411eef6dbc44d4c559` |

Nguồn có ghi chú «neo»: file dùng chung nhiều tính năng — chỉ băm các đoạn chứa chuỗi neo (xem `anchors` trong file `.json`), nên sửa phần khác của file không làm card lỗi thời.

sourceCommit: `Linm.Web.RMMS.Mobile` @ `3bf605cb8341fb6b71b5d8d8b0d631d0fd23e2bc` · `Linm.RMMS.WebService` @ `24cb72e5c44588252d42d1f2496558ca3ae24efa`
watchDirs: `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsAttendance` (10 file) · `src/services/attendance` (2 file).

| Layer | Exist | Path |
|-------|-------|------|
| L1 Context | có | `docs/context/features/web-rmms-attendance.md` |
| L2 Demo | không | — (STATUS / context ghi «Demo: N/A») |
| L3 Specs | có | `specs/web-rmms-attendance` (STATUS `done`) · prototype `specs/web-rmms-attendance/ui/prototype/index.html` |
| L4 App | có | `Linm.Web.RMMS.Mobile` `src/pages/WebRmmsAttendance/*` + `src/services/attendance/*` |
| L5 State | có | `specs/web-rmms-attendance/STATUS.md` · không có store (URL `:key` / `:id` + state trong màn) |
| L6 API | có | `Linm.RMMS.WebService` `Domains/Patrol/Controllers/AttendanceLogsController.cs` (+ `Services/AttendanceLogService.cs`) · `Domains/Patrol/Controllers/PatrolSessionsController.cs` (list ca) |

**Tài liệu:** `docs/context/features/web-rmms-attendance.md` · `docs/tinh-nang/05-attendance/` · `specs/web-rmms-attendance/`
