# Handoff compact — sa

schemaVersion: 1
feature: tai-san-ai-hitl
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T07:35:00.000Z
taskId: task_532ca7a1
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHashPrior: sha256:tai-san-ai-hitl-control-hint-20261120

## Decisions
- changeScope: new_page (native sheet HITL · web AssetAiHitlPage AA-10…14 SSOT · **cấm** typed CRUD invent / Excel)
- formPattern: HITL sheet · GET Draft · RO class/route/km/score · pin local drag · POST confirm|dismiss · busy gate · leave-guard dirty pin
- mfe / be: BY-URL `/tai-san/ai/hitl/:id` · BE AiVision AssetCandidates · Mobile.Bff proxy · **cấm ERP.*** · **cấm** invent hitl controller
- thisAction: Sheet `#sc-tai-san-ai-hitl` · load → confirm|dismiss → toast → hub `tai-san` replace
- parent: `tai-san-ai` after detect · `:id` required · guest → login Empty
- SCORE-01: SHOW pill RO · **không** gate CTA
- MAP-01: iOS MapKit · Android GMaps · Note pinLocal · **cấm** invent map API
- Step 4b: **N/A** — GetById/confirm/dismiss DONE · **cấm** migration @ SA
- offline: toast fail · **cấm** fake 200 · **cấm** invent outbox
- OUT: Excel · detect/upload on slug · miss · road-assets · mfeStdUrl · ERP.* · Write MFE/native @ SA
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack AA-10 | Quay lại | BackButton | leave-guard → tai-san |
| fields AA-11 | class/route/km/score | ListRow RO + score pill | GET Draft · SCORE SHOW |
| pin AA-12 | Ghim vị trí | Map pin local | Note pinLocal · không API |
| btnConfirm AA-13 | Xác nhận vào sổ | PrimaryButton | POST confirm · busy only |
| btnDismiss AA-14 | Bỏ qua nhận diện sai | DangerButton | POST dismiss · busy only |
| toast / leave | result / dirty | Toast/Modal | cấm fake 200 · cấm system alert |

## Screens / zones (ids only)
- `#sc-tai-san-ai-hitl` · AA-10…AA-14 · guestGate · emptyDraft · loading · leave-modal
- SCORE=SHOW · filter=none · export=none · tabs=none · toolbar=none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/ios/index.html#sc-tai-san-ai-hitl
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/android/index.html#sc-tai-san-ai-hitl
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- demo=N/A · route `/tai-san/ai/hitl/:id`

## API / tasks (ids only)
- GET ai-vision/asset-candidates/{id}
- POST ai-vision/asset-candidates/{id}/confirm · AssetTypeCode=AssetClass · Note pinLocal?
- POST ai-vision/asset-candidates/{id}/dismiss · Note optional
- GET ai-vision/asset-candidates/init-data (opt)
- OUT: invent controller · Excel · ERP.* · mfeStdUrl · detect/upload · miss · road-assets
- parent cite: tai-san-ai (detect)
- next: /agent-team-lead-mobile · then /agent-dev-ios + /agent-dev-android
- T-*: NAV/SCR/LOAD/FLD/PIN/CFM/DIS/SCORE

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/be/solution-discovery.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/handoff/design-compact.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-hitl-bff-endpoints.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/STATUS.md
