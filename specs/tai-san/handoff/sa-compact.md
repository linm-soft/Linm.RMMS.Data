# Handoff compact — sa

schemaVersion: 1
feature: tai-san
packKind: hub
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T13:25:00.000Z
taskId: task_8c6e3da3

## Decisions
- changeScope: new_page (hub · wallet Live + 5 tiles + rowGis + AH-07 · **cấm** typed CRUD/FilterBar/export)
- formPattern: N/A (hub · no submit)
- solution_confirm: approve (autoApprove ON)
- FormMode↔API: hub N/A · read-only GET on appear + reload (API-01…03)
- entity/migration: none · Step 4b N/A · T-BE n/a
- TZ: tz_na · XCO: xco_na · SHARE: n/a
- mfe / be: native dual · BFF `mobile-bff/api/v1` · BackendRoot Linm.RMMS.WebService · **cấm ERP.*** · **cấm** AssetHubController / invent `api/v1/asset-hub`
- offline: no queue · hub vẫn mở · GPS n/a · camera n/a
- GAP-F-TS-01/02: walletTitle first route / `—` · walletSub Live totalCount · **cấm** «32»
- sibling: toast VN pending_confirm · rowGis **nav** ban-do done · **≠** cuc-tai-san
- peer: cite asset-hub · **cấm** overwrite
- open questions: none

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
- peerStdUrl= — · real_view_parity=v1

## API / tasks (ids only)
- API-01 GET integration/road-routes/search?page=1&pageSize=1
- API-02 GET integration/asset-types?page=1&pageSize=1
- API-03 GET ai-vision/asset-candidates?status=Draft&page=1&pageSize=20
- FormMode↔API: hub N/A
- Gates: TZ=tz_na · XCO=xco_na · SHARE=n/a
- T-*: T-IOS-TAI-SAN · T-AND-TAI-SAN · T-BE n/a
- next: /agent-tl-mobile · e2eQa queued QA
- OUT: invent asset-hub · ERP · mfeStdUrl · CRUD hub · gộp cuc-tai-san

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/ui/design.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san/STATUS.md
