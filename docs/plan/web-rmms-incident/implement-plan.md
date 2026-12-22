# Chi tiết sự cố — phương án B · Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Làm lại màn Chi tiết sự cố trên RMMS phone web theo prototype B đã duyệt, kèm backend cho mở lại sự cố, chặn đóng khi còn việc dở và lịch sử sự cố.

**Architecture:** Backend thêm bảng `rmms_incident_statuses` (mẫu `rmms_work_order_statuses`): mỗi lần tạo · giao · đóng · mở lại ghi một dòng trong cùng `SaveChanges` với thay đổi trạng thái. Luật đóng / mở lại nằm trong một lớp thuần để test không cần DB. App mở rộng kit `shared/detail` bằng prop (không viết CSS riêng trong page), đọc công việc theo sự cố từ API đã có, và gọi hai endpoint mới.

**Tech Stack:** .NET 8 · EF Core (Npgsql, InMemory cho test) · xUnit 2.9 · React 18 · TypeScript · CSS modules · `node:test` (Node 24, `node --test file.ts`).

**Spec:** `docs/plan/web-rmms-incident/ux-design.md` · prototype + bảng Spec: https://claude.ai/artifact/FQVJUR2rhotZChKJ2sXvDH

## Global Constraints

- Hai repo, cả hai đang ở nhánh `dev` và có thay đổi dở của người dùng ở file khác: `D:\AI-QLBD\Linm.RMMS.WebService` (BE) · `D:\AI-QLBD\MFE-Source\Linm.Web.RMMS.Mobile` (FE). **Không** tạo nhánh / worktree, **không** `reset` / `stash` / `clean`, **không** đụng file ngoài danh sách của từng task.
- **Không commit.** Cuối mỗi task chạy `git status --short` để soát phạm vi; commit chỉ khi người dùng yêu cầu.
- Không sửa `"version"` / `<Version>`, không tạo tag.
- Route API giữ tiền tố `api/v1/`. Thời gian lưu UTC.
- Tên bảng / entity / DTO **không** có hậu tố `Log`: `rmms_incident_statuses` · `IncidentStatusEntity` · `IncidentStatusDto`.
- Entity mới kế thừa `TenantEntity`; mapping khai ở **cả** `AppDbContext.cs` và `RmmsTenantDbContext.Model.cs`.
- Migration sinh bằng `dotnet ef migrations add Schema_IncidentStatuses` (cặp `.cs` + `.Designer.cs`), không sửa tay snapshot, **không** apply DB.
- Giá trị trạng thái sự cố: `new` · `in_progress` · `completed` · `closed`. Công việc «dở» = `IsActive` và `Status` khác `done`, `cancelled`.
- Quyền đóng / mở lại / xem lịch sử = quyền xem sự cố. Không thêm mã quyền.
- FE: nhãn tiếng Việt chỉ qua lookup + `labelOf(L, key, fallback)`. Giữ mọi `data-field` cũ khi phần tử còn trên màn. Giờ hiển thị qua `formatIctDisplay`.
- FE: trang chi tiết chỉ ghép khối của kit `shared/detail` (GAP-DETAIL-01). Thứ tự khối: tóm tắt → thông tin → ảnh → công việc → trao đổi / ước lượng → thanh đáy.
- Thanh đáy: `.actionBar` sau vùng cuộn, hai nút cùng một hàng, phụ trái chính phải, nút khóa giữ chỗ.

## Review Focus

1. Người dùng không có quyền xem công việc (`work:read`): danh sách việc trả 403 → màn vẫn mở được, mục công việc ẩn, nút «Đóng sự cố» vẫn bấm được và lỗi 422 của server hiện thành toast.
2. Sự cố cũ không có dòng lịch sử nào → sheet hiện «Chưa có lịch sử», không lỗi.
3. Đóng hai lần liên tiếp (bấm đúp, hai máy) → lần hai nhận 422 «Sự cố đã đóng», không ghi dòng lịch sử thứ hai.
4. `WorkOrderEntity.IncidentId` là chuỗi: so khớp phải đúng với Guid viết thường dạng `D`; công việc đã xóa mềm (`IsActive = false`) không chặn đóng.
5. Sự cố `completed` do «xử lý tại chỗ» (chưa từng có công việc) mở lại → về `new`.

---

## Phần A — Backend (`D:\AI-QLBD\Linm.RMMS.WebService`)

### Task 1: Luật đóng / mở lại (lớp thuần)

**Files:**
- Create: `api/src/RMMS.Service.Api/Domains/Incident/Services/IncidentStatusRules.cs`
- Test: `api/tests/RMMS.Service.Api.Tests/IncidentStatusRulesTests.cs`

**Interfaces — Produces:**
```csharp
internal static class IncidentStatusRules
{
    public const string KindCreate = "create", KindAssign = "assign", KindClose = "close", KindReopen = "reopen";
    public static bool IsClosed(string? status);                       // closed | completed, không phân biệt hoa thường
    public static bool IsOpenWork(string? workStatus);                 // khác done, cancelled, canceled
    public static string ReopenStatus(bool hasWork);                   // true → "in_progress", false → "new"
    public static string BlockedMessage(int openCount);                // "Còn {n} công việc chưa hoàn thành"
}
```

- [ ] **Step 1: Viết test FAIL** — `IncidentStatusRulesTests` (xUnit, namespace `RMMS.Service.Api.Tests`):
  - `IsClosed`: `"closed"`, `"Completed"` → true; `"new"`, `"in_progress"`, `null`, `""` → false.
  - `IsOpenWork`: `"new"`, `"in_progress"`, `"awaiting_review"` → true; `"done"`, `"cancelled"`, `"canceled"`, `"DONE"` → false.
  - `ReopenStatus(true) == "in_progress"`, `ReopenStatus(false) == "new"`.
  - `BlockedMessage(2) == "Còn 2 công việc chưa hoàn thành"`.
- [ ] **Step 2: Chạy, phải FAIL** — `dotnet test api/tests/RMMS.Service.Api.Tests/RMMS.Service.Api.Tests.csproj --filter "FullyQualifiedName~IncidentStatusRulesTests"` → lỗi biên dịch thiếu `IncidentStatusRules`. Nếu `internal` không thấy được từ project test, kiểm `InternalsVisibleTo` của project Api; chưa có thì đổi lớp thành `public`.
- [ ] **Step 3: Viết `IncidentStatusRules`.**
- [ ] **Step 4: Chạy lại, PASS.**
- [ ] **Step 5:** `git status --short` — chỉ 2 file mới của task.

### Task 2: Bảng `rmms_incident_statuses`

**Files:**
- Create: `api/shared/RMMS.Service.Persistence/Entities/IncidentStatusEntity.cs`
- Modify: `api/shared/RMMS.Service.Persistence/AppDbContext.cs` (DbSet cạnh `Incidents` ~:146; config cạnh khối Incident ~:1607-1635)
- Modify: `api/shared/RMMS.Service.Persistence/RmmsTenantDbContext.Model.cs` (cạnh `IncidentEntity` ~:1073)
- Create (sinh bằng lệnh): `api/shared/RMMS.Service.Migrations/Migrations/*_Schema_IncidentStatuses.cs` + `.Designer.cs`, snapshot cập nhật theo

**Interfaces — Produces:**
```csharp
[Table("rmms_incident_statuses")]
public sealed class IncidentStatusEntity : TenantEntity   // append-only
{
    public Guid IncidentId { get; set; }
    [Required, MaxLength(16)] public string Kind { get; set; } = "";        // create | assign | close | reopen
    [MaxLength(32)] public string FromStatus { get; set; } = "";
    [Required, MaxLength(32)] public string ToStatus { get; set; } = "";
    [MaxLength(4000)] public string? Note { get; set; }
    public Guid? ActorUserId { get; set; }
    [MaxLength(200)] public string? ActorName { get; set; }
    public DateTime CreatedAt { get; set; }                                   // UTC
}
// AppDbContext: public DbSet<IncidentStatusEntity> IncidentStatuses => Set<IncidentStatusEntity>();
```

- [ ] **Step 1:** Đọc `Entities/WorkOrderStatusEntity.cs` và khối config của nó (`AppDbContext.cs` ~:1682-1688) làm mẫu.
- [ ] **Step 2:** Viết entity; thêm DbSet; config ở **cả hai** file model: index `(CompanyCode, IncidentId, CreatedAt)`, query filter tenant giống `WorkOrderStatusEntity`. Không khai FK tới `rmms_incidents` (giữ lịch sử khi bản ghi bị xóa cứng).
- [ ] **Step 3:** `dotnet build api/src/RMMS.Service.Api` → 0 lỗi.
- [ ] **Step 4:** Sinh migration:
  `dotnet ef migrations add Schema_IncidentStatuses --project api/shared/RMMS.Service.Migrations --startup-project api/src/RMMS.Service.Api`
- [ ] **Step 5:** Đọc file migration vừa sinh: `Up` chỉ có `CreateTable rmms_incident_statuses` + một index; `Down` chỉ `DropTable`. Có thao tác trên bảng khác → dừng, báo người dùng (model đang lệch snapshot từ trước), không sửa tay.
- [ ] **Step 6:** `git status --short` — entity, hai file model, cặp migration, snapshot.

### Task 3: Service — chặn đóng, mở lại, ghi lịch sử, đọc lịch sử

**Files:**
- Modify: `api/domains/incident/LINM.RMMS.Incident.Models/DTOs/IncidentDtos.cs` (thêm cạnh `CloseIncidentRequest` ~:241)
- Modify: `api/src/RMMS.Service.Api/Domains/Incident/Services/IIncidentRecordService.cs` (~:38)
- Modify: `api/src/RMMS.Service.Api/Domains/Incident/Services/IncidentRecordService.cs` (`CreateAsync` :356-492 · `AssignAsync` :570-591 · `CloseAsync` :593-602)
- Test: `api/tests/RMMS.Service.Api.Tests/IncidentCloseReopenTests.cs`

**Interfaces:**
- Consumes: `IncidentStatusRules` (Task 1) · `IncidentStatusEntity`, `_db.IncidentStatuses` (Task 2).
- Produces:
```csharp
// IncidentDtos.cs
public sealed class ReopenIncidentRequest { public string? Note { get; set; } }
public sealed class IncidentStatusDto
{
    public Guid Id { get; set; }
    public string Kind { get; set; } = "";       // create | assign | close | reopen
    public string FromStatus { get; set; } = "";
    public string ToStatus { get; set; } = "";
    public string? Note { get; set; }
    public string? ActorName { get; set; }
    public DateTime CreatedAt { get; set; }
}
// IIncidentRecordService
Task<IncidentDto?> ReopenAsync(Guid id, ReopenIncidentRequest request, CancellationToken ct = default);
Task<List<IncidentStatusDto>?> GetStatusesAsync(Guid id, CancellationToken ct = default);   // null = không thấy / không có quyền xem
```

Hành vi chốt:

| Hàm | Luật |
|-----|------|
| `CloseAsync` | Không thấy → `null`. Đã `closed` / `completed` → `ArgumentException("Sự cố đã đóng")`. Đếm công việc `IsActive && IncidentId == id.ToString()` có `IsOpenWork` → lớn hơn 0 thì `ArgumentException(BlockedMessage(n))`. Còn lại: `Status = "closed"`, ghi dòng `close` với `Note = request.Note?.Trim()` (rỗng → null) |
| `ReopenAsync` | Không thấy → `null`. Chưa đóng → `ArgumentException("Sự cố chưa đóng")`. `hasWork` = có công việc `IsActive`, `Status` khác `cancelled` / `canceled`, cùng `IncidentId`. `Status = ReopenStatus(hasWork)`, ghi dòng `reopen` |
| `AssignAsync` | Giữ luật cũ; thêm dòng `assign` (`FromStatus` = trạng thái trước, `Note` = `request.Note`) |
| `CreateAsync` | Sau khi có entity: thêm dòng `create`, `FromStatus = ""`, `ToStatus` = trạng thái lúc tạo |
| `GetStatusesAsync` | Cùng kiểm tra thấy / không thấy như `GetByIdAsync`; sắp theo `CreatedAt` tăng dần |

Dòng lịch sử thêm vào tracker **trước** `SaveChangesAsync` có sẵn của từng hàm (cùng transaction, như `WorkOrderService.AddStatusAsync` :822-855). Người làm: `ActorUserId` = `(await _scope.ResolveAsync(ct)).CallerUserId` (`Guid.Empty` → null); `ActorName` = `AppUsers.FullName` của user đó, không có thì `CurrentUserName()` (:917).

- [ ] **Step 1: Viết test FAIL** — `IncidentCloseReopenTests`, dựng `AppDbContext` InMemory và các stub theo đúng mẫu `WorkOrderAssignTests.cs` :75-128 (`FixedCompany("RMMS")`, `StubScope` trả `PatrolAccess { Unrestricted = true, CallerUserId, CallerEmployeeCode }`, chat `Backend = "none"`). Seed một `AppUsers` có `Id = CallerUserId`, `FullName = "Người Thử"`. Các test:
  - `Close_blocked_when_work_order_in_progress` — 1 việc `in_progress` → `ArgumentException`, message `"Còn 1 công việc chưa hoàn thành"`; `Status` sự cố không đổi; 0 dòng `IncidentStatuses`.
  - `Close_ignores_done_cancelled_and_inactive_work_orders` — việc `done`, `cancelled`, và một việc `in_progress` có `IsActive = false` → đóng được, `Status == "closed"`.
  - `Close_writes_status_row_with_note_and_actor` — `Note = "  xong  "` → 1 dòng: `Kind == "close"`, `FromStatus == "in_progress"`, `ToStatus == "closed"`, `Note == "xong"`, `ActorName == "Người Thử"`, `ActorUserId == CallerUserId`.
  - `Close_twice_throws_and_keeps_one_row` — lần hai `ArgumentException("Sự cố đã đóng")`; vẫn 1 dòng `close`.
  - `Reopen_with_work_goes_in_progress` · `Reopen_without_work_goes_new` — kiểm `Status` và dòng `reopen` (`FromStatus == "closed"`).
  - `Reopen_completed_on_site_goes_new` — sự cố `completed`, không có việc → `new`.
  - `Reopen_open_incident_throws` — `ArgumentException("Sự cố chưa đóng")`.
  - `Assign_writes_status_row` — sự cố `new` → dòng `assign`, `FromStatus == "new"`, `ToStatus == "in_progress"`.
  - `GetStatuses_returns_rows_oldest_first_and_empty_for_legacy` — sự cố seed thẳng vào DB (không qua service) → danh sách rỗng, không null; sau close + reopen → `["close","reopen"]`.
  - `GetStatuses_unknown_id_returns_null`.
- [ ] **Step 2: Chạy, phải FAIL** — `dotnet test api/tests/RMMS.Service.Api.Tests/RMMS.Service.Api.Tests.csproj --filter "FullyQualifiedName~IncidentCloseReopenTests"` → lỗi biên dịch thiếu `ReopenAsync` / `GetStatusesAsync`.
- [ ] **Step 3:** Thêm DTO, chữ ký interface, hàm private `AddStatusAsync(IncidentEntity entity, string kind, string fromStatus, string? note, DateTime now, CancellationToken ct)` và sửa bốn hàm theo bảng trên.
- [ ] **Step 4:** Chạy lại lớp test → PASS. Chạy cả project test → không có test cũ nào đỏ thêm (ghi lại số test đỏ có sẵn trước khi sửa, nếu có).
- [ ] **Step 5:** `git status --short`.

### Task 4: Controller + web BFF

**Files:**
- Modify: `api/src/RMMS.Service.Api/Domains/Incident/Controllers/IncidentsController.cs` (`Close` :156-169; thêm 2 action sau đó)
- Modify: `bff/domains/incident/LINM.RMMS.Incident.Bff/Controllers/IncidentsBffController.cs` (sau `Close` :50-52)

**Interfaces:**
- Consumes: `ReopenAsync`, `GetStatusesAsync`, `ReopenIncidentRequest`, `IncidentStatusDto` (Task 3).
- Produces (FE dùng ở Task 5):
  - `POST api/v1/incident/incidents/{id}/close` — body `{ note? }` → 200 `ApiResponse<IncidentDto>` · 404 · **422** `ApiResponse.Fail(message)`
  - `POST api/v1/incident/incidents/{id}/reopen` — body `{ note? }` → 200 `ApiResponse<IncidentDto>` · 404 · 422
  - `GET api/v1/incident/incidents/{id}/history` → 200 `ApiResponse<List<IncidentStatusDto>>` · 404

- [ ] **Step 1:** `Close`: đổi `[RequirePermission]` thành đúng dòng của `GetById` (`"rmms-field:incidents:read", "rmms-mobile:incident:read", MatchMode = PermissionMatchMode.Any`); bọc `try/catch (ArgumentException)` → `UnprocessableEntity(ApiResponse<IncidentDto>.Fail(ex.Message))` như `Assign` :143-153; thêm `[ProducesResponseType(StatusCodes.Status422UnprocessableEntity)]`.
- [ ] **Step 2:** Thêm `Reopen` (`[HttpPost("{id:guid}/reopen")]`, cùng quyền, cùng try/catch, body `ReopenIncidentRequest?` null → `new()`) và `GetHistory` (`[HttpGet("{id:guid}/history")]`, cùng quyền, `null` → 404 «Vấn đề {id} không tồn tại»).
- [ ] **Step 3:** Web BFF: thêm `Reopen` (`ForwardAsync(HttpMethod.Post, $"api/v1/incident/incidents/{id}/reopen", Request.Body, ct)`) và `History` (`HttpMethod.Get`, không body), theo mẫu `Close` / `GetById`. Mobile BFF (`Linm.RMMS.Mobile.Bff`) là proxy catch-all — **không sửa**.
- [ ] **Step 4:** `dotnet build` ở gốc solution → 0 lỗi. `dotnet test api/tests/RMMS.Service.Api.Tests` → như Task 3 Step 4.
- [ ] **Step 5:** `git status --short` — đúng 2 file của task.

---

## Phần B — App (`D:\AI-QLBD\MFE-Source\Linm.Web.RMMS.Mobile`)

### Task 5: Service gọi API

**Files:**
- Modify: `src/services/incident/types.ts`
- Modify: `src/services/incident/endpoint.ts` (cạnh `close` :254-260)

**Interfaces — Produces:**
```ts
export type IncidentStatusDto = {
  id: string;
  kind: string;            // create | assign | close | reopen
  fromStatus: string;
  toStatus: string;
  note?: string;
  actorName?: string;
  createdAt: string;       // ISO UTC
};
incidentEndpoint.reopen(id: string): Promise<IncidentDto>;                 // POST …/{id}/reopen, body {}
incidentEndpoint.getHistory(id: string): Promise<IncidentStatusDto[]>;     // GET …/{id}/history; dữ liệu không phải mảng → []
```

- [ ] **Step 1:** Thêm type và hai hàm; `reopen` map qua `mapIncident` như `close`; `getHistory` map từng dòng bằng hàm `mapIncidentStatus(raw)` (chuỗi rỗng → `undefined` cho `note`, `actorName`).
- [ ] **Step 2:** `yarn typecheck` → 0 lỗi.

### Task 6: Luật hiển thị (hàm thuần)

**Files:**
- Create: `src/pages/WebRmmsIncident/incidentDetailRules.ts`
- Test: `src/pages/WebRmmsIncident/incidentDetailRules.test.ts`

**Interfaces — Produces:**
```ts
export type DetailTone = 'warn' | 'info' | 'ok' | 'danger' | 'muted';
export function isIncidentClosed(status?: string | null): boolean;          // closed | completed
export function incidentStatusTone(status?: string | null): DetailTone;     // new→warn · in_progress→info · closed/completed→ok · khác→muted
export function incidentSeverityTone(severity?: string | null): DetailTone; // low→muted · medium→warn · high/critical→danger · khác→muted
export function incidentTypeText(title?: string | null, kindLabel?: string | null): string;
export function checklistLines(labels: string[]): string[];                 // bỏ «- » đầu dòng, bỏ dòng rỗng
export function openWorkCount(rows: { status?: string | null }[]): number;  // khác done / cancelled / canceled
export type WorkStepKey = 'assigned' | 'started' | 'finished' | 'reviewed' | 'completed';
export function workSteps(row: { createdAt?: string | null; startedAt?: string | null; finishedAt?: string | null; reviewedAt?: string | null; reviewResult?: string | null; completedAt?: string | null }): { key: WorkStepKey; at: string | null; result?: string | null }[];   // luôn đủ 5 mốc, đúng thứ tự
```

- [ ] **Step 1: Viết test FAIL** (`node:test` + `node:assert/strict`, import `./incidentDetailRules.ts`):
  - `incidentTypeText('Cột Km · Hư/Hỏng', 'Hư/Hỏng') === 'Cột Km · Hư/Hỏng'` (không lặp) · `incidentTypeText('Cột Km', 'Mất') === 'Cột Km · Mất'` · `incidentTypeText('', 'Mất') === '— · Mất'` · `incidentTypeText('Cột Km', '') === 'Cột Km'`.
  - `checklistLines(['- Hư hỏng khác: Cột Km mờ bẩn', '  ', 'Mặt đường: bình thường'])` → `['Hư hỏng khác: Cột Km mờ bẩn', 'Mặt đường: bình thường']`.
  - `openWorkCount([{status:'done'},{status:'cancelled'},{status:'in_progress'},{status:'awaiting_review'},{status:undefined}]) === 3`.
  - `isIncidentClosed('Completed') === true`; `isIncidentClosed('new') === false`.
  - Tone: `incidentStatusTone('new') === 'warn'`, `'in_progress' → 'info'`, `'closed' → 'ok'`, `'xyz' → 'muted'`; `incidentSeverityTone('critical') === 'danger'`, `'medium' → 'warn'`, `'low' → 'muted'`.
  - `workSteps({ createdAt: 'A', startedAt: 'B' })` → 5 phần tử, key theo thứ tự `assigned, started, finished, reviewed, completed`, `at` lần lượt `'A','B',null,null,null`.
- [ ] **Step 2: Chạy, phải FAIL** — `node --test src/pages/WebRmmsIncident/incidentDetailRules.test.ts` → không tìm thấy module.
- [ ] **Step 3:** Viết module.
- [ ] **Step 4:** Chạy lại → PASS. `yarn typecheck` → 0 lỗi.

### Task 7: Mở rộng kit `shared/detail`

**Files:**
- Modify: `src/shared/detail/DetailView.tsx` · `src/shared/detail/DetailView.module.css`
- Create: `src/shared/detail/DetailSummary.tsx` · `src/shared/detail/DetailTimeline.tsx`

**Interfaces — Produces:**
```tsx
// DetailView: prop mới, mặc định giữ nguyên giao diện cũ (Work / NghiemThu đang dùng không đổi)
export type DetailTone = 'warn' | 'info' | 'ok' | 'danger' | 'muted';
export type DetailViewRow = { label: string; value: React.ReactNode; field?: string; span?: 1 | 2 };
DetailView props += { columns?: 1 | 2; hideHead?: boolean };   // hideHead: không vẽ mã + nhãn (khi đã có DetailSummary)

export const DetailSummary: React.FC<{
  code: string; status: string; tone?: DetailTone;      // không truyền tone → đỏ như .badge cũ
  title?: React.ReactNode; action?: React.ReactNode;    // action: nút nhỏ góc phải (Lịch sử)
  children?: React.ReactNode;                           // các dòng fact
}>;
export const DetailChip: React.FC<{ tone: DetailTone; children: React.ReactNode }>;

export type DetailTimelineItem = { key: string; title: string; lines: string[]; off?: boolean };
export const DetailTimeline: React.FC<{ items: DetailTimelineItem[]; field?: string }>;
```

CSS (tất cả trong `DetailView.module.css`, lấy đúng giá trị trên prototype):
- Lưới: `.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)) }`, ô `span: 2` → `grid-column: 1 / -1`, ô cột phải có `border-left`.
- Tone: `warn #fff4e5 / #8a5a00` · `info rgba(0,122,255,.12) / #0a4a8a` · `ok rgba(60,180,72,.18) / #1b7a2a` · `danger rgba(240,60,48,.12) / #8a1a14` · `muted` nền surface / `rgba(28,28,30,.65)`.
- Tóm tắt: thẻ `.card` padding `12px 14px`, mã `20px/700`, tiêu đề `16px/600`.
- Rail: `border-left: 2px solid #b9d7ee`, chấm 8px tâm nằm trên rail, tên mốc `13px/600` màu primary, dòng dưới `12px #5b6675`; `off` → chấm rỗng, chữ xám.

- [ ] **Step 1:** Sửa `DetailView` + CSS; viết `DetailSummary`, `DetailChip`, `DetailTimeline` (không tên domain trong ba component này).
- [ ] **Step 2:** `yarn typecheck` → 0 lỗi. `grep -rn "<DetailView" src/pages` → các nơi gọi cũ không cần sửa.

### Task 8: Thẻ công việc trong màn chi tiết

**Files:**
- Create: `src/pages/WebRmmsWork/WorkOrderMiniCard.tsx`
- Modify: `src/pages/WebRmmsWork/lookupStatic.ts`

**Interfaces:**
- Consumes: `workSteps` (Task 6) · `DetailTimeline` (Task 7) · `statusText`, `statusClass`, `dueView` từ `workFacts.tsx` · class `.listCard`, `.listCardClick`, `.listCardTitle`, `.listCardStatus`, `.lineWithIcon` của `WebRmmsWork/styles.module.css`.
- Produces: `export const WorkOrderMiniCard: React.FC<{ row: WorkOrderDto; now: number; onOpen: (id: string) => void }>`

Nội dung thẻ (đúng khung B·2): tiêu đề `row.title || row.code` · dòng `person` «Người được giao việc: {assigneeName || '—'}» · dòng `calendar` «Thời hạn hoàn thành: {due.clock}» + `due.extra` · `.listCardStatus` + `statusClass` · `DetailTimeline` 5 mốc. Mốc có `at` → dòng giờ `formatIctDisplay(at, { order: 'ymd' })`; mốc `reviewed` thêm «Đạt» / «Chưa đạt» theo `reviewResult` (`pass` / `fail`); mốc chưa có → `off`, dòng «chưa có».

Lookup mới (`WORK_LOOKUP_STATIC`): `work.step.assigned` «Giao việc» · `work.step.started` «Bắt đầu» · `work.step.finished` «Kết thúc» · `work.step.reviewed` «Đánh giá» · `work.step.completed` «Hoàn thành» · `work.step.none` «chưa có» · `work.review.pass` «Đạt» · `work.review.fail` «Chưa đạt» (hai key cuối: dùng key sẵn có nếu file đã có nhãn tương đương).

`data-field`: `work.card` · `work.title` · `work.assignee` · `work.due` · `work.status` · `work.timeline`.

> Lệch so với Spec, có chủ ý: Spec ghi key `incident.work.step.*`; component thuộc tính năng Công việc nên key là `work.step.*`.

- [ ] **Step 1:** Viết component + lookup. Thẻ là `role="link"`, `tabIndex={0}`, Enter / Space gọi `onOpen` (mẫu `WorkListPage.tsx` :422-437).
- [ ] **Step 2:** `yarn typecheck` → 0 lỗi.

### Task 9: `IncidentDetailPage` theo Spec

**Files:**
- Modify: `src/pages/WebRmmsIncident/IncidentDetailPage.tsx`
- Modify: `src/pages/WebRmmsIncident/lookupStatic.ts`
- Modify: `src/pages/WebRmmsIncident/paths.ts` (thêm `workDetail: (id) => \`${WORK}/${encodeURIComponent(id)}\``)

**Interfaces — Consumes:** Task 5 (`reopen`, `getHistory`, `IncidentStatusDto`) · Task 6 (mọi hàm) · Task 7 (`DetailSummary`, `DetailChip`, `DetailView columns/hideHead/span`, `DetailTimeline`) · Task 8 (`WorkOrderMiniCard`) · `maintenanceWorkOrdersEndpoint.getList({ incidentId, pageSize: 50 })` · `useNow()` từ `workFacts.tsx`.

Bố cục, từ trên xuống (mỗi dòng = một dòng Spec):

| Khối | Code |
|------|------|
| Tóm tắt | `DetailSummary` — `tone = incidentStatusTone(row.status)`; `title = incidentTypeText(row.title, incidentKindLabel(row.incidentType))`; `action` = nút `.rowAct` + `DemoIcon list 16` «Lịch sử» (`data-field="detail.history"`, cao 44px); dòng `mappin` «{route} · {chainage}» (`detail.route`, `detail.km`); dòng vị trí: có tọa độ → «Vị trí đã ghim [lat, lng]» (`formatPinnedLatLong`) + nút bản đồ → `paths.mapFocus`; không có → chip `incident.noGps`. Bỏ chip «Có định vị». `data-field="detail.gps"` giữ |
| Thông tin | `DetailView hideHead columns={2}`: Mức (`DetailChip` + `incidentSeverityTone`) · Thời gian · Người phát hiện + `.phoneLink` (`span 2`) · Người xử lý `row.assigneeName` (`span 2`, chỉ khi có, `detail.assignee`) · Hạng mục `ul` từ `checklistLines(checkLabels)` (`span 2`) · Mô tả · Kết quả (như cũ, `span 2`) |
| Ảnh | `RouteCaptureControl mode="view" photoOnly …` khi có `captureView`; không thì `IncidentPhotoGallery` như cũ |
| Công việc xử lý | Nhãn section «Công việc xử lý ({n})» (`detail.works`); mỗi việc một `WorkOrderMiniCard`, `onOpen` → `paths.workDetail`; rỗng → `.empty` «Chưa có công việc xử lý» (`detail.works.empty`). Tải lỗi (403 …) → **ẩn cả mục**, `works = null` |
| Trao đổi · Ước lượng | `.listCardActions` hai nút, giữ `id="i-chat"`, `entry.chatIcon`, `data-zone="CH-04"`, `peer.estimate` |
| Thanh đáy | Bảng dưới |

Thanh đáy (`.actionBar`, `data-field="actionBar"`):

| Trạng thái | Nút |
|-----------|-----|
| Chưa đóng, `canAssign` | «Đóng sự cố» `.btn .btnSecondary` (trái, `detail.close`) + «Giao việc xử lý» `.btn .btnPrimary` (phải, `assignCta`) |
| Chưa đóng, không `canAssign` | «Đóng sự cố» `.btn .btnPrimary` |
| Đã đóng / hoàn thành | «Mở lại sự cố» `.btn .btnSecondary` (`detail.reopen`) |

- `blocked = works !== null && openWorkCount(works) > 0` → nút «Đóng sự cố» `disabled`, phía trên thanh một dòng `data-field="close.blocked"`: `incident.detail.closeBlocked` với `{n}`.
- Bỏ dùng `camIncidentCanClose` trên màn này (file `camIncidentAccess.ts` để nguyên).
- Bấm «Đóng sự cố» → popup `.modalBackdrop › .modalCard` (`close.confirm`): tiêu đề, một câu, `.textarea` (`close.note`), `.modalActions` «Hủy» (`close.cancel`, chỉ đóng popup) + «Đóng sự cố» (`close.ok` → `incidentEndpoint.close(id, { note })`). Lỗi → toast `apiErrorText(err, closeFail)` (message 422 của server hiện nguyên văn), popup đóng, tải lại công việc.
- Bấm «Mở lại sự cố» → popup cùng kiểu (`reopen.confirm`, `reopen.cancel`, `reopen.ok` → `incidentEndpoint.reopen(id)`), toast `reopenOk` / `reopenFail`.
- Bấm «Lịch sử» → sheet `.sheetScrim › .sheet` (`history.sheet`): tiêu đề, `DetailTimeline` (`history.list`), nút «Đóng» (`history.close`). Gọi `getHistory(id)` mỗi lần mở; đang tải → `incident.loading`; rỗng hoặc lỗi → «Chưa có lịch sử». Mỗi mốc: `title` = nhãn theo `kind`; `lines` = [`{giờ} · {actorName}` (thiếu tên → chỉ giờ), `Ghi chú: {note}` khi có]. Giữ thứ tự API.
- Sau đóng / mở lại thành công: `setRow(updated)`.
- Tải công việc trong `useEffect` + `setTimeout(fn, 0)` + `clearTimeout`, cờ `cancelled` (mẫu `incidentPhotos.tsx` :20-55).

Lookup mới (`INCIDENT_LOOKUP_STATIC`):

| Key | Label |
|-----|-------|
| `incident.detail.history` | Lịch sử |
| `incident.field.assignee` | Người xử lý |
| `incident.detail.pinned` | Vị trí đã ghim |
| `incident.detail.works` | Công việc xử lý |
| `incident.detail.worksEmpty` | Chưa có công việc xử lý |
| `incident.detail.closeBlocked` | Còn {n} công việc chưa hoàn thành — chưa đóng được sự cố. |
| `incident.detail.closeAsk` | Đóng sự cố? |
| `incident.detail.closeAskBody` | Sự cố chuyển sang «Đã đóng». Có thể mở lại nếu đóng nhầm. |
| `incident.detail.cancel` | Hủy |
| `incident.detail.reopen` | Mở lại sự cố |
| `incident.detail.reopenBusy` | Đang mở lại… |
| `incident.detail.reopenAsk` | Mở lại sự cố? |
| `incident.detail.reopenAskBody` | Sự cố quay về trạng thái đang xử lý và có thể giao việc tiếp. |
| `incident.toast.reopenOk` | Đã mở lại sự cố |
| `incident.toast.reopenFail` | Không mở lại được. Thử lại. |
| `incident.history.title` | Lịch sử sự cố |
| `incident.history.empty` | Chưa có lịch sử |
| `incident.history.close` | Đóng |
| `incident.history.note` | Ghi chú |
| `incident.history.kind.create` / `.kind.assign` / `.kind.close` / `.kind.reopen` | Tạo sự cố / Giao việc / Đóng sự cố / Mở lại sự cố |

Key cũ `incident.detail.note`, `incident.detail.notePh`, `incident.detail.close`, `incident.detail.closeBusy`, `incident.detail.assign`, `incident.detail.peerChat`, `incident.detail.peerEst` dùng tiếp.

- [ ] **Step 1:** Thêm lookup + `paths.workDetail`.
- [ ] **Step 2:** Viết lại phần render và state của `IncidentDetailPage` theo ba bảng trên. Không thêm class mới vào `WebRmmsIncident/styles.module.css`; cần style mới thì quay lại Task 7.
- [ ] **Step 3:** `yarn typecheck` → 0 lỗi. `yarn lint` → không lỗi mới ở các file của kế hoạch. `node --test src/pages/WebRmmsIncident/*.test.ts` → PASS.
- [ ] **Step 4:** `git status --short` — chỉ thêm các file của Task 5–9 so với lúc bắt đầu.

### Task 10: Đối chiếu prototype, ghi chú

**Files:**
- Modify: `D:\AI-QLBD\Linm.RMMS.Data\specs\web-rmms-incident\ui\design.md` · `…\implement\web-rmms-incident.md` (mỗi file một dòng)
- Modify: `D:\AI-QLBD\Linm.RMMS.Data\docs\context\features\incident-detail.md` (§3 API: thêm `reopen`, `history`, luật 422 của `close`)

- [ ] **Step 1:** `yarn build` (FE) và `dotnet build` (BE) → sạch.
- [ ] **Step 2:** Hỏi người dùng trước khi chạy app thật: backend cần migration mới nên phải build lại container API (migration chạy khi khởi động ở môi trường dev). Được đồng ý thì chạy, mở `/van-de/:id` và đối chiếu từng khung B·1 … B·5:
  - chưa có việc → mục rỗng, hai nút / một nút đúng vai;
  - có việc dở → nút đóng khóa + dòng lý do;
  - việc xong → popup đóng, «Hủy» không đóng sự cố, xác nhận → «Đã đóng»;
  - đã đóng → «Mở lại sự cố» → popup → trạng thái đúng luật;
  - «Lịch sử» → các mốc vừa làm, đúng thứ tự, có tên người và ghi chú;
  - sự cố cũ → «Chưa có lịch sử».
- [ ] **Step 3:** Ghi lệch so với prototype: 0, hoặc từng điểm + lý do (đã biết: key `work.step.*` ở Task 8).
- [ ] **Step 4:** Ghi ba file docs. Chạy `harness-check` cho card `van-de` và `cong-viec` (card sẽ `stale` vì code đổi) — báo người dùng, không tự sinh lại card.
- [ ] **Step 5:** In `UX design Chi tiết sự cố · phương án B · một view · lệch {n}` và danh sách file đã đổi ở từng repo để người dùng quyết định commit.

---

## Ngoài phạm vi

- iOS / Android native.
- Lịch sử cho sự cố tạo trước đợt này (không seed ngược).
- Gộp `IncidentPhotoGallery` với gallery khác, chuyển các trang chi tiết khác sang kit mới.
- Siết quyền đóng / mở lại.
