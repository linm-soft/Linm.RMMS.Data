# Handoff compact — review

schemaVersion: 1
feature: van-de-moi
packKind: sheet
role: review
status: confirmed
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-20T08:04:06.000Z
taskId: task_a1208359
contentHash: sha256:van-de-moi-review-sheet-20261120
priorQaHash: sha256:van-de-moi-qa-sheet-20261120
priorDevHash: sha256:van-de-moi-dev-20261120
analyHash: sha256:van-de-moi-control-hint-20261120
autoApprove: ON
e2eQa: ON
review_confirm: approve
slash: /agent-review-mobile

## Decisions
- changeScope: new_page (BY-URL `/van-de/moi` · `#INC-N` · ≠ overwrite incident-create / phan-anh)
- formPattern: pick→form→INC-CAP→Create · PhotoRow→anh-vi-tri · sessions live-only · GPS deny · offline queue
- verdict: **PASS** · Must=0 · Risk E2E infra (GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01)
- design↔dev↔sa: zones + Incident/Patrol/Integration/Gis + Step 4b N/A aligned · **cấm** invent van-de*/ERP.*/mfeStdUrl
- dual code: iOS VanDeMoi + Android vandemoi · van-de FAB / trang-chu quick · Dev build prior PASS
- visual: skip (no CORE PNG) · **cấm** e2e/re-run ở Review
- debt: ResolvedOnSite→description · optional image-marks
- open questions: none
- next: pipeline review **confirmed** · residual re-QA capture ngoài role · **cấm** start role khác trong task
- mfe / be: native_dual · App→Mobile.Bff · Step 4b N/A · **cấm** mfeStdUrl · **cấm ERP.***

## Inventory (slim)
| id | label | result |
|----|-------|--------|
| pickTitle/formTitle | Chọn loại TS · Ghi sự cố | PASS dual |
| identify/assetGrid | Đã/Chưa · pick | PASS |
| kindPills / checklist | Loại · Hạng mục | PASS |
| photos/INC-CAP | Ảnh → anh-vi-tri | PASS |
| chainage/session/assignee | Tuyến·Km · Ca · NV | PASS live-only |
| gpsLock/severity/description | Định vị · Mức · Mô tả | PASS · GPS-DENY |
| resolvedOnSite/btnCreate | Xử lý tại chỗ · Tạo | PASS · debt append |

## Screens / zones (ids only)
- #INC-N · DES-MOB-INC-FORM · #sc-pick · #sc-form · #INC-CAP · validationBanner · assetCard · kindPills · checklist · photos · chainage · sessionStamp · assignee · gpsLock · severity · description · resolvedOnSite · btnCreate · gpsDeny · leaveConfirm
- PNG: **none** · reviewUrlIos/Android: prototype paths (design-compact)
- mfeStdUrl=cấm · demo=N/A · route `/van-de/moi`

## API / tasks (ids only)
- GET asset-types · checklist · sessions · gis/streets/search · POST incidents · files via anh-vi-tri
- T-IOS-VDM / T-AND-VDM: Dev PASS · T-QA-VDM: e2e FAIL residual · T-BE/T-BFF n/a
- OUT: invent API · ERP.* · checklist CRUD · itemsOrDemo · Step 4b · mfeStdUrl

## VERIFY
- artifact STATUS review: PASS
- code spot dual: PASS
- e2e/visual: residual Risk · **cấm** yarn e2e/build ở role này
- review_confirm: approve · autoApprove ON

## UNCLEAR
- none

## Full paths (Read only if needed)
- findings: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/review/findings.md
- prior qa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/handoff/qa-compact.md
- prior dev: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/handoff/dev-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-moi/STATUS.md
