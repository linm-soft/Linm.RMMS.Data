# Handoff compact — team_lead

schemaVersion: 1
feature: tai-san-ai-hitl
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:34:30.000Z
taskId: task_79faa766
autoApprove: ON
e2eQa: ON
route_confirm: route_a
ios_repo_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS
android_repo_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android
contentHashPrior: sha256:tai-san-ai-hitl-control-hint-20261120

## Decisions
- changeScope: new_page (native sheet HITL · web AssetAiHitlPage AA-10…14 SSOT · **cấm** typed CRUD invent / Excel)
- formPattern: HITL sheet · GET Draft · RO class/route/km/score · pin local drag · POST confirm|dismiss · busy gate · leave-guard dirty pin
- thisAction: Sheet `#sc-tai-san-ai-hitl` DES-MOB-TSAIH · AA-10…14 · load → confirm|dismiss → toast → hub `tai-san` replace
- route_confirm: route_a · parent `tai-san-ai` detect ok → push `:id` · pack tabs:none · Tab5 giữ · tab home
- SCORE-01: SHOW pill RO · **không** gate CTA
- MAP-01: iOS MapKit · Android GMaps · Note pinLocal · **cấm** invent map API
- T-BE/T-BFF: **N/A** · GetById/confirm/dismiss LIVE · catch-all · **cấm** Step 4b / migration @ TL
- kit_skip: yes · **cấm** T-KIT-*
- client DELTA: extend AiVisionRepository getById/confirm/dismiss (native MISSING) · UI HITL MISSING dual
- OUT: Excel · detect/upload on slug · invent controller · ERP.* · mfeStdUrl · fake 200 · invent outbox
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
- DES-MOB-TSAIH · `#sc-tai-san-ai-hitl` · AA-10…AA-14 · guestGate · emptyDraft · loading · leave-modal
- SCORE=SHOW · filter=none · export=none · tabs=none · toolbar=none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/ios/index.html#sc-tai-san-ai-hitl
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/android/index.html#sc-tai-san-ai-hitl
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- demo=N/A · route `/tai-san/ai/hitl/:id`

## API / tasks (ids only)
- GET ai-vision/asset-candidates/{id}
- POST ai-vision/asset-candidates/{id}/confirm · AssetTypeCode=AssetClass · Note pinLocal?
- POST ai-vision/asset-candidates/{id}/dismiss · Note optional
- T-IOS-TAI-SAN-AI-HITL · T-AND-TAI-SAN-AI-HITL · T-BE=n/a · T-BFF=n/a · T-QA-TAB-01 · T-QA-TAI-SAN-AI-HITL
- Sub: NAV/SCR/LOAD/FLD/PIN/CFM/DIS/SCORE
- OUT: invent controller · Excel · ERP.* · mfeStdUrl · detect/upload · road-assets
- parent cite: tai-san-ai (detect → push)
- next: /agent-dev-ios → /agent-dev-android → /agent-qa-mobile

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/task/tai-san-ai-hitl.md
- sa compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/STATUS.md
