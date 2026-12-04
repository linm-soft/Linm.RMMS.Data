# Review — Findings — chup-hien-truong

| Field | Value |
|-------|-------|
| feature | `chup-hien-truong` |
| packKind | `sheet` |
| role | `review` · `/agent-review-mobile` |
| taskId | `task_e309997c` |
| status | **fix_gaps** |
| autoApprove | ON · `review_confirm` = fix_gaps |
| writtenAt | `2026-11-20T03:00:00.000Z` |
| skillVersion | 2026.11.18.1 |
| contentHash | sha256:chup-hien-truong-review-sheet-20261120 |
| priorQaHash | sha256:chup-hien-truong-qa-sheet-20261120 |
| priorDevHash | sha256:chup-hien-truong-dev-sheet-20261120 |
| analyHash | sha256:chup-hien-truong-control-hint-20261120 |

## Verdict

| Gate | Result | Notes |
|------|--------|-------|
| Static dual (iOS+Android) vs design zones | **PASS** | `#sc-vis-capture` · PhotoRow · Loc/Acc/Class/Sev · Primary Gắn · Secondary Bỏ qua · Pattern B `validationBanner` · `gpsDeny` |
| BY-URL / peer | **PASS** | owner `/chup-hien-truong` · peer `/vis-capture` keep · **≠** invent API / ERP.* / mfeStdUrl |
| Dev build claim | **PASS** (prior) | T-IOS-CHT / T-AND-CHT · Step 4b SKIP · **cấm** re-build @ review |
| QA e2e / CORE PNG | **FAIL** | GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · store_capture=skip · no `qa/screens` PNG |
| Visual align (proto ↔ native) | **BLOCKED** | **cấm** PASS visual without CORE PNG |
| **review_confirm** | **fix_gaps** | env/install rollback → re-QA → re-review · **cấm** ship |

## Findings

| id | sev | area | finding | action |
|----|-----|------|---------|--------|
| F-CHT-01 | **P0** | QA / e2e | `simctl launch` FAIL · bundle `org.linmsoft.rmms` not installed (sim has `com.drvn.rmms.store`) · A11/A9/A3 blocked | Install correct iOS bundle on target sim · re-run `/agent-qa-mobile` only |
| F-CHT-02 | **P0** | QA / e2e | Android `adb devices` empty @ CLI · P6/P6-2 FAIL · GAP-QA-E2E-MOB-02 | Attach Pixel emulator · re-QA |
| F-CHT-03 | **P0** | Visual | No CORE PNG · GAP-MOB-E2E-VIS-01 · align blocked · store_capture=skip | Pending capture after launch PASS · then `/review-align-ux-ios-android` |
| F-CHT-04 | info | Static | Zone a11y/testTag dual match design inventory (`sc-vis-capture` · `sectionPhoto` · `photos` · `row-loc/acc/class/sev` · `btn-attach/skip` · `validationBanner` · `gpsDeny`) | none |
| F-CHT-05 | info | Static | Pattern B banner wired (GPS Acc / detect fail / offline queue / attach fail) + DES-MOB-GPS-DENY modal · toast retained as secondary | none · **cấm** UIAlert |

## Zone checklist (static · ids only)

| zone | iOS | Android | design |
|------|-----|---------|--------|
| sc-vis-capture | ✓ | ✓ | ✓ |
| sectionPhoto | ✓ | ✓ | ✓ |
| photos | ✓ | ✓ | ✓ |
| row-loc / row-acc / row-class / row-sev | ✓ | ✓ | ✓ |
| btn-attach / btn-skip | ✓ | ✓ | ✓ |
| validationBanner | ✓ | ✓ | ✓ |
| gpsDeny | ✓ | ✓ | ✓ |

## Scope guards

- changeScope: new_page · BY-URL owner · reuse VisCapture · peer keep
- OUT: invent `chup-hien-truong*` API · ERP.* · mfeStdUrl · Step 4b · e2e @ review
- A10-BFF prior PASS retained

## Next

1. `qa_fail_rollback` — install `org.linmsoft.rmms` on iPhone 17 Pro Max sim + Pixel adb
2. Re-queue `/agent-qa-mobile` (e2e 1× HARD · capture CORE)
3. Re-queue `/agent-review-mobile` for visual align when PNG live
4. **Cấm** mark review confirmed / ship until F-CHT-01…03 closed

## Full paths

- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/handoff/review-compact.md`
- prior qa: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/handoff/qa-compact.md`
- prior dev: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/handoff/dev-compact.md`
- CAPTURE: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/qa/store/chup-hien-truong/CAPTURE.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/chup-hien-truong/STATUS.md`

---
<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
