# Nghiệm thu — Phần 1: Phiếu hiện trường (BDTX + Công việc + tồn tại + ký số) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Phone `/m/nghiem-thu` lists phiếu by month, creates BDTX or Công việc phiếu via a split button, scores criteria, signs with the registered digital signature (mã ký), and tracks tồn tại to confirmed fix.

**Architecture:** Extend the existing Patrol `nghiem-thu` API (no route or field removed). Pure decision logic goes in static `*Rules` classes with xUnit tests (house pattern, e.g. `WorkOrderActionRules`); services stay thin over EF. Digital signing reuses the registered signature + PIN of `PatrolSignBookService` through a small shared verifier. FE rebuilds the list and splits the 1005-line form into step components; the sign block is extracted from `SuperviseSignSheet` and shared.

**Tech Stack:** .NET 8 / EF Core (PostgreSQL) / xUnit · React 18 + TypeScript MFE (webpack) / `node --test` with `--experimental-strip-types` · Mobile.Bff catch-all proxy (no BFF change).

**Spec:** `D:/AI-QLBD/Linm.RMMS.Data/docs/superpowers/specs/2026-12-01-nghiem-thu-design.md` (§5.1, 5.2, 5.4, 5.5 phiếu rows, 5.6 list/phiếu rows, 5.7, 5.8). UX: `docs/plan/nghiem-thu/ux-design.md`. Prototype: https://claude.ai/artifact/1XAwCRPZuYpkU5XTHGE5s3 (v17) frames ListA, F1–F5, FCV.
**Part 2 (kỳ tháng):** `2026-12-01-nghiem-thu-ky.md` — starts after this plan ships.

**Repos:** BE `D:/AI-QLBD/Linm.RMMS.WebService` (branch `dev`, has owner's uncommitted work) · FE `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` (branch `dev`) · Docs `D:/AI-QLBD/Linm.RMMS.Data`.

## Global Constraints

- Routes `api/v1/patrol/nghiem-thu...`; never `ERP.*`. Existing endpoints and fields keep their meaning (CONVERT-KEEP).
- New entities inherit `TenantEntity`; DateTime stored UTC; codes via `IIdCodeService.GenerateAsync()`.
- Schema change → `dotnet ef migrations add Schema_*` (`.cs` + `.Designer.cs` pair); seed is a separate `Seed_*` migration. Never hand-edit a migration or the snapshot. Follow `/database-migration`.
- Entity model blocks go in **both** `AppDbContext.cs` and `RmmsTenantDbContext.Model.cs`.
- FE labels via `lookupStatic.ts` + `t(key, fallback)`; never hardcode Vietnamese in JSX (Top 16 #9). Datetime inputs via `utcToLocalInputValue()` / `localInputToISOWithOffset()`. `useEffect` + `setTimeout(fn,0)` + `clearTimeout`.
- Phone buttons follow `/review-actions-button`: DOCK · TOKEN · PAIR · HOST · DANGER · SPLIT (**GAP-ACT-SPLIT-01**).
- Month = `InspectedAt` in Vietnam time (UTC+7). Defect `DueAt` = signing time + 5 days.
- Photos: camera only (`image_layout = tile`), location `icon`. Acceptance photo must differ from the work order's photos.
- Không commit trừ khi owner yêu cầu; commit chỉ file của task (WORKSPACE-SPLIT-02). No `docker` rebuild except after migration.

## Review Focus

1. **Signed phiếu edited by a stale client** — `PUT` on a phiếu with `SignedAt != null` must be refused (422), not silently overwrite signed content. Test in Task 4.
2. **Content changed between preview and sign** (another device edited scores) — sign must fail with «Dữ liệu đã đổi, xem lại trước khi ký», not sign the new content. Test in Task 5.
3. **Second Công việc phiếu for the same work order** (two inspectors, or retry after network error) — second create returns 422. Test in Task 4.
4. **Confirm-fix without an after photo, or twice** — 422 both times; `ConfirmedAt` unchanged on the second call. Test in Task 6.
5. **Month boundary** — a phiếu inspected 2026-11-30T18:30Z (= 01:30 on 01/12 VN) belongs to 12/2026, not 11/2026. Test in Task 1.

---

## File Structure

**BE (`api/`)**

| File | Responsibility |
|------|----------------|
| `src/RMMS.Service.Api/Domains/Patrol/Services/NghiemThuRules.cs` (create) | Pure rules: month range, kind, defect due/status, result suggestion, photo-distinct check, sign payload canonical form |
| `shared/RMMS.Service.Persistence/Entities/NghiemThuEntity.cs` (modify) | + `Kind`, `WorkOrderId`, `SignPayloadJson`, `SignPayloadHash`, `Defects` |
| `shared/RMMS.Service.Persistence/Entities/NghiemThuScoreEntity.cs` (modify) | + `MediaIdsJson` (tồn tại photos per failed criterion) |
| `shared/RMMS.Service.Persistence/Entities/NghiemThuDefectEntity.cs` (create) | Tồn tại row |
| `shared/RMMS.Service.Persistence/Entities/NghiemThuWorkTypeMapEntity.cs` (create) | `WorkType → mau-xx` |
| `src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSignatureVerifier.cs` (create) | Shared: load caller's active signature, check PIN |
| `src/RMMS.Service.Api/Domains/Patrol/Services/NghiemThuSignService.cs` (create) | Preview + sign phiếu |
| `src/RMMS.Service.Api/Domains/Patrol/Services/NghiemThuDefectService.cs` (create) | After-media + confirm-fix |
| `src/RMMS.Service.Api/Domains/Patrol/Services/NghiemThuService.cs` (modify) | Kind/WO validation, signed lock, month/kind filter, summary, eligible WOs, init-data map |
| `src/RMMS.Service.Api/Domains/Patrol/Controllers/NghiemThuController.cs` (modify) | New routes |
| `domains/patrol/LINM.RMMS.Patrol.Models/DTOs/NghiemThuDtos.cs` (modify) | New DTO fields / requests |
| `src/RMMS.Service.Api/Domains/Integration/RmmsMobileRoleCatalog.cs` (modify) | `AcceptanceConfirmFix` |
| `tests/RMMS.Service.Api.Tests/NghiemThuRulesTests.cs`, `PatrolSignatureCheckTests.cs` (create) | xUnit |

**FE (`src/`)**

| File | Responsibility |
|------|----------------|
| `services/patrol/types.ts`, `services/patrol/endpoint.ts` (modify) | DTO types + API calls |
| `services/auth/rmmsMobilePerm.ts` (modify) | `acceptanceConfirmFix` |
| `pages/WebRmmsNghiemThu/nghiemThuRules.ts` + `.test.ts` (create) | Month label/range, last kind storage key, defect chip, step gates |
| `shared/sign/DigitalSignBlock.tsx` (create) | Reviewed checkbox + mã ký + registered signature (from `SuperviseSignSheet`) |
| `pages/WebRmmsNghiemThu/NghiemThuListPage.tsx` (rewrite) | ListA |
| `pages/WebRmmsNghiemThu/CreateSplitButton.tsx` (create) | Split button + bottom sheet |
| `pages/WebRmmsNghiemThu/form/*.tsx` (create) | `StepInfo` (F1/F2), `StepWorkOrder` (FCV), `StepCriteria` (F3), `StepSign` (F4), `SignedView` (F5) |
| `pages/WebRmmsNghiemThu/NghiemThuFormPage.tsx` (modify) | Step host only |
| `pages/WebRmmsNghiemThu/lookupStatic.ts` (modify) | New labels |

---

### Task 1: `NghiemThuRules` (pure)

**Files:**
- Create: `api/src/RMMS.Service.Api/Domains/Patrol/Services/NghiemThuRules.cs`
- Test: `api/tests/RMMS.Service.Api.Tests/NghiemThuRulesTests.cs`

**Interfaces — Produces:**
- `public static class NghiemThuRules`
  - `const string KindBdtx = "bdtx"; const string KindCongViec = "cong_viec";`
  - `static string NormalizeKind(string? kind)` → `bdtx` when null/blank; throws `ArgumentException("Loại phiếu phải là bdtx hoặc cong_viec.")` otherwise-invalid.
  - `static (DateTime FromUtc, DateTime ToUtc) MonthRangeUtc(string yyyyMm)` — VN month `[from, to)` in UTC; throws `ArgumentException` on bad format.
  - `static DateTime DefectDueAt(DateTime signedAtUtc)` = `signedAtUtc.AddDays(5)`.
  - `static string DefectStatus(DateTime? confirmedAt, DateTime dueAt, DateTime nowUtc)` → `"fixed" | "overdue" | "open"`.
  - `static string SuggestResult(IEnumerable<string> verdicts)` → `"fail"` if any `fail`, else `"pass"`.
  - `static void RequireDistinctPhotos(IEnumerable<string> acceptMediaIds, IEnumerable<string> workOrderMediaIds)` — throws `ArgumentException("Ảnh nghiệm thu phải chụp mới, không dùng ảnh của phiếu giao việc.")` on any case-insensitive overlap, and `ArgumentException("Cần ít nhất 1 ảnh nghiệm thu chụp tại chỗ.")` when accept list empty.
  - `static string CanonicalPayload(NghiemThuSignSnapshot s)` — deterministic JSON (camelCase, scores ordered by `SortOrder` then `CriterionCode`, media sorted) used for hash.
  - `public sealed record NghiemThuSignSnapshot(string Code, string Kind, string TemplateType, string Route, decimal? KmFrom, decimal? KmTo, DateTime InspectedAt, DateTime? WorkStartedAt, DateTime? WorkEndedAt, string FieldInfo, string? ResultCode, string? ResultNote, IReadOnlyList<string> MediaIds, IReadOnlyList<(string Code, string Verdict, string? Note, IReadOnlyList<string> MediaIds, int SortOrder)> Scores);`

- [ ] **Step 1: Write failing tests** — `NghiemThuRulesTests`:
  - `MonthRange_is_vietnam_month`: `MonthRangeUtc("2026-12")` == `(2026-11-30T17:00Z, 2026-12-31T17:00Z)`.
  - `Month_boundary_belongs_to_next_month`: `2026-11-30T18:30Z` is inside `MonthRangeUtc("2026-12")` and not inside `"2026-11"`.
  - `MonthRange_rejects_bad_input`: `"2026-13"`, `"12/2026"` throw `ArgumentException`.
  - `Kind_defaults_to_bdtx` (`null`, `""` → `bdtx`); `Kind_rejects_unknown` (`"x"` throws).
  - `Due_is_five_days`: `DefectDueAt(2026-12-01T03:00Z) == 2026-12-06T03:00Z`.
  - `Status_fixed_open_overdue`: confirmed → `fixed`; now < due → `open`; now ≥ due → `overdue`.
  - `Suggest_fail_when_any_fail`: `[pass,fail,n_a]` → `fail`; `[pass,n_a]` → `pass`.
  - `Photos_must_differ`: overlap `["A1"]` vs `["a1"]` throws; empty accept throws; `["B"]` vs `["A"]` ok.
  - `Payload_is_order_independent`: two snapshots with scores/media in different order give the same `CanonicalPayload`; changing one verdict changes it.
- [ ] **Step 2: Run** `dotnet test api/tests/RMMS.Service.Api.Tests --filter NghiemThuRulesTests` → FAIL (type not found).
- [ ] **Step 3: Implement** `NghiemThuRules` in the file above. VN offset fixed `+07:00` (no DST). JSON via `System.Text.Json` camelCase.
- [ ] **Step 4: Run** same filter → PASS.
- [ ] **Step 5: Commit (if owner asks)** — `feat(nghiem-thu): NghiemThuRules`.

---

### Task 2: Schema — kind, work order link, defects, work-type map, sign payload

**Files:**
- Modify: `NghiemThuEntity.cs`, `NghiemThuScoreEntity.cs`, `AppDbContext.cs`, `RmmsTenantDbContext.Model.cs` (both: NghiemThu blocks)
- Create: `NghiemThuDefectEntity.cs`, `NghiemThuWorkTypeMapEntity.cs`
- Generated: `Migrations/{ts}_Schema_NghiemThuCongViec.cs` + `.Designer.cs`, `{ts}_Seed_NghiemThuWorkTypeMap.cs` + `.Designer.cs`, snapshot

**Interfaces — Produces:**

| Entity | Property | Type | Notes |
|---|---|---|---|
| `NghiemThuEntity` | `Kind` | `string` | `MaxLength(16)`, default `'bdtx'` (old rows) |
| | `WorkOrderId` | `Guid?` | index; filtered unique `(CompanyCode, WorkOrderId) WHERE "IsActive" AND "WorkOrderId" IS NOT NULL` |
| | `SignPayloadJson` | `string?` | `text` |
| | `SignPayloadHash` | `string?` | `MaxLength(64)` |
| | `Defects` | `ICollection<NghiemThuDefectEntity>` | |
| `NghiemThuScoreEntity` | `MediaIdsJson` | `string?` | JSON array of file ids |
| `NghiemThuDefectEntity : TenantEntity` | `Id` `Guid`, `NghiemThuId` `Guid` (FK cascade), `CriterionCode` `string(32)`, `Note` `string?(500)`, `BeforeMediaIdsJson` `string`, `AfterMediaIdsJson` `string` default `"[]"`, `DueAt` `DateTime`, `ConfirmedAt` `DateTime?`, `ConfirmedByUserId` `Guid?`, `ConfirmedByName` `string?(200)`, `CreatedAt` `DateTime` | table `rmms_nghiem_thu_defects` |
| `NghiemThuWorkTypeMapEntity : TenantEntity` | `Id` `Guid`, `WorkType` `string(64)`, `TemplateType` `string(16)`, `IsActive` `bool` | unique `(CompanyCode, WorkType)`; table `rmms_nghiem_thu_work_type_maps` |

Table names follow the existing `rmms_nghiem_thu*` convention in the model files.

- [ ] **Step 1:** `dotnet ef migrations has-pending-model-changes` (Migrations project + startup/context per `/database-migration`). Expected «No changes…». If pending → **stop, tell owner** (their uncommitted GIS work may carry model changes).
- [ ] **Step 2:** Add properties/entities and model blocks identically in both DbContext model files; add `DbSet<NghiemThuDefectEntity> NghiemThuDefects`, `DbSet<NghiemThuWorkTypeMapEntity> NghiemThuWorkTypeMaps`.
- [ ] **Step 3:** `dotnet ef migrations add Schema_NghiemThuCongViec`. Verify `Up` has only: 4 `AddColumn` on nghiệm thu, 1 on scores, 2 `CreateTable`, their indexes. Anything else → stop, tell owner.
- [ ] **Step 4: Seed data checkpoint.** Run on local DB `SELECT DISTINCT "WorkType", count(*) FROM <work orders table> GROUP BY 1` (save SQL under `local-script/`). Write the proposed `WorkType → mau-xx` map into the task report and **ask owner to confirm** (spec 5.4: uncertain types stay unmapped → user picks). Then `dotnet ef migrations add Seed_NghiemThuWorkTypeMap` with `InsertData` per confirmed row and tenant `CompanyCode` per existing seed pattern (see `Seed_JobTitleQlHatNghiemThu`).
- [ ] **Step 5:** `dotnet build api/src/RMMS.Service.Api/RMMS.Service.Api.csproj` → 0 errors; run `PersistenceRegistrationTests` → PASS.
- [ ] **Step 6: Commit (if asked)** — entities, both model files, both migration pairs, snapshot (show owner the snapshot diff first).

---

### Task 3: Shared signature verifier (extract from sign-book)

**Files:**
- Create: `api/src/RMMS.Service.Api/Domains/Patrol/Services/PatrolSignatureVerifier.cs`
- Modify: `PatrolSignBookService.cs` (use verifier in `SignAsync`; behavior unchanged), DI registration where `IPatrolSignBookService` is registered
- Test: `api/tests/RMMS.Service.Api.Tests/PatrolSignatureCheckTests.cs`

**Interfaces — Produces:**
- `public static class PatrolSignatureCheck { static string? Error(bool hasSignature, string? pin, int pinLength, Func<string, bool> verify); }` → `null` ok, else `"Chưa đăng ký chữ ký"` / `"Mã ký gồm {n} chữ số"` / `"Mã ký không đúng"` (exact strings already used by sign-book).
- `public interface IPatrolSignatureVerifier { Task<VerifiedSignature> RequireAsync(string? pin, CancellationToken ct); int PinLength { get; } }`
- `public sealed record VerifiedSignature(Guid UserId, string SignerName, string ImageData);` — throws `ArgumentException(error)`.

- [ ] **Step 1: Failing tests** — `Missing_signature`, `Wrong_length` (`"12"`, length 4 → `"Mã ký gồm 4 chữ số"`), `Non_digit`, `Wrong_pin` (verify returns false), `Ok`.
- [ ] **Step 2: Run** `--filter PatrolSignatureCheckTests` → FAIL.
- [ ] **Step 3: Implement** `PatrolSignatureCheck` + `PatrolSignatureVerifier` (uses `IPatrolDataScope.ResolveAsync`, the active `PatrolUserSignatureEntity` lookup and `SignerName` logic moved out of `PatrolSignBookService`). Switch `PatrolSignBookService.SignAsync` to it.
- [ ] **Step 4: Run** `PatrolSignatureCheckTests` + `PatrolSignPinTests` → PASS; build 0 errors.
- [ ] **Step 5: Commit (if asked)** — `refactor(patrol): shared signature verifier`.

---

### Task 4: Phiếu create/update — kind, work order, tồn tại photos, signed lock

**Files:**
- Modify: `NghiemThuDtos.cs`, `NghiemThuService.cs`, `NghiemThuRules.cs` (+ `RequireEditable`), tests `NghiemThuRulesTests.cs`

**Interfaces:**
- Consumes: Task 1 rules, Task 2 entities.
- Produces (DTO):
  - `CreateNghiemThuRequest` / `UpdateNghiemThuRequest`: + `string? Kind`, `Guid? WorkOrderId`.
  - `NghiemThuScoreInput` / `NghiemThuScoreDto`: + `List<string>? MediaIds`.
  - `NghiemThuDto`: + `string Kind`, `Guid? WorkOrderId`, `string? WorkOrderCode`, `List<NghiemThuDefectDto> Defects`.
  - `NghiemThuDefectDto { Guid Id; string CriterionCode; string? CriterionLabel; string? Note; List<string> BeforeMediaIds; List<string> AfterMediaIds; DateTime DueAt; string Status; DateTime? ConfirmedAt; string? ConfirmedByName; }`
  - `NghiemThuRules.RequireEditable(DateTime? signedAt)` throws `ArgumentException("Phiếu đã ký, không sửa được.")`.

Rules in service:
- `Kind = cong_viec` requires `WorkOrderId`; work order must be visible to caller (reuse `WorkOrderService.VisibleFilter` keys or a new `IWorkOrderScopeQuery` wrapper — do not add org columns), status `done`, and have no other active phiếu (`422 «Phiếu giao việc đã có phiếu nghiệm thu.»`). Template from the map when present; when the map has no row, request `TemplateType` is required.
- `RequireDistinctPhotos(request.MediaIds, WorkOrderPhotos.Where(WorkOrderId).Select(MediaId))` for `cong_viec`.
- `Kind = bdtx` must have `WorkOrderId == null`.
- `UpdateAsync` and `SoftDeleteAsync` call `RequireEditable(entity.SignedAt)` first.
- CONVERT-KEEP: the old hand-signature path (`PUT` with `Signature` + `status=done`) keeps working unchanged for old app builds; the new FE never sends it. Removing it is a separate commit after owner confirms (`convert_cleanup`).

- [ ] **Step 1: Failing tests** (rules level): `Signed_phieu_is_locked`, `Unsigned_is_editable`.
- [ ] **Step 2: Run** → FAIL. **Step 3:** implement rule + service changes + DTO mapping (defects mapped with `DefectStatus(..., DateTime.UtcNow)`).
- [ ] **Step 4:** tests PASS; build 0 errors. Manual (Swagger, local API): create `cong_viec` for a `done` WO → 200; same WO again → 422; WO `awaiting_review` → 422; reuse a WO photo id → 422; `PUT` a signed phiếu → 422.
- [ ] **Step 5: Commit (if asked).**

---

### Task 5: Ký số phiếu — preview + sign

**Files:**
- Create: `NghiemThuSignService.cs` (+ `INghiemThuSignService`)
- Modify: `NghiemThuController.cs`, `NghiemThuDtos.cs`, DI registration

**Interfaces:**
- Consumes: `IPatrolSignatureVerifier` (Task 3), `NghiemThuRules.CanonicalPayload/DefectDueAt/SuggestResult` (Task 1), `INghiemThuSignatureProtector` (existing, encrypts stored image).
- Produces:
  - `GET api/v1/patrol/nghiem-thu/{id}/sign/preview` → `NghiemThuSignPreviewDto { string PayloadHash; int PinLength; bool HasSignature; string? SuggestedResult; }` — `[RequirePermission(AcceptanceWrite)]`.
  - `POST api/v1/patrol/nghiem-thu/{id}/sign` body `NghiemThuSignRequest { string Pin; bool Reviewed; string PayloadHash; }` → `NghiemThuDto`.
- Sign rules (in order, all 422 with message): `!Reviewed` → «Xác nhận đã rà soát toàn bộ dữ liệu»; already signed → «Phiếu đã ký»; `ResultCode` null → «Chọn kết quả trước khi ký»; any criterion of the template unscored → «Chấm đủ tiêu chí trước khi ký»; verifier errors; hash mismatch → «Dữ liệu đã đổi, xem lại trước khi ký».
- On success (one `SaveChanges`): `Status = done`, `Signature = Protect(sig.ImageData)`, `SignedByName`, `SignedAt = now`, `SignPayloadJson`, `SignPayloadHash = Sha256(json)`, and one `NghiemThuDefectEntity` per score with `Verdict = fail` (`BeforeMediaIdsJson` = score `MediaIdsJson`, `Note`, `DueAt = DefectDueAt(now)`).

- [ ] **Step 1: Failing test** in `NghiemThuRulesTests`: `Sign_gate_messages` — add `static string? NghiemThuRules.SignGate(bool reviewed, bool signed, string? resultCode, IReadOnlyCollection<string> templateCriteria, IReadOnlyCollection<string> scored)` and assert each message above in order; `Hash_mismatch` covered by Task 1 payload test.
- [ ] **Step 2: Run** → FAIL. **Step 3:** implement `SignGate`, service, controller.
- [ ] **Step 4:** tests PASS; build. Manual: preview → sign with right PIN → `status done`, defects created for each fail; edit a score on another tab between preview and sign → 422 «Dữ liệu đã đổi…».
- [ ] **Step 5: Commit (if asked).**

---

### Task 6: Tồn tại — after photos + confirm fix (permission)

**Files:**
- Create: `NghiemThuDefectService.cs`
- Modify: `NghiemThuController.cs`, `RmmsMobileRoleCatalog.cs`, `NghiemThuRules.cs` + tests, `D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/review-rmms-role.md` (§4 grant table, §5 endpoint table)

**Interfaces — Produces:**
- `RmmsMobileRoleCatalog.AcceptanceConfirmFix = "rmms-mobile:acceptance:confirm-fix"`.
- `POST api/v1/patrol/nghiem-thu/{id}/defects/{defectId}/after-media` body `{ List<string> MediaIds }` → `NghiemThuDefectDto` — `[RequirePermission(AcceptanceWrite)]`; appends (dedupe); refused when defect confirmed.
- `POST .../defects/{defectId}/confirm-fix` (no body) → `NghiemThuDefectDto` — `[RequirePermission(AcceptanceConfirmFix)]`.
- `static string? NghiemThuRules.ConfirmFixGate(int afterPhotoCount, DateTime? confirmedAt)` → «Cần ảnh sau khắc phục» / «Tồn tại đã xác nhận khắc phục» / null.

- [ ] **Step 1: Failing tests** `Confirm_needs_after_photo`, `Confirm_twice_refused`, `Confirm_ok`.
- [ ] **Step 2–4:** run FAIL → implement → PASS; build. Manual: confirm without photo → 422; add photo → confirm → 200 `status fixed`; confirm again → 422 and `ConfirmedAt` unchanged; caller without the code → 403.
- [ ] **Step 5: Ops note in report:** the new code must be added to the Auth package(s) that should confirm fixes (owner decides which; Auth packages are not seeded from this repo). Until then only `ADMIN*` packages with all codes see the button.
- [ ] **Step 6: Commit (if asked).**

---

### Task 7: List month/kind filter + summary, eligible work orders, init-data map

**Files:** `NghiemThuService.cs`, `INghiemThuService.cs`, `NghiemThuController.cs`, `NghiemThuDtos.cs`

**Interfaces — Produces:**
- `GET nghiem-thu` + query `month=YYYY-MM`, `kind=`; `NghiemThuPagedResult` + `NghiemThuMonthSummary? Summary { int Total; int Fail; int Unsigned; }` (computed on the filtered set before paging, only when `month` given). Existing params unchanged.
- `GET nghiem-thu/work-orders/eligible?search=` → `List<NghiemThuEligibleWorkOrderDto { Guid Id; string Code; string? Title; string WorkType; string RouteName; DateTime DueAt; DateTime? CompletedAt; string? TemplateType; List<string> StartMediaIds; List<string> EndMediaIds; }>` — visible to caller, status `done`, no active phiếu; `TemplateType` from map (null = unmapped). Start/end photos split by the photo's `WorkOrderStatusId` row status (`in_progress` = start, `awaiting_review` = end).
- `NghiemThuInitDataDto` + `List<NghiemThuWorkTypeMapDto { string WorkType; string TemplateType; }> WorkTypeMap`.

- [ ] **Step 1:** no new pure logic beyond `MonthRangeUtc` (Task 1). Manual checks: `month=2026-12` returns only Dec VN; summary counts match; eligible list excludes WOs already used and non-`done`.
- [ ] **Step 2:** build 0 errors; full `dotnet test` → PASS.
- [ ] **Step 3: Commit (if asked).**

---

### Task 8: FE — types, API, rules, permission

**Files:**
- Modify: `src/services/patrol/types.ts`, `src/services/patrol/endpoint.ts`, `src/services/auth/rmmsMobilePerm.ts`, `src/pages/WebRmmsNghiemThu/camNghiemThuAccess.ts`
- Create: `src/pages/WebRmmsNghiemThu/nghiemThuRules.ts`, `nghiemThuRules.test.ts`

**Interfaces — Produces:**
- Types mirroring Tasks 4–7 DTOs (`NghiemThuDefectDto`, `NghiemThuSignPreview`, `NghiemThuEligibleWorkOrder`, `NghiemThuMonthSummary`, `kind`, `workOrderId`, score `mediaIds`).
- API fns in `endpoint.ts`: `getNghiemThuSignPreview(id)`, `signNghiemThu(id, {pin, reviewed, payloadHash})`, `addDefectAfterMedia(id, defectId, mediaIds)`, `confirmDefectFix(id, defectId)`, `getEligibleWorkOrders(search?)`, list query gains `month`, `kind`.
- `MobilePerm.acceptanceConfirmFix = 'rmms-mobile:acceptance:confirm-fix'`; `camNghiemThuCanConfirmFix(caps): boolean` (true when `UI_PERMISSION_OFF`).
- `nghiemThuRules.ts`: `currentMonth(now: Date): string` (VN), `shiftMonth(m: string, delta: number): string`, `monthLabel(m)` → `"Tháng 12/2026"` via lookup key, `LAST_KIND_KEY = 'rmms.nt.lastKind'`, `readLastKind(storage): 'bdtx'|'cong_viec'` (default `bdtx`), `canNextInfo({templateType, route, photos})`, `canSignCriteria(criteria, scores, resultCode)`, `defectChip(status)`.

- [ ] **Step 1: Failing tests** `nghiemThuRules.test.ts`: `currentMonth(new Date('2026-11-30T18:30:00Z')) === '2026-12'`; `shiftMonth('2026-01', -1) === '2025-12'`; `readLastKind` default/stored; `canNextInfo` false with 0 photos; `canSignCriteria` false when one criterion unscored or result null.
- [ ] **Step 2: Run** `node --experimental-strip-types --test src/pages/WebRmmsNghiemThu/nghiemThuRules.test.ts` → FAIL. **Step 3:** implement. **Step 4:** PASS; `yarn typecheck` → 0 errors.
- [ ] **Step 5: Commit (if asked).**

---

### Task 9: FE — shared `DigitalSignBlock` (extract from giám sát)

**Files:**
- Create: `src/shared/sign/DigitalSignBlock.tsx` (+ CSS module)
- Modify: `src/pages/WebRmmsSupervise/SuperviseSignSheet.tsx` (use the block; no visual/behavior change)

**Interfaces — Produces:**
```ts
type DigitalSignBlockProps = {
  hasSignature: boolean; pinLength: number; disabled: boolean;
  reviewed: boolean; onReviewed(v: boolean): void;
  showErrors: boolean;               // validationAttempted
  labels: DigitalSignLabels;         // caller passes t(...) results
  onRegister(): void;                // navigate('/toi/chu-ky')
  onReady(state: { pin: string; verified: boolean }): void;
};
```
Contains: reviewed checkbox (required), «Mã ký» + `SignPinPad` (verify via `verifySignaturePin` + `mySignature`, same race guard `checking` ref), registered-signature preview, register link when `!hasSignature`. Dock buttons stay in the caller.

- [ ] **Step 1:** `yarn typecheck` baseline.
- [ ] **Step 2:** extract; `SuperviseSignSheet` renders the block.
- [ ] **Step 3:** typecheck 0 errors; browser `/giam-sat/tk-gs-td` → «Ghi nhận xét và ký»: tick, mã sai shows «Mã ký chưa đúng», mã đúng shows chữ ký, Lưu ký works — same as before.
- [ ] **Step 4: Commit (if asked).**

---

### Task 10: FE — List (ListA) + split Tạo

**Files:** rewrite `NghiemThuListPage.tsx`; create `CreateSplitButton.tsx`; modify `lookupStatic.ts`, `styles.module.css`.

**Behavior (prototype ListA):**
- Header without «+». Month selector (‹ Tháng 12/2026 ›) + line `"{total} phiếu · {fail} Không đạt · {unsigned} chưa ký"` from `summary`. Tab row «Phiếu hiện trường» only in Part 1 (Kỳ tab added by Part 2).
- One row: search input + filter button (filter sheet: status, kind, route — same params API already supports).
- Section «Cần ký nghiệm thu · n» (unsigned) first, then the rest. Card: code, result chip (pass green / fail red / deduct orange, none for draft), work name + kind, route · Km gọn (`Km 285+000 → 290+000`) · `inspectedAt` date. Chips «Đang nghiệm thu» / «Chưa ký». **No ✓/✗ icon.**
- One RO links row (existing `paths.roSessions`, `paths.roFindingsDat`).
- Dock: `CreateSplitButton` — main part `"Tạo nghiệm thu · {kindLabel(last)}"` → `/nghiem-thu/moi?kind={last}`; caret 44×44 `aria-haspopup="menu"` opens bottom sheet inside the phone column (no portal): rows Công việc / BDTX (≥64px, short description, «Lần trước» chip). Choosing writes `LAST_KIND_KEY`. Hidden when access ≠ `write`.
- Bottom tab highlight: use the shell menu entry that owns `/nghiem-thu` (fix issue #9; no hardcoded tab).

- [ ] **Step 1:** implement; labels in `lookupStatic.ts`.
- [ ] **Step 2:** `yarn typecheck` 0; browser 390px: matches ListA; caret opens sheet inside frame; choice persists after reload; read-only user sees no dock.
- [ ] **Step 3:** run `/review-actions-button` on the list dock (SPLIT row 6) — 0 gaps.
- [ ] **Step 4: Commit (if asked).**

---

### Task 11: FE — Form steps BDTX (F1–F3) + ký số (F4) + signed view (F5)

**Files:** create `form/StepInfo.tsx`, `form/StepCriteria.tsx`, `form/StepSign.tsx`, `form/SignedView.tsx`; reduce `NghiemThuFormPage.tsx` to the step host (load, save draft, route by `kind`/step). Keep `SignaturePad.tsx` file (unused) — removal is a separate commit after owner confirms.

**Behavior:**
- Stepper 1 Thông tin · 2 Tiêu chí · 3 Ký. Draft saved via existing `POST/PUT`.
- **StepInfo (F1/F2):** mẫu (from init-data), route + Km, location `icon`, `workStartedAt`/`workEndedAt` (§1.1 c, datetime helpers), photo `tile` camera-only, §1.1 d summary (`fieldInfo`). Dock: «Lưu nháp» (secondary) + «Tiếp: Kiểm tra» (primary, locked with reason until `canNextInfo`).
- **StepCriteria (F3):** each template criterion Đạt / Không đạt / Không áp dụng; Không đạt expands tồn tại photo tile (→ score `mediaIds`) + note. Result segment pass/fail/deduct with suggestion (`SuggestResult` equivalent from `scores`); §1.1 e `resultNote`. «Ký nghiệm thu» locked until `canSignCriteria`.
- **StepSign (F4):** summary + `DigitalSignBlock`; dock «Hủy» | «Lưu ký» (locked with reason). Save → `getNghiemThuSignPreview` on mount (refresh after any edit) → `signNghiemThu`. On «Dữ liệu đã đổi…» reload preview and show the message.
- **SignedView (F5):** read-only summary + signer/time; tồn tại cards: due date + status chip, before/after photos, «Thêm ảnh sau» (write access, camera) and «Xác nhận đã khắc phục» (only `camNghiemThuCanConfirmFix`, locked until ≥1 after photo).

- [ ] **Step 1:** implement; labels in lookup.
- [ ] **Step 2:** `yarn typecheck` 0. Browser walk F1→F5 against prototype frames: no path passes a locked gate (no photo → no Tiếp; unscored → no Ký; unticked/wrong mã → no Lưu ký; no after-photo → no Xác nhận).
- [ ] **Step 3:** `/review-actions-button` on each dock — 0 gaps.
- [ ] **Step 4: Commit (if asked).**

---

### Task 12: FE — Công việc (FCV)

**Files:** create `form/StepWorkOrder.tsx`; modify `NghiemThuFormPage.tsx` (kind `cong_viec` uses StepWorkOrder in place of StepInfo, then F3–F5 unchanged).

**Behavior (prototype FCV, label adjusted):** list from `getEligibleWorkOrders` — copy says «Phiếu giao việc đã được tuần kiểm đánh Đạt» (not «đã Kết thúc»). Selected card shows code, work type, route, chips «Đã đạt» + «Hạn {DueAt}», start/end photos (read-only). Mẫu: auto from `templateType`; when null show required mẫu picker with note «Loại việc chưa có trong bảng map». Required ≥1 acceptance photo (camera). Server 422 on reused photo → show message on the photo field. Dock «Lưu nháp» + «Tiếp: Kiểm tra» (locked with reason).

- [ ] **Step 1:** implement. **Step 2:** typecheck 0; browser: mapped and unmapped WO; reused-photo error shown. **Step 3: Commit (if asked).**

---

### Task 13: Docs, context, verify

**Files:** `D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-cam-nghiem-thu.md`, `nghiem-thu.md`, `docs/specs/web-rmms-cam-nghiem-thu/ui/design.md` + `implement/*.md` (one line each), `docs/plan/nghiem-thu/ux-design.md` (lệch list).

- [ ] **Step 1:** context edits per spec §5.7 (drop «cấm gộp maintenance WO», drop «chấm kỳ 100 điểm…» from cấm list only in Part 2 — here only add `Kind`, `confirm-fix`, ký số).
- [ ] **Step 2:** full `dotnet test` PASS · `dotnet build` 0 errors · `yarn typecheck` 0 · `yarn build` OK.
- [ ] **Step 3:** compare each prototype frame (ListA, F1–F5, FCV) with the running app; write lệch list (target 0) into `ux-design.md`.
- [ ] **Step 4:** print `UX design nghiem-thu · ListA+FCV+ký số · phone web · lệch {n}`.
