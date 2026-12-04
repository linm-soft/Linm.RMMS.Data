# Handoff compact — po

schemaVersion: 1
feature: nhat-ky
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:00:00.000Z
taskId: task_5ea424d8
changeScope: new_page

## Decisions
- Hub `/nhat-ky` only · resolve active road session → replace list · empty/error · **cấm** list/form/POST trên hub
- GET patrol/sessions (Đang tuần · self · pageSize=50) · pick first patrolType=Tuần đường
- hit → replace nhat-ky-session · miss → empty + CTA tuan-duong · error → banner · **cấm** fake
- **cấm** ERP.* · mfeStdUrl · FilterBar/export/typed CRUD · invent NhatKyController · demo rescan
- peer cite web-rmms-cam-journal · ≠ cong-viec-nhat-ky · siblings enqueue only
- Step 4b N/A · e2eQa queued QA
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Sổ nhật ký | LargeTitle | shell |
| loading | Đang tải… | Loading | GET boot |
| emptyTitle/Body | Chưa có ca / Mở ca… | Empty | no road |
| btnBackPatrol | Về tuần đường | PrimaryButton | → tuan-duong |
| sessionPick | (hidden) | — | pick → replace |
| loadError | Không tải được ca | Error | cấm fake |
| list/form/export | — | OUT | siblings |

## Screens / zones (ids only)
- S1 `#sc-nhat-ky` · TD-04 · loading · empty · error
- tabs/filter/toolbar/export=none
- reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)

## Action tree (ids)
- A-boot · A-hit-redirect · A-empty-cta · A-error · A-retry(opt)
- sibling: nhat-ky-session / moi / line · tuan-duong(CTA)

## Device AC (ids)
- AC-NK-01..10 · dual iOS+Android · live GET · no fake · no ERP · kit Linm

## API / tasks
- GET mobile-bff/api/v1/patrol/sessions only
- OUT: invent ctrl · journal write trên hub · ERP · mfeStdUrl
- T-*: Design next · Step 4b N/A

## real-data
- §A/B copied · §D none · §E loading/hit/empty/error/offline

## UNCLEAR
- (none)

## Full paths
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/nhat-ky-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/nhat-ky-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/STATUS.md
