# Handoff compact — po

schemaVersion: 1
feature: toi-gop-y
packKind: list
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T15:20:00.000Z
taskId: task_15761185
changeScope: new_page

## Decisions
- List inbox góp ý · 1 screen `FEEDBACK-LIST` · filter status chips · **cấm** typed CRUD / search UI / export
- Data: GET `integration/feedbacks?page=1&pageSize=50[&status=]` · **cấm invent** feedback/nhan-dan · **cấm ERP.***
- CTA «Gửi góp ý mới» → `toi-gop-y-moi` · row → `toi-gop-y-detail` · **không** write trên slug
- Parent back → `toi` `#meFeedback` · peer `feedback` P1 **không** overwrite
- Title = screenName\|\|code\|\|— · ICT datetime · dual kit · cấm mfeStdUrl / raw Alert
- CTX created · autoApprove ON · analy hash skip
- open questions: none · GAP-F-TGY-02 hard

## Screens / zones (ids only)
- FEEDBACK-LIST · btnNew · statusFilter · row.card · loading/empty/error
- reviewUrl= (Design next)
- peerStdUrl= — (native)
- demo=N/A · filter=status chips · export=none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | LargeTitle | Góp ý hệ thống |
| btnNew | Button primary | → toi-gop-y-moi |
| statusFilter | Chip filter | ''·pending·confirmed·doing·done·rejected |
| listEmpty | Text empty | Chưa có góp ý. |
| listError | Text error | Không tải được… |
| row.screenName | Text | screenName\|\|code\|\|— |
| row.status | Badge | statusLabel |
| row.senderName / ticket* / confirmNote | Text meta | optional hide |
| row.submittedAt | Text datetime | ICT · — |
| search / export / body | OUT | cấm invent |

## Action tree (ids)
- toi-gop-y (this) · back → toi · filter/refresh GET · new → toi-gop-y-moi · row → toi-gop-y-detail

## Device AC (ids)
- AC-TGY-01..14 · open/bind/empty/fail/filter/title/meta/CTA/row/back/dual/no-search/auth

## API / gaps
- GET integration/feedbacks only on slug
- OUT: search UI · create/status/files · invent paths · ERP.*
- Gaps: F-TGY-01/02 · MOB-TGY-NAV/DATA/PEER · DEP-MOI · DEP-DETAIL

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y/po/requirement.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-gop-y.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-action-tree.md
