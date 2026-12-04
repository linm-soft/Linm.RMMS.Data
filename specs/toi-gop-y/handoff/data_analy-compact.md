# Handoff compact — data_analy

schemaVersion: 1
feature: toi-gop-y
packKind: list
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T08:12:21.000Z
taskId: task_8119d3d2

## Decisions
- changeScope: new_page (list inbox · filter status · **cấm** typed CRUD)
- formPattern: N/A (list + chips + CTA/nav sibling)
- mfe / be: BY-URL `/toi/gop-y` → FeedbackListPage · GET `integration/feedbacks` · AppFeedbacksController · **cấm ERP.***
- parent: `toi` `#meFeedback` · back only
- siblings: `toi-gop-y-moi` (POST create) · `toi-gop-y-detail` (GET+status) — **không** gộp
- peer: `feedback` P1 sheet — **không** overwrite
- CTX: MISSING — PO tạo từ packet
- open questions: none
- filter: status chips · export: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Góp ý hệ thống | LargeTitle | lookup title |
| btnNew | Gửi góp ý mới | Button primary | → toi-gop-y-moi |
| statusFilter | Tất cả…Loại bỏ | Chip filter | query status |
| row.screenName | title | Text | screenName\|\|code\|\|— |
| row.status | badge | Badge | statusLabel |
| row.senderName | Người gửi | Text meta | optional |
| row.ticket* / confirmNote | meta | Text meta | optional |
| row.submittedAt | datetime | Text datetime | ICT |
| search / export / body | — | OUT | cấm invent |

## Screens / zones (ids only)
- FEEDBACK-LIST · data-phone-frame=430 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=status chips · export=none

## API / tasks (ids only)
- GET integration/feedbacks?page=1&pageSize=50[&status=]
- OUT: search UI · create/status/files · nhan-dan/gop-ys · invent api/v1/feedback
- siblings: toi-gop-y-moi · toi-gop-y-detail (STATUS draft)
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: load/filter/empty/CTA-nav/row-nav

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-gop-y.md (MISSING · PO)
