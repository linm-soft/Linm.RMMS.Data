# Handoff compact — dev

schemaVersion: 1
feature: thong-bao
packKind: list
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T10:25:00.000Z
taskId: task_98ba53a3
autoApprove: ON
e2eQa: ON (queued — QA only)
changeScope: new_page
formPattern: N/A
route_confirm: route_a
contentHashPrior: sha256:thong-bao-analy-20261119
tlContentHash: sha256:thong-bao-tl-task-20261119a
devContentHash: sha256:thong-bao-dev-impl-20261119a

## Decisions
- NEW `/thong-bao` DES-MOB-INBOX dual · Home bell + Me notify retarget · peer `ops` **không** overwrite
- GET inbox page=1 pageSize=50 · POST mark-read · fail giữ unread · offline **no queue**
- Guest Empty+CTA → openLogin next=/thong-bao · reload toolbar · §B priority/type/sentAt\|\|createdAt ICT
- Step 4b **SKIP** · BFF Notification **DONE** · **cấm** mfeStdUrl / ERP.* / filter / mark-all / detail
- VERIFY: iOS xcodegen+iPhone17Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet **PASS**
- open questions: none

## Inventory (slim)
| id | controlHint | Dev |
|----|-------------|-----|
| pageTitle | LargeTitle/TopBar | Thông báo · page-title |
| btnReload | Toolbar | Làm mới · btn-reload |
| guestGate | Empty+CTA | → login /thong-bao |
| listEmpty/error | EmptyChrome | + retry |
| row.title/unread/chips/sentAt | LinmListRow | §B bind |
| markRead | Row unread | POST · toast |

## Screens / zones (ids only)
- DES-MOB-INBOX · OP-02 · OP-03 · OP-04 · OP-06 · sc-thong-bao
- mfeStdUrl=cấm · peerStdUrl= — · real_view_parity=v1

## API / tasks (ids only)
- GET notification/inbox?page=1&pageSize=50
- POST notification/inbox/{id}/mark-read
- T-IOS-LIST/MARK · T-AND-LIST/MARK **done** · T-BFF/BE n/a
- next: /agent-qa-mobile (e2e queued)

## Debt
- none blocking · GAP-F-TB-01/02 OUT

## UNCLEAR
- none

## Full paths
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/thong-bao/STATUS.md
