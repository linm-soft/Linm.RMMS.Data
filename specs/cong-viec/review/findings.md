# Review — Findings — cong-viec

> Status: **confirmed** · `review_confirm=fix_gaps` · mode=`review-code` (no CORE PNG)  
> task `task_d346d4a6` · slash `/agent-review-mobile` · writtenAt `2026-11-20T05:15:00.000Z`  
> contentHash `sha256:cong-viec-review-fixgaps-20261120a` · priorQA `sha256:cong-viec-qa-fail-adb-20261120a`

| | |
|--|--|
| Feature | `cong-viec` |
| Title | [Mobile] cong-viec · list GV-W |
| Role | `review` · `/agent-review-mobile` |
| packKind | `list` |
| autoApprove | ON |
| review_confirm | **fix_gaps** |
| visual | **SKIP** · GAP-QA-E2E-MOB-02 · no CORE PNG |
| code/contract | **PASS** |

## Verdict

- **fix_gaps** — ship/visual DoD chưa đủ: QA E2E ×1 `ok=false` · store_capture skip · A11/A9/A3/P6 FAIL · chỉ A10-BFF PASS.
- **review-code PASS** — dual native khớp design/SA/TL/PO/dev compact (zones · API · OUT · siblings toast).
- **cấm** e2e / yarn build / start:std trong role này · **cấm** re-run Maestro.

## Checklist (review-code)

| Gate | Result | Notes |
|------|--------|-------|
| changeScope new_page list GV-W | PASS | filter sheet+orgBand · hub qlHat · peer toast · **cấm** typed CRUD/export |
| Zones DES-MOB-CV-LIST / GV-W / WORK-L | PASS | iOS `accessibilityIdentifier("GV-W")` · Android `testTag("GV-W")` |
| API GET maintenance/work-orders + road-routes/search | PASS | MaintenanceRepository / ApiService · **cấm** invent `api/v1/cong-viec` · **cấm** ERP.* |
| formPattern / write primary | PASS | N/A list · `?mode=assign` embed Estimate · không list DoD |
| Dev VERIFY compile | PASS | iOS xcodegen+xcodebuild · Android assembleDebug · BFF build · Step 4b SKIP |
| QA visual / store | **FAIL** | GAP-QA-E2E-MOB-02 · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01 |
| Siblings enqueue | PASS | detail/tien-do/nhat-ky/trao-doi/uoc-luong/van-de = pending_confirm · toast P1 |
| mfeStdUrl | PASS | native · cấm |

## Gaps (open)

1. **GAP-QA-E2E-MOB-02** — no emulator adb @ CLI (Pixel_2 exited before boot) → block A11/A9/A3/P6.
2. **GAP-QA-STORE-01** / **GAP-MOB-E2E-VIS-01** — no CORE PNG · visual parity vs prototype `#GV-W` chưa chấm được.
3. **GAP-F-CV-04** — siblings pending_confirm (documented · không block list DoD code).

## Closed (pipeline)

- GAP-F-CV-01..03 · GAP-DES-DEMO-RESCAN-01 · Dev dual VERIFY · A10-BFF

## Next

1. Attach Android emulator (adb devices non-empty) · re-queue `/agent-qa-mobile` (Pending capture) — **không** re-run trong review task.
2. Sau capture PASS + CORE PNG → re-run `/agent-review-mobile` visual (hoặc approve residual nếu board).
3. **Không** start sibling packs · **không** Step 4b / migration.

## Evidence paths

- compact prior: `handoff/{data_analy,po,design,sa,team_lead,dev,qa}-compact.md`
- implement: `implement/ios.md` · `implement/android.md`
- QA: `qa/scenarios.md` · `qa/store/cong-viec/CAPTURE.md` · `manifest.json` (ok=false)
- prototype: `ui/prototype/ios|android/index.html#GV-W` (path only · không embed)
- native: `CongViecListView(.swift)` · `congviec/CongViecListScreen.kt`
