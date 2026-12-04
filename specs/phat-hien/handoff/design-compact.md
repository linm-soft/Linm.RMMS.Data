# Handoff compact — design

schemaVersion: 1
feature: phat-hien
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T01:55:00.000Z
taskId: task_87d9f102
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHash: sha256:phat-hien-des-hub-20261120a
analyHash: sha256:phat-hien-ctrl-hub-20261120a
hashSkip: yes

## Decisions
- changeScope: new_page (hub · FindingEntryPage · **cấm** typed CRUD / gộp FIND-*)
- formPattern: N/A (hub · GET sessions → replace list · empty → /tuan-kiem · guest → login)
- kit_missing_confirm: N/A · reuse hub kit dual (cite tuan-kiem)
- mfe / be: native_dual · BFF patrol/sessions · **cấm** ERP.* · invent phat-hien · mfeStdUrl
- peer: cite tuan-kiem · web-rmms-cam-finding · children enqueue riêng
- design_confirm: approve (autoApprove=ON)
- hash skip: **cấm** re-scan demo (GAP-DES-DEMO-RESCAN-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Phiếu phát hiện | LargeTitle | TK-02 |
| loading | Đang tải… | Loading | GET sessions |
| emptyTitle+hint | Chưa có đợt | Empty | + mở đợt tuần kiểm |
| btnToInspect | Về tuần kiểm | Button primary | → /tuan-kiem |
| errorText | (message) | Text error | toast/inline |
| resolve.sessionId | (nav) | Nav replace | first inspect |
| guestLogin | Đăng nhập | Button primary | !auth |

## Screens / zones (ids only)
- DES-MOB-PH-HUB `#sc-phat-hien` · TK-02 · loading · empty · error · guest · resolve
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/prototype/ios/index.html#sc-phat-hien
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/prototype/android/index.html#sc-phat-hien
- peerStdUrl=— · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo=N/A · route `/phat-hien` · filter=none · export=none

## API / tasks (ids only)
- GET patrol/sessions?status=Đang tuần&audience=self · filter patrolType=Tuần kiểm
- OUT: invent phat-hien · ERP · mfeStdUrl · findings CRUD · multi-pick · hardcode sessionId
- Gaps: GAP-MOB-PH-NAV/SCR/API/ACT/KIT-01 PASS design · Step 4b N/A
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next) · e2e = QA only

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phat-hien-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/phat-hien-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/STATUS.md
