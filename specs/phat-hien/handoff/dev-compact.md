# Handoff compact — dev

schemaVersion: 1
feature: phat-hien
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:55:00.000Z
taskId: task_a157e1c5
autoApprove: ON
e2eQa: ON
contentHash: sha256:phat-hien-dev-hub-20261120a
priorSaHash: sha256:phat-hien-sa-hub-20261120a
priorDesignHash: sha256:phat-hien-des-hub-20261120a
priorTlHash: sha256:phat-hien-sa-hub-20261120a
bffContentHash: sha256:phat-hien-bff-hub-20261120a
analyHash: sha256:phat-hien-ctrl-hub-20261120a

## Decisions
- changeScope: new_page (hub FindingEntryPage · **cấm** typed CRUD / gộp FIND-* / ERP.*)
- formPattern: N/A (hub resolve · GET sessions → replace session · empty → /tuan-kiem · guest → login)
- route_confirm: route_a (`/phat-hien` → `#sc-phat-hien`)
- thisAction: Hub only · GET×1 · filter patrolType=Tuần kiểm · first isActive · **không** findings CRUD
- mfe / be: native_dual · **cấm** mfeStdUrl · App→Bff only · Step 4b SKIP · T-BE n/a
- empty: live-only [] → Empty+btnToInspect · **cấm** fake session
- offline: GET fail → errorText + toast · **cấm** invent offline API
- GPS: N/A hub
- kit: reuse hub dual (cite nhat-ky / tuan-kiem)
- peer: cite tuan-kiem · nhat-ky · web-rmms-cam-finding · **cấm** overwrite
- siblings: phat-hien-session/moi/review/sua/detail (pending · hit = toast pending)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Phiếu phát hiện | LargeTitle | TK-02 |
| loading | Đang tải… | Loading | GET sessions |
| emptyTitle+hint | Chưa có đợt | Empty | + mở đợt tuần kiểm |
| btnToInspect | Về tuần kiểm | Button primary | → /tuan-kiem |
| errorText | (message) | Text error | toast/inline + retry |
| resolve.sessionId | (nav) | Nav replace | first inspect · toast sibling |
| guestLogin | Đăng nhập | Button primary | !auth |

## Screens / zones (ids only)
- DES-MOB-PH-HUB `#sc-phat-hien` · TK-02 · loading · empty · error · guest · resolve
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/prototype/ios/index.html#sc-phat-hien
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/prototype/android/index.html#sc-phat-hien
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- demo=N/A · route `/phat-hien`

## API / tasks (ids only)
- API-01 GET patrol/sessions?audience=self&page=1&pageSize=50&patrolType=Tuần kiểm · filter isActive
- T-PH-IOS-01..03 **done** · T-PH-AND-01..03 **done** · T-BE n/a · T-PH-QA-01 queued
- Build: iOS xcodegen+xcodebuild iPhone 17 Pro Max PASS · Android assembleDebug PASS · BFF dotnet build PASS
- OUT: invent PhatHienController · ERP · mfeStdUrl · findings CRUD · hardcode sessionId · Step 4b
- Debt: sibling session pack pending_confirm (toast only on hit)
- next: /agent-qa-mobile · GAP-PKT-ROLE-01 stop · **cấm** Dev e2e

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/task/phat-hien.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/STATUS.md
