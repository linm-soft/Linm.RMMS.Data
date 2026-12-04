# Handoff compact — review

schemaVersion: 1
feature: phan-anh
packKind: sheet
role: review
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T13:35:00.000Z
taskId: task_9db41400
contentHash: sha256:phan-anh-review-sheet-20261120
priorQaHash: sha256:phan-anh-qa-sheet-20261120
priorDevHash: sha256:phan-anh-dev-20261120
analyHash: sha256:phan-anh-control-hint-20261120
autoApprove: ON
e2eQa: ON
review_confirm: approve
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (BY-URL `/phan-anh` · `#FR-REFLECT` · ≠ overwrite field-reflect / van-de-moi)
- formPattern: pick→form→Create · PhotoRow→anh-vi-tri · sessions live-only · GPS deny · offline queue
- verdict: **PASS** · Must=0 · Risk E2E infra (GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01)
- design↔dev↔sa: zones + Incident/Patrol/Integration/Gis + Step 4b N/A aligned · **cấm** invent phan-anh*/ERP.*/mfeStdUrl
- dual code: iOS PhanAnh + Android phananh · Field hub entry · Dev build prior PASS
- visual: skip (no CORE PNG) · **cấm** e2e/re-run ở Review
- debt: ResolvedOnSite→description append · checklist soft fallback local KCHT
- open questions: none
- next: pipeline review **confirmed** · residual re-QA capture ngoài role · **cấm** start role khác trong task
- mfe / be: native_dual · App→Mobile.Bff · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| sheetTitle | Phản ánh hiện trường | PASS dual |
| identify/assetGrid | Đã/Chưa · pick | PASS |
| kindPills / checklist | Loại · Hạng mục | PASS · debt soft KCHT |
| photos/addPhoto | Ảnh → anh-vi-tri | PASS |
| chainage/session/assignee | Tuyến·Km · Ca · NV | PASS live-only |
| gpsLock/severity/description | Định vị · Mức · Mô tả | PASS · GPS-DENY |
| resolvedOnSite/btnCreate | Xử lý tại chỗ · Tạo | PASS · debt append |

## Screens / zones (ids only)
- #FR-REFLECT · FR-00 · #sc-pick · #sc-form · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- PNG: **none** · reviewUrlIos/Android: prototype paths (design-compact)
- mfeStdUrl=cấm · demo=N/A · route `/phan-anh`

## API / tasks (ids only)
- GET asset-types · checklist · sessions · gis/streets/search · POST incidents · files via anh-vi-tri
- T-IOS-PA / T-AND-PA: Dev PASS · T-QA-PA: e2e FAIL residual · T-BE/T-BFF n/a
- OUT: invent API · ERP.* · checklist CRUD · itemsOrDemo · Step 4b · mfeStdUrl

## VERIFY
- artifact STATUS review: PASS
- code spot dual: PASS
- e2e/visual: residual Risk · **cấm** yarn e2e/build ở role này
- review_confirm: approve · autoApprove ON

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/review/findings.md
- prior qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/handoff/qa-compact.md
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phan-anh/STATUS.md
