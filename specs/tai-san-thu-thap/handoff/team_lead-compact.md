# Handoff compact — team_lead

schemaVersion: 1
feature: tai-san-thu-thap
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T20:12:00.000Z
taskId: task_1af6bced
contentHash: sha256:tstt-ch-20261119a
autoApprove: ON
route_confirm: route_a
e2eQa: ON (queued QA)

## Decisions
- changeScope: new_page (align live AssetCollect → pack · sheet create Pattern B · POST Source=manual · **cấm** invent CollectController/Excel/media)
- formPattern: create (Pattern B · CTA luôn bật trừ saving · GPS deny on submit · Leave dirty)
- route_confirm: route_a · `/tai-san/thu-thap` alias `/asset/collect` · `#sc-tai-san-thu-thap` · hub tai-san tileCollect → push · Back/success/cancel hub
- mfe / be: native dual · BFF RoadAssetsMobile + Integration · DOMAIN Asset · Step 4b N/A · **cấm ERP.*** · **cấm** mfeStdUrl
- ios/android_repo: reuse · kit_skip=yes · T-BE/T-BFF/T-KIT: **n/a**
- live: AssetCollect **PARTIAL** · thiếu dual-id pack · AC zones · Pattern B errBanner · source=manual · guest on sheet · hub tai-san tileCollect toast → wire
- photos: local P1 · GAP-MOB-ASSET-COLLECT-MEDIA-01 · **không** block Dev create
- peer: cite AssetCollect · tai-san hub · **cấm** gộp adjust/AI · **cấm** overwrite hub
- T-IOS-TAI-SAN-THU-THAP + T-AND-TAI-SAN-THU-THAP = pending · next `/agent-dev-ios` → `/agent-dev-android`
- next: Dev · e2e queued QA · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thêm tài sản thủ công | TopBar | LOOKUP title |
| name AC-02 | Tên tài sản | TextInput | POST Name |
| type AC-03 | Loại tài sản | Select | GET asset-types |
| route AC-04 | Tuyến đường | SearchInput | road-routes/search |
| kmFrom/kmTo AC-05 | Km từ / đến | TextInput | KmTo optional |
| status AC-06 | Tình trạng | Select | init-data · default tot |
| gps AC-07 | Vị trí định vị | Text RO | deny on submit |
| photos AC-08 | Ảnh (thiết bị) | PhotoRow | local · media GAP |
| btnSubmit AC-09 | Lưu | PrimaryButton | Source=manual |
| btnCancel AC-10 | Hủy | Secondary | leave dirty → hub |
| errBanner / leave / guest | … | Banner / Modal / Empty | Pattern B · DES |

## Screens / zones (ids only)
- DES-MOB-ASSET-COLLECT `#sc-tai-san-thu-thap` · AC-02…AC-10 · errBanner · acGuestGate · leave-modal · data-testid=tai-san-thu-thap · alias `#sc-asset-collect` OK
- tabs: none · Pattern=Sheet · FormMode=create (Pattern B)
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/ios/index.html#sc-tai-san-thu-thap
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/android/index.html#sc-tai-san-thu-thap
- peerStdUrl: —

## API / tasks (ids only)
- FormMode↔API: Create→POST asset/road-assets Source=manual · catalogs GET init-data/asset-types/road-routes/search · opt patrol/sessions
- T-IOS-TAI-SAN-THU-THAP: pending · `/agent-dev-ios`
- T-AND-TAI-SAN-THU-THAP: pending · `/agent-dev-android`
- T-BE / T-BFF / T-KIT: n/a
- T-QA-TAI-SAN-THU-THAP: pending · `/agent-qa-mobile`
- deps: T-IOS → T-AND → T-QA
- OUT: invent CollectController · media POST · Excel · ERP · mfeStdUrl · demoItems · e2e@TL · gộp adjust/AI

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/task/tai-san-thu-thap.md
- route_confirm: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/task/route_confirm.md
- sa-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/handoff/sa-compact.md
- design-compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/STATUS.md

<!-- compact schemaVersion=1 role=team_lead feature=tai-san-thu-thap taskId=task_1af6bced -->
