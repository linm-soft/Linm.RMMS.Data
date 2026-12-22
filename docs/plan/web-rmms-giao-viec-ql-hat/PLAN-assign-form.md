# Form Giao việc (phương án A) — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dựng lại form Giao việc trên web mobile RMMS: từ một sự cố, mỗi dòng kiểm tra thành một hạng mục có tên và hạn điền sẵn, giao chung một việc hoặc giao riêng từng việc, người nhận kéo theo Tổ/Đơn vị bảo dưỡng.

**Architecture:** Bảng seed (dòng kiểm tra → hạng mục + thời gian cho phép TT41) nằm trong mã BE dưới dạng lớp luật thuần, cùng kiểu `IncidentChecklistRules.Catalog`; không seed theo tenant. BE thêm bốn endpoint dưới `maintenance/work-orders` (seed của sự cố, người nhận, tổ/đơn vị, giao nhiều việc một lần) và hai thay đổi schema (mã dòng kiểm tra trên `rmms_damage_names`, bảng con `rmms_work_order_checks`). FE tách luật form ra file thuần có test, trang `AssignFormPage` chỉ ghép control.

**Tech Stack:** .NET 8 · EF Core (Npgsql, InMemory cho test) · xUnit 2.9.2 · React 18 + TypeScript · `@linm-soft-org/linm-web-common-components` · Node 24 `node --test`.

**Spec:** `docs/plan/web-rmms-giao-viec-ql-hat/ux-design-assign-form.md` (repo `Linm.RMMS.Data`) và khung «Spec» trên canvas https://claude.ai/artifact/N8vPRimtqrU3kXxvraf13C. Người thực hiện đọc cả hai.

**Repo:**

| Ký hiệu | Đường dẫn | Nhánh |
|---------|-----------|-------|
| `{BE}` | `d:\AI-QLBD\Linm.RMMS.WebService` | `dev` (đang có 7 file sửa dở không thuộc việc này ở `Program.cs`, `appsettings.json`, `bff/…` — không đụng) |
| `{FE}` | `d:\AI-QLBD\MFE-Source\Linm.Web.RMMS.Mobile` | `dev` |

Mobile BFF (`Linm.RMMS.Mobile.Bff`) chuyển tiếp `maintenance/*` qua proxy chung, không cần sửa.

## Global Constraints

- Route API bắt đầu `api/v1/`.
- DateTime lưu UTC.
- Entity tenant kế thừa `TenantEntity`; `CompanyCode` max 64 + query filter như các bảng `rmms_work_order_*` hiện có.
- Đổi entity → `dotnet ef migrations add Schema_* --project api/shared/RMMS.Service.Migrations --startup-project api/src/RMMS.Service.Api`, phải có cặp `.cs` + `.Designer.cs`. Không sửa tay snapshot.
- FE không viết cứng chữ tiếng Việt trong JSX: thêm khóa vào `WORK_LOOKUP_STATIC` rồi đọc bằng `labelOf(L, key, fallback)`.
- Ô ngày giờ dùng `utcToLocalInputValue()` / `localInputToISOWithOffset()`.
- `useEffect` gọi API: `setTimeout(fn, 0)` + `clearTimeout` (React 18 StrictMode).
- Component chung lấy từ GitHub Packages; không sửa `"version"`, không `file:` / `npm link`.
- Không commit, không tạo nhánh hay worktree, không `reset` / `stash` / `clean`. Mỗi task kết thúc ở trạng thái build và test xanh; user tự quyết lúc commit.
- Không rebuild docker; kiểm BE bằng `dotnet build` và `dotnet test`.
- Nhãn ô đơn vị: **«Tổ/Đơn vị bảo dưỡng»**.
- Hạng mục không mặc định «Vá ổ gà».
- Mặc định «Giao chung»; khối «Cách giao» chỉ hiện khi có từ 2 hạng mục.
- Giao chung lấy hạn sớm nhất trong các hạng mục.
- `USER_LOOKUP_CONFIG` giữ nguyên cho màn khác.
- Không làm: phương án B, nhánh Tuần kiểm/Văn phòng, lối vào, bảng B (cao tốc), dòng kiểm tra nhóm «BDTX».

## Quyết định của người lập kế hoạch (user chưa xác nhận)

| # | Quyết định | Lý do |
|---|-----------|-------|
| D1 | Seed nằm trong mã (`AssignSeedRules`), không ghi vào `rmms_damage_names` | Bảng đó theo tenant; seed bằng migration cần biết `CompanyCode`. Bản ghi user thêm vẫn lưu DB, gắn `LineCode` |
| D2 | Mốc «lúc phát hiện» = `requestedAt`, thiếu thì `createdAt` (GAP-GV-F-06) | `requestedAt` là lúc chụp ảnh tại hiện trường |
| D3 | Hạn đã qua lúc mở form vẫn giao được, dưới ô hạn hiện «Quá hạn» (GAP-GV-F-07) | Đề xuất trong spec §8 |
| D4 | Dòng kiểm tra lưu dạng `- {tên}: bình thường` không sinh thẻ hạng mục | Dòng đó ghi nhận không hư hỏng |
| D5 | Sự cố cũ không có mã dòng: BE dò theo tên dòng (bỏ `- ` và phần sau `: `) trong `IncidentChecklistRules.InitCatalog()`; trùng tên ở nhiều loại tài sản thì không gắn mã | Sự cố không lưu mã loại tài sản |
| D6 | «Phòng ban người giao quản lý» = phòng ban của những người `IPatrolDataScope.ResolveAsync()` cho phép người giao thấy | Chưa có khái niệm trưởng phòng ban trong dữ liệu |
| D7 | Các dòng «Cần xác nhận» ở spec §7 (br-4, br-2, di-1, di-3, lt-2) seed theo giá trị đề xuất | Đổi sau chỉ là sửa một dòng trong `AssignSeedRules` |

## Review Focus

1. Sự cố không có dòng kiểm tra, chỉ có dòng BDTX, hoặc mọi dòng đều «bình thường» → form hiện một thẻ hạng mục trống, không có «Cách giao», vẫn giao được. (Task 3, Task 5)
2. Sự cố cũ lưu nhãn `- Ổ gà: {ghi chú dài}` không có mã → vẫn ra «Vá ổ gà» với hai mức thời gian. (Task 1)
3. Bấm «Giao việc» hai lần liên tiếp → chỉ tạo một lượt việc. (Task 8)
4. Người nhận không có phòng ban → ô Tổ/Đơn vị để trống, người giao tự chọn, nút vẫn khóa đến khi chọn. (Task 5)
5. Gọi thẳng API với người nhận là chính người giao, hoặc giao riêng mà một việc lỗi → 422, không việc nào được tạo. (Task 4)

---

### Task 1: BE — `AssignSeedRules` (bảng seed TT41 + dò mã dòng)

**Files:**
- Create: `{BE}/api/src/RMMS.Service.Api/Domains/Maintenance/Services/AssignSeedRules.cs`
- Test: `{BE}/api/tests/RMMS.Service.Api.Tests/AssignSeedRulesTests.cs`

**Interfaces:**
- Consumes: `IncidentChecklistRules.InitCatalog()` → `IReadOnlyList<IncidentInitCheckRow(Id, AssetCode, Kind, Label, IncidentType)>`.
- Produces:
  ```csharp
  public sealed record AllowedTier(string CaseLabel, int Minutes, string Text);
  public sealed record AssignSeed(string LineCode, string Name, string? Tt41Ref, IReadOnlyList<AllowedTier> Tiers);
  public static class AssignSeedRules
  {
      public static string CheckName(string storedLabel);          // "- Ổ gà: sâu 5cm" → "Ổ gà"
      public static bool IsNormal(string storedLabel);             // "- X: bình thường" → true
      public static string? ResolveLineCode(string? typeCode, string storedLabel);
      public static AssignSeed? ForLine(string? lineCode);         // null khi mã lạ hoặc nhóm Bdtx
  }
  ```

- [ ] **Step 1: Viết test hỏng**

```csharp
[Fact] public void CheckName_strips_dash_and_note() {
    Assert.Equal("Ổ gà", AssignSeedRules.CheckName("- Ổ gà: sâu 5cm, rộng 40cm"));
    Assert.Equal("Ổ gà", AssignSeedRules.CheckName("Ổ gà"));
}
[Fact] public void IsNormal_only_for_binh_thuong() {
    Assert.True(AssignSeedRules.IsNormal("- Vỏ hầm: bình thường"));
    Assert.False(AssignSeedRules.IsNormal("- Vỏ hầm: nứt"));
    Assert.False(AssignSeedRules.IsNormal("Ổ gà"));
}
[Fact] public void ResolveLineCode_prefers_typeCode_then_name() {
    Assert.Equal("pav-1", AssignSeedRules.ResolveLineCode("pav-1", "bất kỳ"));
    Assert.Equal("pav-1", AssignSeedRules.ResolveLineCode(null, "- Ổ gà: sâu 5cm"));
    Assert.Null(AssignSeedRules.ResolveLineCode("khong-co", "Không có trong danh mục"));
}
[Fact] public void ResolveLineCode_null_when_name_is_shared_by_asset_types() {
    var shared = IncidentChecklistRules.InitCatalog().Where(r => r.Kind != "Bdtx")
        .GroupBy(r => r.Label).First(g => g.Select(r => r.AssetCode).Distinct().Count() > 1).Key;
    Assert.Null(AssignSeedRules.ResolveLineCode(null, shared));
}
[Fact] public void ForLine_pavement_pothole() {
    var s = AssignSeedRules.ForLine("pav-1")!;
    Assert.Equal("Vá ổ gà", s.Name);
    Assert.Equal("2.1.1", s.Tt41Ref);
    Assert.Equal(new[] { 3 * 1440, 5 * 1440 }, s.Tiers.Select(t => t.Minutes));
    Assert.Equal("Đường cấp I, II", s.Tiers[0].CaseLabel);
}
[Fact] public void ForLine_slope_has_hour_tier() =>
    Assert.Contains(AssignSeedRules.ForLine("sp-1")!.Tiers, t => t.Minutes == 360);
[Fact] public void ForLine_unmapped_line_keeps_checklist_name_without_time() {
    var s = AssignSeedRules.ForLine("up-1")!;
    Assert.Equal(IncidentChecklistRules.InitCatalog().First(r => r.Id == "up-1").Label, s.Name);
    Assert.Empty(s.Tiers);
    Assert.Null(s.Tt41Ref);
}
[Fact] public void ForLine_null_for_bdtx_and_unknown() {
    var bdtx = IncidentChecklistRules.InitCatalog().First(r => r.Kind == "Bdtx").Id;
    Assert.Null(AssignSeedRules.ForLine(bdtx));
    Assert.Null(AssignSeedRules.ForLine("zz-9"));
    Assert.Null(AssignSeedRules.ForLine(null));
}
[Fact] public void Every_non_bdtx_catalog_line_has_a_seed() =>
    Assert.All(IncidentChecklistRules.InitCatalog().Where(r => r.Kind != "Bdtx"),
        r => Assert.NotNull(AssignSeedRules.ForLine(r.Id)));
```

Nếu danh mục không có tên nào trùng giữa hai loại tài sản, bỏ test `…shared_by_asset_types` và ghi lại trong báo cáo task.

- [ ] **Step 2: Chạy, thấy hỏng** — `dotnet test api/tests/RMMS.Service.Api.Tests/RMMS.Service.Api.Tests.csproj --filter "FullyQualifiedName~AssignSeedRulesTests"` → lỗi biên dịch «AssignSeedRules does not exist».

- [ ] **Step 3: Viết `AssignSeedRules`**

Bảng `mã dòng → (Tên, Tt41Ref, Tiers)` chép từ spec §7, mỗi dòng spec một mục. `Text` là nguyên văn cột «Thời gian cho phép» của mức đó; `Minutes` = ngày × 1440 hoặc giờ × 60. Mẫu cho các dạng:

| Dạng | Ví dụ |
|------|-------|
| Hai mức theo cấp đường | pav-1 → «Vá ổ gà», `2.1.1`, [(«Đường cấp I, II», 4320, «03 ngày»), («Đường cấp III–VI», 7200, «05 ngày»)] |
| Hai mức theo mùa | pav-2 → «Vết nứt đơn lẻ», `2.1.2`, [(«Mùa mưa», 10080, «07 ngày»), («Mùa khô», 20160, «14 ngày»)] |
| Một mức | pav-5, pav-3 → «Lún lõm, đẩy trồi, bong tróc», `2.1.4`, [(«», 14400, «không quá 10 ngày»)] |
| Có mức giờ | sp-1 → `4.1`, [(«Mùa mưa», 1440, «01 ngày»), («Mùa khô», 4320, «03 ngày»), («Ách tắc giao thông», 360, «06 giờ»)] |
| Chưa có mục TT41 | tên = `Label` của dòng trong `InitCatalog()`, `Tt41Ref = null`, `Tiers = []` |

Dòng không nằm trong bảng mà có trong `InitCatalog()` với `Kind != "Bdtx"` rơi vào dạng cuối. So tên không phân biệt hoa thường, bỏ khoảng trắng đầu cuối.

- [ ] **Step 4: Chạy lại** — cùng lệnh → PASS toàn bộ.

---

### Task 2: BE — schema: `LineCode` trên hạng mục, bảng `rmms_work_order_checks`

**Files:**
- Modify: `{BE}/api/shared/RMMS.Service.Persistence/Entities/DamageNameEntity.cs`
- Create: `{BE}/api/shared/RMMS.Service.Persistence/Entities/WorkOrderCheckEntity.cs`
- Modify: `{BE}/api/shared/RMMS.Service.Persistence/AppDbContext.cs` (DbSet cạnh dòng 156; cấu hình cạnh 1709-1725)
- Modify: `{BE}/api/domains/maintenance/LINM.RMMS.Maintenance.Models/DTOs/DamageNameDtos.cs`
- Modify: `{BE}/api/src/RMMS.Service.Api/Domains/Maintenance/Services/IDamageNameService.cs`, `DamageNameService.cs`
- Modify: `{BE}/api/src/RMMS.Service.Api/Domains/Maintenance/Controllers/DamageNamesController.cs`
- Create (bằng lệnh ef): `{BE}/api/shared/RMMS.Service.Migrations/Migrations/*_Schema_AssignFormChecks.cs` + `.Designer.cs`
- Test: `{BE}/api/tests/RMMS.Service.Api.Tests/DamageNameLineCodeTests.cs`

**Interfaces:**
- Produces:
  ```csharp
  // DamageNameEntity
  [MaxLength(64)] public string? LineCode { get; set; }
  // WorkOrderCheckEntity : TenantEntity, [Table("rmms_work_order_checks")]
  Guid WorkOrderId; int SortOrder; string? LineCode /*64*/; string CheckLabel /*256, req*/;
  string DamageName /*256, req*/; string? CaseLabel /*128*/; int? AllowedMinutes; string? AllowedText /*128*/;
  // AppDbContext
  public DbSet<WorkOrderCheckEntity> WorkOrderChecks => Set<WorkOrderCheckEntity>();
  // DTO
  DamageNameDto.LineCode (string?) ; CreateDamageNameRequest.LineCode (string?)
  // Service
  Task<DamageNamePagedResult> SearchAsync(string? search, string? lineCode, int page, int pageSize, CancellationToken ct = default);
  ```
- `GET api/v1/maintenance/damage-names` nhận thêm `lineCode`.

Luật: `lineCode` trống → hành vi như cũ (mọi bản ghi). Có `lineCode` → chỉ bản ghi có `LineCode` đó. Tạo: trùng tên **và** trùng `LineCode` thì trả bản cũ; cùng tên khác `LineCode` là bản ghi mới. Bảng con cấu hình như `WorkOrderPhotoEntity`: không FK, index `{CompanyCode, WorkOrderId}`, query filter.

- [ ] **Step 1: Viết test hỏng** (dựng DB theo mẫu `PatrolFindingOpenListTests.cs`: `UseInMemoryDatabase(Guid.NewGuid().ToString())` + `FixedCompany("RMMS")`)

```csharp
[Fact] public async Task Search_with_lineCode_returns_only_that_pair() {
    await svc.CreateAsync(new() { Name = "Vá ổ gà bằng bê tông nhựa nguội", LineCode = "pav-1" });
    await svc.CreateAsync(new() { Name = "Thay biển", LineCode = "ts-1" });
    await svc.CreateAsync(new() { Name = "Việc chung" });
    var hit = await svc.SearchAsync(null, "pav-1", 1, 20);
    Assert.Equal(new[] { "Vá ổ gà bằng bê tông nhựa nguội" }, hit.Items.Select(x => x.Name));
    Assert.Equal(3, (await svc.SearchAsync(null, null, 1, 20)).TotalCount);
}
[Fact] public async Task Create_same_name_other_line_makes_a_new_row() {
    var a = await svc.CreateAsync(new() { Name = "Sửa", LineCode = "pav-1" });
    var b = await svc.CreateAsync(new() { Name = "Sửa", LineCode = "ts-1" });
    var c = await svc.CreateAsync(new() { Name = " sửa ", LineCode = "pav-1" });
    Assert.NotEqual(a.Id, b.Id);
    Assert.Equal(a.Id, c.Id);
}
```

`DamageNameService` dùng `EF.Functions.ILike` / unaccent, InMemory không chạy được. Nếu test không chạy trên InMemory, tách phần lọc `LineCode` và so trùng thành hàm thuần `DamageNameRules.SameKey(name, lineCode, otherName, otherLineCode)` rồi test hàm đó với đúng các giá trị trên.

- [ ] **Step 2: Chạy, thấy hỏng** — `--filter "FullyQualifiedName~DamageNameLineCodeTests"` → lỗi biên dịch.
- [ ] **Step 3: Sửa entity, DbContext, DTO, service, controller** theo khối Interfaces.
- [ ] **Step 4: Tạo migration** — `dotnet ef migrations add Schema_AssignFormChecks --project api/shared/RMMS.Service.Migrations --startup-project api/src/RMMS.Service.Api`. Kiểm: file `Up` chỉ có `AddColumn LineCode` trên `rmms_damage_names`, `CreateTable rmms_work_order_checks` và index của nó; có file `.Designer.cs` đi kèm.
- [ ] **Step 5: Chạy** — `dotnet build api/src/RMMS.Service.Api` → 0 lỗi; lệnh test Step 2 → PASS.

---

### Task 3: BE — seed của sự cố, người nhận, tổ/đơn vị

**Files:**
- Create: `{BE}/api/domains/maintenance/LINM.RMMS.Maintenance.Models/DTOs/WorkOrderAssignDtos.cs`
- Create: `{BE}/api/src/RMMS.Service.Api/Domains/Maintenance/Services/IWorkOrderAssignService.cs`, `WorkOrderAssignService.cs`
- Modify: `{BE}/api/src/RMMS.Service.Api/Domains/Maintenance/MaintenanceDomainRegistration.cs`
- Modify: `{BE}/api/src/RMMS.Service.Api/Domains/Maintenance/Controllers/WorkOrdersController.cs`
- Test: `{BE}/api/tests/RMMS.Service.Api.Tests/WorkOrderAssignLookupTests.cs`

**Interfaces:**
- Consumes: Task 1 `AssignSeedRules`; `IPatrolDataScope.ResolveAsync(ct)` → `PatrolAccess { Unrestricted, Grants[].UserId, CallerUserId }`; `AppDbContext.Incidents`, `IncidentChecks`, `AppUsers`, `Departments`.
- Produces:
  ```csharp
  public sealed class AllowedTierDto { string CaseLabel; int Minutes; string Text; }
  public sealed class AssignSeedItemDto { string CheckLabel; string? LineCode; string Name; string? Tt41Ref; List<AllowedTierDto> Tiers; }
  public sealed class AssignSeedDto { string IncidentId; DateTime DetectedAt; List<AssignSeedItemDto> Items; }
  public sealed class AssignRecipientDto { string Code; string UserName; string FullName; string JobTitle; Guid? DepartmentId; string DepartmentName; }
  public sealed class AssignDepartmentDto { Guid Id; string Name; }

  public interface IWorkOrderAssignService {
      Task<AssignSeedDto?> GetSeedAsync(string incidentId, CancellationToken ct = default);   // null = không thấy sự cố
      Task<IReadOnlyList<AssignRecipientDto>> SearchRecipientsAsync(string? search, Guid? departmentId, CancellationToken ct = default);
      Task<IReadOnlyList<AssignDepartmentDto>> SearchDepartmentsAsync(string? search, CancellationToken ct = default);
  }
  ```
- Endpoint (cùng `[RequirePermission]` với `POST work-orders`):
  - `GET api/v1/maintenance/work-orders/assign-seed?incidentId=` → 200 `AssignSeedDto` · 404
  - `GET api/v1/maintenance/work-orders/assign-recipients?search=&departmentId=` → 200 danh sách, tối đa 50
  - `GET api/v1/maintenance/work-orders/assign-departments?search=` → 200 danh sách

Luật seed: lấy `IncidentChecks` theo `SortOrder`; bỏ dòng `Kind == "Bdtx"` và dòng `AssignSeedRules.IsNormal(Label)`; `LineCode = ResolveLineCode(TypeCode, Label)`; có seed thì dùng `Name` + `Tiers` của seed, không thì `Name = CheckName(Label)`, `Tiers = []`. `CheckLabel = CheckName(Label)`. `DetectedAt = RequestedAt ?? CreatedAt` (D2).

Luật người nhận: tập người = mọi user `IsActive && !HideFromSearch` khi `Unrestricted`, ngược lại là user có `Id` trong `Grants`; luôn bỏ `CallerUserId`; lọc `departmentId` khi có; `search` khớp mã, tên đăng nhập, họ tên; xếp theo họ tên. Tổ/đơn vị = các `Departments` phân biệt của tập người đó (trước khi lọc `search` người), lọc theo tên.

- [ ] **Step 1: Viết test hỏng** (stub `IPatrolDataScope` như `OpenScope` trong `PatrolFindingOpenListTests.cs`)

```csharp
[Fact] public async Task Seed_maps_checks_skips_bdtx_and_normal() {
    // incident: RequestedAt = 2026-12-10T01:15Z; checks:
    //  0 Damage "- Ổ gà: sâu 5cm" (TypeCode null) · 1 Damage "- Nứt dọc / ngang: dài 2m" (TypeCode "pav-2")
    //  2 Damage "- Vỏ hầm: bình thường" · 3 Bdtx "Cắt cỏ" · 4 Damage "- Việc lạ: abc"
    var seed = (await svc.GetSeedAsync(id))!;
    Assert.Equal(new DateTime(2026, 12, 10, 1, 15, 0, DateTimeKind.Utc), seed.DetectedAt);
    Assert.Equal(new[] { "Vá ổ gà", "Vết nứt đơn lẻ", "Việc lạ" }, seed.Items.Select(i => i.Name));
    Assert.Equal(new[] { "pav-1", "pav-2", null }, seed.Items.Select(i => i.LineCode));
    Assert.Equal("Ổ gà", seed.Items[0].CheckLabel);
    Assert.Empty(seed.Items[2].Tiers);
}
[Fact] public async Task Seed_empty_items_when_incident_has_no_usable_checks() =>
    Assert.Empty((await svc.GetSeedAsync(idOnlyBdtx))!.Items);
[Fact] public async Task Seed_null_when_incident_missing() =>
    Assert.Null(await svc.GetSeedAsync("khong-co"));
[Fact] public async Task Recipients_exclude_caller_hidden_and_ungranted() {
    // users: caller(A, dept X) · B(dept X) · C(dept Y) · D(dept Y, HideFromSearch) · E(no dept) · F(dept Z, không trong Grants)
    var rows = await svc.SearchRecipientsAsync(null, null);
    Assert.Equal(new[] { "B", "C", "E" }, rows.Select(r => r.Code).OrderBy(x => x));
    Assert.Equal("", rows.Single(r => r.Code == "E").DepartmentName);
    Assert.Null(rows.Single(r => r.Code == "E").DepartmentId);
}
[Fact] public async Task Recipients_filter_by_department() =>
    Assert.Equal(new[] { "C" }, (await svc.SearchRecipientsAsync(null, deptY)).Select(r => r.Code));
[Fact] public async Task Departments_are_those_of_grantable_people() =>
    Assert.Equal(new[] { "X", "Y" }, (await svc.SearchDepartmentsAsync(null)).Select(d => d.Name).OrderBy(x => x));
```

- [ ] **Step 2: Chạy, thấy hỏng** — `--filter "FullyQualifiedName~WorkOrderAssignLookupTests"` → lỗi biên dịch.
- [ ] **Step 3: Viết DTO, service, đăng ký DI, ba action controller.**
- [ ] **Step 4: Chạy** — test PASS; `dotnet build api/src/RMMS.Service.Api` → 0 lỗi.

---

### Task 4: BE — `POST work-orders/assign` (giao chung một việc, giao riêng n việc)

**Files:**
- Modify: `{BE}/api/domains/maintenance/LINM.RMMS.Maintenance.Models/DTOs/WorkOrderAssignDtos.cs`, `WorkOrderDtos.cs`
- Modify: `{BE}/api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderService.cs:306-363` (tách phần dựng entity và phần sau khi lưu của `CreateAsync` thành hai hàm private dùng chung; hành vi `CreateAsync` không đổi)
- Modify: `IWorkOrderService.cs`, `WorkOrdersController.cs`
- Test: `{BE}/api/tests/RMMS.Service.Api.Tests/WorkOrderAssignTests.cs`

**Interfaces:**
- Consumes: Task 2 `WorkOrderCheckEntity`, `AppDbContext.WorkOrderChecks`.
- Produces:
  ```csharp
  public sealed class AssignCheckItem { string? LineCode; string CheckLabel; string DamageName; string? CaseLabel; int? AllowedMinutes; string? AllowedText; }
  public sealed class AssignWorkOrderItem { string Title; DateTime DueAt; string AssigneeCode; string? AssigneeUserName; string AssigneeName; string TeamName; List<AssignCheckItem> Checks; }
  public sealed class AssignWorkOrdersRequest { string? IncidentId; string RouteName; string Mode; /* "joint" | "split" */ string? Description; string? Note; List<AssignWorkOrderItem> Orders; }
  public sealed class WorkOrderCheckDto { string? LineCode; string CheckLabel; string DamageName; string? CaseLabel; int? AllowedMinutes; string? AllowedText; }
  // WorkOrderDto
  public List<WorkOrderCheckDto>? Checks { get; set; }      // chỉ điền ở GET theo id và ở kết quả assign
  // IWorkOrderService
  Task<IReadOnlyList<WorkOrderDto>> AssignAsync(AssignWorkOrdersRequest request, CancellationToken ct = default);
  ```
- `POST api/v1/maintenance/work-orders/assign` → 200 `WorkOrderDto[]` · 422 kèm thông báo (cùng `[RequirePermission]` với `POST work-orders`).

Luật: mọi việc tạo ra có `WorkType = "repair"`, `Status = "new"`, `ProgressPercent = 0`, `IncidentId`, `RouteName`, `Description`, `Note` lấy từ request. Kiểm hết rồi mới thêm; lưu bằng **một** `SaveChangesAsync`; hook chat / platform task chạy cho từng việc sau khi lưu. Lỗi 422 (`ArgumentException`) khi:

| Điều kiện | 
|-----------|
| `Mode` khác `joint` / `split` |
| `Orders` rỗng; `joint` mà `Orders.Count != 1`; `split` mà có việc `Checks.Count != 1` |
| Việc không có `Checks`, hoặc `DamageName` trống |
| Thiếu `AssigneeCode`, `TeamName`, `Title`, `RouteName`, hoặc `DueAt == default` |
| `AssigneeCode` trùng mã nhân sự của người gọi (`PatrolAccess.CallerEmployeeCode`, so không phân biệt hoa thường) |

`DueAt` đã qua vẫn nhận (D3).

- [ ] **Step 1: Viết test hỏng**

```csharp
[Fact] public async Task Joint_creates_one_order_with_all_checks() {
    var made = await svc.AssignAsync(Req("joint", Order("B", 2)));
    var one = Assert.Single(made);
    Assert.Equal("new", one.Status); Assert.Equal("repair", one.WorkType);
    Assert.Equal(2, one.Checks!.Count);
    Assert.Equal(2, db.WorkOrderChecks.Count(c => c.WorkOrderId == one.Id));
}
[Fact] public async Task Split_creates_one_order_per_check_with_distinct_codes() {
    var made = await svc.AssignAsync(Req("split", Order("B", 1), Order("C", 1)));
    Assert.Equal(2, made.Count);
    Assert.Equal(2, made.Select(m => m.Code).Distinct().Count());
    Assert.All(made, m => Assert.Single(m.Checks!));
}
[Fact] public async Task Assigning_to_self_is_rejected_and_nothing_is_saved() {
    await Assert.ThrowsAsync<ArgumentException>(() => svc.AssignAsync(Req("split", Order("B", 1), Order(CallerCode, 1))));
    Assert.Empty(db.WorkOrders); Assert.Empty(db.WorkOrderChecks);
}
[Theory]
[InlineData("joint", 2, 1)]   // joint với 2 việc
[InlineData("split", 1, 2)]   // split mà một việc có 2 dòng
[InlineData("khac", 1, 1)]
public async Task Bad_shape_is_rejected(string mode, int orders, int checksEach) { /* ThrowsAsync<ArgumentException>, db.WorkOrders rỗng */ }
[Fact] public async Task Past_due_is_accepted() =>
    Assert.Single(await svc.AssignAsync(Req("joint", Order("B", 1, due: DateTime.UtcNow.AddHours(-2)))));
[Fact] public async Task Existing_CreateAsync_still_creates_one_order_without_checks() { /* gọi CreateAsync như cũ → 1 việc, WorkOrderChecks rỗng */ }
```

`Req` / `Order` là hàm dựng trong file test; `Order(code, n)` cho `n` dòng kiểm tra với `DamageName` khác rỗng.

- [ ] **Step 2: Chạy, thấy hỏng** — `--filter "FullyQualifiedName~WorkOrderAssignTests"`.
- [ ] **Step 3: Viết `AssignAsync`, tách `CreateAsync`, thêm `Checks` vào map GET theo id, thêm action controller.**
- [ ] **Step 4: Chạy** — test Task 4 PASS; rồi `dotnet test api/tests/RMMS.Service.Api.Tests/RMMS.Service.Api.Tests.csproj` → toàn bộ PASS (đối chiếu số test hỏng trước khi bắt đầu Task 1, nếu có).

---

### Task 5: FE — luật form thuần `assignForm.ts`

**Files:**
- Create: `{FE}/src/pages/WebRmmsWork/assignForm.ts`
- Test: `{FE}/src/pages/WebRmmsWork/assignForm.test.ts`

**Interfaces:**
- Produces:
  ```ts
  export type Tier = { caseLabel: string; minutes: number; text: string };
  export type Person = { code: string; userName: string; fullName: string; departmentId: string | null; departmentName: string };
  export type Party = { person: Person | null; teamName: string; dueLocal: string; dueEdited: boolean };
  export type Card = { key: string; checkLabel: string; lineCode: string | null; damageName: string; tiers: Tier[]; tierIndex: number | null; party: Party };
  export type FormState = { mode: 'joint' | 'split'; cards: Card[]; joint: Party; detectedAtIso: string; incidentId: string; incidentCode: string; routeName: string; description: string; note: string };

  export function cardsFromSeed(items: AssignSeedItem[]): Card[];            // rỗng → một thẻ trống
  export function allowedMinutes(card: Card): number | null;                 // 1 mức → mức đó; nhiều mức chưa chọn → null
  export function cardDueIso(card: Card, detectedAtIso: string): string | null;
  export function jointDueIso(state: FormState): string | null;              // sớm nhất; null khi còn thẻ chưa chọn trường hợp hoặc không thẻ nào có thời gian
  export function withPerson(party: Party, person: Person | null): Party;    // điền teamName = departmentName
  export function lockReasonKey(state: FormState): { key: string; arg?: string } | null;
  export function submitCount(state: FormState): number;                     // joint → 1, split → số thẻ
  export function isOverdue(dueIso: string | null, nowIso: string): boolean;
  export function buildAssignBody(state: FormState, toIso: (local: string) => string): AssignWorkOrdersRequest;
  ```
- Consumes: kiểu `AssignSeedItem`, `AssignWorkOrdersRequest` của Task 6 (khai báo ở `services/patrol/types.ts`; Task 5 và 6 làm liền nhau, kiểu giống DTO Task 3–4 viết camelCase).

Thứ tự lý do khóa (trả về lý do đầu tiên gặp), khóa lookup:

| Thứ tự | Điều kiện | Khóa | Chữ |
|--------|-----------|------|-----|
| 1 | Thẻ có `damageName` trống | `assign.lock.item` | Chọn hạng mục cần làm. |
| 2 | Thẻ có nhiều mức mà `tierIndex == null` | `assign.lock.case` | Chọn trường hợp cho «{arg}». |
| 3 | Giao chung: chưa có người nhận · Giao riêng: thẻ chưa có người nhận | `assign.lock.person` · `assign.lock.personOf` | Chọn người nhận để giao. · Chọn người nhận cho «{arg}». |
| 4 | `teamName` trống | `assign.lock.team` · `assign.lock.teamOf` | Chọn Tổ/Đơn vị bảo dưỡng. · … cho «{arg}». |
| 5 | `dueLocal` trống | `assign.lock.due` · `assign.lock.dueOf` | Nhập hạn hoàn thành. · … cho «{arg}». |

`arg` = `checkLabel` của thẻ, thiếu thì `damageName`.

Tiêu đề việc: giao riêng = `{damageName} · {incidentCode}`; giao chung = các `damageName` nối bằng `, ` rồi ` · {incidentCode}`, cắt còn 512 ký tự. Không có `incidentCode` thì bỏ đuôi.

- [ ] **Step 1: Viết test hỏng**

```ts
const tiers2 = [{ caseLabel: 'Đường cấp I, II', minutes: 4320, text: '03 ngày' }, { caseLabel: 'Đường cấp III–VI', minutes: 7200, text: '05 ngày' }];
const seed = [
  { checkLabel: 'Ổ gà', lineCode: 'pav-1', name: 'Vá ổ gà', tt41Ref: '2.1.1', tiers: tiers2 },
  { checkLabel: 'Lún · sóng', lineCode: 'pav-5', name: 'Lún lõm, đẩy trồi, bong tróc', tt41Ref: '2.1.4', tiers: [{ caseLabel: '', minutes: 14400, text: 'không quá 10 ngày' }] },
];
const detected = '2026-12-10T01:15:00.000Z';

test('empty seed gives one blank card', () => {
  const cards = cardsFromSeed([]);
  assert.equal(cards.length, 1); assert.equal(cards[0].damageName, ''); assert.equal(cards[0].lineCode, null);
});
test('seed prefills name, never a pothole default', () => {
  assert.deepEqual(cardsFromSeed(seed).map((c) => c.damageName), ['Vá ổ gà', 'Lún lõm, đẩy trồi, bong tróc']);
  assert.equal(cardsFromSeed(seed)[0].tierIndex, null);   // nhiều mức: chưa chọn
  assert.equal(cardsFromSeed(seed)[1].tierIndex, 0);      // một mức: chọn sẵn
});
test('joint due waits for every case, then takes the earliest', () => {
  const s = state(seed);                                   // helper trong file test
  assert.equal(jointDueIso(s), null);
  s.cards[0].tierIndex = 0;
  assert.equal(jointDueIso(s), '2026-12-13T01:15:00.000Z'); // 3 ngày < 10 ngày
});
test('lock reason order', () => {
  const s = state(seed);
  assert.deepEqual(lockReasonKey(s), { key: 'assign.lock.case', arg: 'Ổ gà' });
  s.cards[0].tierIndex = 0;
  assert.deepEqual(lockReasonKey(s), { key: 'assign.lock.person' });
  s.joint = withPerson(s.joint, { code: 'B', userName: 'b', fullName: 'B', departmentId: 'x', departmentName: 'Tổ 1' });
  assert.equal(s.joint.teamName, 'Tổ 1');
  s.joint.dueLocal = '2026-12-13T08:15';
  assert.equal(lockReasonKey(s), null);
  s.mode = 'split';
  assert.deepEqual(lockReasonKey(s), { key: 'assign.lock.personOf', arg: 'Ổ gà' });
  assert.equal(submitCount(s), 2);
});
test('recipient without a department leaves the unit empty and keeps the lock', () => {
  const s = ready(seed);                                   // mọi ô đã đủ
  s.joint = withPerson(s.joint, { code: 'E', userName: 'e', fullName: 'E', departmentId: null, departmentName: '' });
  assert.deepEqual(lockReasonKey(s), { key: 'assign.lock.team' });
});
test('overdue', () => {
  assert.equal(isOverdue('2026-12-10T07:15:00.000Z', '2026-12-11T00:00:00.000Z'), true);
  assert.equal(isOverdue(null, '2026-12-11T00:00:00.000Z'), false);
});
test('body: joint is one order with all checks, split is one per card', () => {
  const s = ready(seed);
  const joint = buildAssignBody(s, (v) => v + ':00Z');
  assert.equal(joint.mode, 'joint'); assert.equal(joint.orders.length, 1); assert.equal(joint.orders[0].checks.length, 2);
  assert.equal(joint.orders[0].title, 'Vá ổ gà, Lún lõm, đẩy trồi, bong tróc · VD-1');
  assert.equal(joint.orders[0].checks[0].allowedMinutes, 4320);
  s.mode = 'split'; fillSplit(s);
  const split = buildAssignBody(s, (v) => v + ':00Z');
  assert.equal(split.orders.length, 2); assert.equal(split.orders[1].title, 'Lún lõm, đẩy trồi, bong tróc · VD-1');
});
```

- [ ] **Step 2: Chạy, thấy hỏng** — `node --experimental-strip-types --test src/pages/WebRmmsWork/assignForm.test.ts` → «Cannot find module ./assignForm.ts». (Import trong test viết kèm đuôi `.ts`, như `workDetailView.test.ts`.)
- [ ] **Step 3: Viết `assignForm.ts`.** File không import React, không import CSS, chỉ `import type` từ `services/`.
- [ ] **Step 4: Chạy lại** → PASS.

---

### Task 6: FE — service và lookup cho form

**Files:**
- Modify: `{FE}/src/services/patrol/types.ts` (cạnh `CreateWorkOrderRequest`, dòng 679-694)
- Modify: `{FE}/src/services/patrol/endpoint.ts` (`maintenanceWorkOrdersEndpoint`, dòng 655-748)
- Modify: `{FE}/src/services/patrol/lookups.ts` (cạnh `USER_LOOKUP_CONFIG`, dòng 299)
- Modify: `{FE}/src/services/damageName/endpoint.ts`
- Modify: `{FE}/src/shared/damageName/DamageNameField.tsx:61-121`

**Interfaces:**
- Produces:
  ```ts
  // types.ts — khớp DTO Task 3–4, camelCase
  AllowedTier, AssignSeedItem, AssignSeed, AssignRecipient, AssignDepartment,
  AssignCheckItem, AssignWorkOrderItem, AssignWorkOrdersRequest; WorkOrderDto.checks?: AssignCheckItem[]
  // endpoint.ts
  maintenanceWorkOrdersEndpoint.getAssignSeed(incidentId: string): Promise<AssignSeed>
  maintenanceWorkOrdersEndpoint.searchAssignRecipients(search: string, departmentId?: string): Promise<AssignRecipient[]>
  maintenanceWorkOrdersEndpoint.searchAssignDepartments(search: string): Promise<AssignDepartment[]>
  maintenanceWorkOrdersEndpoint.assign(body: AssignWorkOrdersRequest): Promise<WorkOrderDto[]>
  // lookups.ts
  export const ASSIGN_RECIPIENT_LOOKUP_CONFIG: SearchInputConfig   // cột: họ tên · chức danh · tổ/đơn vị; value = code
  export const ASSIGN_DEPARTMENT_LOOKUP_CONFIG: SearchInputConfig  // value = id, label = name
  // damageName
  damageNameEndpoint.search(search, page, pageSize, lineCode?: string)
  damageNameEndpoint.create(name, lineCode?: string)
  DamageNameField props: + lineCode?: string
  ```

`DamageNameField`: có `lineCode` thì truyền xuống `search` và `create`; không có thì gọi y như hiện tại (màn khác không đổi). `USER_LOOKUP_CONFIG` không sửa. Hai config mới đặt `width` (luật SearchInput của repo rules: thiếu `width` ô sẽ co theo chữ).

- [ ] **Step 1: Thêm kiểu, bốn hàm endpoint, hai config, prop `lineCode`.**
- [ ] **Step 2: Chạy** — `yarn typecheck` → 0 lỗi; `node --experimental-strip-types --test src/pages/WebRmmsWork/assignForm.test.ts` → PASS (kiểu của Task 5 giờ lấy từ `types.ts`).

---

### Task 7: FE — sự cố mới gửi kèm mã dòng kiểm tra

**Files:**
- Modify: `{FE}/src/pages/WebRmmsIncident/incidentChecklist.ts:23-50` (`buildChecklistLines`)
- Modify: `{FE}/src/pages/WebRmmsIncident/IncidentCreatePage.tsx:1157-1159`
- Test: `{FE}/src/pages/WebRmmsIncident/incidentChecklist.test.ts` (thêm vào file có sẵn; chưa có thì tạo)

**Interfaces:**
- Produces: `buildChecklistLines(...)` trả thêm `codes: (string | null)[]`, cùng độ dài và thứ tự với `lines`; phần tử là `code` của dòng kiểm tra (`ChecklistPayload…lines[].code`), không có thì `null`. Dòng «Hư hỏng khác» → `null`.
- Request tạo sự cố: `checks: checkBuilt.lines.map((label, i) => ({ kind: 'Damage', label, typeCode: checkBuilt.codes[i] ?? undefined }))`. Nhánh BDTX không đổi.

BE đã nhận và lưu `typeCode` (`IncidentRecordService.cs:1097`); không sửa BE.

- [ ] **Step 1: Viết test hỏng**

```ts
test('buildChecklistLines returns the line code beside each line', () => {
  const items = [{ id: 'a', name: 'Ổ gà', code: 'pav-1' }, { id: 'b', name: 'Việc tự thêm', code: null }];
  const rows = [{ id: 'a', picked: true, state: 'hong', note: 'sâu 5cm' }, { id: 'b', picked: true, state: 'hong', note: 'x' }];
  const built = buildChecklistLines(items, rows, 'khác', 'bình thường', 'Hư hỏng khác');
  assert.equal(built.lines.length, 3);
  assert.deepEqual(built.codes, ['pav-1', null, null]);
});
```

Chỉnh hình dạng `items` / `rows` cho khớp kiểu tham số thật của hàm; các giá trị khẳng định giữ nguyên.

- [ ] **Step 2: Chạy, thấy hỏng** — `node --experimental-strip-types --test src/pages/WebRmmsIncident/incidentChecklist.test.ts`.
- [ ] **Step 3: Sửa `buildChecklistLines` và chỗ gọi.** Nếu kiểu `item` chưa mang `code`, nối từ nơi dựng `kindItems` (`IncidentCreatePage.tsx:459-492`).
- [ ] **Step 4: Chạy** — test PASS; `yarn typecheck` → 0 lỗi.

---

### Task 8: FE — dựng lại `AssignFormPage`

**Files:**
- Modify: `{FE}/src/pages/WebRmmsWork/AssignFormPage.tsx` (viết lại phần thân; giữ route, `canAssign`, `useShellPageTitle`)
- Modify: `{FE}/src/pages/WebRmmsWork/lookupStatic.ts:106-114`
- Modify: `{FE}/src/pages/WebRmmsWork/styles.module.css`
- Không sửa: `tt41HangMuc.ts` (nếu sau task này không còn nơi nào import thì ghi vào báo cáo, không xóa)

**Interfaces:**
- Consumes: Task 5 toàn bộ; Task 6 endpoint + config + `DamageNameField lineCode`; `IncidentListCard` (props ở `pages/shared/IncidentListCard.tsx:166-194`, cách dựng `lines` xem `IncidentListPage.tsx:440-485`); `RouteChainageField mode="span"`; `incidentEndpoint.getById`, `incidentEndpoint.assign`.

Bố cục, class, testid: theo bảng Spec khung «Spec» trên canvas, map 1-1. Thứ tự khối:

| Khối | Control | Ghi chú |
|------|---------|---------|
| 1 · Sự cố cần xử lý | `IncidentListCard` (`previewPhotos`, không `actions`) + nút chữ «Sửa tuyến, lý trình» mở `RouteChainageField` bên dưới | Nguồn `?reportId=`: giữ dòng `scopeNote` hiện có, `RouteChainageField` luôn mở |
| 2 · Cách giao | Hai ô radio, markup và CSS chép kiểu `.identify` / `.identifyRow` / `.identifyRowOn` của `WebRmmsIncident/styles.module.css:145-179` sang `WebRmmsWork/styles.module.css` với tên `.assignMode*` | Chỉ hiện khi `cards.length >= 2` |
| 3 · Hạng mục cần làm | Mỗi thẻ: tiêu đề = `checkLabel`; `DamageNameField` (`value = damageName`, `lineCode`, `builtins` = seed của thẻ đó nếu có, ngược lại `[]`); chip «Trường hợp» khi `tiers.length > 1`; dòng «Thời gian cho phép: {text}» | Giao riêng: thẻ có thêm Hạn + Người nhận + Tổ/Đơn vị |
| 4 · Hạn và người nhận | `input datetime-local` · `SearchInput ASSIGN_RECIPIENT_LOOKUP_CONFIG` · `SearchInput ASSIGN_DEPARTMENT_LOOKUP_CONFIG` | Chỉ hiện ở giao chung |
| Ghi chú | `textarea` như hiện có | |
| Thanh nút | Dòng lý do khóa · «Hủy» (`btnSecondary`, trái) · «Giao việc» / «Giao {n} việc» (`btnPrimary`, phải, `disabled` khi có lý do khóa hoặc đang gửi) | |

Hành vi:

- Mở form: `incidentEndpoint.getById` và `getAssignSeed(incidentId)` song song; `cards = cardsFromSeed(seed.items)`; `detectedAtIso = seed.detectedAt`. Seed lỗi → vẫn mở form với một thẻ trống.
- Ô hạn: khi `dueEdited == false`, giá trị = `utcToLocalInputValue(jointDueIso(...) | cardDueIso(...))`, tự đổi theo trường hợp. Người giao sửa tay → `dueEdited = true`, không tự đổi nữa.
- Dưới ô hạn: có thời gian cho phép thì hiện «Tính từ lúc phát hiện {giờ ngày}»; `isOverdue` thì hiện «Quá hạn» (class `.fieldError`). Bỏ dòng «Không dùng SLA 24h».
- Chọn người nhận → `withPerson`; ô Tổ/Đơn vị tự điền `departmentName`, vẫn sửa được. Ô Tổ/Đơn vị đã có giá trị thì ô Người nhận tìm với `departmentId` đó; xóa ô Tổ/Đơn vị thì tìm tất cả.
- Bấm giao: đặt cờ đang gửi **trước** khi gọi API (ref, không chỉ state) để lần bấm thứ hai bị bỏ qua; `assign(buildAssignBody(state, localInputToISOWithOffset))`; thành công thì gọi `incidentEndpoint.assign` như hiện tại (lỗi của lời gọi này vẫn nuốt như dòng 260-270) rồi điều hướng như hiện tại. Lỗi 422 → toast thông báo của BE, bỏ cờ đang gửi.
- Bỏ toast kiểm thiếu ô (dòng 208-214); lý do khóa thay cho nó.

Khóa lookup mới trong `WORK_LOOKUP_STATIC` (sửa `assign.team` hiện có thành «Tổ/Đơn vị bảo dưỡng», `assign.teamPh` → «Tìm tổ / đơn vị…», `assign.teamRequired` → «Chọn Tổ/Đơn vị bảo dưỡng.»):

| Khóa | Chữ |
|------|-----|
| `assign.sec.incident` | Sự cố cần xử lý |
| `assign.editPlace` | Sửa tuyến, lý trình |
| `assign.sec.mode` | Cách giao |
| `assign.mode.joint` | Giao chung |
| `assign.mode.split` | Giao riêng từng hạng mục |
| `assign.sec.items` | Hạng mục cần làm |
| `assign.case` | Trường hợp |
| `assign.allowed` | Thời gian cho phép |
| `assign.allowedNone` | Chưa có thời gian quy định, nhập hạn. |
| `assign.sec.party` | Hạn và người nhận |
| `assign.due` | Hạn hoàn thành |
| `assign.dueFrom` | Tính từ lúc phát hiện |
| `assign.overdue` | Quá hạn |
| `assign.submit` | Giao việc |
| `assign.submitN` | Giao {n} việc |
| `assign.lock.*` | bảng ở Task 5 |

Chữ nào đã có khóa trong file thì dùng lại khóa cũ, không thêm khóa trùng nghĩa.

- [ ] **Step 1: Thêm khóa lookup và class CSS.**
- [ ] **Step 2: Viết lại `AssignFormPage.tsx`.** Mọi luật lấy từ `assignForm.ts`; trang không tự tính hạn hay lý do khóa.
- [ ] **Step 3: Chạy** — `yarn typecheck` → 0 lỗi; `yarn lint` → không lỗi mới ở các file đã sửa; `yarn build` → thành công; `node --experimental-strip-types --test src/pages/WebRmmsWork/assignForm.test.ts` → PASS.
- [ ] **Step 4: Chạy thật** — `yarn start` (cổng 9205) với BE local, mở `/cong-viec?mode=assign&incidentId={id}` ở khung 390px và đi hết bảng dưới. Ghi kết quả từng dòng vào báo cáo task.

| # | Thao tác | Phải thấy |
|---|----------|-----------|
| 1 | Sự cố mặt đường 2 dòng (Ổ gà + Lún · sóng) | Thẻ sự cố có ảnh; «Cách giao» = Giao chung; hai thẻ «Vá ổ gà», «Lún lõm, đẩy trồi, bong tróc»; nút khóa, lý do «Chọn trường hợp cho «Ổ gà».» |
| 2 | Chọn «Đường cấp I, II» | Hạn = lúc phát hiện + 3 ngày; lý do «Chọn người nhận để giao.» |
| 3 | Chọn người nhận | Tổ/Đơn vị tự hiện; nút mở; danh sách không có chính mình |
| 4 | Chuyển «Giao riêng từng hạng mục» | Mỗi thẻ có hạn, người nhận, tổ riêng; nút «Giao 2 việc» |
| 5 | Giao | Hai việc mới trong danh sách công việc, mỗi việc một hạng mục |
| 6 | Sự cố một dòng | Không có khối «Cách giao» |
| 7 | Sự cố chỉ có dòng BDTX | Một thẻ hạng mục trống; tìm, thêm bản ghi được |
| 8 | Mở ô Hạng mục, thêm bản ghi mới ở thẻ «Ổ gà» | Bản ghi hiện lại ở sự cố khác cũng có «Ổ gà», không hiện ở thẻ loại khác |
| 9 | `?reportId=` | Form mở, một thẻ trống, không «Cách giao», giao được |
| 10 | Bấm «Giao việc» hai lần thật nhanh (mạng chậm: DevTools Slow 3G) | Tab Network chỉ có một `POST …/work-orders/assign`; danh sách công việc chỉ thêm một lượt |
| 11 | Sự cố phát hiện hơn 3 ngày trước, chọn «Đường cấp I, II» | Dưới ô hạn hiện «Quá hạn»; vẫn giao được |

- [ ] **Step 5: So với prototype** — đặt cạnh khung A trên canvas, liệt kê mọi chỗ khác (thứ tự khối, nhãn, trạng thái nút) vào báo cáo; chỗ nào khác mà không có lý do trong plan thì sửa.

---

### Task 9: Tài liệu

**Files (repo `Linm.RMMS.Data`):**
- Modify: `docs/context/features/web-rmms-giao-viec-ql-hat.md` § 5 — thay «Đơn vị (`TeamName`) SearchInput đơn vị bảo dưỡng» và bảng hạn 8 mục bằng luật spec §3 + trỏ tới `AssignSeedRules`.
- Modify: `docs/plan/web-rmms-giao-viec-ql-hat/ux-design-assign-form.md` § 8 — mỗi GAP-GV-F-01…07 thêm cột «Đã làm» (task nào, quyết định D nào).
- Modify: `docs/harness/cards/cong-viec.md` — cập nhật theo `common/skill/gen-feature-harness/example/keep-fresh.md` (repo rules), rồi chạy `harness-check` cho alias `cong-viec` → không còn `stale`.

- [ ] **Step 1: Sửa ba file.** Không sửa `PLAN-CHANGE.md` (W2-05 lệch đã ghi ở spec §9; user quyết).
- [ ] **Step 2: Chạy `harness-check`** và ghi kết quả.
