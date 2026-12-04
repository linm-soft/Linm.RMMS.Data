# Handoff compact — dev

schemaVersion: 1
feature: hoat-dong-tai-san
packKind: hub
role: dev
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-20T08:45:00.000Z
taskId: task_f3b0a225
contentHash: sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec
priorHash: sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec

## Decisions
- changeScope: new_page (native dual · URL-MAP `/hoat-dong/tai-san` · api —)
- formPattern: N/A (hub · no submit)
- mfe / be: native · **cấm ERP.*** · **cấm mfeStdUrl** · BFF none · Step 4b N/A
- route_a: `#sc-hoat-dong-tai-san` · LAY-ASSET · PH-HUB · data-testid=hoat-dong-tai-san · nest under hoat-dong
- CTA assetSearch → twin share CucTaiSanTraCuu (`/hoat-dong/tai-san/tra-cuu`) · 6 tiles toast placeholder · focus query scroll
- GAP-LAY-HUB-7: no asset row on hoat-dong root · deep link entry only
- peer: cuc-tai-san done (cite · **cấm** overwrite)
- sibling: hoat-dong-tai-san-tra-cuu pending_confirm (wire only · **cấm** auto start)
- autoApprove: ON · e2eQa queued QA · **cấm** e2e ở Dev
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | LOOKUP assetTitle |
| navBack | Quay lại | BackButton | → hoat-dong |
| tileRoad..Other | 6 loại TS | HubTile | placeholder · toast only |
| tilePending | Chưa có màn hình. | Text | LOOKUP placeholder |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA | → tra-cuu twin |
| focus | ?focus= | Scroll | tile id |

## Screens / zones (ids only)
- DES-MOB-HOAT-DONG-TAI-SAN `#sc-hoat-dong-tai-san` · HUB · CTA
- iOS: `Presentation/Features/HoatDongTaiSan/*`
- Android: `presentation/feature/hoatdongtaisan/*`
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/prototype/ios/index.html#sc-hoat-dong-tai-san
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/prototype/android/index.html#sc-hoat-dong-tai-san
- peerStdUrl=— · mfeStdUrl=—

## API / tasks (ids only)
- BFF: none · APIs: — · FormMode↔API: N/A · Step 4b N/A
- T-IOS-HOAT-DONG-TAI-SAN · T-AND-HOAT-DONG-TAI-SAN = done
- Gates: xcodegen+xcodebuild iPhone 17 Pro PASS · assembleDebug PASS · BFF dotnet build PASS
- debt: sibling tra-cuu pending · 6 tile product screens placeholder · no parent row
- next: /agent-qa-mobile · OUT: invent hub API · invent tile routes · ERP · mfeStdUrl · gộp AssetHub/CucTaiSan

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/implement/android.md
- prior tl: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/handoff/team_lead-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/STATUS.md
