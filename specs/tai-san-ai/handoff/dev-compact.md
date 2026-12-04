# Handoff compact — dev

schemaVersion: 1
feature: tai-san-ai
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T05:25:00.000Z
taskId: task_b7f9aa4a
contentHash: sha256:tsai-dev-20261120a
contentHashPrior: sha256:tsai-tl-task-20261120a
autoApprove: ON
e2eQa: ON (queued QA — cấm e2e@dev)

## Decisions
- changeScope: new_page (native sheet detect · Pattern B · uploads→POST detect · SCORE ẩn · **cấm** invent/Excel/ERP/overwrite AssetAi)
- formPattern: detect (Pattern B · CTA luôn bật trừ detecting · GPS Acc≤30/deny on submit)
- mfeStdUrl: — (native dual · **cấm** mfeStdUrl / yarn start:std)
- APIs: POST ai-vision/uploads/init · PUT uploads/{id}/object · POST detect-assets · GET road-routes/search · opt patrol/sessions · BFF catch-all · Step 4b **N/A** · **cấm ERP.***
- ios: `#sc-tai-san-ai` TaiSanAi/* · hub `#tile-ai` push · HITL enqueue · xcodegen+iPhone17Pro **PASS**
- android: taisanai/* parity · assembleDebug **PASS** · BFF dotnet **PASS**
- debt: AA-07 nearby soft optional deferred · Confirm/Dismiss @ sibling tai-san-ai-hitl
- next: QA · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| navBack AA-01 | Quay lại | BackButton | → tai-san |
| section AA-02 | Chụp TS / thiết bị mới | SectionLabel | |
| photos AA-03 | Ảnh | PhotoRow + Camera | uploads → ImageUrl |
| gps AA-04 | Vị trí định vị | Text RO | Acc≤30 on submit |
| route AA-05 | Tuyến đường | SearchInput | road-routes/search · no seed |
| patrolTrip AA-06 | Ca tuần | Text optional | sessions |
| nearbyWarn AA-07 | Cảnh báo gần | Banner soft | deferred opt |
| btnSend AA-08 | Gửi nhận diện | PrimaryButton | only detecting disable |
| btnCancel AA-09 | Hủy | Secondary | → hub |
| errBanner / toast / guest / leave | … | Banner/Toast/Empty/Modal | Pattern B |

## Screens / zones (ids only)
- DES-MOB-TAI-SAN-AI · `#sc-tai-san-ai` · AA-01..AA-09 · guestGate · errBanner · leave-modal
- SCORE=OUT detect · tabs=none · mfeStdUrl=cấm
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/ios/index.html#sc-tai-san-ai
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/ui/prototype/android/index.html#sc-tai-san-ai
- route `/tai-san/ai`

## API / tasks (ids only)
- T-IOS-TAI-SAN-AI: **PASS**
- T-AND-TAI-SAN-AI: **PASS**
- T-BE / T-BFF / T-KIT: n/a
- T-QA-TAI-SAN-AI: pending · `/agent-qa-mobile`
- OUT: invent controller · Excel · ERP.* · mfeStdUrl · Score% · Confirm/Dismiss · e2e@dev

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-ai/STATUS.md

<!-- compact schemaVersion=1 role=dev feature=tai-san-ai taskId=task_b7f9aa4a -->
