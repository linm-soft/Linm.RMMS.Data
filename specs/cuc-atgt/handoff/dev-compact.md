# Handoff compact — dev

schemaVersion: 1
feature: cuc-atgt
packKind: hub
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T14:05:00.000+07:00
contentHash: sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1
analyHash: sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1
taskId: task_cecead0a
autoApprove: ON
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page
- formPattern: N/A (hub · no form)
- mfe / be: native · `/cuc/atgt` · api — · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- T-IOS-HUB + T-AND-HUB done · T-BE n/a
- VERIFY: iOS xcodegen+iPhone17Pro PASS · Android assembleDebug PASS · BFF dotnet build PASS
- twin pending_confirm: hoat-dong-atgt (cấm auto start)
- cấm invent row `to` · listDeferred · Safety* · typed CRUD
- next: /agent-qa* (e2eQa queued · **cấm** e2e@dev)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | An toàn giao thông | Text | LOOKUP safetyTitle · shield |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| heroPhoto | (safety) | Image | bg-safety-hq · decorative |
| rowReport | Báo cáo An toàn giao thông | PlaceholderRow | no to · pending |
| rowResult | Kết quả xử lý | PlaceholderRow | no to · pending |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP placeholder |

## Screens / zones (ids only)
- DES-MOB-CUC-ATGT `#sc-cuc-atgt` · `LAY-ATGT` · `PH-HUB` · data-testid=cuc-atgt
- DES-MOB-CUC-ATGT-HUB
- tabs: none
- states: #guest · ?focus=safetyReport|safetyResult
- mfeStdUrl: —

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none · BFF: none
- Tasks: T-IOS-HUB done · T-AND-HUB done · T-BE n/a · T-QA-E2E pending
- AC: AC-AUTH · AC-HUB-STATIC · AC-FOCUS/BACK · AC-OFFLINE · AC-OUT
- Gates: tz_na / xco_na / share_na
- debt: twin pending_confirm · listDeferred do-not-mount

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/implement/android.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/handoff/team_lead-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/STATUS.md
