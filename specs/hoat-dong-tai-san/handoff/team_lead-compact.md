# Handoff compact — team_lead

schemaVersion: 1
feature: hoat-dong-tai-san
packKind: hub
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T08:35:00.000Z
contentHash: sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec
taskId: task_be7e6f55

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- route_confirm: approve (route_a) · `/hoat-dong/tai-san` · `#sc-hoat-dong-tai-san`
- ios/android/be_repo_confirm: confirm · scaffold_new N/A · T-KIT n/a · T-BE n/a
- mfe / be: native · URL-MAP `/hoat-dong/tai-san` api — · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- FormMode↔API: N/A · TZ/XCO/SHARE: tz_na / xco_na / share_na
- 6 tiles: placeholder · tap toast LOOKUP placeholder · cấm invent tile routes
- CTA P1: assetSearch → hoat-dong-tai-san-tra-cuu (pending_confirm · wire only · cấm auto start)
- peer: cuc-tai-san done (cite · không overwrite)
- GAP-LAY-HUB-7: không row trên hoat-dong root · entry deep link / activity base
- live gap: HoatDongTaiSan MISSING dual · hub exact deep link MISSING
- open questions: none
- autoApprove: ON → Dev dual
- e2eQa: ON queued · cấm e2e ở TL

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | LOOKUP assetTitle |
| navBack | Quay lại | BackButton | → hoat-dong |
| tileRoad..Other | 6 loại TS | HubTile | placeholder · no nav |
| tilePending | Chưa có màn hình. | Text | LOOKUP placeholder |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA | → tra-cuu pending |
| focus | ?focus= | Scroll | chrome only |

## Screens / zones (ids only)
- DES-MOB-HOAT-DONG-TAI-SAN `#sc-hoat-dong-tai-san` · `LAY-ASSET` · `PH-HUB` · `data-testid=hoat-dong-tai-san`
- DES-MOB-HOAT-DONG-TAI-SAN-HUB · DES-MOB-HOAT-DONG-TAI-SAN-CTA
- tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/prototype/ios/index.html#sc-hoat-dong-tai-san
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/prototype/android/index.html#sc-hoat-dong-tai-san

## API / tasks (ids only)
- BFF: none · T-BE-*: n/a · Step 4b N/A
- T-IOS-HOAT-DONG-TAI-SAN · T-AND-HOAT-DONG-TAI-SAN · T-QA-HOAT-DONG-TAI-SAN
- next: /agent-dev-ios + /agent-dev-android · then /agent-qa-mobile
- sibling: hoat-dong-tai-san-tra-cuu=pending_confirm · peer cuc-tai-san=done
- OUT: invent API/tile routes · ERP · mfeStdUrl · gộp AssetHub/TaiSan/list · overwrite cuc

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/task/hoat-dong-tai-san.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/design.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/html-to-native-map.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/po/requirement.md
- prior sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/STATUS.md
