# Handoff compact — sa

schemaVersion: 1
feature: tai-san-ai
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:30:00.000Z
taskId: task_16afc400
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHash: sha256:tsai-sa-20261120a
contentHashPrior: sha256:tai-san-ai-control-hint-20261120

## Decisions
- changeScope: new_page (native sheet detect · Pattern B · uploads → POST detect · **cấm** invent asset-ai/tai-san-ai/Excel/confirm)
- formPattern: detect (Pattern B · CTA luôn bật trừ detecting · GPS Acc≤30/deny on submit)
- stack: native_dual · BFF proxy AiVision+Integration · optional Patrol+nearby
- domain: AiVision uploads+detect-assets × Integration road-routes · BackendRoot Linm.RMMS.WebService · **cấm ERP.***
- Step 4b: N/A · detect/uploads DONE · **cấm** migration @ SA
- offline: toast fail · **cấm** fake 200 · **cấm** invent outbox queue P1
- GPS: device Lat/Lng RO · Acc≤30 + deny on submit · **cấm** gõ tay · BE reject 0,0
- media: uploads init+object → ImageUrl · **cấm** mock://
- SCORE: ẩn % detect · bind HITL (GAP-MOB-TSAI-SCORE-01 closed)
- peer: cite asset-ai · **cấm** overwrite · sibling enqueue: tai-san-ai-hitl · nav success→HITL · cancel→hub
- kit: implement_kit · TopBar · PhotoRow/Camera · SearchInput · GPS · Banner · Primary/Secondary · LeaveConfirm · Toast · Empty
- OUT: invent controller · Excel · ERP.* · mfeStdUrl · confirm/dismiss · Score% detect · Write MFE/native @ SA
- open questions: none · UNCLEAR none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack AA-01 | Quay lại | BackButton | → tai-san |
| section AA-02 | Chụp TS / thiết bị mới | SectionLabel | |
| photos AA-03 | Ảnh | PhotoRow + Camera | uploads → ImageUrl |
| gps AA-04 | Vị trí định vị | Text RO | Acc≤30 on submit |
| route AA-05 | Tuyến đường | SearchInput | road-routes/search · no seed |
| patrolTrip AA-06 | Ca tuần | Text optional | sessions |
| nearbyWarn AA-07 | Cảnh báo gần | Banner soft | nearby opt |
| btnSend AA-08 | Gửi nhận diện | PrimaryButton | POST detect · only detecting disable |
| btnCancel AA-09 | Hủy | Secondary | → hub |
| errBanner / toast / guest / leave | … | Banner/Toast/Empty/Modal | Pattern B |

## Screens / zones (ids only)
- DES-MOB-TAI-SAN-AI · `#sc-tai-san-ai` · AA-01..AA-09 · guestGate · errBanner · leave-modal
- filter=none · export=none · tabs=none · SCORE=OUT detect · map=none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/ios/index.html#sc-tai-san-ai
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/android/index.html#sc-tai-san-ai
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- route `/tai-san/ai` · alias `/asset/ai` · demo=N/A

## API / tasks (ids only)
- POST ai-vision/uploads/init · PUT uploads/{id}/object · POST ai-vision/detect-assets
- GET integration/road-routes/search · GET patrol/sessions (opt) · GET ai-vision/asset-candidates/nearby (opt)
- DetectAssetsRequest: ImageUrl* Lat/Lng* RouteId* RouteLabel PatrolTripId Engine
- Response: AssetCandidateDto[] → toast Code · push HITL · Score ẩn detect
- OUT: invent controller · Excel · ERP.* · mfeStdUrl · confirm/dismiss · batch · road-assets create
- Step 4b: N/A · siblings: tai-san-ai-hitl · T-*: TL next
- next: /agent-team-lead-mobile · then /agent-dev-ios + /agent-dev-android · QA e2e queued

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/po/requirement.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/STATUS.md
