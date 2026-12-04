# Handoff compact — team_lead

schemaVersion: 1
feature: thong-bao
packKind: list
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T10:20:00.000Z
taskId: task_583b85f7
autoApprove: ON
e2eQa: ON
changeScope: new_page
formPattern: N/A
route_confirm: route_a
contentHashPrior: sha256:thong-bao-analy-20261119
solutionContentHash: sha256:thong-bao-sa-sol-20261119a

## Decisions
- List inbox OP-02 `/thong-bao` · DES-MOB-INBOX · reload + unread mark-read · guest → trang-chu
- **cấm** typed CRUD / filter / export / detail / mark-all · GAP-F-TB-01/02 OUT
- Domain Notification · GET inbox + POST mark-read · BFF/BE **DONE** · Step 4b **SKIP** · **cấm ERP.*** · **cấm** invent api/v1/ops
- Peer `ops` `#sc-ops` same API · **không** overwrite · native dual · **cấm** mfeStdUrl
- kit: implement_kit reuse · T-KIT **n/a** · demo=N/A · offline mark **no queue**
- Tasks: T-IOS-LIST/MARK · T-AND-LIST/MARK · T-BFF/BE **n/a** · T-QA queued
- open questions: none

## Inventory (slim)
| id | controlHint | TL assign |
|----|-------------|-----------|
| pageTitle | LargeTitle | T-IOS/AND-LIST |
| btnReload | Toolbar | T-IOS/AND-LIST |
| guestGate | Empty+CTA | T-IOS/AND-LIST → trang-chu |
| listEmpty/error | EmptyChrome | T-IOS/AND-LIST |
| row.title/unread/chips/sentAt | ListRow+meta | T-IOS/AND-LIST |
| markRead | Row action | T-IOS/AND-MARK |
| filter/export/detail/mark-all | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-INBOX · OP-02 · OP-03 · OP-04 · OP-06
- filter=none · export=none · toolbar=reload · Leave N/A
- route_a · peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/ui/prototype/android/index.html

## API / tasks (ids only)
- GET notification/inbox?page=1&pageSize=50
- POST notification/inbox/{id}/mark-read
- OUT: filter · mark-all · detail · invent ops · ERP.*
- T-IOS-LIST · T-IOS-MARK · T-AND-LIST · T-AND-MARK · T-BFF/BE n/a · T-QA-TB
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile (e2e queued)

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/task/thong-bao.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/handoff/sa-compact.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/STATUS.md
