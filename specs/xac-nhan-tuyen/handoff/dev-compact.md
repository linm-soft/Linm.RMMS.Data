# Handoff compact — dev

schemaVersion: 1
feature: xac-nhan-tuyen
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T17:00:00.000Z
taskId: task_401adf38
autoApprove: ON
e2eQa: ON
slash: /agent-dev-ios + /agent-dev-android
changeScope: new_page
analyHash: sha256:xnt-hint-20261119a
bffContentHash: sha256:xnt-bff-20261119a

## Decisions
- formPattern: multi-row RouteChainage + manager checkbox + primary confirm
- thisAction: Sheet ROUTE-CONFIRM · GET profile hydrate · POST route-confirm · search · **không** gộp toi-ly-trinh
- parent: shell needsRouteConfirm · sibling toi-ly-trinh?cap-nhat=1
- mfeStdUrl: — (**cấm**)
- mfe / be: native · reuse BFF ConfirmRoute+profile+search · Step4b SKIP · T-BE n/a · **cấm ERP.***
- BY-URL: `/xac-nhan-tuyen` · qs `cap-nhat=1` updating
- success: !updating → /trang-chu · updating → /toi/ly-trinh · hide tab bar
- kit: LinmTopBar · LinmToggle (Checkbox) · RouteChainage rows · LinmPrimaryButton · formError dual
- build: iOS xcodegen+xcodebuild iPhone 17 Pro **PASS** · Android assembleDebug **PASS** · BFF dotnet build **PASS**
- e2e ids: rmms-route-confirm-page · isManager · route* · addRoute · formError · save
- OUT: invent xac-nhan-tuyen · ERP.* · filter · export · CRUD · GIS draw · Step 4b
- open questions: none
- next: `/agent-qa-mobile` · e2eQa ON queued · **cấm** e2e ở Dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Xác nhận / Cập nhật | LargeTitle | query cap-nhat |
| lead | lead copy | Text | static |
| isManager | Tôi là quản lý | Checkbox/Toggle | POST isManager |
| routeHint | needOne / managerHint | Text hint | routeRequired |
| route.routeCode | Tuyến đường | Search | road-routes/search |
| route.kmFrom / kmTo | Từ km / Đến km | Number | segments[] |
| route.locate | Lấy vị trí | Button | GPS soft |
| addRoute / removeRoute | Thêm / Xóa | Button secondary | client rows |
| save | Xác nhận | Button primary | POST route-confirm |
| formError | validation / API / offline | Text error | GAP-F-XNT-01 |

## Screens / zones (ids only)
- S-XNT-01 · DES-MOB-ROUTE-CONFIRM · ROUTE-CONFIRM · data-testid=rmms-route-confirm-page
- filter=none · export=none · tabBar=hidden
- reviewUrlIos/Android = prototype/ios|android/index.html · peerStdUrl= — · mfeStdUrl=cấm

## API / tasks (ids only)
- API-01 GET auth/profile · API-02 POST route-confirm · API-03 GET road-routes/search
- **T-IOS-XNT** done · **T-AND-XNT** done · T-BE=n/a · T-KIT=n/a
- **T-QA-XNT-01** queued · deps=T-IOS-XNT,T-AND-XNT

## Debt
- none · DEP-XNT closed (sibling CTA navigates live)

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/task/xac-nhan-tuyen.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/xac-nhan-tuyen/STATUS.md
