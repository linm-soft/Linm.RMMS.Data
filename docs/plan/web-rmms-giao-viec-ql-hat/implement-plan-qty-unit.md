# Vấn đề → Giao việc: khối lượng + đơn vị tính — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Every «Giao việc xử lý» button opens the assign form directly; each work item carries an optional quantity + unit that the assignee sees; the patrol journal line gets a unit next to its estimated quantity.

**Architecture:** A global unit catalogue (`rmms_measure_units`) is served by one search endpoint. Quantity and unit code are stored as two nullable columns on `rmms_work_order_checks` and one new column on `rmms_patrol_findings`; DTOs return the unit name next to the code. The phone web adds two inputs to `AssignItemCard`, a read-only «Hạng mục cần làm» section on work detail, a unit `SearchInput` on the journal line, and re-points two buttons. The estimate screen, its route and its API are not touched.

**Tech Stack:** .NET 8 · EF Core (Npgsql; InMemory in tests) · xUnit — `d:\AI-QLBD\Linm.RMMS.WebService`. React 18 · TypeScript · CSS modules · `node --test` — `D:\AI-QLBD\MFE-Source\Linm.Web.RMMS.Mobile`.

**Spec:** `d:\AI-QLBD\Linm.RMMS.Data\docs\plan\web-rmms-giao-viec-ql-hat\ux-design-qty-unit.md` · prototype frame A + Spec: https://claude.ai/artifact/8YjNYkPBw3mNv2uBwMG5dH

## Global Constraints

- No commit, no branch, no worktree, no stash/reset/clean. Both repos have unrelated uncommitted work by the user: touch only the files a task lists.
- Never run `dotnet ef database update`; never rebuild docker. Verify the backend with `dotnet build` + `dotnet test`.
- Never change `"version"` / `<Version>` / tags.
- API routes start with `api/v1/`. DateTime stored UTC.
- Entity change → `dotnet ef migrations add Schema_*` producing the `.cs` + `.Designer.cs` pair; data goes in a separate `Seed_*` migration.
- No hard-coded Vietnamese labels in TSX: add the key to the page's `lookupStatic.ts` and read it with `labelOf(L, key, fallback)`.
- `useEffect` that loads data: `setTimeout(fn, 0)` + `clearTimeout`.
- `SearchInput` comes from `@linm-soft-org/linm-web-common-components`; do not copy or patch the package.
- Keep every existing `data-field` / `data-testid` that stays on screen.
- Do not delete or change: route `/uoc-luong`, `WebRmmsEstimate/*`, `paths.peerEstimate`, `paths.estimateStd`, the `?peer=estimate` redirect, `ai-vision/estimates` API.
- Exact values:
  - Units (code → name, sort): `m`→m (1) · `m2`→m² (2) · `m3`→m³ (3) · `km`→km (4) · `cai`→cái (5) · `bo`→bộ (6) · `cot`→cột (7) · `tam`→tấm (8).
  - Quantity: `numeric(18,3)`, ≥ 0, at most 3 decimals. Unit code: max 32 chars, stored trimmed lower-case.
  - Server messages: «Khối lượng không được âm.» · «Khối lượng tối đa 3 chữ số thập phân.» · «Chọn đơn vị tính cho khối lượng.» · «Đơn vị tính không hợp lệ.»
  - Lookup keys: `assign.qty` «Khối lượng» · `assign.qtyUnit` «Đơn vị tính» · `assign.qtyUnitPh` «Tìm đơn vị» · `assign.qty.seed` «Lấy từ dòng sổ tuần kiểm. Sửa được trước khi giao.» · `assign.lock.qty` «Khối lượng của «{arg}» không hợp lệ.» · `assign.lock.qtyUnit` «Chọn đơn vị tính cho khối lượng.» · `work.detail.checks` «Hạng mục cần làm» · `inspect.book.col.qtyUnit` «Đơn vị tính».
  - New `data-field`: `assign.qty` · `assign.qtyUnit` · `assign.qty.seed` · `detail.checks` · `jl.qtyUnit`. Removed: `peer.estimate`.

## Rulings made while planning (differ from or sharpen the spec)

- The unit catalogue is **global**, not per company, like `rmms_job_titles`: units of measure are the same for every tenant and a seed migration cannot enumerate tenants.
- The server enforces «quantity needs a unit» only on **assign** (new fields, no old client sends them). On patrol findings it validates the unit code but does not require it, because existing clients (Android, older web) send a quantity without a unit; the phone web form enforces the rule itself.
- The seed quantity is returned once on `AssignSeedDto` (not per item) and the form puts it on the first card.

## Review Focus

1. Decimal comma: a user types «2,5». Expected: accepted as 2.5 (Task 5 `parseQty`).
2. Old finding with a quantity and no unit seeds the form. Expected: quantity filled, unit empty, button locked with `assign.lock.qtyUnit`; clearing the quantity unlocks (Task 6).
3. Work order with no `incidentId`. Expected: «Giao việc xử lý» / «+» are hidden, never a dead link (Task 8).
4. A unit that was later set inactive. Expected: existing work items and journal lines still show its name; it no longer appears in search (Tasks 1–3).
5. Old clients sending no quantity. Expected: assign, finding create/update and list responses behave exactly as before; new fields are null (Tasks 2–3).

---

### Task 1: Unit catalogue (backend)

**Files:**
- Create: `api/shared/RMMS.Service.Persistence/Entities/MeasureUnitEntity.cs`
- Modify: `api/shared/RMMS.Service.Persistence/AppDbContext.cs` (DbSet + config; mirror in `RmmsTenantDbContext.Model.cs` only if that file configures `DamageNameEntity` / `WorkOrderCheckEntity`)
- Create: `api/domains/maintenance/LINM.RMMS.Maintenance.Models/DTOs/MeasureUnitDtos.cs`
- Create: `api/src/RMMS.Service.Api/Domains/Maintenance/Services/QtyUnitRules.cs`, `MeasureUnitQueries.cs`
- Create: `api/src/RMMS.Service.Api/Domains/Maintenance/Controllers/MeasureUnitsController.cs`
- Test: `api/tests/RMMS.Service.Api.Tests/QtyUnitRulesTests.cs`, `MeasureUnitQueriesTests.cs`

**Interfaces — Produces:**
- `MeasureUnitEntity { Guid Id; string Code (≤32, unique); string Name (≤64); int SortOrder; bool IsActive = true; }` → table `rmms_measure_units`. Not a `TenantEntity`, no query filter.
- `AppDbContext.MeasureUnits`
- `MeasureUnitDto { string Code; string Name; }`
- `internal static class QtyUnitRules`
  - `static string? NormalizeCode(string? code)` — trim + lower-invariant; blank → null
  - `static string? Check(decimal? qty, string? unitCode, bool unitRequired)` — returns the message or null
- `internal static class MeasureUnitQueries`
  - `static Task<List<MeasureUnitDto>> SearchAsync(AppDbContext db, string? search, CancellationToken ct)` — active only, `WhereEachWord` on code + name, ordered by `SortOrder` then `Name`
  - `static Task<Dictionary<string, string>> NamesAsync(AppDbContext db, IEnumerable<string?> codes, CancellationToken ct)` — code → name, includes inactive, `StringComparer.OrdinalIgnoreCase`
- `GET api/v1/maintenance/measure-units?search=` → `ApiResponse<List<MeasureUnitDto>>`; same attributes / auth as `DamageNamesController.Search`.

- [ ] **Step 1: Write the failing tests**

```csharp
// QtyUnitRulesTests
[Theory]
[InlineData(null, null, true, null)]
[InlineData(null, "m2", true, null)]
[InlineData("0", "m", true, null)]
[InlineData("2.125", "cai", true, null)]
[InlineData("-1", "m", true, "Khối lượng không được âm.")]
[InlineData("2.1234", "m", true, "Khối lượng tối đa 3 chữ số thập phân.")]
[InlineData("2", null, true, "Chọn đơn vị tính cho khối lượng.")]
[InlineData("2", " ", true, "Chọn đơn vị tính cho khối lượng.")]
[InlineData("2", null, false, null)]
public void Check_returns_expected_message(string? qty, string? unit, bool required, string? expected)
    => Assert.Equal(expected, QtyUnitRules.Check(
        qty is null ? null : decimal.Parse(qty, CultureInfo.InvariantCulture), unit, required));

[Theory]
[InlineData(" M2 ", "m2")]
[InlineData("", null)]
[InlineData(null, null)]
public void NormalizeCode_trims_and_lowers(string? input, string? expected)
    => Assert.Equal(expected, QtyUnitRules.NormalizeCode(input));
```

`MeasureUnitQueriesTests` (InMemory `AppDbContext`, built the same way as `WorkOrderListByIncidentTests`), seed `m2`/m²/sort 2/active, `cai`/cái/sort 5/active, `tan`/tấn/sort 9/inactive:
- `Search_returns_active_units_in_sort_order` → codes `["m2","cai"]`
- `Search_matches_code_or_name_without_accents` → search `"cai"` → `["cai"]`; search `"m"` contains `"m2"`
- `Names_include_inactive_and_ignore_case` → `NamesAsync(db, ["TAN", "m2", null])` → `{ tan: "tấn", m2: "m²" }`

- [ ] **Step 2: Run** `dotnet test api/tests/RMMS.Service.Api.Tests/RMMS.Service.Api.Tests.csproj --filter "FullyQualifiedName~QtyUnitRules|FullyQualifiedName~MeasureUnitQueries"` — expected: compile error (types missing).
- [ ] **Step 3: Implement** the entity, DbSet/config (`HasIndex(Code).IsUnique()`), DTO, `QtyUnitRules`, `MeasureUnitQueries`, controller. Decimal scale: `(decimal.GetBits(qty)[3] >> 16) & 0xFF > 3` after `decimal` normalisation is wrong for `2.1000` — compare `qty != Math.Round(qty, 3)` instead.
- [ ] **Step 4: Run** the same filter — expected: all pass. Then `dotnet build api/src/RMMS.Service.Api` — 0 errors.

### Task 2: Quantity + unit on work order items (backend)

**Files:**
- Modify: `api/shared/RMMS.Service.Persistence/Entities/WorkOrderCheckEntity.cs`
- Modify: `api/domains/maintenance/LINM.RMMS.Maintenance.Models/DTOs/WorkOrderAssignDtos.cs`
- Modify: `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderService.cs` (`AssignAsync` region ~lines 340–450, `ValidateAssign`, `ToCheckDto`, `LoadChecksAsync`)
- Test: `api/tests/RMMS.Service.Api.Tests/WorkOrderAssignTests.cs` (add tests; reuse its existing harness)

**Interfaces:**
- Consumes: `QtyUnitRules.Check/NormalizeCode`, `MeasureUnitQueries.NamesAsync`, `AppDbContext.MeasureUnits` (Task 1)
- Produces:
  - `WorkOrderCheckEntity.Qty` (`decimal?`, `[Column(TypeName = "numeric(18,3)")]`), `WorkOrderCheckEntity.UnitCode` (`string?`, `[MaxLength(32)]`)
  - `AssignCheckItem.Qty` (`decimal?`), `AssignCheckItem.UnitCode` (`string?`)
  - `WorkOrderCheckDto.Qty` (`decimal?`), `.UnitCode` (`string?`), `.UnitName` (`string?`; falls back to the code when the catalogue has no row)

Behaviour: `ValidateAssign` calls `QtyUnitRules.Check(line.Qty, line.UnitCode, unitRequired: true)` per line and throws `ArgumentException` with the message. In `AssignAsync`, before building entities, load names for all distinct normalised codes; a code with a quantity that is not in the catalogue **or is inactive** → `ArgumentException("Đơn vị tính không hợp lệ.")`. A line with no quantity stores `Qty = null, UnitCode = null` even if a unit was sent. Every place that returns `WorkOrderCheckDto` (assign result, `GetById`/`LoadChecksAsync`) fills `UnitName`.

- [ ] **Step 1: Add failing tests** to `WorkOrderAssignTests` (seed `MeasureUnits` with `cai`/cái active and `tan`/tấn inactive in the test db):
  - `Assign_stores_qty_and_unit_on_each_check` — joint, two checks: `(2.5, " CAI ")` and `(null, null)` → entities `(2.5, "cai")`, `(null, null)`; result DTO first check `Qty == 2.5m`, `UnitCode == "cai"`, `UnitName == "cái"`.
  - `Assign_without_qty_drops_the_unit` — `(null, "cai")` → stored `(null, null)`.
  - `Assign_qty_without_unit_is_rejected` — `ArgumentException` «Chọn đơn vị tính cho khối lượng.»; no work order saved.
  - `Assign_unknown_or_inactive_unit_is_rejected` — `"xyz"` and `"tan"` → «Đơn vị tính không hợp lệ.»
  - `Assign_negative_qty_is_rejected` — «Khối lượng không được âm.»
  - `GetById_returns_qty_and_unit_name` — after assign, `GetByIdAsync` → `Checks[0].UnitName == "cái"`.
  - `Assign_split_keeps_qty_per_order` — split, two orders with `(1, "cai")` and `(3, "cai")` → each order's single check keeps its own quantity.
- [ ] **Step 2: Run** `dotnet test … --filter "FullyQualifiedName~WorkOrderAssignTests"` — expected: new tests fail to compile / fail.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** the filter — all pass (old tests included).

### Task 3: Unit on patrol findings, sổ report and assign seed (backend)

**Files:**
- Modify: `api/shared/RMMS.Service.Persistence/Entities/PatrolFindingEntity.cs`
- Modify: `api/domains/patrol/LINM.RMMS.Patrol.Models/DTOs/PatrolFindingDtos.cs` (every class that has `QtyEstimate`: lines ~22, ~84, ~136, and the open-finding list DTO if it has one)
- Modify: `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolFindingService.cs` (~408 create, ~493 journal update, ~740 map, plus any other write of `QtyEstimate`)
- Modify: `api/src/RMMS.Service.Api/Domains/Report/Services/ReportService.PatrolLive.cs` (~224)
- Modify: `api/domains/maintenance/LINM.RMMS.Maintenance.Models/DTOs/WorkOrderAssignDtos.cs` (`AssignSeedDto`)
- Modify: `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderAssignService.cs` (`GetSeedAsync`)
- Test: `api/tests/RMMS.Service.Api.Tests/AssignSeedQtyTests.cs` (new), `PatrolFindingQtyUnitTests.cs` (new)

**Interfaces:**
- Consumes: Task 1.
- Produces:
  - `PatrolFindingEntity.QtyUnitCode` (`string?`, `[MaxLength(32)]`)
  - Request DTOs with `QtyEstimate` gain `string? QtyUnitCode`; response DTOs gain `string? QtyUnitCode` + `string? QtyUnitName`
  - `internal static string QtyUnitRules.Text(decimal? qty, string? unitName)` → `""` when qty null; else invariant number without trailing zeros (`2`, `2.5`) + `" " + unitName` when the name is not blank
  - `AssignSeedDto.Qty` (`decimal?`), `.QtyUnitCode` (`string?`), `.QtyUnitName` (`string?`)

Behaviour: on create / journal update, `QtyUnitRules.Check(qty, unit, unitRequired: false)`; a non-blank unit code that is not in the catalogue → `ArgumentException("Đơn vị tính không hợp lệ.")` (inactive is accepted on update so an old line can be re-saved); quantity null → unit stored null. Sổ report `EstimatedQty` = `QtyUnitRules.Text(qty, name)`. Seed: among active findings with `IncidentId == id` and `QtyEstimate != null`, take the newest by the entity's creation timestamp; none → the three seed fields stay null.

- [ ] **Step 1: Failing tests**
  - `QtyUnitRulesTests`: `Text(null, "cái") == ""`, `Text(2.000m, "cái") == "2 cái"`, `Text(2.50m, null) == "2.5"`, `Text(0m, "m²") == "0 m²"`.
  - `AssignSeedQtyTests` (InMemory; `WorkOrderAssignService` with a stub `IPatrolDataScope` as in `WorkOrderAssignLookupTests`): `Seed_has_no_qty_when_incident_has_no_finding`; `Seed_takes_newest_finding_with_qty` (older `(5, m2)`, newer `(2, cai)`, newest without qty → `Qty == 2`, `QtyUnitCode == "cai"`, `QtyUnitName == "cái"`); `Seed_keeps_qty_when_finding_has_no_unit` (`Qty == 7`, code and name null).
  - `PatrolFindingQtyUnitTests` (use the harness of `PatrolFindingOpenListTests`): `Journal_update_saves_unit_code` (`" M2 "` → `"m2"`, response `QtyUnitName == "m²"`); `Journal_update_qty_without_unit_is_allowed`; `Journal_update_unknown_unit_is_rejected`; `Journal_update_clearing_qty_clears_unit`.
- [ ] **Step 2: Run** the three test classes — fail.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** — pass; then the whole project `dotnet test api/tests/RMMS.Service.Api.Tests/RMMS.Service.Api.Tests.csproj` — all pass.

### Task 4: Migrations (backend)

**Files:**
- Create (generated): `api/shared/RMMS.Service.Migrations/Migrations/*_Schema_MeasureUnitsAndQty.cs` + `.Designer.cs`; modified `AppDbContextModelSnapshot.cs`
- Create (generated then hand-filled): `*_Seed_MeasureUnits.cs` + `.Designer.cs`

- [ ] **Step 1:** Find the exact command (project / startup-project flags) from the newest `Schema_*` migration's history or `local-script/`, then run `dotnet ef migrations add Schema_MeasureUnitsAndQty …`. Expected `Up`: `CreateTable rmms_measure_units` + unique index on `Code`; `AddColumn Qty numeric(18,3) null` and `UnitCode varchar(32) null` on `rmms_work_order_checks`; `AddColumn QtyUnitCode varchar(32) null` on `rmms_patrol_findings`. **Nothing else** — if the diff contains other tables/columns, stop and report (someone else's pending model change).
- [ ] **Step 2:** `dotnet ef migrations add Seed_MeasureUnits …` (empty), then fill `Up` with one idempotent `INSERT … SELECT … WHERE NOT EXISTS (SELECT 1 FROM "rmms_measure_units" WHERE "Code" = '…')` per unit, in the style of `20260930164746_Seed_JobTitleQlHatNghiemThu.cs`, fixed Guids `20000000-0000-4000-8000-00000000000{1..8}`, values from Global Constraints. `Down` deletes those 8 codes.
- [ ] **Step 3:** `dotnet build api/src/RMMS.Service.Api` — 0 errors; `dotnet ef migrations list …` shows both as pending. Do **not** apply.

### Task 5: Unit lookup + quantity rules (frontend services)

**Files:**
- Create: `src/services/measureUnit/endpoint.ts`, `src/services/measureUnit/lookup.ts`
- Create: `src/shared/qty/qtyRules.ts`, `src/shared/qty/qtyRules.test.ts`
- Modify: `src/services/patrol/types.ts` (`AssignCheckItem`, `AssignSeed`, finding DTO / request types that have `qtyEstimate`)
- Modify: the mapper(s) that build those types from raw JSON, if they whitelist fields (check `services/patrol/endpoint.ts`, `services/maintenance/*`)

**Interfaces — Produces:**
- `type MeasureUnit = { code: string; name: string }`
- `measureUnitEndpoint.search(search: string): Promise<MeasureUnit[]>` → `GET /maintenance/measure-units?search=` (same client binding as `services/damageName/endpoint.ts`)
- `MEASURE_UNIT_LOOKUP_CONFIG: SearchInputConfig<MeasureUnit>` — key = `code`, display = `name`, shaped like `ASSIGN_DEPARTMENT_LOOKUP_CONFIG` (portal dropdown, name-only row)
- `parseQty(text: string): number | null | 'invalid'` — blank → null; accepts `.` or `,` as decimal mark; negative, non-numeric or more than 3 decimals → `'invalid'`
- `qtyText(qty: number | null | undefined, unitName?: string | null): string` — `''` when no qty; else number with `,` decimal mark and no trailing zeros + `' ' + unitName` when present
- Types: `AssignCheckItem` + `qty?: number | null; unitCode?: string | null; unitName?: string | null` · `AssignSeed` + `qty?: number | null; qtyUnitCode?: string | null; qtyUnitName?: string | null` · finding types + `qtyUnitCode?`, `qtyUnitName?`

- [ ] **Step 1: Failing test** `qtyRules.test.ts`:

```ts
assert.equal(parseQty(''), null);
assert.equal(parseQty('  '), null);
assert.equal(parseQty('2'), 2);
assert.equal(parseQty('2,5'), 2.5);
assert.equal(parseQty('2.125'), 2.125);
assert.equal(parseQty('0'), 0);
assert.equal(parseQty('-1'), 'invalid');
assert.equal(parseQty('2.1234'), 'invalid');
assert.equal(parseQty('abc'), 'invalid');
assert.equal(parseQty('1.2.3'), 'invalid');
assert.equal(qtyText(null, 'cái'), '');
assert.equal(qtyText(2, 'cái'), '2 cái');
assert.equal(qtyText(2.5, 'm²'), '2,5 m²');
assert.equal(qtyText(7, null), '7');
```

- [ ] **Step 2: Run** `node --test src/shared/qty/qtyRules.test.ts` — fails (module missing).
- [ ] **Step 3: Implement** rules, endpoint, lookup config, types, mappers.
- [ ] **Step 4: Run** the test — pass; `yarn typecheck` — 0 errors.

### Task 6: Quantity + unit in the assign form (frontend)

**Files:**
- Modify: `src/pages/WebRmmsWork/assignForm.ts`, `assignForm.test.ts`
- Modify: `src/pages/WebRmmsWork/AssignItemCard.tsx`, `AssignFormPage.tsx`
- Modify: `src/pages/WebRmmsWork/lookupStatic.ts`, `styles.module.css`

**Interfaces:**
- Consumes: Task 5.
- Produces (in `assignForm.ts`):
  - `Card` + `qty: string; unitCode: string; unitName: string; qtySeeded: boolean`
  - `cardsFromSeed(items: AssignSeedItem[], seedQty?: { qty: number | null; unitCode: string | null; unitName: string | null }): Card[]` — first card gets the seed quantity (text via `qtyText(qty)` without unit), unit, and `qtySeeded: true`; other cards empty
  - `lockReasonKey` — after the existing item/case checks and before the person checks: any card with `parseQty(qty) === 'invalid'` → `{ key: 'assign.lock.qty', arg }`; any card with a numeric qty and blank `unitCode` → `{ key: 'assign.lock.qtyUnit' }`
  - `checkOf` — adds `qty` (number or null) and `unitCode` (null when qty is null)

UI (`AssignItemCard`, prototype frame A): after the «Trường hợp» block and before `assign.allowed`, a two-column grid (new class `.assignQtyPair`: `display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px`) with
`div.field[data-field="assign.qty"] › label + input.input[inputMode="decimal"]` and
`div.field[data-field="assign.qtyUnit"][data-control="SearchInput"] › label + SearchInput(MEASURE_UNIT_LOOKUP_CONFIG, value=unitCode, primaryDisplay=unitName, showSecondaryInput=false, placeholder=assign.qtyUnitPh, onClear)`.
Below the grid, when `card.qtySeeded`: `p.hint[data-field="assign.qty.seed"]`. New props on `AssignItemCard`: `onQty(text: string)`, `onUnit(unit: MeasureUnit | null)`; both set `qtySeeded: false` in the page's `patchCard`. `AssignFormPage` passes the seed quantity from `getAssignSeed` into `cardsFromSeed`.

- [ ] **Step 1: Failing tests** in `assignForm.test.ts` (use the file's existing state builders):
  - `cardsFromSeed puts the seed quantity on the first card only` — two items + `{ qty: 2, unitCode: 'cai', unitName: 'cái' }` → card 0 `qty '2'`, `unitCode 'cai'`, `qtySeeded true`; card 1 `qty ''`, `qtySeeded false`
  - `cardsFromSeed with no items still seeds the empty card`
  - `lockReasonKey: invalid quantity locks with assign.lock.qty` (`qty: '-1'`)
  - `lockReasonKey: quantity without unit locks with assign.lock.qtyUnit`
  - `lockReasonKey: empty quantity never locks, even with a unit`
  - `buildAssignBody sends qty and unitCode per check` — joint: `[{ qty: 2.5, unitCode: 'm2' }, { qty: null, unitCode: null }]` for cards `('2,5','m2')` and `('', 'cai')`
  - `buildAssignBody split mode keeps each card's quantity`
- [ ] **Step 2: Run** `node --test src/pages/WebRmmsWork/assignForm.test.ts` — new tests fail.
- [ ] **Step 3: Implement** logic, UI, lookup keys, CSS.
- [ ] **Step 4: Run** the test — all pass; `yarn typecheck` — 0 errors.

### Task 7: «Hạng mục cần làm» on work detail (frontend)

**Files:**
- Modify: `src/pages/WebRmmsWork/workDetailView.ts`, `workDetailView.test.ts`
- Modify: `src/pages/WebRmmsWork/WorkDetailPage.tsx`, `lookupStatic.ts`, `styles.module.css` (only if no existing class fits)

**Interfaces:**
- Consumes: `qtyText` (Task 5); `row.checks` with `qty` / `unitName` (Tasks 2, 5).
- Produces: `checkRows(checks: AssignCheckItem[] | undefined): { key: string; name: string; sub: string; qty: string }[]` — `name` = `damageName`; `sub` = `checkLabel` when it differs from `damageName` (case-insensitive), else `''`; `qty` = `qtyText(qty, unitName ?? unitCode)` or `'—'`.

UI: between the summary card and «Thông tin vấn đề», only when `checkRows` is non-empty: `div.sectionLabel` (`work.detail.checks`) + `div.summaryCard[data-field="detail.checks"]`, one row per item using `.assignAllowed` layout (name + `.hint` sub on the left, `strong` quantity on the right), rows separated by `--rmms-wk-divider`.

- [ ] **Step 1: Failing tests**: `checkRows(undefined)` → `[]`; one check `{ damageName: 'Cắt cỏ', checkLabel: 'Cắt cỏ: bình thường', qty: 2, unitName: 'cái' }` → `{ name: 'Cắt cỏ', sub: 'Cắt cỏ: bình thường', qty: '2 cái' }`; same label and name → `sub ''`; no qty → `qty '—'`; qty with unit code but no name → uses the code.
- [ ] **Step 2: Run** `node --test src/pages/WebRmmsWork/workDetailView.test.ts` — fail.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** — pass; `yarn typecheck` — 0 errors.

### Task 8: One assign path; hide «Ước lượng» (frontend)

**Files:**
- Modify: `src/pages/WebRmmsWork/WorkDetailPage.tsx` (~297–307), `WorkListPage.tsx` (~506–523), `workDetailView.ts` + test (if `detailActions` decides `assign`)
- Modify: `src/pages/WebRmmsIncident/IncidentDetailPage.tsx` (~475–482)

Behaviour: both `action.estimate` buttons navigate to `paths.assignFromIncident(incidentId)` and render only when `incidentId` is non-empty (in addition to today's conditions). `IncidentDetailPage`: remove the `peer.estimate` button; keep the `?peer=estimate` redirect effect and `paths.estimateStd`. Lookup keys stay.

- [ ] **Step 1: Failing test** — if `detailActions` takes the row: `detailActions` for an open work order **without** `incidentId` → `assign === false`; **with** → unchanged. If the decision lives only in JSX, add a pure `canAssignFrom(incidentId: string | undefined): boolean` to `workDetailView.ts`, test it (`''`, `'  '`, `undefined` → false; `'abc'` → true) and use it in both pages.
- [ ] **Step 2: Run** `node --test src/pages/WebRmmsWork/workDetailView.test.ts` — fail.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** — pass; `yarn typecheck`; `npx eslint` on the four touched files — 0 errors, no new warnings (an import left unused by the removed button is a new warning: remove it).

### Task 9: Unit on the journal line and wherever the estimate shows (frontend)

**Files:**
- Modify: `src/pages/WebRmmsMobileA/InspectJournalLinePage.tsx` (~57, ~85, ~108–137, ~191–194), `lookupStatic.ts`
- Modify: `src/pages/WebRmmsMobileA/inspectLogLine.ts` (~39) and its test if one exists
- Modify: `src/pages/WebRmmsMobileA/InspectBookPage.tsx` (~274) only if it formats the number itself
- Modify: `src/pages/WebRmmsQuanLy/InspectRequestPage.tsx` (~145–149)

Behaviour: journal line — wrap «Khối lượng ước tính» and the new «Đơn vị tính» `SearchInput` (`data-field="jl.qtyUnit"`, `MEASURE_UNIT_LOOKUP_CONFIG`) in the existing `.kmPair`; load `qtyUnitCode` / `qtyUnitName`; on save use `parseQty`: `'invalid'` → do not save; numeric with no unit → do not save and show the existing field-error style with `assign.lock.qtyUnit`'s text under the pair (add the same label under key `inspect.book.col.qtyUnitNeed` «Chọn đơn vị tính cho khối lượng.»); send `qtyUnitCode` (null when qty is null). `inspectLogLine.estimatedQty` = `qtyText(line.qtyEstimate, line.qtyUnitName)`. `InspectRequestPage` shows `qtyText(row.qtyEstimate, row.qtyUnitName)`; its «đã làm» input is untouched.

- [ ] **Step 1: Failing test** for `inspectLogLine` (create `inspectLogLine.test.ts` if absent): line `{ qtyEstimate: 2, qtyUnitName: 'cái' }` → `estimatedQty === '2 cái'`; `{ qtyEstimate: null }` → `''`; `{ qtyEstimate: 3 }` → `'3'`.
- [ ] **Step 2: Run** `node --test src/pages/WebRmmsMobileA/inspectLogLine.test.ts` — fail.
- [ ] **Step 3: Implement.**
- [ ] **Step 4: Run** — pass; `yarn typecheck` — 0 errors.

### Task 10: Docs and full verification

**Files (docs repo `d:\AI-QLBD\Linm.RMMS.Data`):**
- Modify: `docs/context/features/incident-detail.md` — row «Primary | Giao việc xử lý» → form giao việc (`/cong-viec?incidentId=&mode=assign`); API row `assign`: no longer «nav estimate»; sibling row `estimate`: «không còn lối vào từ chi tiết».
- Modify: `docs/context/features/web-rmms-estimate.md` — one note under §1: since 17/12/2026 no entry button on phone web; screen and API kept.
- Modify: `docs/context/features/incident-create.md` line ~36 / ~74 — «Giao việc xử lý» → form giao việc.
- Modify: `specs/web-rmms-work/ui/design.md` + one file under `specs/web-rmms-work/implement/` — one paragraph each pointing to the spec and this plan.
- Modify: `docs/plan/web-rmms-mobile/IMPLEMENT-SCREENS.md:311` — «text + đơn vị» → «số + đơn vị tính (danh mục)».

- [ ] **Step 1:** Edit the docs above. Do not regenerate harness cards; add nothing to them.
- [ ] **Step 2:** Backend: `dotnet build api/src/RMMS.Service.Api` (0 errors) and `dotnet test api/tests/RMMS.Service.Api.Tests/RMMS.Service.Api.Tests.csproj` (all pass).
- [ ] **Step 3:** Frontend: `yarn typecheck` (0) · `node --test src/shared/qty/*.test.ts src/pages/WebRmmsWork/*.test.ts src/pages/WebRmmsMobileA/*.test.ts src/router/appBack.test.ts src/pages/WebRmmsIncident/*.test.ts` (0 fail) · `yarn lint` (0 errors; warning count not above 126) · `yarn build` (compiles).
- [ ] **Step 4:** Grep check: `peerEstimate(` has no caller left in `WebRmmsWork/*.tsx`; `/uoc-luong` route and `WebRmmsEstimate` still registered in the router.
- [ ] **Step 5:** Compare frame A, «Sửa dòng», «Chi tiết công việc» of the prototype with the code against the Spec rows; list every difference with its reason, or state 0.
