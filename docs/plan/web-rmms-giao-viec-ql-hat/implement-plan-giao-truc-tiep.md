# Giao việc trực tiếp theo loại việc — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The direct-assign form gets a «Loại việc» selector (Kiểm tra · Sửa chữa · Khẩn cấp); an inspect work needs only a free-text content; the work type is saved and shown on work detail.

**Architecture:** The server's assign request gains an optional `WorkType` that replaces the hardcoded `"repair"`. On the phone web, the form rules stay in the pure module `assignForm.ts` (state, lock reason, request body); the page only renders. Work detail reads `workType` already present on `WorkOrderDto`.

**Tech Stack:** .NET 8 + EF Core + xUnit (`D:\AI-QLBD\Linm.RMMS.WebService`, branch `dev`) · React 18 + TypeScript + CSS modules, `node --test` on `.ts` (`D:\AI-QLBD\MFE-Source\Linm.Web.RMMS.Mobile`).

**Spec:** `D:\AI-QLBD\Linm.RMMS.Data\docs\plan\web-rmms-giao-viec-ql-hat\ux-design-giao-truc-tiep.md` · prototype frames TypeA + CV + Spec at https://claude.ai/artifact/UUhCD6scS1oG9hbRsFtMuP

## Global Constraints

- **No git writes.** No commit, add, stash, reset, checkout, branch, worktree, clean, or file deletion outside the files a task names. The owner is editing both repos at the same time; touch only the files listed in your task and keep every unrelated line as it is.
- No migration, no new table or column. Never run `dotnet ef database update`, never start the API or docker.
- Never edit `"version"` in `package.json` or `<Version>` in a csproj.
- Work types accepted: exactly `repair` · `inspect` · `emergency` (lowercase when stored).
- Assign request without `workType` (form from an incident, from a shift report, Android) must behave exactly as today: saved as `repair`.
- The selector shows only in direct mode (no `incidentId`, no `reportId`). The form from an incident or a shift report must render and submit exactly as today.
- Vietnamese labels only through `WORK_LOOKUP_STATIC` + `labelOf(L, key, fallback)`; never a bare literal in JSX.
- Keep every existing `data-field` / `data-zone` value.
- Reuse existing CSS classes (`.assignMode`, `.assignModeRow`, `.assignModeRowOn`, `.assignModeHint`, `.hint`, `.field`, `.textarea`, `.statusChip`, `.assignItem`); no cross-module CSS import, no new colors.
- Inspect content: required, max 512 characters, becomes the work title; an inspect work has no checks.
- Exact labels are in spec §6.5.

## Review Focus

1. Old clients send no `workType` → order is `repair`, including with an `IncidentId` (Task 1 test).
2. Switching type back and forth keeps the typed content and the chosen item; the body carries only the active type's part (Task 2 tests).
3. Content of only spaces locks the button; content is trimmed in the title (Task 2 tests).
4. A due auto-computed from a repair item's allowed time must not appear as the due of an inspect work (Task 2 test).
5. Work detail with an empty or unknown stored `workType` (`""`, `"periodic"`): empty → no chip, unknown → raw text (Task 4 tests).

---

### Task 1: Server accepts the work type on assign

**Files:**
- Modify: `api/domains/maintenance/LINM.RMMS.Maintenance.Models/DTOs/WorkOrderAssignDtos.cs` (`AssignWorkOrdersRequest`, line ~106)
- Modify: `api/src/RMMS.Service.Api/Domains/Maintenance/Services/WorkOrderService.cs` (`AssignAsync` ~347, `ValidateAssign` ~482)
- Test: `api/tests/RMMS.Service.Api.Tests/WorkOrderAssignTests.cs`

**Interfaces:**
- Produces: `AssignWorkOrdersRequest.WorkType` (`string?`, JSON `workType`).

- [ ] **Step 1: Write the failing tests** in `WorkOrderAssignTests.cs`, using the file's existing `Req(mode, orders…)`, `Order(code, checkCount)` and `Svc()` helpers:

| Test | Arrange | Assert |
|------|---------|--------|
| `Assign_without_work_type_saves_repair` | `Req("joint", Order("B", 1))` (keeps `inc-1`) | `WorkType == "repair"` |
| `Assign_direct_inspect_saves_inspect_without_checks` | `IncidentId = null`, `WorkType = "inspect"`, order with 0 checks | one order, `WorkType == "inspect"`, checks null or empty, 0 rows in `_db.WorkOrderChecks` for it |
| `Assign_work_type_is_trimmed_and_lowercased` | `IncidentId = null`, `WorkType = " Emergency "` | `WorkType == "emergency"` |
| `Assign_unknown_work_type_is_rejected` | `IncidentId = null`, `WorkType = "bdtx"` | `ArgumentException`; `_db.WorkOrders` stays empty |
| `Assign_from_incident_rejects_non_repair_type` | `IncidentId = "inc-1"`, `WorkType = "inspect"` | `ArgumentException` with message `"Việc giao từ sự cố phải là sửa chữa."`; nothing added |
| `Assign_from_incident_accepts_explicit_repair` | `IncidentId = "inc-1"`, `WorkType = "repair"` | `WorkType == "repair"` |

If `Order(code, 0)` is not supported by the helper, build the order by hand with `Checks = []`.

- [ ] **Step 2: Run and see them fail**

Run: `dotnet test api/tests/RMMS.Service.Api.Tests --filter "FullyQualifiedName~WorkOrderAssignTests"` — expected: the new tests fail to compile (`WorkType` missing).

- [ ] **Step 3: Implement**

- `AssignWorkOrdersRequest`: add `public string? WorkType { get; set; }` with a summary comment: blank = `repair`; only `repair` / `inspect` / `emergency`.
- `ValidateAssign`: a non-blank `WorkType` not in `AllowedWorkTypes` → throw with the same message `ValidateEnums` uses for a bad work type; a non-blank `IncidentId` together with a non-blank `WorkType` other than `repair` (case-insensitive, trimmed) → `ArgumentException("Việc giao từ sự cố phải là sửa chữa.")`.
- `AssignAsync`: replace the literal `"repair"` passed to `BuildEntity` with the request's type, trimmed and lowercased, defaulting to `"repair"` when blank.

- [ ] **Step 4: Verify**

Run: `dotnet build api/src/RMMS.Service.Api` → 0 errors. Run the Step 2 filter → all pass. Run `dotnet test api/tests/RMMS.Service.Api.Tests` → report total passed / failed (baseline before this task: record it first; failures in files this task did not touch are reported, not fixed).

---

### Task 2: Form rules for the work type (pure module)

**Files:**
- Modify: `src/services/patrol/types.ts` (`AssignWorkOrdersRequest` type)
- Modify: `src/pages/WebRmmsWork/assignForm.ts`
- Test: `src/pages/WebRmmsWork/assignForm.test.ts`

**Interfaces:**
- Produces (exported from `assignForm.ts`):
  - `type WorkType = 'inspect' | 'repair' | 'emergency'`
  - `FormState` gains `workType: WorkType | null` (`null` = not a direct assign; nothing sent) and `content: string`
  - `const MAX_CONTENT = 512`
  - `isInspect(state: FormState): boolean`
  - existing `lockReasonKey`, `jointDueIso`, `withShownDues`, `submitCount`, `buildAssignBody` keep their signatures
- Produces (`types.ts`): `AssignWorkOrdersRequest.workType?: string`

- [ ] **Step 1: Write the failing tests** in `assignForm.test.ts` (follow the file's existing state builder; every existing fixture gets `workType: null, content: ''`):

```ts
test('non-direct form sends no workType', () => {
  assert.equal(buildAssignBody(ready({ workType: null }), toIso).workType, undefined);
});
test('repair and emergency send their type and keep the item checks', () => {
  for (const workType of ['repair', 'emergency'] as const) {
    const body = buildAssignBody(ready({ workType }), toIso);
    assert.equal(body.workType, workType);
    assert.equal(body.orders[0].checks.length, 1);
  }
});
test('inspect sends one joint order titled by the trimmed content, no checks', () => {
  const body = buildAssignBody(ready({ workType: 'inspect', content: '  Kiểm tra cống  ', mode: 'split' }), toIso);
  assert.equal(body.workType, 'inspect');
  assert.equal(body.mode, 'joint');
  assert.equal(body.orders.length, 1);
  assert.equal(body.orders[0].title, 'Kiểm tra cống');
  assert.deepEqual(body.orders[0].checks, []);
});
test('inspect title is cut at 512 characters', () => {
  const body = buildAssignBody(ready({ workType: 'inspect', content: 'a'.repeat(600) }), toIso);
  assert.equal(body.orders[0].title.length, 512);
});
test('inspect lock order: content, person, team, due', () => {
  const base = { workType: 'inspect' as const, cards: cardsFromSeed([]) }; // item left empty on purpose
  assert.deepEqual(lockReasonKey(state({ ...base, content: '   ' })), { key: 'assign.lock.content' });
  assert.deepEqual(lockReasonKey(state({ ...base, content: 'x' })), { key: 'assign.lock.person' });
  assert.deepEqual(lockReasonKey(state({ ...base, content: 'x', joint: party({ teamName: '' }) })), { key: 'assign.lock.team' });
  assert.deepEqual(lockReasonKey(state({ ...base, content: 'x', joint: party({ dueLocal: '' }) })), { key: 'assign.lock.due' });
  assert.equal(lockReasonKey(state({ ...base, content: 'x', joint: party({}) })), null);
});
test('inspect has no auto due: an item allowed time does not leak in', () => {
  const s = ready({ workType: 'inspect', content: 'x', joint: party({ dueLocal: '', dueEdited: false }) }); // card has one tier
  assert.equal(jointDueIso(s), null);
  assert.equal(withShownDues(s, (iso) => iso).joint.dueLocal, '');
});
test('inspect keeps a due the user typed', () => {
  const s = ready({ workType: 'inspect', content: 'x', joint: party({ dueLocal: '2026-12-20T08:00', dueEdited: true }) });
  assert.equal(withShownDues(s, (iso) => iso).joint.dueLocal, '2026-12-20T08:00');
});
test('switching type keeps both the content and the item', () => {
  const s = ready({ workType: 'inspect', content: 'Kiểm tra cống' });
  const back = { ...s, workType: 'repair' as const };
  assert.equal(back.content, 'Kiểm tra cống');
  assert.equal(buildAssignBody(back, toIso).orders[0].checks.length, 1);
  assert.equal(submitCount({ ...s, mode: 'split' }), 1);
});
```

`ready(…)`, `state(…)`, `party(…)`, `toIso` name the test file's existing builders or thin wrappers you add next to them: `ready` = a state that passes `lockReasonKey` in joint mode with one card holding one tier and a person, team and due; `party({})` = a complete party.

- [ ] **Step 2: Run and see them fail** — `node --test src/pages/WebRmmsWork/assignForm.test.ts` (if the repo's other tests need a flag, use the same invocation they use). Expected: fail on missing `workType` / `content`.

- [ ] **Step 3: Implement** in `assignForm.ts`:
  - `isInspect(state)` = `state.workType === 'inspect'`.
  - `lockReasonKey`: for inspect, skip every card rule; blank trimmed `content` → `{ key: 'assign.lock.content' }`, then the existing joint person / team / due checks.
  - `jointDueIso`: inspect → `null`. `withShownDues` then yields the typed due or `''`.
  - `submitCount`: inspect → 1.
  - `buildAssignBody`: inspect → `mode: 'joint'`, one order from `state.joint` with title `content.trim().slice(0, MAX_CONTENT)` and `checks: []`; every case adds `workType: state.workType ?? undefined`.
  - `types.ts`: add `workType?: string` to `AssignWorkOrdersRequest`.

- [ ] **Step 4: Verify** — the test file passes; `yarn typecheck` reports errors only in `AssignFormPage.tsx` (its initial state lacks the two new fields; Task 3 fixes it). Add `workType: null, content: ''` there only if needed to keep typecheck clean, and say so in the report.

---

### Task 3: «Loại việc» selector and content field on the form

**Files:**
- Create: `src/pages/WebRmmsWork/AssignTypeField.tsx`
- Modify: `src/pages/WebRmmsWork/AssignFormPage.tsx`
- Modify: `src/pages/WebRmmsWork/lookupStatic.ts`
- Modify: `src/pages/WebRmmsWork/styles.module.css`

**Interfaces:**
- Consumes: `WorkType`, `FormState.workType`, `FormState.content`, `MAX_CONTENT`, `isInspect` from Task 2.
- Produces: `AssignTypeField: React.FC<{ number: number; value: WorkType; disabled: boolean; onChange: (value: WorkType) => void }>`.

- [ ] **Step 1: Lookup keys** — add to `WORK_LOOKUP_STATIC`, labels verbatim from spec §6.5: `assign.sec.type`, `assign.type.inspect|repair|emergency`, `assign.type.hint.inspect|repair|emergency`, `assign.sec.content`, `assign.contentPh`, `assign.lock.content`.

- [ ] **Step 2: `AssignTypeField.tsx`** — same structure as `AssignModeField.tsx` (section label `{number} · Loại việc`, `role="radiogroup"`, `label.assignModeRow` + `input type="radio" name="assignType"`, selected row adds `.assignModeRowOn`), three options in the order inspect · repair · emergency, `data-field="assign.type"`; below it `p.hint.assignModeHint` with `data-field="assign.type.hint"` showing the hint of the selected type. The group has an extra class for three equal columns.

- [ ] **Step 3: CSS** — in `styles.module.css` next to `.assignMode`: a modifier class giving `grid-template-columns: repeat(3, minmax(0, 1fr))` and, for its rows, `gap: 6px; padding: 10px 8px; font-size: 14px` (values from the prototype's `.assignMode3`). Labels must not overflow at 360px width.

- [ ] **Step 4: `AssignFormPage.tsx`**
  - Initial state: `workType: direct ? 'inspect' : null`, `content: ''`.
  - Direct mode section order and numbers: `1 · Loại việc` → `2 · Tuyến, lý trình` → `3 · Nội dung công việc` (inspect) or `3 · Hạng mục cần làm` (repair / emergency) → next number `Hạn và người nhận`. Non-direct numbering and markup unchanged.
  - Inspect: instead of the item cards render one block `div.assignItem > div.field[data-field="assign.content"][data-control="TextArea"]` with a `<label htmlFor>` (`assign.sec.content`), `textarea.textarea` `rows={3}` `maxLength={MAX_CONTENT}` `required`, placeholder `assign.contentPh`, `disabled={busy}`; typing updates `form.content` and marks the form dirty. `AssignModeField` is not rendered for inspect. The party block renders in joint form with a `DueInfo` of `{ autoDueIso: null, hasAllowed: false, caseMissing: false, note: '', fromLabel: '' }`-equivalent so the due input is open for typing and no «thời gian cho phép» text shows.
  - Changing the type calls `setForm` with the new `workType` only (content and cards stay) and marks dirty.
  - Lock text, submit count and body come from the Task 2 functions; no rule is re-implemented in the page.

- [ ] **Step 5: Verify** — `yarn typecheck` clean; `node --test src/pages/WebRmmsWork/*.test.ts` all pass; `yarn lint` 0 errors and no new warning in the four files (baseline: 126 warnings repo-wide). Re-read the page diff against the spec's Spec-frame rows «Ô Loại việc», «Khối 3 khi Kiểm tra», «Khối 3 khi Sửa chữa / Khẩn cấp», «Hạn», «Thứ tự lý do khóa nút» and list any deviation in the report.

---

### Task 4: Work-type chip on work detail

**Files:**
- Modify: `src/pages/WebRmmsWork/workDetailView.ts`
- Test: `src/pages/WebRmmsWork/workDetailView.test.ts`
- Modify: `src/pages/WebRmmsWork/WorkDetailPage.tsx` (summary head, line ~139–151)
- Modify: `src/pages/WebRmmsWork/lookupStatic.ts`

**Interfaces:**
- Produces: `workTypeKey(workType: string | null | undefined): { key: string; fallback: string } | null` in `workDetailView.ts`.

- [ ] **Step 1: Failing tests**

```ts
test('workTypeKey maps the three known types', () => {
  assert.deepEqual(workTypeKey('inspect'), { key: 'work.type.inspect', fallback: 'Kiểm tra' });
  assert.deepEqual(workTypeKey(' Repair '), { key: 'work.type.repair', fallback: 'Sửa chữa' });
  assert.deepEqual(workTypeKey('emergency'), { key: 'work.type.emergency', fallback: 'Khẩn cấp' });
});
test('workTypeKey: empty gives no chip, unknown shows the stored text', () => {
  assert.equal(workTypeKey(''), null);
  assert.equal(workTypeKey(undefined), null);
  assert.deepEqual(workTypeKey('periodic'), { key: 'work.type.periodic', fallback: 'periodic' });
});
```

- [ ] **Step 2: Run, see fail** — `node --test src/pages/WebRmmsWork/workDetailView.test.ts`.

- [ ] **Step 3: Implement** `workTypeKey`; add `work.type.inspect|repair|emergency` to the lookup; in `WorkDetailPage.tsx` render, inside `.summaryHead` right after the status chip, `<span className={styles.statusChip} data-field="detail.workType">` with `labelOf(L, key, fallback)` when `workTypeKey(row.workType)` is not null. The chip uses the base `.statusChip` look only (no status color class). If `.summaryHead` pushes the two chips apart, keep code on the left and both chips grouped on the right using an existing layout class or one small wrapper class.

- [ ] **Step 4: Verify** — test file passes; `yarn typecheck` clean; `yarn lint` 0 errors, no new warning.

---

### Task 5: Notes in the spec docs

**Files (repo `D:\AI-QLBD\Linm.RMMS.Data`):**
- Modify: `specs/web-rmms-work/ui/design.md` — one line: direct assign has «Loại việc»; inspect = content only; link to the ux-design file.
- Modify: `specs/web-rmms-work/implement/web-rmms-work.md` — one line: `POST maintenance/work-orders/assign` accepts `workType`; blank = repair; with `incidentId` only repair.
- Modify: `docs/context/features/web-rmms-giao-viec-ql-hat.md` — same two facts in the feature's own wording.

- [ ] **Step 1:** Add the lines next to the existing notes about the assign form (dated 18/12/2026). No other edits.
- [ ] **Step 2: Verify** — each file's diff is only the added lines.
