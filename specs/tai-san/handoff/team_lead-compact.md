# Handoff compact — team_lead

schemaVersion: 1
feature: tai-san
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T20:20:00.000+07:00
taskId: task_eff643d8
autoApprove: ON
route_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (hub · wallet Live + 5 tiles + rowGis + AH-07 · **cấm** typed CRUD/FilterBar/export)
- formPattern: N/A (hub · no submit)
- route_confirm: approve · `/tai-san` alias `/asset` · native `tai-san` · `#sc-tai-san`
- mfe / be: BFF 3 GET proxy · BE Linm.RMMS.WebService · Step 4b N/A · **cấm ERP.*** · **cấm** invent asset-hub · **cấm** mfeStdUrl
- GAP-F-TS-01/02: walletTitle first route / `—` · walletSub Live totalCount · **cấm** «32»
- T-IOS-TAI-SAN + T-AND-TAI-SAN = ready · T-BE-API/MIG = n/a · T-KIT = n/a
- entry: trang-chu → push hub · rowGis → ban-do done · tiles toast sibling pending_confirm
- peer: cite asset-hub · **≠** cuc-tai-san · **cấm** overwrite
- offline: hub mở · no write queue · GPS n/a
- next: /agent-dev-ios rồi /agent-dev-android · QA queued `/agent-qa-mobile`

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Tài sản | Text | LOOKUP |
| navBack | Trang chủ | BackButton | → trang-chu |
| btnReload | Làm mới | IconButton | re-GET 3 |
| guestGate/Login | Đăng nhập… | Empty+CTA | → trang-chu · no GET |
| walletTitle/Sub | Tuyến / count | Wallet | API-01+02 Live |
| tileKcht..Adjust | 5 tiles | HubTile | toast sibling |
| rowGis | Xem bản đồ | ListRow | → ban-do done |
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
- Tasks: T-IOS-TAI-SAN ready · T-AND-TAI-SAN ready · T-BE n/a · T-QA-TAI-SAN pending
- AC: AC-TS-01..11 · AC-OUT-01
- OUT: invent asset-hub · ERP · mfeStdUrl · CRUD hub · gộp cuc-tai-san · e2e@TL · auto-start siblings

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/task/tai-san.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/task/route_confirm.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/po/requirement.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/STATUS.md
