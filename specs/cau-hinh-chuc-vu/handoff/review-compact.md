# Handoff compact — review

schemaVersion: 1
feature: cau-hinh-chuc-vu
packKind: sheet
role: review
status: fix_gaps
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:51:00.000Z
taskId: task_60c1458e
autoApprove: ON
e2eQa: ON
slash: /agent-review-mobile
changeScope: new_page
analyHash: sha256:chuc-vu-analy-20261119a
bffContentHash: sha256:chuc-vu-bff-20261119a
review_confirm: fix_gaps

## Decisions
- formPattern: search list + add/edit form (view Enable/Default · flags · code/name)
- verdict: **fix_gaps** · chain compact PASS · Dev VERIFY PASS · **QA FAIL** → ship BLOCKED
- visual: **BLOCKED** · GAP-MOB-E2E-VIS-01 · no CORE PNG · **cấm** e2e@review
- launch: GAP-QA-E2E-MOB-02 · adb empty · Pixel_2 rớt · installed=`com.drvn.rmms.store`
- mfeStdUrl: — (**cấm**) · ERP.*: **cấm** · Step4b SKIP
- spot-check: dual gate·CRUD·need*·offline·ids paper OK · **cấm** fix_gaps code
- open questions: none
- next: Pending capture · `/agent-qa-mobile` · then re-`/agent-review-mobile` khi capture PASS
- ship: **NO** · roleOnly stop (GAP-PKT-ROLE-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Cấu hình chức vụ | LargeTitle/TopBar | paper OK · device unproven |
| search | Tìm chức vụ | Text search | GET job-titles?search= |
| btnBack / btnAdd | Quay lại / Thêm | Button | toi / EMPTY_FORM |
| row.* | code·name·views | List row | press → edit |
| enable/default | Enable / Default | Checkbox / Radio | init-data views |
| requireRouteConfirm | Bắt buộc xác nhận đoạn tuyến | Checkbox | POST/PUT |
| allowUserDataAccess / userDataAccess | nhân sự / loại | Checkbox / Select | POST/PUT |
| isActive / code / name | Hoạt động / Mã / Tên | Checkbox / Text | code create-only |
| save / cancel | Lưu / Huỷ | Button | POST\|PUT / clear |
| formError | validation / API | Text error | need*/offline |

## Screens / zones (ids only)
- DES-MOB-CHUC-VU · RG-02 · `#chucVuPage` · `#listPane` · `#formPane` · Me `#meChucVu`
- PNG: none · store manifest ok=false
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01..04 GET/POST/PUT integration/job-titles (+ init-data)
- T-IOS-CV/T-AND-CV done · T-QA-CV-01 FAIL · task_60c1458e review fix_gaps
- OUT: invent · ERP.* · DELETE · export · Master · e2e@review · implement@review

## Debt
- GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 (P0 block ship)
- Android emulator not attached at QA run

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/review/findings.md
- qa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/handoff/qa-compact.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/qa/store/cau-hinh-chuc-vu/CAPTURE.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/STATUS.md

<!-- compact schemaVersion=1 role=review feature=cau-hinh-chuc-vu taskId=task_60c1458e -->
