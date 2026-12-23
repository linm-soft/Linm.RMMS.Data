# Chấm công tự động khi mở ca — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Mở ca Tuần đường / Tuần kiểm thì server tự ghi một dòng chấm công; màn `/cham-cong` web mobile hiện «Hôm nay» theo ca + lịch sử «Đã chấm công / Chưa chấm công».

**Architecture:** `PatrolSessionService.CreateAsync` thêm một `AttendanceLogEntity` (có `SessionId`) vào cùng `SaveChanges` với ca. Giờ ra **không lưu**: list đọc ca theo `SessionId` và trả `checkOutAt = PatrolJournalPrintRules.ActualEndUtc(EndedAt, AutoEndedAt, CloseSignedAt)` — vì ca có 4 đường kết thúc (PUT, ký kết ca, tự kết thúc, offline lùi ngày), đọc lúc trả về không bỏ sót đường nào. Toạ độ: ca không có GPS → dòng công ghi 0,0 (quy ước «không có fix» của check-in), điểm tuần đầu tiên có GPS của ca điền vào.

**Tech Stack:** .NET 8 + EF Core (Postgres) · xUnit · React 18 + TS (MFE) · `node:test`.

**Spec:** `docs/plan/web-rmms-attendance/ux-design.md` · prototype https://claude.ai/artifact/7uwKmXCCRywYuzfp2p2V9x (khung B1 · B2 · Spec).

## Global Constraints

- Route giữ `api/v1/patrol/attendance-logs`; BFF passthrough query, không sửa BFF.
- Entity đổi → `dotnet ef migrations add Schema_AttendanceLogSessionId` (cặp `.cs` + `.Designer.cs`), không Seed.
- DateTime lưu UTC; ngày theo ICT (`IctClock` / `ictDayKey`).
- Không hardcode nhãn tiếng Việt trên JSX — `labelOf(L, key, fallback)` + key trong `lookupStatic.ts`.
- Nhãn trạng thái ngày: «Đã chấm công» (`.badgeGreen`) khi ngày có ≥ 1 dòng công · «Chưa chấm công» (`.badge`) khi không có.
- Không commit / không đổi nhánh (MFE đang ở `fix-cuc-12` có thay đổi khác — chỉ sửa file trong plan). Không bump version.
- Endpoint POST attendance-logs giữ nguyên (native còn dùng).

## Review Focus

1. Mở ca offline gửi lại (replay `ClientRequestId`) → không tạo dòng công thứ hai. (Task 2: replay trả về trước khi thêm entity — kiểm bằng đọc code + test `Build` idempotent theo `SessionId` unique index.)
2. Ca lùi ngày (offline backdated) → dòng công `CheckInAt = StartedAt`, ngày công đúng ngày ca, không phải hôm nay. (Task 1 test.)
3. Ca chưa có `StartedAt` → giờ vào = giờ tạo ca. (Task 1 test.)
4. Log chấm tay cũ (không `sessionId`) → vẫn hiện, sub giữ «giờ đầu – giờ cuối». (Task 4 test.)
5. Ca còn mở → sub «Vào hh:mm · Ra —», ngày vẫn «Đã chấm công». (Task 4 test.)

---

### Task 1: BE — rules tạo dòng công từ ca + cột `SessionId`

**Files:**
- Create: `api/src/RMMS.Service.Api/Domains/Patrol/Services/AttendanceFromSession.cs`
- Modify: `api/shared/RMMS.Service.Persistence/Entities/AttendanceLogEntity.cs` (thêm `public Guid? SessionId { get; set; }`)
- Modify: `api/shared/RMMS.Service.Persistence/AppDbContext.cs:1230` (thêm `e.HasIndex(x => new { x.CompanyCode, x.SessionId }).IsUnique();`)
- Create: migration `Schema_AttendanceLogSessionId` (+ Designer)
- Test: `api/tests/RMMS.Service.Api.Tests/AttendanceFromSessionTests.cs`

**Interfaces — Produces:**
- `static class AttendanceFromSession`
  - `const string AutoStatus = "Đúng tuyến";`
  - `static AttendanceLogEntity Build(PatrolSessionEntity s, string code, DateTime nowUtc)` — `Id` mới, `CompanyCode/UserName/UserId/EmployeeCode/AssigneeCode/AssigneeOrgName/ZoneOrg*/VpOrg*` copy từ ca, `Route = RouteCode ?? Route`, `RouteCode` = như trên, `SessionId = s.Id`, `CheckInAt = s.StartedAt ?? nowUtc`, `Lat = Lng = 0`, `InZone = true`, `Status = AutoStatus`, `IsActive = true`, `CreatedAt = UpdatedAt = nowUtc`.
  - `static bool FillGps(AttendanceLogEntity log, double lat, double lng)` — chỉ điền khi log đang 0,0 và (lat,lng) ≠ (0,0); trả true khi đã điền.
- `static class AttendanceLogCodes { static Task<string> NextAsync(AppDbContext db, string companyCode, CancellationToken ct) }` — chuyển nguyên `NextCodeAsync` từ `AttendanceLogService` (giữ `CC-yyyyMMdd-NNN`); `AttendanceLogService` gọi hàm này.

- [ ] **Step 1: Tests** — `Build_uses_session_start_and_route_code` (StartedAt 2026-12-22 23:13 UTC → CheckInAt bằng đúng, RouteCode «QL1» thắng Route «QL.1», SessionId = s.Id, Status «Đúng tuyến», Lat/Lng 0) · `Build_without_start_uses_now` · `Backdated_start_keeps_its_own_day` (StartedAt 3 ngày trước → `IctClock.Today(log.CheckInAt)` = ngày đó) · `FillGps_only_once_and_ignores_zero` (0,0 → false; (18.9916,105.57259) → true; lần 2 với toạ độ khác → false, giữ toạ độ cũ).
- [ ] **Step 2:** `dotnet test --filter AttendanceFromSessionTests` → FAIL (chưa có type).
- [ ] **Step 3:** Viết `AttendanceFromSession`, `AttendanceLogCodes`, thêm cột + index; `AttendanceLogService.CreateAsync` dùng `AttendanceLogCodes.NextAsync`.
- [ ] **Step 4:** `dotnet test --filter AttendanceFromSessionTests` → PASS.
- [ ] **Step 5:** `dotnet ef migrations add Schema_AttendanceLogSessionId` (project Persistence, startup Api — theo lệnh các migration trước) → kiểm có `.cs` + `.Designer.cs`, chỉ AddColumn + CreateIndex.

### Task 2: BE — ghi công khi mở ca, điền GPS từ điểm tuần đầu

**Files:**
- Modify: `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSessionService.cs:809` (CreateAsync) và `CreateCheckInAsync` (~`:1625`, trước `SaveChangesAsync` của check-in)

**Interfaces — Consumes:** `AttendanceFromSession.Build`, `.FillGps`, `AttendanceLogCodes.NextAsync` (Task 1).

- [ ] **Step 1:** CreateAsync: ngay sau `_db.PatrolSessions.Add(entity)` → `_db.AttendanceLogs.Add(AttendanceFromSession.Build(entity, await AttendanceLogCodes.NextAsync(_db, company, ct), now))`. Cùng `SaveChanges`; nhánh bắt `DbUpdateException` giữ nguyên (`ChangeTracker.Clear()` bỏ cả dòng công).
- [ ] **Step 2:** CreateCheckInAsync: khi `hasGps`, tải `AttendanceLogs` của `SessionId == sessionId` đang 0,0 (FirstOrDefault) → `FillGps(log, lat, lng)`; `UpdatedAt = now`; lưu chung `SaveChanges` của check-in.
- [ ] **Step 3:** `dotnet build api/src/RMMS.Service.Api` → 0 error.

### Task 3: BE — list trả `sessionId` · `checkOutAt` · `patrolType`, lọc `audience=self`

**Files:**
- Modify: `api/domains/patrol/LINM.RMMS.Patrol.Models/DTOs/AttendanceLogDtos.cs` (`AttendanceLogDto` thêm `Guid? SessionId`, `DateTime? CheckOutAt`, `string? PatrolType`)
- Modify: `IAttendanceLogService.cs`, `AttendanceLogService.cs` (`GetListAsync` thêm `string? audience` cuối danh sách trước `page`), `AttendanceLogsController.cs` (`[FromQuery] string? audience`)
- Modify: `AttendanceFromSession.cs` (thêm hàm lọc)
- Test: `AttendanceFromSessionTests.cs`

**Interfaces — Produces:**
- `static IQueryable<AttendanceLogEntity> AttendanceFromSession.SelfOnly(IQueryable<AttendanceLogEntity> q, Guid userId, string employeeCode, string userName)` — cùng luật `ApplyAudience` self của ca (UserId · EmployeeCode · AssigneeCode · UserName, không phân biệt hoa thường); cả ba rỗng → rỗng.
- List: `audience` = `self` → `SelfOnly(q, access.CallerUserId, access.CallerEmployeeCode, access.CallerUserName)`; khác → như cũ. Sau khi lấy trang: tải ca theo các `SessionId` (`IgnoreQueryFilters` không cần — cùng tenant) chọn `Id, PatrolType, EndedAt, AutoEndedAt, CloseSignedAt` → `Map` điền `PatrolType` và `CheckOutAt = PatrolJournalPrintRules.ActualEndUtc(...)`. `GetByIdAsync` làm tương tự cho một dòng.

- [ ] **Step 1: Test** `SelfOnly_keeps_caller_rows` — list 3 log (của caller theo UserId, của caller theo EmployeeCode «NV01» khác hoa thường, của người khác) `.AsQueryable()` → còn 2 · `SelfOnly_empty_caller_returns_nothing`.
- [ ] **Step 2:** chạy → FAIL. **Step 3:** code. **Step 4:** `dotnet test --filter AttendanceFromSessionTests` → PASS; `dotnet build` BFF + Api → 0 error.

### Task 4: FE — gom ngày theo ca (`attendanceDays.ts`)

**Files:**
- Create: `src/services/attendance/attendanceDays.ts` (thuần, không import api client)
- Modify: `src/services/attendance/endpoint.ts` (chuyển `aggregateByDay`, `logsForDay`, `localDayKey`, `formatTime`, `dayTitle`, `isTodayCheckedIn` sang file mới rồi re-export; `getList` nhận `audience?: 'self'`)
- Modify: `src/services/attendance/types.ts` (`AttendanceLogDto` thêm `sessionId?: string | null; checkOutAt?: string | null; patrolType?: string | null`)
- Test: `src/services/attendance/attendanceDays.test.ts`

**Interfaces — Produces:**
- `type DayBadgeLabels = { checked: string; unchecked: string }`
- `aggregateByDay(logs, days, labels: DayBadgeLabels, opts?: { skipToday?: boolean; now?: Date })` — badge `labels.checked`/`green` khi có log, `labels.unchecked`/`muted` khi không. `sub` = `daySub(logs)`.
- `daySub(logs): string` — không log → «—». Có log: vào = `formatTime(checkIn sớm nhất)`; ra = có log `sessionId` mà không `checkOutAt` → «—»; có `checkOutAt` → giờ muộn nhất trong `checkOutAt`; chỉ log cũ (không sessionId) và ≥2 → `checkIn` muộn nhất; 1 log cũ → chỉ giờ vào. Ghép `«{vào} – {ra}»` (1 log cũ: `«{vào}»`) rồi ` · ` + tuyến khác nhau (`routeCode ?? route`) nối «, ».
- `todayShifts(logs, now?: Date): { id; patrolType; route; checkIn; checkOut; open: boolean }[]` — log hôm nay (ICT), sắp theo giờ vào; `checkOut` = `formatTime(checkOutAt)` hoặc «—»; `open` = có `sessionId` và không `checkOutAt`.
- Sửa lỗi ngày: dựng 7 ngày bằng `ictDayKey` của `now` lùi từng 24h, không dùng giờ máy.

- [ ] **Step 1: Tests** (`node:test`, `now` cố định 2026-12-23 10:00 ICT): `badge two states` (ngày có 1 log → «Đã chấm công» green; ngày trống → «Chưa chấm công» muted) · `open shift sub` (log sessionId, checkIn 06:13 ICT, không checkOut → «06:13 – — · QL.1») · `closed shift sub` (checkOut 22:53 → «06:13 – 22:53 · QL.1») · `legacy logs keep first–last` (2 log không sessionId 06:06, 22:22 → «06:06 – 22:22 · QL.1») · `skipToday returns 6 days starting yesterday` · `todayShifts open flag`.
- [ ] **Step 2:** `node --test --experimental-strip-types src/services/attendance/attendanceDays.test.ts` (lệnh giống test `shiftHours`) → FAIL. **Step 3:** code. **Step 4:** → PASS.

### Task 5: FE — màn hub theo phương án B + chỗ dùng chung

**Files:**
- Modify: `src/pages/WebRmmsAttendance/AttendanceHubPage.tsx` (viết lại theo Spec B)
- Modify: `src/pages/WebRmmsAttendance/lookupStatic.ts`, `styles.module.css` (chỉ thêm `.sectionHead` flex hàng + `.sectionLink`)
- Modify: `AttendanceReportPage.tsx` (truyền labels vào `aggregateByDay`), `AttendanceLogPage.tsx` (toạ độ 0,0 → «—»)

**Interfaces — Consumes:** `aggregateByDay`, `todayShifts`, `getList({ audience: 'self', page: 1, pageSize: 200 })` (Task 4).

Map 1-1 khung Spec B:
- Bỏ: hero `#att-hero`, `onCheckIn`, GPS (`readBrowserGeolocation`, modal `DES-MOB-GPS-DENY`), banner `validationBanner`, gọi `patrolSessionsEndpoint`. Giữ offline banner, guest gate, loading, toast lỗi tải.
- «Hôm nay»: `.sectionLabel` «{attendance.today.section} · {dayTitle(hôm nay)}» + `.cardGroup` `data-testid="att-today"`. Có ca → mỗi ca một `.row` (title «{patrolType ?? '—'} · {route}», sub «{attendance.today.in} {vào} · {attendance.today.out} {ra}», badge `.badgeGreen` «Đã chấm công»), bấm → `paths.day(todayKey)`. Không ca → title «Chưa chấm công», sub `attendance.today.emptyHint`, nút `.btn.btnPrimary` «Mở ca tuần» → `paths.fieldHub`.
- Lịch sử: `.sectionHead` = `.sectionLabel` «6 ngày trước» + `<button class=sectionLink id=btn-report data-des-id=btnReport>` «Báo cáo ›» → `paths.report`; list `aggregateByDay(logs, 7, labels, { skipToday: true })`.
- Lookup mới: `attendance.today.section` «Hôm nay» · `attendance.today.in` «Vào» · `attendance.today.out` «Ra» · `attendance.today.emptyTitle` «Chưa chấm công» · `attendance.today.emptyHint` «Mở ca Tuần đường hoặc Tuần kiểm — công được ghi ngay lúc mở ca.» · `attendance.action.openShift` «Mở ca tuần» · `attendance.action.reportLink` «Báo cáo ›» · `attendance.history.section6` «6 ngày trước» · `attendance.day.badge.checked` «Đã chấm công» · `attendance.day.badge.unchecked` «Chưa chấm công».

- [ ] **Step 1:** Sửa 5 file. **Step 2:** `yarn typecheck` → 0 error; `node --test` Task 4 vẫn PASS.

### Task 6: Verify + docs

- [ ] `dotnet build` (Api, BFF) · `dotnet test --filter AttendanceFromSessionTests`. Không rebuild docker trừ khi chạy migration local (memory).
- [ ] `yarn typecheck` MFE.
- [ ] Đối chiếu khung B1/B2: lệch = 0 hoặc liệt kê.
- [ ] Note một dòng `specs/web-rmms-attendance/ui/design.md` + `docs/plan/web-rmms-attendance/ux-design.md` (giờ ra đọc từ ca, không lưu cột).
- [ ] In: `UX design Chấm công · phương án B · web mobile · lệch {n}`.
