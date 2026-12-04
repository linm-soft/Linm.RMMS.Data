# Handoff compact — design

schemaVersion: 1
feature: cuc-atgt
packKind: hub
role: design
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T07:00:00.000Z
taskId: task_e1eaf23f
autoApprove: ON
design_confirm: approve
e2eQa: ON (queued QA)
contentHash: sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1
analyHash: sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1
real_view_parity: v1

## Decisions
- changeScope: new_page (hub static · **cấm** typed CRUD · **cấm** invent row `to`)
- formPattern: N/A (hub · no form)
- design_confirm: approve (autoApprove=ON)
- real_view_parity: v1
- mfe / be: native · URL-MAP `/cuc/atgt` api — · BFF none · cấm ERP.* · cấm mfeStdUrl
- hashSkip: yes (GAP-DES-DEMO-RESCAN-01)
- open questions: none
- twin: hoat-dong-atgt = pending_confirm · cấm invent route
- CTA: 2 PlaceholderRow no-op · hero decorative ≠ map

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | An toàn giao thông | Text | LOOKUP safetyTitle · shield |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| heroPhoto | (safety) | Image | bg-safety-hq.jpg · decorative |
| rowReport | Báo cáo An toàn giao thông | PlaceholderRow | no to · pending · chart blue |
| rowResult | Kết quả xử lý | PlaceholderRow | no to · pending · bars |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP placeholder |

## Screens / zones (ids only)
- DES-MOB-CUC-ATGT `#sc-cuc-atgt` · `LAY-ATGT` · `PH-HUB` · data-testid=cuc-atgt
- DES-MOB-CUC-ATGT-HUB
- tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/prototype/ios/index.html#sc-cuc-atgt
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/prototype/android/index.html#sc-cuc-atgt
- peerStdUrl=—
- board: ios/index.html · android/index.html
- states: #guest · ?focus=safetyReport|safetyResult

## API / tasks (ids only)
- BFF: none · Step 4b N/A
- FormMode↔API: N/A
- AC: AC-AUTH · AC-HUB-STATIC · AC-FOCUS/BACK · AC-OFFLINE · AC-OUT
- next: /agent-sa-mobile (pending · GAP-PKT-ROLE-01)
- OUT: invent hub API · invent row to · listDeferred · Safety* · ERP · mfeStdUrl · gộp twin · asset ATGT tile

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/ux-analy.md
- html-to-native: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-atgt-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-atgt-real-data.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/STATUS.md
