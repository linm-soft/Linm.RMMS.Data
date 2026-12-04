# Handoff compact — design

schemaVersion: 1
feature: tai-san-ai-hitl
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:40:00.000Z
taskId: task_51c9a476
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:tai-san-ai-hitl-control-hint-20261120

## Decisions
- changeScope: new_page (native sheet HITL · web AssetAiHitlPage AA-10…14 SSOT · **cấm** typed CRUD invent / Excel)
- formPattern: HITL sheet · GET Draft · RO class/route/km/score · pin local drag · POST confirm|dismiss · busy gate · leave-guard dirty pin
- thisAction: Sheet `#sc-tai-san-ai-hitl` DES-MOB-TSAIH · AA-10…14 · guest/empty/loading · toast → hub replace
- parent: `tai-san-ai` after detect · `/tai-san/ai/hitl/:id` · success→hub `tai-san` replace
- peer: web AssetAiHitlPage — **cấm** overwrite
- SCORE-01: **SHOW** pill RO `{Score}%` · **không** gate CTA (GAP-MOB-TSAIH-SCORE-01 closed)
- MAP-01: iOS MapKit · Android GMaps · draggable pin local · Note pinLocal · **cấm** invent map API (GAP-MOB-TSAIH-PIN-01 closed)
- kit_missing_confirm: implement_kit · LinmTopBar · LinmListRow · MapKit/GMaps · Primary/Danger · Toast · Empty · LeaveModal · TabBar
- mfe / be: native dual · BFF AiVision asset-candidates · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- OUT: Excel · FilterBar · invent path · detect/upload on slug · mock://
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
- filter=none · export=none · tabs=none · toolbar=none · SCORE=SHOW pill
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/ios/index.html#sc-tai-san-ai-hitl
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/android/index.html#sc-tai-san-ai-hitl
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- Frame: iOS 390×844 · Android 412×915
- demo=N/A · route `/tai-san/ai/hitl/:id`

## API / tasks (ids only)
- GET ai-vision/asset-candidates/{id}
- POST ai-vision/asset-candidates/{id}/confirm · AssetTypeCode=AssetClass · Note pinLocal?
- POST ai-vision/asset-candidates/{id}/dismiss · Note optional
- OUT: invent controller · Excel · ERP.* · mfeStdUrl · detect/upload · road-assets
- parent cite: tai-san-ai (detect)
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next) NAV/SCR/LOAD/FLD/PIN/CFM/DIS/SCORE

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-hitl-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-hitl-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/STATUS.md
