# Handoff compact — team_lead

schemaVersion: 1
feature: tai-san-ai
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:40:00.000Z
taskId: task_e4355393
slash: /agent-tl-mobile
autoApprove: ON
e2eQa: ON
changeScope: new_page
route_confirm: route_a
contentHash: sha256:tsai-tl-task-20261120a
contentHashPrior: sha256:tsai-sa-20261120a

## Decisions
- surface: sheet `#sc-tai-san-ai` · `DES-MOB-TAI-SAN-AI` · AA-01..AA-09 · Pattern B
- route_confirm: **route_a** — hub `#sc-tai-san` `#tile-ai` toast→**push** TaiSanAi · back hub · tabs:none · tab home
- ios/android_repo_confirm: ON · reuse dual repos
- T-IOS-TAI-SAN-AI · T-AND-TAI-SAN-AI · T-BE/T-BFF/T-KIT **n/a**
- SCORE: **ẩn** detect · bind HITL (`GAP-MOB-TSAI-SCORE-01` closed)
- HITL Confirm OUT · enqueue navigate `tai-san-ai-hitl` · **cấm** overwrite AssetAi/AssetHub
- REUSE AiVision uploads+detect · SearchInput road-routes · GPS Acc≤30 on submit
- Step 4b / migration / e2e / native implement @ TL: **cấm**
- peer cite asset-ai · sibling enqueue tai-san-ai-hitl
- open questions: none · UNCLEAR none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| AA-01..AA-09 | detect sheet | TopBar/PhotoRow/GPS/Search/Banner/Primary/Secondary | Pattern B |
| tile-ai wire | hub entry | HubTile | toast→push |
| SCORE | — | OUT detect | HITL |
| guest/err/leave/toast | … | Gate/Banner/Modal/Toast | |

## Screens / zones (ids only)
- DES-MOB-TAI-SAN-AI · `#sc-tai-san-ai` · AA-01..AA-09 · guestGate · errBanner · leave-modal
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/ios/index.html#sc-tai-san-ai
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/android/index.html#sc-tai-san-ai
- mfeStdUrl=cấm · demo=N/A · route `/tai-san/ai`

## API / tasks (ids only)
- T-IOS-TAI-SAN-AI → /agent-dev-ios
- T-AND-TAI-SAN-AI → /agent-dev-android (serial after iOS)
- POST uploads/init · PUT uploads/{id}/object · POST detect-assets
- GET road-routes/search · opt sessions · opt nearby
- OUT: invent controller · Excel · ERP.* · Score% detect · Confirm/Dismiss · Step4b
- next: /agent-dev-ios → /agent-dev-android · QA e2e queued

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/task/tai-san-ai.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/handoff/sa-compact.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/STATUS.md
