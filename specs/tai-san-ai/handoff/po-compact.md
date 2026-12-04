# Handoff compact — po

schemaVersion: 1
feature: tai-san-ai
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:15:00.000Z
taskId: task_0e74d298

## Decisions
- changeScope: new_page (native sheet detect · Pattern B · uploads → POST detect · **cấm** invent asset-ai/tai-san-ai · Excel · confirm on slug)
- formPattern: Camera AI sheet (Pattern B · CTA always on except detecting · GPS Acc≤30 / deny on submit)
- Grid AC / Report AC: N/A (sheet form)
- mfe / be: native dual · BFF AiVision + Integration + Patrol · BE Linm.RMMS.WebService · **cấm ERP.*** · **cấm** mfeStdUrl
- media: uploads init+object → ImageUrl · **cấm** mock://
- toolbar/export: Excel N/A · **cấm** invent
- peer: cite asset-ai · web-rmms-asset-ai · **cấm** overwrite
- sibling: enqueue tai-san-ai-hitl (confirm/dismiss OUT)
- CTX: wrote docs/context/features/tai-san-ai.md (GAP-MOB-TSAI-CTX-01 closed)
- SCORE %: Design chốt (GAP-MOB-TSAI-SCORE-01)
- open questions: none (UNCLEAR none · hash skip · GAP-PO-DEMO-RESCAN-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack AA-01 | Quay lại | BackButton | → tai-san |
| section AA-02 | Chụp TS / thiết bị mới | SectionLabel | |
| photos AA-03 | Ảnh | PhotoRow + Camera | uploads → ImageUrl |
| gps AA-04 | Vị trí định vị | Text RO | Lat/Lng · Acc≤30 on submit |
| route AA-05 | Tuyến đường | SearchInput | road-routes/search · no seed |
| patrolTrip AA-06 | Ca tuần | Text optional | patrol/sessions |
| nearbyWarn AA-07 | Cảnh báo gần | Banner soft | nearby optional |
| btnSend AA-08 | Gửi nhận diện | PrimaryButton | POST detect · only detecting disable |
| btnCancel AA-09 | Hủy | SecondaryButton | → hub |
| errBanner / toast | validate / result | Banner/Toast | Pattern B · cấm fake 200 |

controlHint cite: `specs/_data-analy/tai-san-ai-control-hint.md`

## Screens / zones (ids only)
- Sheet: `#sc-tai-san-ai` · AA-01..AA-09 · guestGate · errBanner
- Pattern: Sheet · FormMode detect (Pattern B) · tabs: none
- reviewUrl= (Design next · dual file:// prototype)
- peerStdUrl= — (**cấm** mfeStdUrl)
- Frame: iOS 390×844 · Android 412×915
- demo=N/A · route `/tai-san/ai` · alias `/asset/ai`

## API / tasks (ids only)
- In-slug: POST ai-vision/uploads/init · PUT uploads/{id}/object · POST ai-vision/detect-assets · GET integration/road-routes/search · GET patrol/sessions (opt) · GET asset-candidates/nearby (opt)
- real-data §A/B: PASS · map: none · progress: detect-once → HITL
- Device AC: offline toast · GPS Acc/deny on submit · camera · guest gate · cấm native alert
- OUT: invent controller · Excel · ERP · mfeStdUrl · confirm/dismiss · mock:// · gõ tay GPS
- sibling enqueue: tai-san-ai-hitl
- devSlash: /agent-dev-ios + /agent-dev-android
- Next: /agent-design-mobile
- Step 4b: N/A reuse AiVision

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/po/requirement.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tai-san-ai.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/STATUS.md
