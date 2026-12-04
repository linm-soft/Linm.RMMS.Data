# Handoff compact — dev

schemaVersion: 1
feature: cuc-thien-tai
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T13:00:00.000+07:00
contentHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba
analyHash: sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba
taskId: task_b262ea61
autoApprove: ON
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · `/cuc/thien-tai` · api — · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- T-IOS-HUB + T-AND-HUB done · T-BE n/a
- VERIFY: iOS xcodegen+iPhone17Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- twin pending_confirm: hoat-dong-thien-tai (cấm auto start)
- cấm invent row `to` · listDeferred · Forecast* · typed CRUD
- next: /agent-qa* (e2eQa queued · **cấm** e2e@dev)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Phòng chống thiên tai | Text | LOOKUP stormTitle · cloud |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| heroPhoto | (storm) | Image | bg-storm-hq · decorative |
| rowDoc | Văn bản chỉ đạo | PlaceholderRow | no to · pending |
| rowForecast | Dự báo | PlaceholderRow | no to · pending |
| rowWork | Hoạt động | PlaceholderRow | no to · pending |
| rowResult | Kết quả | PlaceholderRow | no to · pending |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP placeholder |

## Screens / zones (ids only)
- DES-MOB-CUC-THIEN-TAI `#sc-cuc-thien-tai` · `LAY-STORM` · `PH-HUB` · data-testid=cuc-thien-tai
- DES-MOB-CUC-THIEN-TAI-HUB
- tabs: none
- states: #guest · ?focus=stormDoc|stormForecast|stormWork|stormResult
- mfeStdUrl: —

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none · BFF: none
- Tasks: T-IOS-HUB done · T-AND-HUB done · T-BE n/a · T-QA-E2E pending
- AC: AC-HUB-01..07 · AC-OUT-01
- Gates: tz_na / xco_na / share_na
- debt: twin pending_confirm · listDeferred do-not-mount

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/implement/android.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/handoff/team_lead-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/STATUS.md
