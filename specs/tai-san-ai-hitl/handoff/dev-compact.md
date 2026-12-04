# Handoff compact — dev

schemaVersion: 1
feature: tai-san-ai-hitl
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T00:46:00.000Z
taskId: task_bb5d7f3e
contentHash: sha256:tai-san-ai-hitl-dev-20261120
contentHashPrior: sha256:tai-san-ai-hitl-control-hint-20261120
autoApprove: ON
e2eQa: ON (queued QA — cấm e2e@dev)

## Decisions
- changeScope: new_page (native sheet HITL · AA-10…14 · **cấm** invent/Excel/ERP/mfeStdUrl)
- formPattern: HITL · GET Draft · RO class/route/km/score · pin local · POST confirm|dismiss · busy · leave dirty
- mfeStdUrl: — (native dual · **cấm** mfeStdUrl / yarn start:std)
- APIs: GET ai-vision/asset-candidates/{id} · POST …/confirm · POST …/dismiss · Note pinLocal · Step 4b **N/A** · **cấm ERP.***
- ios: `#sc-tai-san-ai-hitl` TaiSanAiHitl/* · SCORE SHOW · MapLibre pin · hub replace · xcodegen+iPhone17Pro **PASS**
- android: taisanaihitl/* parity · assembleDebug **PASS** · BFF dotnet **PASS**
- debt: MapLibre vs design MapKit/GMaps wording · det-hitl stub kept for asset-ai
- next: QA · roleOnly stop (GAP-PKT-ROLE-01)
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
- DES-MOB-TSAIH · `#sc-tai-san-ai-hitl` · AA-10…AA-14 · guestGate · emptyDraft · leave-modal
- SCORE=SHOW · filter=none · tabs=none · mfeStdUrl=cấm
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/ios/index.html#sc-tai-san-ai-hitl
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/ui/prototype/android/index.html#sc-tai-san-ai-hitl
- route `/tai-san/ai/hitl/:id`

## API / tasks (ids only)
- T-IOS-TAI-SAN-AI-HITL: **PASS**
- T-AND-TAI-SAN-AI-HITL: **PASS**
- T-BE / T-BFF / T-KIT: n/a
- T-QA-TAI-SAN-AI-HITL: pending · `/agent-qa-mobile`
- OUT: invent controller · Excel · ERP.* · mfeStdUrl · detect/upload · e2e@dev

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai-hitl/STATUS.md

<!-- compact schemaVersion=1 role=dev feature=tai-san-ai-hitl taskId=task_bb5d7f3e -->
