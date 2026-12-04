# Handoff compact — dev

schemaVersion: 1
feature: cuc-tai-san
packKind: hub
role: dev
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T02:00:00.000Z
taskId: task_9073ef7a
contentHash: sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522
priorHash: sha256:e93c26e19ebb542308071a73262c85284bfaa2b5fb92bfc8cb4ba9b1a10e2522

## Decisions
- changeScope: new_page (native dual · URL-MAP `/cuc/tai-san` · api —)
- formPattern: N/A (hub · no submit)
- mfe / be: native · **cấm ERP.*** · **cấm mfeStdUrl** · BFF none · Step 4b N/A
- route_a: `#sc-cuc-tai-san` · LAY-ASSET · PH-HUB · data-testid=cuc-tai-san · nest under cuc-dbvn
- CTA assetSearch → cuc-tai-san-tra-cuu · 6 tiles toast placeholder · focus query scroll
- autoApprove: ON · e2eQa queued QA
- twin: hoat-dong-tai-san pending_confirm (cấm auto start)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | LOOKUP assetTitle |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| tileRoad..Other | 6 loại TS | HubTile | placeholder · toast only |
| tilePending | Chưa có màn hình. | Text | LOOKUP placeholder |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA | → tra-cuu |
| focus | ?focus= | Scroll | tile id |

## Screens / zones (ids only)
- DES-MOB-CUC-TAI-SAN `#sc-cuc-tai-san` · HUB · CTA
- iOS: `Presentation/Features/CucTaiSan/*`
- Android: `presentation/feature/cuctaisan/*`
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/ios/index.html#sc-cuc-tai-san
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/android/index.html#sc-cuc-tai-san
- peerStdUrl=— · mfeStdUrl=—

## API / tasks (ids only)
- BFF: none · APIs: — · FormMode↔API: N/A · Step 4b N/A
- T-IOS-CUC-TAI-SAN · T-AND-CUC-TAI-SAN = done
- Gates: xcodegen+xcodebuild iPhone 17 Pro PASS · assembleDebug PASS · BFF dotnet build PASS
- debt: twin pending · 6 tile product screens placeholder · Android heap 4g
- next: /agent-qa-mobile · OUT: invent hub API · invent tile routes · ERP · mfeStdUrl · gộp AssetHub

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/implement/android.md
- prior tl: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/handoff/team_lead-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/STATUS.md
