# Nghiệm thu — Phần 2: Kỳ nghiệm thu tháng Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A VP's monthly acceptance council (Bên A, TVGS, Bên B) builds the kỳ, each member scores the 100-point frame and digitally signs the biên bản, and the app computes average score, payment ratio (TTL) and deduction per TT 41 PL IV.

**Architecture:** New Patrol entities `NghiemThuPeriod*` under `api/v1/patrol/nghiem-thu/ky`. All TT41 arithmetic and council rules live in a static `NghiemThuPeriodRules` with xUnit tests; services persist and enforce. Signing reuses `IPatrolSignatureVerifier` (Part 1 Task 3) and FE `DigitalSignBlock` (Part 1 Task 9).

**Tech Stack:** same as Part 1.

**Spec:** `D:/AI-QLBD/Linm.RMMS.Data/docs/superpowers/specs/2026-12-01-nghiem-thu-design.md` §5.3, 5.5 kỳ rows, 5.6 kỳ row, 5.7, 5.8. Prototype frames K1–K4.
**Depends on:** Part 1 (`2026-12-01-nghiem-thu-phieu.md`) merged — needs `NghiemThuRules.MonthRangeUtc`, `IPatrolSignatureVerifier`, `DigitalSignBlock`, list tab host.

## Global Constraints

All of Part 1's Global Constraints, plus:
- One period per (`CompanyCode`, `Year`, `Month`, `VpOrgCode`); `VpOrgCode` required.
- Period phiếu = signed phiếu (both kinds), same VP, `InspectedAt` in the VN month; computed at read time; stamped (`PeriodId`) and frozen when the period becomes `signed`.
- Members are RMMS users picked from the tenant; each scores and signs only as themself (`UserId` match). Create/edit/start period: `acceptance:write`.
- Jobs: chosen from the 10 TT41 mẫu (`init-data`), weights entered manually, sum = 100. **No default weights.**
- Points per job = weight × factor(errors): 0 → 1.00, 1 → 0.75, 2 → 0.50, ≥3 → 0.25.
- Start rule: count(Bên A + TVGS) ≥ ⌈2/3 × members⌉; if any TVGS: Bên A ≥ 20% of members and ≥ 1.
- Period score = mean of submitted member totals (1 decimal). TTL = score / 100. Deduction = (1 − TTL) × 100%. Score < 50 → «Không được thanh toán» (TTL shown 0%).
- Quarter TTL, Word/Excel export: out of scope (no «Xuất biên bản» button in code).

## Review Focus

1. **Member scores after the period is signed** (stale tab) → 422, totals unchanged. Test in Task 3.
2. **Weights edited after scoring started** → refused; jobs frozen at `start`. Test in Task 3.
3. **Phiếu signed late** (after period `signed`) → not added to that period's frozen list. Test in Task 3 (manual).
4. **Member removed after submitting** → only allowed in `draft`; in `scoring` 422. Test in Task 3.
5. **Score exactly 50 / 49.9** → 50 pays (TTL 50%), 49.9 does not. Test in Task 1.

---

### Task 1: `NghiemThuPeriodRules` (pure)

**Files:** create `api/src/RMMS.Service.Api/Domains/Patrol/Services/NghiemThuPeriodRules.cs`; test `api/tests/RMMS.Service.Api.Tests/NghiemThuPeriodRulesTests.cs`.

**Interfaces — Produces:**
- `const string SideBenA = "ben_a", SideTvgs = "tvgs", SideBenB = "ben_b";` statuses `draft | scoring | signed`.
- `static string? StartGate(IReadOnlyList<string> sides, IReadOnlyList<int> weights)` → «Cần ít nhất 1 thành viên» / «Bên A và TV giám sát phải ≥ 2/3 thành viên» / «Có TV giám sát thì Bên A ≥ 20% và ≥ 1 người» / «Tổng trọng số phải bằng 100» / null.
- `static decimal Factor(int errorLevel)` (0..3, ≥3 clamps to 3).
- `static decimal Points(int weight, int errorLevel)` = `weight × Factor`.
- `static (decimal Score, decimal PaymentRatio, decimal Deduction, bool Payable) Result(IReadOnlyList<decimal> memberTotals)` — score rounded 1 decimal (`MidpointRounding.AwayFromZero`); not payable → ratio 0, deduction 1.
- `static string? SignGate(string status, int members, int submitted, bool alreadySigned)` → «Chưa bắt đầu chấm» / «Chờ {n} thành viên nộp điểm» / «Bạn đã ký» / null.

- [ ] **Step 1: Failing tests:** 3 members [A,A,B] start OK; [A,B,B] → 2/3 message; [TVGS,TVGS,TVGS,TVGS,TVGS,B] (no A, with TVGS) → 20% message; [A,TVGS×4] OK (A=20%); weights 40/20/20/19 → sum message; `Points(40,1) == 30`; `Points(20,5) == 5`; `Result([90,85,95]) == (90, 0.90, 0.10, true)`; `Result([50]).Payable == true`; `Result([49.9m]).Payable == false && PaymentRatio == 0`; SignGate messages.
- [ ] **Step 2:** `dotnet test --filter NghiemThuPeriodRulesTests` → FAIL. **Step 3:** implement. **Step 4:** PASS. **Step 5: Commit (if asked).**

---

### Task 2: Schema — period, members, jobs, scores; `PeriodId` on phiếu

**Files:** create `NghiemThuPeriodEntity.cs`, `NghiemThuPeriodMemberEntity.cs`, `NghiemThuPeriodJobEntity.cs`, `NghiemThuPeriodScoreEntity.cs`; modify `NghiemThuEntity.cs` (+ `Guid? PeriodId`, index), both DbContext model files; generated `Schema_NghiemThuPeriod` pair + snapshot.

| Entity (`TenantEntity`) | Fields |
|---|---|
| `NghiemThuPeriod` | `Id`, `Code` (`IIdCodeService`, prefix `NTK`), `Year` int, `Month` int, `ZoneOrgCode?`, `VpOrgCode` (req), `Status`, `AverageScore` decimal?, `PaymentRatio` decimal?, `StartedAt?`, `SignedAt?`, `IsActive`, `CreatedAt`, `UpdatedAt`; unique (`CompanyCode`,`Year`,`Month`,`VpOrgCode`) filtered `IsActive` |
| `NghiemThuPeriodMember` | `Id`, `PeriodId` FK cascade, `UserId` Guid, `UserName`, `Side`, `SubmittedAt?`, `TotalScore` decimal?, `Signature?` (encrypted via `INghiemThuSignatureProtector`), `SignPayloadJson?`, `SignPayloadHash?`, `SignedAt?`; unique (`PeriodId`,`UserId`) |
| `NghiemThuPeriodJob` | `Id`, `PeriodId` FK cascade, `TemplateType`, `Weight` int, `SortOrder` |
| `NghiemThuPeriodScore` | `Id`, `MemberId` FK cascade, `JobId` FK, `ErrorLevel` int, `Points` decimal; unique (`MemberId`,`JobId`) |

- [ ] Steps as Part 1 Task 2 (has-pending check → model → `migrations add Schema_NghiemThuPeriod` → verify `Up` only creates 4 tables + 1 column + indexes → build + `PersistenceRegistrationTests` → commit if asked).

---

### Task 3: Period service + endpoints

**Files:** create `NghiemThuPeriodService.cs` (+ interface), `NghiemThuPeriodController.cs` (`[Route("api/v1/patrol/nghiem-thu/ky")]`), DTOs in `NghiemThuDtos.cs` (or `NghiemThuPeriodDtos.cs`).

**Interfaces — Produces (all `ApiResponse<T>`, 422 on rule messages):**

| Method | Route | Perm | Body → Result |
|---|---|---|---|
| GET | `ky?month=&vp=` | `AcceptanceWrite` or read code in use | `List<NghiemThuPeriodListItemDto>` |
| POST | `ky` | `AcceptanceWrite` | `{year, month, vpOrgCode, zoneOrgCode?}` → `NghiemThuPeriodDto` (duplicate → 422 «Tháng này đã có kỳ») |
| GET | `ky/{id}` | read | `NghiemThuPeriodDto` (members, jobs, my scores, results, dossier counts) |
| PUT | `ky/{id}` | `AcceptanceWrite` | `{members[{userId, side}], jobs[{templateType, weight}]}` — only `draft` |
| POST | `ky/{id}/start` | `AcceptanceWrite` | `StartGate` → `scoring`, freeze jobs |
| PUT | `ky/{id}/members/{memberId}/scores` | caller = member | `{scores[{jobId, errorLevel}], submit: bool}` — only `scoring`, not signed |
| GET | `ky/{id}/sign/preview` | caller = member | `{payloadHash, pinLength, hasSignature}` |
| POST | `ky/{id}/members/{memberId}/sign` | caller = member | `{pin, reviewed, payloadHash}` → when all signed: stamp `PeriodId` on period phiếu, `status signed`, store `AverageScore`/`PaymentRatio` |

- `NghiemThuPeriodDto.Dossier`: phiếu count in month (signed), open/fixed defect counts, sổ 08 (`maintenance-work-logs`) count for the month + links. Counts only, no auto-scoring.
- Member user picker: reuse the existing tenant user search endpoint used by giao việc assignee picker (find it in `WorkOrderService`/Integration; do not add a new user API).

- [ ] **Step 1: Failing tests** for any new pure helper (payload canonical for period reuses Task 1 style: `PeriodPayload_is_order_independent`).
- [ ] **Step 2:** implement service/controller. **Step 3:** build; full `dotnet test` PASS. Manual (Swagger) each Review Focus item 1–4.
- [ ] **Step 4:** permission/endpoint rows in `review-rmms-role.md`. **Step 5: Commit (if asked).**

---

### Task 4: FE — Kỳ tab + K1–K4

**Files:** `services/patrol/types.ts`, `endpoint.ts` (period API); create `pages/WebRmmsNghiemThu/ky/KyOverview.tsx` (K1), `KyScoring.tsx` (K2), `KySummary.tsx` (K3), `KySign.tsx` (K4); `kyRules.ts` + `kyRules.test.ts`; modify `NghiemThuListPage.tsx` (add «Kỳ nghiệm thu» tab: periods of the selected month), `index.tsx` route `nghiem-thu/ky/:id`, `paths.ts`, `lookupStatic.ts`.

**Behavior (prototype):**
- K1: overview, dossier checklist (II.B.4), members (side selector), jobs (mẫu picker + weight input, live sum), live start-gate message; «Bắt đầu chấm điểm» locked with reason.
- K2: my scoring — per job error-level selector 0/1/2/≥3, live points + total, error types list (III.3); dock «Lưu» + «Nộp điểm».
- K3: member totals, average/TTL/deduction/<50 rule, sign list; «Ký biên bản» locked until all submitted (reason line) → K4. No «Xuất biên bản» button (out of scope).
- K4: summary + `DigitalSignBlock`; dock «Hủy» | «Lưu ký».
- `kyRules.ts` mirrors `StartGate`/`Points`/`Result` for live display only (server is the authority); tests assert the same numbers as BE Task 1.

- [ ] **Step 1:** failing `kyRules.test.ts` (same cases as BE Task 1). **Step 2:** `node --experimental-strip-types --test src/pages/WebRmmsNghiemThu/ky/kyRules.test.ts` FAIL → implement → PASS.
- [ ] **Step 3:** screens; `yarn typecheck` 0; browser walk K1→K4 with 3 test users; `/review-actions-button` on every dock.
- [ ] **Step 4: Commit (if asked).**

---

### Task 5: Context + verify

- [ ] `web-rmms-cam-nghiem-thu.md`: allow route `/nghiem-thu/ky/:id`; remove «chấm kỳ 100 điểm trên form này» from cấm; `nghiem-thu.md`: add period entities.
- [ ] `dotnet test` PASS · `dotnet build` 0 · `yarn typecheck` 0 · `yarn build` OK · prototype K1–K4 lệch list → `ux-design.md`.
