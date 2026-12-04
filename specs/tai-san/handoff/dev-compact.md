# Handoff compact — dev

schemaVersion: 1
feature: tai-san
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T20:35:00.000+07:00
taskId: task_6dccec7a
autoApprove: ON
e2eQa: ON (queued QA — **cấm** e2e @ Dev)

## Decisions
- changeScope: new_page (hub · wallet Live + 5 tiles toast + rowGis + AH-07 · **cấm** typed CRUD)
- formPattern: N/A (hub · no submit)
- mfe / be: native dual · BFF 3 GET proxy sẵn · Step 4b **N/A** · **cấm ERP.*** · **cấm** invent asset-hub · **cấm** mfeStdUrl
- route: `/tai-san` alias `/asset` · `#sc-tai-san` · peer cite AssetHub · **≠** cuc-tai-san · **cấm** overwrite
- GAP-F-TS-01/02: walletTitle first route / `—` · walletSub Live totalCount · **cấm** «32»
- sibling tiles/pending: toast VN pending_confirm · rowGis **nav** ban-do
- guestGate + Login → trang-chu / login next `/tai-san` · no GET guest
- VERIFY: iOS xcodegen+xcodebuild iPhone 17 Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- next: `/agent-qa*` (queued) · review pending

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tài sản | Text | LOOKUP |
| navBack | Trang chủ | BackButton | → trang-chu |
| btnReload | Làm mới | IconButton | re-GET 3 |
| guestGate/Login | Đăng nhập… | Empty+CTA | no GET |
| walletTitle/Sub | Tuyến / count | Wallet | API-01+02 Live |
| tileKcht..Adjust | 5 tiles | HubTile | toast sibling |
| rowGis | Xem bản đồ | ListRow | → ban-do |
| pending* | Draft + CTA | ListRow/Button | API-03 · ẩn khi 0 |
| toast.* | load/cand/sibling | Toast | cấm alert |

## Screens / zones (ids only)
- DES-MOB-TS `#sc-tai-san` · AH-02…AH-07 · guestGate
- formPattern=N/A · tabs:none
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/ios/index.html#sc-tai-san`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/prototype/android/index.html#sc-tai-san`
- states: default · loading · empty · error · guest

## API / tasks (ids only)
- API-01 GET integration/road-routes/search?page=1&pageSize=1
- API-02 GET integration/asset-types?page=1&pageSize=1
- API-03 GET ai-vision/asset-candidates?status=Draft&page=1&pageSize=20
- FormMode↔API: hub N/A · read-only GET
- Tasks: T-IOS-TAI-SAN done · T-AND-TAI-SAN done · T-BE n/a · T-QA-TAI-SAN pending
- AC: AC-TS-01..11 · AC-OUT-01
- OUT: invent asset-hub · ERP · mfeStdUrl · CRUD hub · gộp cuc-tai-san · e2e@Dev
- debt: sibling packs toast until pending_confirm

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/implement/android.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/handoff/team_lead-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/STATUS.md
