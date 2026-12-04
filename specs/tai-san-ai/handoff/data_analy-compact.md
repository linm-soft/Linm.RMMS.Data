# Handoff compact — data_analy

schemaVersion: 1
feature: tai-san-ai
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:10:00.000Z
taskId: task_403daf85

## Decisions
- changeScope: new_page (native sheet detect · web AssetAiDetectPage AA-* SSOT · **cấm** typed CRUD invent / Excel)
- formPattern: Camera AI sheet · Pattern B · SearchInput route · GPS Acc≤30 on submit · upload → POST detect-assets → Draft → HITL
- mfe / be: BY-URL `/tai-san/ai` → AssetAiDetectPage · BE AiVision (+ Integration · Patrol) · Mobile.Bff proxy · **cấm ERP.*** · **cấm** invent asset-ai/tai-san-ai controller
- entry: hub `tai-san` tile Camera AI · guest → login
- toolbar/export: none · **cấm invent**
- open questions: CTX `tai-san-ai.md` MISSING (GAP-MOB-TSAI-CTX-01) — PO tạo từ peer asset-ai / web-rmms-asset-ai; SCORE % chrome = Design; không block DoR analy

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

## Screens / zones (ids only)
- AA-01…AA-09 · `#sc-tai-san-ai` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · tabs=none

## API / tasks (ids only)
- POST ai-vision/uploads/init · PUT uploads/{id}/object
- POST ai-vision/detect-assets
- GET integration/road-routes/search
- GET patrol/sessions (optional)
- GET ai-vision/asset-candidates/nearby (optional)
- OUT on slug: confirm/dismiss · invent asset-ai · Excel · ERP · mfeStdUrl · road-assets create
- sibling enqueue: tai-san-ai-hitl
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: detect-once sheet → HITL handoff

## UNCLEAR
- none on live detect/uploads path · CTX MISSING = GAP for PO · analy DoR PASS

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-action-tree.md
- ctx: MISSING → peer /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/asset-ai.md · web-rmms-asset-ai.md
