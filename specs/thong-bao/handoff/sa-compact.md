# Handoff compact — sa

schemaVersion: 1
feature: thong-bao
packKind: list
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T10:12:00.000Z
taskId: task_1a3fe78b
autoApprove: ON
e2eQa: ON
solution_confirm: approve
changeScope: new_page
formPattern: N/A
contentHashPrior: sha256:thong-bao-analy-20261119
solutionContentHash: sha256:thong-bao-sa-sol-20261119a

## Decisions
- List inbox OP-02 · reload + unread mark-read · **cấm** typed CRUD / filter / export / detail / mark-all
- Domain Notification · BFF `NotificationInboxMobileController` · **DONE** live · Step 4b **SKIP**
- GET `notification/inbox?page=1&pageSize=50` · POST `…/{id}/mark-read` · **cấm** invent `api/v1/ops` · **cấm ERP.***
- Offline **no queue** · mark-read online-only · GPS **n/a** · Push overview = parent
- Gates: tz_bind · xco_na · share_na · solution_confirm=approve (autoApprove)
- Peer `ops` same API · **không** overwrite · native dual · **cấm** mfeStdUrl
- open questions: none · GAP-F-TB-01/02 hard OUT

## Inventory (slim)
| id | controlHint | SA bind |
|----|-------------|---------|
| pageTitle | LargeTitle | static |
| btnReload | Toolbar | GET refetch |
| guestGate | Empty+CTA | local → trang-chu |
| listEmpty/error | Text | local · retry GET |
| row.title | Text | Title |
| row.unreadBadge | Badge | IsUnread |
| row.priority/type | Chip | Priority/Type hide empty |
| row.sentAt | datetime ICT | SentAt\|\|CreatedAt |
| markRead | Row action | POST mark-read |
| filter/export/detail/mark-all | OUT | cấm invent |

## Screens / zones (ids only)
- DES-MOB-INBOX · OP-02 · OP-03 · OP-04 · OP-06
- filter=none · export=none · toolbar=reload · Leave N/A
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1

## API / tasks (ids only)
- GET notification/inbox?page=1&pageSize=50
- POST notification/inbox/{id}/mark-read
- OUT: filter UI · mark-all · detail · invent ops · ERP.* · overview (parent)
- T-IOS/AND-LIST · T-IOS/AND-MARK · T-BFF/BE **n/a**
- next: /agent-team-lead-mobile · then /agent-dev-ios + /agent-dev-android · QA e2e queued

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/thong-bao-bff-endpoints.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/STATUS.md
