# Giờ ca tuần đường / tuần kiểm — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** User khai giờ ca khi mở ca; ca Tuần đường có tick tự kết thúc 30' sau giờ kết thúc nếu không «Giữ ca mở»; thẻ / chi tiết / quản lý hiện giờ ca, quá giờ (đỏ), tăng ca (cam).

**Architecture:** Toàn bộ luật thời gian nằm trong một lớp thuần `PatrolShiftRules` (BE) và một module thuần `shiftHours.ts` (FE), cùng một thuật toán, có test. Service, job, và UI chỉ gọi hai lớp này. Không endpoint mới: mở rộng `POST`/`PUT patrol/sessions` và `GET start-options`. BFF là proxy thuần (`PatrolSessionsBffController`) — không đổi.

**Tech Stack:** .NET 8 · EF Core (SQL Server, migrations project `RMMS.Service.Migrations`) · xUnit · React 18 + TS MFE `Linm.Web.RMMS.Mobile` · `node --experimental-strip-types --test`.

**Spec:** `docs/plan/patrol-shift-hours/ux-design.md` · prototype https://claude.ai/artifact/8iAwxmUYicXTBMbdDtPDx9 (khung **Mở ca B**, **Tuần đường A**, **Chi tiết ca**, **Nhân sự quản lý**). Code phải khớp 1-1 khung prototype; lệch → ghi lý do ở Task 9.

**Roots:** BE `D:\AI-QLBD\Linm.RMMS.WebService` · FE `D:\AI-QLBD\MFE-Source\Linm.Web.RMMS.Mobile` · Docs `D:\AI-QLBD\Linm.RMMS.Data`.

## Global Constraints

- ICT = UTC+7, không DST. DB lưu UTC (`ShiftEndsAt`, `OvertimeConfirmedAt`, `AutoEndedAt`, `ResumedAt`); `ShiftStart`/`ShiftEnd` là `TimeOnly` giờ ICT. Wire format giờ ca: `"HH:mm"`.
- Trạng thái mở = `"Đang tuần"` (cả Tuần kiểm), đóng = `"Hoàn thành"`. Loại: `"Tuần đường"` / `"Tuần kiểm"`.
- Job **chỉ** tự kết ca `PatrolType == "Tuần đường"`. Tuần kiểm: chỉ cảnh báo, không có ô tick, nút Kết ca mở wizard `/tuan-kiem/:id/ket-ca` như hiện nay.
- Note tự kết: `"Tự kết thúc: quá giờ 30' không xác nhận."` (giữ nguyên dù grace đổi qua config).
- Config `Patrol`: `ShiftAutoEndEnabled` = `true`, `ShiftAutoEndIntervalMinutes` = `15`, `ShiftAutoEndGraceMinutes` = `30`. Bỏ `AutoDayCloseEnabled`.
- Nhãn FE: không hardcode — `lookupStatic` + `labelOf` (Top 15 #9). Copy chính xác ở bảng **Copy** dưới.
- Timer FE: `setInterval` 60 s trong `useEffect` + `clearInterval` (Top 15 #8). Giờ hiển thị qua `formatIctDisplay`.
- Màu: đỏ nền nhãn `#d23a2f` chữ trắng · khối cảnh báo đỏ chữ `#8f1d14` nền `#fdecea` · viền thẻ đỏ `2px #e0463b` · cam nhãn chữ `#7a4100` nền `#ffe7bf` · khối cam nền `#fff4e0` · viền cam `2px #f0a020`. Nút Kết ca = **GAP-ACT-DANGER-01** (viền đỏ nền trắng), Giữ ca mở = primary.
- Migration: một cặp `Schema_PatrolSessionShiftHours` (`.cs` + `.Designer.cs`), không seed (Top 15 #6).
- Không commit, không tạo nhánh/worktree (WORKSPACE-SPLIT-01) — user chưa yêu cầu.

### Copy (key → fallback) — thêm vào `src/pages/WebRmmsMobileA/lookupStatic.ts`

| key | fallback |
|---|---|
| `shift.pick` | Chọn ca |
| `shift.titleFirst` | Giờ ca |
| `shift.start` / `shift.end` | Bắt đầu / Kết thúc |
| `shift.firstHint` | Lần đầu mở ca: nhập giờ ca. Lần sau hệ thống gợi ý từ 5 ca gần nhất của bạn. |
| `shift.custom` / `shift.customHint` | Giờ khác… / Tự nhập giờ bắt đầu và kết thúc |
| `shift.last` | Lần trước |
| `shift.recent` | %s/5 ca gần nhất |
| `shift.day` / `shift.night` | Ca ngày / Ca đêm · kết thúc sáng hôm sau |
| `shift.kindDay` / `shift.kindNight` | Ca ngày · %s – %s · %s / Ca đêm · kết thúc %s ngày %s · %s |
| `shift.err.missing` / `shift.err.same` / `shift.err.past` | Nhập giờ bắt đầu và kết thúc. / Giờ kết thúc phải khác giờ bắt đầu. / Giờ kết thúc ca đã qua, chọn lại giờ ca. |
| `shift.confirmNightTitle` / `shift.confirmNight` | Mở ca đêm? / Ca bắt đầu %s ngày %s, kết thúc %s ngày %s (ngày hôm sau). Mở ca này? |
| `shift.confirmNightYes` / `shift.confirmNightNo` | Mở ca / Chọn lại |
| `shift.auto` / `shift.autoHint` | Tự kết thúc ca khi hết giờ / Quá giờ sẽ hỏi «Kết ca / Giữ ca mở». Không trả lời trong 30 phút thì tự kết ca. |
| `hub.shiftEyebrow` | Ca %s – %s · mở %s |
| `shift.badge.overdue` / `shift.badge.overtime` | Quá giờ +%s / Tăng ca +%s |
| `shift.info.remaining` | Kết thúc lúc %s · còn %s |
| `shift.info.ask` | Ca đã hết giờ lúc %s. Nếu bạn không chọn, ca tự kết thúc từ %s. |
| `shift.info.warn` | Ca không tự kết thúc. Bấm Kết ca trong màn ca khi xong việc. |
| `shift.info.paused` | Ca quá giờ · đang tạm dừng — không tự kết thúc. |
| `shift.info.overtime` | Bạn giữ ca mở lúc %s. Ca không tự đóng — bấm Kết ca khi xong. |
| `shift.btn.keepOpen` | Giữ ca mở |
| `detail.stat.shift` / `detail.stat.shiftSub` | %s–%s / Giờ ca · mở %s |
| `detail.cell.shiftEnd` / `detail.cell.autoEnd` / `detail.cell.overtime` | Kết thúc ca / Tự kết thúc / Tăng ca |
| `detail.autoEnd.yes` / `detail.autoEnd.kept` / `detail.autoEnd.no` | Có / Có (đã giữ ca) / Không |
| `detail.overtime.value` | +%s từ %s |
| `staff.sum.live` / `staff.sum.overdue` / `staff.sum.overtime` | Đang tuần / Quá giờ / Tăng ca |
| `staff.pending` / `staff.warn` / `staff.kept` | Chưa trả lời · tự kết ca từ %s / Không bật tự kết thúc — cần nhắc kết ca / Giữ ca mở lúc %s |

Thời lượng / phút: `fmtDur` → `"8 giờ"`, `"7 giờ 30'"`; phút quá giờ → `"12'"`, ≥60 → `"1 giờ 05'"`.

## Review Focus

1. **Ca đêm mở sau nửa đêm** (22:00–06:00 mở 00:30 ICT) → `ShiftEndsAt` = 06:00 ICT cùng sáng, không trễ 24 h — test Task 1 + Task 5.
2. **Mở ca khi giờ kết thúc đã qua** (chỉ ca ngày, vd 07:00–17:00 mở 18:00) → BE 400 `shift.err.past`, FE khoá nút Mở ca — test Task 1 + Task 5, wiring Task 3/6.
2a. **Ca đêm mở ban ngày** (22:00–06:00 mở 10:00 ICT 21/12, hoặc 06:00/06:30) → khung gần nhất (đêm hôm trước) đã hết thì lấy ca đêm kế tiếp: 22:00 21/12 → 06:00 22/12, **không** báo `past`. FE hỏi xác nhận «Mở ca đêm?» trước khi lưu — test Task 1 + Task 5, wiring Task 6 (ux-design §3.1, user chốt 2026-12-21).
3. **«Giữ ca mở» / PUT mở lại gửi muộn sau khi job đã tự kết** → 409, UI tải lại ca và hiện thẻ đã kết — test Task 1 (`KeepOpenCheck`), wiring Task 3/7.
4. **Ca tạm dừng quá giờ** → không tự kết; tiếp tục ca → mốc 30' tính từ `ResumedAt` — test Task 1.
5. **Ca cũ không có giờ ca** (`shiftStart == null`) → không đỏ, không tự kết, eyebrow cũ «Ca đang tuần · mở HH:mm» — test Task 1 + Task 5.

---

### Task 1: BE — luật giờ ca thuần `PatrolShiftRules`

**Files:**
- Create: `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolShiftRules.cs`
- Test: `api/tests/RMMS.Service.Api.Tests/PatrolShiftRulesTests.cs`

**Interfaces — Produces:**
```csharp
public static class PatrolShiftRules
{
    public const string AutoEndNote = "Tự kết thúc: quá giờ 30' không xác nhận.";
    public static bool IsNight(TimeOnly start, TimeOnly end);                       // end < start
    public static (DateTime StartsAtUtc, DateTime EndsAtUtc) Window(TimeOnly start, TimeOnly end, DateTime openedUtc);
    public static void ValidateForCreate(TimeOnly? start, TimeOnly? end, DateTime nowUtc); // ArgumentException
    public static DateTime? AutoEndAfter(bool autoEnd, DateTime? overtimeAt, DateTime? endsAt, DateTime? resumedAt, int graceMinutes);
    public static bool ShouldAutoEnd(string status, string patrolType, bool autoEnd, bool isPaused,
        DateTime? overtimeAt, DateTime? endsAt, DateTime? resumedAt, DateTime nowUtc, int graceMinutes);
    public static KeepOpenCheck CanKeepOpen(string status, bool autoEnd, DateTime? overtimeAt,
        DateTime? autoEndedAt, DateTime? endsAt, DateTime nowUtc);
    public static IReadOnlyList<RecentShiftTime> GroupRecent(IReadOnlyList<(TimeOnly Start, TimeOnly End)> newestFirst); // input ≤ 5
}
public enum KeepOpenCheck { Ok, AutoEnded, NotEligible }
public sealed record RecentShiftTime(string Start, string End, int Count, bool IsLast); // "HH:mm"
```

- [ ] **Step 1: Viết test thất bại** (`PatrolShiftRulesTests`, style như `PatrolSignPinTests`). Dùng `T(h,m)` = `new TimeOnly(h,m)`, `Ict(y,M,d,h,m)` = UTC tương ứng (trừ 7 h, `DateTimeKind.Utc`).
  - `Window_day_shift_opened_before_start` — 07:00–15:00 mở 06:55 ICT 27/11 → start 07:00 27/11, end 15:00 27/11.
  - `Window_night_shift_opened_after_midnight` — 22:00–06:00 mở 00:30 ICT 28/11 → start 22:00 27/11, end 06:00 28/11.
  - `Window_night_shift_opened_evening` — 22:00–06:00 mở 21:55 ICT 27/11 → end 06:00 28/11.
  - `Window_night_shift_opened_daytime_is_tonight_not_last_night` — 22:00–06:00 mở 10:00 ICT 21/12 → start 22:00 21/12, end 06:00 22/12; `ValidateForCreate` lúc 10:00 và 06:00 ICT 21/12 không ném.
  - `Window_tie_picks_earlier_start` — 00:00–08:00 mở 12:00 ICT 27/11 (cách 12 h hai phía) → start 00:00 27/11.
  - `Validate_rejects_missing_one_side` — (07:00, null) → `ArgumentException` message `"Nhập giờ bắt đầu và kết thúc."`; (null, null) → không ném.
  - `Validate_rejects_same_time` — message `"Giờ kết thúc phải khác giờ bắt đầu."`.
  - `Validate_rejects_end_already_past` — 07:00–17:00 lúc 18:00 ICT → message `"Giờ kết thúc ca đã qua, chọn lại giờ ca."`.
  - `AutoEndAfter_is_end_plus_grace_or_resumed_plus_grace` — end 21:00, resumed null → 21:30; resumed 21:40 → 22:10; overtimeAt set → null; autoEnd false → null; endsAt null → null.
  - `ShouldAutoEnd_cases` — true khi Đang tuần + Tuần đường + tick + không pause + chưa giữ + now ≥ end+30'; false lần lượt với: `"Tuần kiểm"`, `"Hoàn thành"`, tick false, `isPaused` true, overtimeAt set, `endsAt` null (ca cũ), now = end+29', resumed 21:40 & now 22:00.
  - `CanKeepOpen_cases` — autoEndedAt set → `AutoEnded` (kể cả status "Hoàn thành"); chưa quá giờ → `NotEligible`; tick false → `NotEligible`; đã giữ → `NotEligible`; hợp lệ → `Ok`.
  - `GroupRecent_groups_in_first_seen_order` — [15–21, 15–21, 07–15, 22–06, 15–21] → [(15:00,21:00,3,true), (07:00,15:00,1,false), (22:00,06:00,1,false)]; rỗng → rỗng.
- [ ] **Step 2: Chạy, xác nhận FAIL** — `dotnet test api/tests/RMMS.Service.Api.Tests --filter PatrolShiftRulesTests` → lỗi biên dịch `PatrolShiftRules` chưa có.
- [ ] **Step 3: Implement** `PatrolShiftRules`. `Window`: đổi `openedUtc` sang ICT, thử 3 ứng viên ngày (d-1, d, d+1) tại `start`, chọn |ứng viên − giờ mở| nhỏ nhất (hoà → sớm hơn); `end = startCandidate + duration` (`duration = end − start`, cộng 24 h nếu `IsNight`); `IsNight` mà `end <= giờ mở` → cộng 1 ngày cho ứng viên (ca đêm kế tiếp); trả về UTC. `ValidateForCreate` dùng `Window(start,end,nowUtc).EndsAtUtc <= nowUtc` → past. Mốc `ShouldAutoEnd`: `max(endsAt, resumedAt ?? endsAt) + grace <= now`. Status / type so sánh `Trim()` + Ordinal, dùng hằng ở `PatrolSessionClose`.
- [ ] **Step 4: Chạy lại** — cùng lệnh → PASS toàn bộ.

---

### Task 2: BE — cột mới + migration

**Files:**
- Modify: `api/shared/RMMS.Service.Persistence/Entities/PatrolSessionEntity.cs`
- Modify: cấu hình EF của `PatrolSessionEntity` (chỗ đang map bảng trong `RMMS.Service.Persistence`, `AppDbContext` / configuration class) — thêm index
- Create: `api/shared/RMMS.Service.Migrations/Migrations/<ts>_Schema_PatrolSessionShiftHours.cs` + `.Designer.cs`, cập nhật `AppDbContextModelSnapshot.cs`

**Interfaces — Produces** (trên `PatrolSessionEntity`): `TimeOnly? ShiftStart`, `TimeOnly? ShiftEnd`, `DateTime? ShiftEndsAt`, `bool AutoEndEnabled` (default `false`), `DateTime? OvertimeConfirmedAt`, `DateTime? AutoEndedAt`, `DateTime? ResumedAt`. Index `IX_PatrolSessions_ShiftAutoEnd` trên `(IsActive, Status, PatrolType, AutoEndEnabled, ShiftEndsAt)`.

- [ ] **Step 1:** Thêm 7 property (XML doc 1 dòng tiếng Việt mỗi cột, theo §5.1 design) + index.
- [ ] **Step 2:** `dotnet ef migrations add Schema_PatrolSessionShiftHours` — dùng đúng `--project`/`--startup-project` như migration gần nhất `20261126154235_Schema_ManagedRouteSegmentPeriod` (xem `docs/` hoặc README repo nếu có lệnh chuẩn).
- [ ] **Step 3:** Kiểm tra file sinh ra: chỉ `AddColumn` ×7 (nullable, `AutoEndEnabled` `defaultValue: false`) + `CreateIndex`; có cặp `.cs` + `.Designer.cs`; không có thay đổi lạ của bảng khác (nếu có → dừng, báo).
- [ ] **Step 4:** `dotnet build api/src/RMMS.Service.Api` → 0 Error.

---

### Task 3: BE — DTO + service + controller

**Files:**
- Modify: `api/domains/patrol/LINM.RMMS.Patrol.Models/DTOs/PatrolSessionDtos.cs`
- Modify: `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSessionService.cs` (`CreateAsync` ~532, `UpdateAsync` ~597, `ApplyWaveDSessionFields`, `GetStartOptionsAsync` ~195, `Map` ~1488)
- Modify: `api/src/RMMS.Service.Api/Domains/Patrol/Controllers/PatrolSessionsController.cs` (PUT ~129)
- Modify: `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolOptions.cs`

**Interfaces:**
- Consumes: Task 1 `PatrolShiftRules.*`, Task 2 columns.
- Produces (JSON camelCase):
  - `CreatePatrolSessionRequest` + `string? ShiftStart`, `string? ShiftEnd` (`"HH:mm"`), `bool AutoEndEnabled`.
  - `UpdatePatrolSessionRequest` + `bool? KeepOpen`.
  - `PatrolSessionDto` + `string? ShiftStart`, `string? ShiftEnd`, `DateTime? ShiftEndsAt`, `bool AutoEndEnabled`, `DateTime? OvertimeConfirmedAt`, `DateTime? AutoEndedAt`, `DateTime? AutoEndAfter`.
  - `PatrolStartOptionsDto` + `List<PatrolRecentShiftTimeDto> RecentShiftTimes`, `bool? LastAutoEndEnabled`; `PatrolRecentShiftTimeDto { string Start; string End; int Count; bool IsLast; }`.
  - `PatrolOptions` + `ShiftAutoEndEnabled` (`true`), `ShiftAutoEndIntervalMinutes` (`15`), `ShiftAutoEndGraceMinutes` (`30`); xoá `AutoDayCloseEnabled`.

- [ ] **Step 1: Create.** Parse `"HH:mm"` (`TimeOnly.ParseExact`, sai format → `ArgumentException` `"Giờ ca không hợp lệ (HH:mm)."`). `PatrolShiftRules.ValidateForCreate(start, end, now)`. Có giờ ca → set `ShiftStart/End`, `ShiftEndsAt = Window(start,end,now).EndsAtUtc`. `AutoEndEnabled = request.AutoEndEnabled && patrolType == "Tuần đường"` (Tuần kiểm luôn false).
- [ ] **Step 2: Update — chặn mở lại.** Đầu `UpdateAsync` sau khi load entity: nếu `entity.AutoEndedAt != null` và (`request.KeepOpen == true` hoặc `request.Status.Trim() != "Hoàn thành"`) → `throw new PatrolSessionConflictException(entity.Id, $"Ca đã tự kết thúc lúc {HH:mm ICT}.")`. Các cột giờ ca **không** bị PUT ghi đè (PUT full-replace không gửi chúng).
- [ ] **Step 3: Update — keepOpen.** `request.KeepOpen == true` → `CanKeepOpen(...)`: `Ok` → `OvertimeConfirmedAt = now`; `NotEligible` → `ArgumentException` `"Ca chưa quá giờ hoặc không bật tự kết thúc."`.
- [ ] **Step 4: ResumedAt.** Trong `ApplyWaveDSessionFields`: ghi nhận `wasPaused` trước khi đổi; nếu `wasPaused && !entity.IsPaused` → `entity.ResumedAt = now`.
- [ ] **Step 5: Controller PUT** — thêm `catch (PatrolSessionConflictException ex) => Conflict(ApiResponse<PatrolSessionDto>.Fail(ex.Message))` giống POST; thêm `[ProducesResponseType(409)]`.
- [ ] **Step 6: Map** — điền 7 field DTO; `AutoEndAfter = PatrolShiftRules.AutoEndAfter(..., grace)` với grace từ `IOptionsMonitor<PatrolOptions>` mà service giữ (truyền vào `Map` như tham số nếu `Map` là static). `ShiftStart/End` format `"HH:mm"`.
- [ ] **Step 7: start-options.** Trước nhánh `if (segments.Count > 0) return FromProfile(...)`: query riêng 5 ca gần nhất của caller (cùng filter caller/audience `"self"` + `PatrolType` như nhánh history), `ShiftStart != null`, `OrderByDescending(StartedAt ?? CreatedAt)`, `Take(5)` → `GroupRecent` → `RecentShiftTimes`; `LastAutoEndEnabled` = `AutoEndEnabled` của ca mới nhất bất kỳ (kể cả không có giờ ca) của caller cùng loại, null nếu chưa có ca. Gắn vào **cả hai** nhánh trả về (`FromProfile` và history).
- [ ] **Step 8:** `dotnet build api/src/RMMS.Service.Api` → 0 Error · `dotnet test api/tests/RMMS.Service.Api.Tests` → PASS.

---

### Task 4: BE — job tự kết ca theo giờ ca

**Files:**
- Modify: `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSessionDayCloseRunner.cs` (đổi tên class + file → `PatrolShiftAutoEndRunner`)
- Modify: `api/src/RMMS.Service.Api/Domains/Patrol/PatrolSessionDayCloseHostedService.cs` (→ `PatrolShiftAutoEndHostedService`)
- Modify: `api/src/RMMS.Service.Api/Domains/Patrol/PatrolDomainRegistration.cs`
- Modify: `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSessionClose.cs` — xoá `AutoEndNote`, `IctToday`, `SessionIctDay`, `ShouldAutoClose` **nếu** `grep` không còn chỗ dùng; giữ `MarkDone` + hằng status/type.
- Modify: `api/src/RMMS.Service.Api/appsettings.json` · `appsettings.Docker.json` · `appsettings.Production.json` (mục `Patrol`: bỏ `AutoDayCloseEnabled`, thêm 3 key ở Global Constraints)
- Modify: `Linm.RMMS.WebService/.env.template` · `docs/railway-deploy.md` nếu đang nhắc `AutoDayCloseEnabled` (đổi sang 3 key mới)

**Interfaces — Consumes:** `PatrolShiftRules.ShouldAutoEnd`, `.AutoEndNote`; `PatrolOptions` Task 3.

- [ ] **Step 1: Runner** `Task<int> CloseOverdueAsync(int graceMinutes, CancellationToken ct)`: query `IgnoreQueryFilters()` lọc SQL sơ bộ `IsActive && Status == "Đang tuần" && PatrolType == "Tuần đường" && AutoEndEnabled && !IsPaused && OvertimeConfirmedAt == null && ShiftEndsAt != null && ShiftEndsAt <= now - grace`; với từng dòng gọi `ShouldAutoEnd` (bắt case `ResumedAt`) → `MarkDone(session, now, PatrolShiftRules.AutoEndNote)` + `AutoEndedAt = now`. Log `"Auto-ended {Count} overdue road-patrol shifts"`.
- [ ] **Step 2: Hosted service** — mỗi lượt đọc `IOptionsMonitor<PatrolOptions>.CurrentValue`: `ShiftAutoEndEnabled == false` → chỉ chờ; delay = `max(1, ShiftAutoEndIntervalMinutes)` phút; startup delay 30 s giữ nguyên.
- [ ] **Step 3:** `grep -rn "AutoDayCloseEnabled\|ShouldAutoClose\|SessionIctDay\|IctToday\|PatrolSessionDayClose" Linm.RMMS.WebService --include=*.cs --include=*.json --include=*.md --include=.env*` (bỏ `bin/obj`) → chỉ còn 0 kết quả ngoài lịch sử migration.
- [ ] **Step 4:** `dotnet build` + `dotnet test` → 0 Error, PASS.

---

### Task 5: FE — types, endpoint, luật thuần `shiftHours.ts`

**Files:**
- Modify: `src/services/patrol/types.ts` (`PatrolSessionDto` ~9, `PatrolStartOptions` ~73, `CreatePatrolSessionRequest` ~87, `UpdatePatrolSessionRequest` ~518)
- Modify: `src/services/patrol/endpoint.ts` (`getStartOptions` ~254 trả thêm `recentShiftTimes: []` mặc định, `lastAutoEndEnabled: null`)
- Create: `src/pages/shared/shift/shiftHours.ts`
- Test: `src/pages/shared/shift/shiftHours.test.ts`

**Interfaces — Produces:**
```ts
// types.ts: PatrolSessionDto += shiftStart?, shiftEnd?: string|null; shiftEndsAt?, overtimeConfirmedAt?, autoEndedAt?, autoEndAfter?: string|null; autoEndEnabled?: boolean
// CreatePatrolSessionRequest += shiftStart?, shiftEnd?: string; autoEndEnabled?: boolean
// UpdatePatrolSessionRequest += keepOpen?: boolean
// PatrolStartOptions += recentShiftTimes: PatrolRecentShiftTime[]; lastAutoEndEnabled: boolean | null
export type PatrolRecentShiftTime = { start: string; end: string; count: number; isLast: boolean };

// shiftHours.ts
export type ShiftKind = 'day' | 'night';
export function shiftKind(start: string, end: string): ShiftKind | null;          // null khi bằng nhau / thiếu
export function shiftWindow(start: string, end: string, opened: Date): { startsAt: Date; endsAt: Date }; // cùng thuật toán Task 1
export type ShiftFormError = 'missing' | 'same' | 'past' | null;
export function shiftFormError(start: string, end: string, now: Date): ShiftFormError;
export function fmtDur(minutes: number): string;        // 480→"8 giờ", 450→"7 giờ 30'"
export function fmtMinutes(minutes: number): string;    // 12→"12'", 65→"1 giờ 05'"
export type ShiftState =
  | { kind: 'none' }                                     // ca cũ / không giờ ca / đã đóng
  | { kind: 'normal'; remainingMin: number }
  | { kind: 'overdueAsk'; overMin: number; autoEndAfter: Date }
  | { kind: 'overdueWarn'; overMin: number }             // không tick / Tuần kiểm
  | { kind: 'overduePaused'; overMin: number }
  | { kind: 'overtime'; overMin: number; keptAt: Date };
export function shiftState(s: Pick<PatrolSessionDto,'status'|'patrolType'|'isPaused'|'shiftEndsAt'|'autoEndEnabled'|'overtimeConfirmedAt'|'autoEndAfter'>, now: Date): ShiftState;
```

- [ ] **Step 1: Test thất bại** (`node:test` + `assert/strict`, như `boardCard.test.ts`). Dùng ISO có offset `+07:00`.
  - `shiftWindow` night after midnight: `('22:00','06:00', 2026-11-28T00:30+07:00)` → endsAt `2026-11-28T06:00+07:00`.
  - `shiftWindow` night opened daytime: `('22:00','06:00', 2026-12-21T10:00+07:00)` → startsAt `2026-12-21T22:00+07:00`, endsAt `2026-12-22T06:00+07:00`; mở `06:30` → endsAt `2026-12-22T06:00+07:00`.
  - `shiftFormError('22:00','06:00', …)` lúc `10:00` / `06:00` ICT 21/12 → `null` (ca đêm không bao giờ `'past'`).
  - `shiftFormError`: `('07:00','17:00', 18:00+07:00)` → `'past'`; `('07:00','07:00')` → `'same'`; `('', '06:00')` → `'missing'`; hợp lệ → `null`.
  - `fmtDur(480)==='8 giờ'`, `fmtDur(450)==="7 giờ 30'"`, `fmtMinutes(12)==="12'"`, `fmtMinutes(65)==="1 giờ 05'"`.
  - `shiftState`: không `shiftEndsAt` → `none`; status `'Hoàn thành'` → `none`; trước giờ → `normal` remaining 25; quá 12' + tick + `autoEndAfter` → `overdueAsk`; quá + tick false → `overdueWarn`; quá + `patrolType 'Tuần kiểm'` → `overdueWarn`; quá + `isPaused` → `overduePaused`; `overtimeConfirmedAt` set → `overtime` overMin tính từ `shiftEndsAt` (45 khi now = end+45').
- [ ] **Step 2:** `node --experimental-strip-types --test src/pages/shared/shift/shiftHours.test.ts` → FAIL (module chưa có).
- [ ] **Step 3:** Implement `shiftHours.ts` (thuần, không import React) + cập nhật types/endpoint.
- [ ] **Step 4:** Chạy lại → PASS · `yarn typecheck` → 0 lỗi.

---

### Task 6: FE — khối «Chọn ca» (Mở ca B) cho cả hai form

**Files:**
- Create: `src/pages/shared/shift/ShiftPicker.tsx` + `ShiftPicker.module.css` (dùng token `--rmms-m-*` như `WebRmmsMobileA/styles.module.css`)
- Create: `src/pages/shared/shift/useNowMinute.ts`
- Modify: `src/pages/WebRmmsMobileA/OpenPatrolPage.tsx` (khối form ~298–356; submit ~235)
- Modify: `src/pages/WebRmmsMobileA/OpenInspectPage.tsx`
- Modify: `src/pages/WebRmmsMobileA/lookupStatic.ts` (bảng Copy)

**Interfaces:**
- Consumes: Task 5 `shiftKind`, `shiftFormError`, `fmtDur`, `PatrolRecentShiftTime`, `getStartOptions`.
- Produces:
```ts
export type ShiftPickerValue = { start: string; end: string; autoEnd: boolean };
export const ShiftPicker: React.FC<{
  recent: PatrolRecentShiftTime[]; value: ShiftPickerValue; onChange(v: ShiftPickerValue): void;
  showAutoEnd: boolean; showError: boolean; testId: string;
}>;
export function useNowMinute(): Date; // setInterval 60 s + clearInterval
```

- [ ] **Step 1:** `ShiftPicker` đúng khung **Mở ca B**: thẻ trắng viền `#cfe4f2`, tiêu đề `shift.pick` (hoặc `shift.titleFirst` khi `recent` rỗng) + chip «Mới»; có `recent` → dòng radio 56 px mỗi cặp (`HH:mm – HH:mm` + «(+1)» nếu đêm; phụ đề `shift.day`/`shift.night` + ` · ` + `shift.recent`; nhãn `shift.last` nếu `isLast`), dòng cuối `shift.custom` mở 2 ô `type="time"`; `recent` rỗng → chỉ `shift.firstHint` + 2 ô giờ (không radio, không «Giờ khác…»). Dưới ô giờ: nhãn loại ca (`shift.kindDay`/`kindNight`, ngày kết thúc từ `shiftWindow`) hoặc lỗi (`shift.err.*`). `showAutoEnd` → checkbox `shift.auto` + `shift.autoHint`. `data-testid`: `${testId}-shift-row-${i}`, `-shift-custom`, `-shift-start`, `-shift-end`, `-shift-auto`.
- [ ] **Step 2:** `OpenPatrolPage`: lấy `recentShiftTimes`/`lastAutoEndEnabled` từ `getStartOptions` đang gọi; mặc định chọn dòng `isLast`, `autoEnd = lastAutoEndEnabled ?? true`. Đặt `ShiftPicker` sau ô «Ngày», trước «Loại / trạng thái» (như prototype). Submit gửi `shiftStart`, `shiftEnd`, `autoEndEnabled`; nút Mở ca `disabled` khi `shiftFormError(...) !== null` (tính với `useNowMinute()`); ca đêm (`shiftKind === 'night'`) → `await confirmNightShift(alert.showAlert, start, end, new Date())` (`shared/shift/shiftLabels.ts`, nhãn `shift.confirmNight*`) trước khi lưu, «Chọn lại» / đóng hộp → dừng; 400 từ BE hiện qua cơ chế lỗi form hiện có. Đánh dấu `dirty` khi đổi.
- [ ] **Step 3:** `OpenInspectPage`: cùng `ShiftPicker`, `showAutoEnd={false}`, gửi `autoEndEnabled: false`; cùng bước xác nhận ca đêm như Step 2.
- [ ] **Step 4:** `yarn typecheck` → 0 lỗi.

---

### Task 7: FE — thẻ ca trên hub (Tuần đường A + Tuần kiểm)

**Files:**
- Create: `src/pages/shared/shift/ShiftCardStatus.tsx` (badge + khối thông tin + nút theo `ShiftState`)
- Create: `src/pages/shared/shift/useSessionShiftActions.ts`
- Modify: `src/pages/WebRmmsMobileA/PatrolHubPage.tsx` (thẻ hero ~418–452)
- Modify: `src/pages/WebRmmsMobileA/InspectHubPage.tsx` (thẻ ca đang kiểm)
- Modify: `src/pages/WebRmmsMobileA/styles.module.css` (class cảnh báo đỏ / cam theo Global Constraints)

**Interfaces:**
- Consumes: Task 5 `shiftState`, `fmtMinutes`; Task 6 `useNowMinute`; endpoint `update` hiện có.
- Produces:
```ts
export function useSessionShiftActions(session: PatrolSessionDto, onChanged: (s: PatrolSessionDto | null) => void): {
  keepOpen(): Promise<void>;   // PUT với body hiện tại + keepOpen: true; 409 → toast message BE + reload (onChanged(null))
  endShift(): Promise<void>;   // Tuần đường: đúng luồng Kết ca PatrolDetailPage đang dùng; Tuần kiểm: navigate wizard /tuan-kiem/:id/ket-ca
  busy: boolean;
};
export const ShiftCardStatus: React.FC<{ session: PatrolSessionDto; now: Date; variant: 'hub' | 'detail'; actions: ReturnType<typeof useSessionShiftActions> }>;
```

- [ ] **Step 1:** Tìm luồng Kết ca hiện tại trong `PatrolDetailPage.tsx` (~1029–1040, `detail.btn.endShort`). Nếu logic nằm inline → tách vào `useSessionShiftActions.endShift` và cho `PatrolDetailPage` dùng lại (không copy).
- [ ] **Step 2:** Thẻ hero đổi từ `<button>` bao ngoài thành `<div>` + nút «Vào ca ›» riêng (vì có nút con). Eyebrow: có `shiftStart` → `hub.shiftEyebrow` (`HH:mm – HH:mm` + «(+1)» nếu đêm, `mở` = `formatIctDisplay(startedAt)`), không có → eyebrow cũ `hub.liveEyebrow`. Badge + viền + khối thông tin theo `ShiftState`: `normal` → badge «Đang tuần» như cũ + `shift.info.remaining`; `overdueAsk` → badge đỏ `shift.badge.overdue`, khối đỏ `shift.info.ask` (giờ tự kết = `autoEndAfter`), 2 nút Kết ca (danger) / Giữ ca mở (primary) trên thẻ; `overdueWarn` → badge đỏ + `shift.info.warn`, không nút; `overduePaused` → badge đỏ + `shift.info.paused`; `overtime` → badge cam `shift.badge.overtime` + khối cam `shift.info.overtime`; `none` → như hiện nay. Sau Kết ca → hub tải lại (thẻ rỗng + «Mở ca» theo hành vi hub hiện có).
- [ ] **Step 3:** `InspectHubPage`: cùng `ShiftCardStatus` (state không bao giờ là `overdueAsk` vì `autoEndEnabled=false`).
- [ ] **Step 4:** Giữ `data-testid` cũ (`patrol-hero`, `btn-open-session`); thêm `patrol-hero-keep-open`, `patrol-hero-end`.
- [ ] **Step 5:** `yarn typecheck` → 0 lỗi.

---

### Task 8: FE — Chi tiết ca + Nhân sự quản lý

**Files:**
- Modify: `src/pages/WebRmmsMobileA/PatrolDetailPage.tsx` (thẻ tóm tắt `caStats`, lưới `.caInfoGrid`, chân `.caFoot` ~1029)
- Modify: `src/pages/WebRmmsMobileA/StaffSessionsPanel.tsx`

**Interfaces — Consumes:** Task 5 `shiftState`; Task 6 `useNowMinute`; Task 7 `ShiftCardStatus` (variant `'detail'`), `useSessionShiftActions`.

- [ ] **Step 1: Chi tiết** (khung **Chi tiết ca**): ô thống kê thứ 3 = `detail.stat.shift` + phụ đề `detail.stat.shiftSub` khi có giờ ca (không có → giữ «Bắt đầu»). Badge thẻ tóm tắt + viền đỏ/cam theo state. Lưới thông tin thêm 3 ô `detail.cell.shiftEnd` (`HH:mm · dd/MM` từ `shiftEndsAt`), `detail.cell.autoEnd` (yes / kept / no), `detail.cell.overtime` (`detail.overtime.value` hoặc `—`) — chỉ khi có giờ ca; Tuần kiểm ẩn ô «Tự kết thúc». Chân `.caFoot`: khối cảnh báo (`variant='detail'`) phía trên hàng nút; hàng nút = Kết ca + (Giữ ca mở khi `overdueAsk`).
- [ ] **Step 2: Nhân sự quản lý** (khung **Nhân sự quản lý**): mỗi thẻ thêm dòng giờ ca (`hub.shiftEyebrow`) và nhãn/viền theo state (đỏ quá giờ, cam tăng ca, xanh đang tuần); dòng phụ: `staff.pending` (overdueAsk) · `staff.warn` (overdueWarn) · `staff.kept` (overtime). Hàng tổng 3 ô `staff.sum.*` đếm từ danh sách đã tải (không gọi API mới).
- [ ] **Step 3:** `yarn typecheck` → 0 lỗi · `yarn build` → PASS.

---

### Task 9: Verify + context lock

**Files:**
- Modify: `D:\AI-QLBD\Linm.RMMS.Data\specs\web-rmms-ph-patrol-road\implement\web-rmms-ph-patrol-road.md` (thay mục Notes 2026-11-27 «Tắt tự động đóng ca» bằng ghi chú mới) · `specs/web-rmms-ph-patrol-road/ui/design.md`
- Modify: `specs/web-rmms-ph-patrol-inspect/implement/*.md` · `specs/web-rmms-ph-patrol-inspect/ui/design.md`
- Modify: `docs/plan/patrol-shift-hours/ux-design.md` — Trạng thái → «đã implement», bảng lệch prototype

- [ ] **Step 1:** BE `dotnet build api/src/RMMS.Service.Api` → 0 Error · `dotnet test api/tests/RMMS.Service.Api.Tests` → PASS · migration pair có trong `dotnet ef migrations list`.
- [ ] **Step 2:** FE `node --experimental-strip-types --test src/pages/shared/shift/shiftHours.test.ts` → PASS · `yarn typecheck` · `yarn build` → PASS.
- [ ] **Step 3:** Đối chiếu từng khung prototype ↔ code (Mở ca B, Tuần đường A ×4 trạng thái, Chi tiết ca, Nhân sự quản lý, biến thể Tuần kiểm): ghi bảng «lệch = 0» hoặc liệt kê lệch + lý do (vd chuông/«Mở ca» theo hub hiện có).
- [ ] **Step 4:** Note một dòng vào `ui/design.md` + `implement/*.md` hai packet (GAP-WEB-MOB-EDIT-01). Không docker rebuild ngoài lý do migration; không commit.
