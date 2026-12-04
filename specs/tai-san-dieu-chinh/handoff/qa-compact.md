# Handoff compact — qa

schemaVersion: 1
feature: tai-san-dieu-chinh
packKind: list
role: qa
status: blocked
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T16:08:54.000Z
taskId: task_6a7e2747
slash: /agent-qa-mobile
autoApprove: ON
e2eQa: ON (ran once · yarn e2e-qa-mobile · **cấm** re-run)
contentHash: sha256:tsdc-qa-6a7e2747+a10pass+simctl-launch-fail+store-empty

## Decisions
- changeScope: new_page (list+soft DELETE · Sửa→peer · **cấm** typed CRUD/PUT)
- formPattern: N/A (list + confirm modal)
- verdict: **FAIL** · e2eQa ON runtime 1× · **cấm** completed
- T-QA-TAI-SAN-DIEU-CHINH: **FAIL** (launch + missing CORE PNG)
- A10-BFF: PASS (:5202 healthy) · A11/A9/A3/P6/P6-2: FAIL / not run
- error: simctl launch `org.linmsoft.rmms` code=4 · installed=`com.drvn.rmms.store` (mismatch)
- gaps: GAP-QA-E2E-MOB-01 · GAP-QA-STORE-01 · GAP-MOB-E2E-VIS-01
- visual align: N/A (no CORE PNG) · **cấm** static-only PASS
- worker: capture=skipped · enqueue review · next=`qa_fail_rollback`
- next: Pending capture sau queue · **cấm** completed / re-run CLI this task
- open questions: none
- mfe / be: native dual · GET+DELETE asset/road-assets · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Bớt hoặc sửa tài sản | Text | no PNG |
| search AA-03 | Tìm mã / loại / tuyến… | SearchText | no PNG |
| list/row AA-04 | code/type/route | List/ListRow | no PNG |
| btnEdit AA-07 | Sửa | Button | no PNG |
| btnRemove AA-06 / mdConfirm AA-08 | Bớt | Button/Modal | no PNG |
| guestGate | Đăng nhập… | Empty+CTA | no PNG |

## Screens / zones (ids only)
- DES-MOB-ASSET-ADJUST `#sc-tai-san-dieu-chinh` · AA-03…AA-08
- PNG: **none** under `qa/screens/`
- store: `qa/store/tai-san-dieu-chinh/` (CAPTURE + manifest only)
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/ios/index.html#sc-tai-san-dieu-chinh
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/ui/prototype/android/index.html#sc-tai-san-dieu-chinh

## API / tasks (ids only)
- FormMode↔API: List→GET · SoftDel→DELETE /{id} · CRUD n/a
- T-QA-TAI-SAN-DIEU-CHINH: **FAIL**
- T-IOS/T-AND: prior Dev PASS (không re-claim)
- OUT: re-run CLI this task · mfeStdUrl · static-only PASS · kill worker

## VERIFY
- e2e-qa-mobile: **FAIL** (1 run · simctl launch after A10)
- BFF/API host listen: PASS (A10)
- iOS/Android compile: prior Dev PASS · **cấm** xcodegen/assemble lần 2
- no kill worker (GAP-QA-E2E-KILL-01 avoided)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/qa/store/tai-san-dieu-chinh/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/qa/store/tai-san-dieu-chinh/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/STATUS.md
- prior: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-dieu-chinh/handoff/dev-compact.md

<!-- compact schemaVersion=1 role=qa feature=tai-san-dieu-chinh taskId=task_6a7e2747 -->
