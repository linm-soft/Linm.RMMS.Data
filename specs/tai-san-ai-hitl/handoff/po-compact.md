# Handoff compact — po

schemaVersion: 1
feature: tai-san-ai-hitl
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T07:25:00.000Z
taskId: task_f10b90a6

## Decisions
- changeScope: new_page (native sheet HITL · web AssetAiHitlPage AA-10…14 SSOT · **cấm** typed CRUD invent / Excel)
- formPattern: HITL sheet · GET Draft · RO class/route/km/score · pin local drag · POST confirm|dismiss · busy gate · leave-guard dirty pin
- mfe / be: BY-URL `/tai-san/ai/hitl/:id` → AssetAiHitlPage · BE AiVision AssetCandidates · Mobile.Bff proxy · **cấm ERP.*** · **cấm** invent hitl controller
- entry: parent `tai-san-ai` after detect · `:id` required · guest → login Empty · success → hub `tai-san` replace
- toolbar/export: none · **cấm invent**
- CTX: `docs/context/features/tai-san-ai-hitl.md` **created** (GAP-MOB-TSAIH-CTX-01 closed)
- open questions: SCORE SHOW chrome · map kit dual · reviewUrl = Design; **không** block PO DoR

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack AA-10 | Quay lại | BackButton | leave-guard → tai-san |
| fields AA-11 | class/route/km/score | ListRow RO | GET Draft · SCORE SHOW no gate |
| pin AA-12 | Ghim vị trí | Map pin local | Note pinLocal · **không** API |
| btnConfirm AA-13 | Xác nhận vào sổ | PrimaryButton | POST confirm · busy only |
| btnDismiss AA-14 | Bỏ qua nhận diện sai | DangerButton | POST dismiss · busy only |
| toast / leave | result / dirty | Toast/Modal | cấm fake 200 · cấm system alert |

## Screens / zones (ids only)
- AA-10…AA-14 · `#sc-tai-san-ai-hitl` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none · tabs=none · toolbar=none

## API / tasks (ids only)
- GET ai-vision/asset-candidates/{id}
- POST ai-vision/asset-candidates/{id}/confirm · AssetTypeCode=AssetClass · Note pinLocal?
- POST ai-vision/asset-candidates/{id}/dismiss · Note optional
- OUT on slug: detect-assets · uploads · invent hitl · Excel · ERP · mfeStdUrl · road-assets · miss
- parent cite: tai-san-ai (detect)
- T-*: (TL next) NAV/SCR/LOAD/FLD/PIN/CFM/DIS/SCORE

## real-data
- §A/B: yes · §D map: pin local · §E: load → confirm|dismiss → hub
- priorHash: sha256:tai-san-ai-hitl-control-hint-20261120 · sha256:tai-san-ai-hitl-real-data-20261120 · hash skip

## UNCLEAR
- none on live GetById/confirm/dismiss · SCORE/map kit = Design · PO DoR PASS

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/po/requirement.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tai-san-ai-hitl.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-hitl-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-ai-hitl-real-data.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/handoff/data_analy-compact.md
