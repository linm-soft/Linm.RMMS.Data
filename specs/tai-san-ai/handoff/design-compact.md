# Handoff compact — design

schemaVersion: 1
feature: tai-san-ai
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:25:00.000Z
taskId: task_cadff34c
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:tai-san-ai-control-hint-20261120

## Decisions
- changeScope: new_page (native sheet detect · Pattern B · uploads → POST detect · **cấm** invent/Excel/ERP/mfeStdUrl)
- formPattern: Camera AI sheet (Pattern B · CTA luôn bật trừ detecting · GPS Acc≤30/deny on submit)
- thisAction: Sheet `#sc-tai-san-ai` AA-01..AA-09 · guest · leave dirty · toast Code → push HITL
- parent: hub `tai-san` tile Camera AI · success→HITL · cancel→hub
- peer: asset-ai · web AssetAiDetectPage — **cấm** overwrite
- siblings: enqueue `tai-san-ai-hitl` (confirm/dismiss OUT)
- SCORE-01: **ẩn** Score% trên detect · bind HITL · **cấm** hardcode demo % (GAP-MOB-TSAI-SCORE-01 closed)
- kit_missing_confirm: implement_kit · LinmTopBar · PhotoRow/Camera · SearchInput · GPS · Banner · Primary/Secondary · Toast · Empty · TabBar
- mfe / be: native dual · BFF AiVision+Integration+Patrol · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- OUT: Excel · FilterBar · invent path · Score% detect · confirm on slug · mock://
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack AA-01 | Quay lại | BackButton | → tai-san |
| section AA-02 | Chụp TS / thiết bị mới | SectionLabel | 13 |
| photos AA-03 | Ảnh | PhotoRow + Camera | uploads → ImageUrl |
| gps AA-04 | Vị trí định vị | Text RO | Acc≤30 on submit |
| route AA-05 | Tuyến đường | SearchInput | road-routes/search · no seed |
| patrolTrip AA-06 | Ca tuần | Text optional | sessions |
| nearbyWarn AA-07 | Cảnh báo gần | Banner soft | nearby opt |
| btnSend AA-08 | Gửi nhận diện | PrimaryButton | only detecting disable |
| btnCancel AA-09 | Hủy | Secondary | → hub |
| errBanner / toast / guest / leave | … | Banner/Toast/Empty/Modal | Pattern B |

## Screens / zones (ids only)
- DES-MOB-TAI-SAN-AI · `#sc-tai-san-ai` · AA-01..AA-09 · guestGate · errBanner · leave-modal
- filter=none · export=none · tabs=none · SCORE=OUT detect
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/ios/index.html#sc-tai-san-ai
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/android/index.html#sc-tai-san-ai
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- Frame: iOS 390×844 · Android 412×915
- demo=N/A · route `/tai-san/ai`

## API / tasks (ids only)
- POST ai-vision/uploads/init · PUT uploads/{id}/object · POST detect-assets
- GET integration/road-routes/search · GET patrol/sessions (opt) · GET asset-candidates/nearby (opt)
- OUT: invent controller · Excel · ERP.* · mfeStdUrl · confirm/dismiss · Score% detect
- siblings: tai-san-ai-hitl · real-data §A/§B PASS · map: none
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/STATUS.md
