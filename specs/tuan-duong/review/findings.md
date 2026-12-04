# Review — Findings — tuan-duong

> Status: **fix_gaps** · `review_confirm=fix_gaps` · autoApprove=ON · task `task_ebed7eab`  
> writtenAt: `2026-11-19T21:15:00.000Z` · skillVersion `2026.11.18.1`  
> Path: code-review + artifact gate · **cấm** e2e/build @ review · visual **SKIP** (no CORE PNG)

| | |
|--|--|
| Feature | `tuan-duong` |
| Title | [Mobile] Tuần đường hub |
| Role | `review` · `/agent-review-mobile` |
| packKind | `hub` |
| prior QA | **FAIL** · `task_19ab5d2c` · manifest `ok=false` |
| review_confirm | **fix_gaps** |

## Verdict

**FAIL / fix_gaps** — DoR **không PASS**. Skill: **cấm** `review_confirm` PASS khi CORE vision / Must align mở · `GAP-MOB-E2E-VIS-01` · `GAP-QA-REAL-01`.

Code dual (iOS+Android PatrolHome `#sc-tuan-duong`) **không** phát hiện P0 security / demo-as-source / forked API trong scope hub. Gate chặn = QA capture + visual + real-data UI proof.

## Counts

| Severity | Count | Notes |
|----------|------:|-------|
| P0 security | 0 | Keychain/token/plaintext / invent ctrl — không mở trong hub surface |
| Must OPEN (block PASS) | 4 | VIS-01 · E2E-MOB-02 · STORE-01 · QA-REAL-01 |
| Should / debt | 1 | demoActive/demoToday constants unused (quarantine · **không** GAP-MOB-REAL-02) |
| Align Must | OPEN | no CORE PNG · no `ui/review` · no `demo-parity.md` / `align-ux.md` / `qa/bugs` |
| Crawl 5d | DEFERRED | VERIFY GATE cấm e2e @ review · relaunch sau Pending capture |

## Must OPEN (block `done`)

| ID | Finding | Evidence | Next |
|----|---------|----------|------|
| **GAP-MOB-E2E-VIS-01** | Không có CORE PNG 2 OS → **cấm** align-ux / demo-parity close | `qa/store/tuan-duong/` screens empty · CAPTURE FAIL | Pending capture → re-QA |
| **GAP-QA-E2E-MOB-02** | CLI bundle `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` · simctl launch FAIL | CAPTURE.md · manifest | re-QA `--bundle-id=com.drvn.rmms.store` |
| **GAP-QA-STORE-01** | store_capture=skip · no harvest A3/P6 | manifest `ok=false` | attach emulator + re-capture |
| **GAP-QA-REAL-01** | QA không chứng GET×3/POST begin-shift trên UI (chỉ A10-BFF listen) | qa-compact · CAPTURE | re-QA CORE + BFF patrol calls |

## Code review (PASS scoped · không đủ DoR)

| Check | iOS | Android | Result |
|-------|-----|---------|--------|
| Shell `#sc-tuan-duong` | `PatrolHomeView` a11y | `PatrolHomeScreen` testTag | OK dual |
| Live GET×3 + POST begin-shift | VM `load` / offline guard | VM `beginShift` / `isOnline` | OK · toast · **cấm** alert |
| demo source | PatrolHome **không** dùng `demoActive`/`demoToday` | same | OK · constants quarantine |
| staff gate | `roleGate.canAssign` | `roleGateStore.canAssign` | OK · ordinary ẩn |
| App→Bff only | patrol/sessions · check-ins · start-options | same | OK · **cấm** invent TuanDuongController / ERP.* |
| GPS | pin không block load | same | OK · **cấm** fake |
| Leave / toast | in-app leave · toast hub | same · **cấm** AlertDialog confirm | OK |
| DTO / tab | Segment idx0 hub · idx1 cham-cong stub | same | OK · không GAP-TAB-01 |
| Dev build | xcodebuild PASS (artifact) | assembleDebug PASS | OK (không re-build @ review) |

## Security / store (hub scope)

- Auth/session reuse · offline POST block+toast · không plaintext token mới trên hub.
- Location: pin handoff optional encode · Info.plist / Manifest = app baseline (không đổi @ feature).
- IDOR hub: audience `self`|`staff` qua roleGate — không raw `{id}` CRUD trên hub.
- PrivacyInfo / Play Data safety: **N/A delta** hub (no new listing A4).

## Align / crawl

- **Cấm** `align_confirm` PASS — thiếu CORE shots vs prototype `#sc-tuan-duong`.
- Step 5d `--crawl` / `CLICKABLES.md`: **deferred** tới sau re-QA (VERIFY GATE + launch FAIL). Sibling matrix đã `pending_confirm` trên TL/PO — **không** GAP-MOB-ACT-03 mới từ crawl.

## review_confirm (autoApprove=ON)

```
review_confirm: fix_gaps
reason: Must OPEN — GAP-MOB-E2E-VIS-01 · GAP-QA-E2E-MOB-02 · GAP-QA-STORE-01 · GAP-QA-REAL-01
next: qa_fail_rollback → Pending capture re-QA
  (--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store + emulator)
  → CORE PNG → re-open /agent-review-mobile
ship: NO
```

## Full paths

- STATUS: `specs/tuan-duong/STATUS.md`
- CAPTURE: `specs/tuan-duong/qa/store/tuan-duong/CAPTURE.md`
- compact: `specs/tuan-duong/handoff/review-compact.md`
- implement: `specs/tuan-duong/implement/ios.md` · `android.md`
- prototype: `ui/prototype/ios|android/index.html#sc-tuan-duong`
