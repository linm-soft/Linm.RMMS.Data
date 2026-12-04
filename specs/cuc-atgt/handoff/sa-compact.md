# Handoff compact — sa

schemaVersion: 1
feature: cuc-atgt
packKind: hub
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T07:15:00.000Z
contentHash: sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1
taskId: task_9fb159ee
autoApprove: ON
solution_confirm: approve
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (hub static · formPattern=N/A · **cấm** typed CRUD / Lưu)
- solution_confirm: approve (autoApprove=ON · task_9fb159ee)
- mfe / be: native · URL-MAP `/cuc/atgt` api — · BFF none · Step 4b N/A · cấm ERP.* · cấm mfeStdUrl
- FormMode↔API: N/A · API catalog: none
- entity/migration: none / none
- TZ/XCO/SHARE: tz_na / xco_na / share_na
- Offline: no queue · hub vẫn mở · GPS/camera/push n/a (hero ≠ map)
- Store: N/A signup · cấm localhost/LAN · family 1 cấm iPad claim
- open questions: none
- twin: hoat-dong-atgt = pending_confirm · cấm invent row to · cấm listDeferred / Safety*
- CTA: 2 PlaceholderRow no-op · hashSkip design

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | An toàn giao thông | Text | LOOKUP safetyTitle · shield |
| navBack | Quay lại | BackButton | → cuc-dbvn |
| heroPhoto | (safety) | Image | bg-safety-hq.jpg · decorative ≠ map |
| rowReport | Báo cáo An toàn giao thông | PlaceholderRow | no to · pending · no-op |
| rowResult | Kết quả xử lý | PlaceholderRow | no to · pending · no-op |
| pendingCopy | Chưa có màn hình. | Text | LOOKUP placeholder |
| focus | ?focus= | Scroll | chrome · safetyReport\|safetyResult |

## Screens / zones (ids only)
- DES-MOB-CUC-ATGT `#sc-cuc-atgt` · `LAY-ATGT` · `PH-HUB` · data-testid=cuc-atgt
- DES-MOB-CUC-ATGT-HUB
- tabs: none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/prototype/ios/index.html#sc-cuc-atgt
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/prototype/android/index.html#sc-cuc-atgt
- peerStdUrl=—

## API / tasks (ids only)
- FormMode↔API: N/A · API catalog: none
- BFF: none · T-BE-API/MIG: n/a · Step 4b N/A
- Gates: TZ=tz_na · XCO=xco_na · SHARE=share_na
- next: /agent-team-lead-mobile · devSlash: /agent-dev-ios + /agent-dev-android
- enqueue twin: hoat-dong-atgt=pending_confirm
- OUT: invent hub API · Safety* · listDeferred · row to · ERP · mfeStdUrl · gộp twin · Write MFE/native

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/po/requirement.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-atgt-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-atgt-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-atgt-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/STATUS.md
