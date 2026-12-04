# Handoff compact — dev

schemaVersion: 1
feature: tai-san-thu-thap
packKind: sheet
role: dev
status: done
skillVersion: 2026.11.18.1
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-19T20:23:00.000Z
taskId: task_130c2646
contentHash: sha256:tstt-ch-20261119a
autoApprove: ON
e2eQa: ON (queued QA — cấm e2e@dev)

## Decisions
- changeScope: new_page (align AssetCollect → pack VN slug · Pattern B · POST Source=manual · **cấm** invent CollectController/Excel/media)
- formPattern: create (Pattern B · CTA luôn bật trừ saving · GPS deny on submit · Leave dirty)
- mfeStdUrl: — (native dual · **cấm** mfeStdUrl / yarn start:std)
- APIs: GET init-data · asset-types · road-routes/search · opt patrol/sessions · POST asset/road-assets Source=manual · BFF RoadAssetsMobile + Integration · Step 4b N/A · **cấm ERP.***
- ios: AssetCollect → `#sc-tai-san-thu-thap` · AC-02…10 · errBanner · SearchInput · guest · hub tileCollect wire · deep link `/tai-san/thu-thap`|/asset/collect · xcodegen+iPhone17Pro **PASS**
- android: dual parity · assembleDebug **PASS** · BFF dotnet build **PASS**
- debt: GAP-MOB-ASSET-COLLECT-MEDIA-01 local photos P1 · media POST later
- next: QA · roleOnly stop (GAP-PKT-ROLE-01)
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thêm tài sản thủ công | TopBar | LOOKUP |
| name AC-02 | Tên tài sản | TextInput | POST Name |
| type AC-03 | Loại tài sản | Select | GET asset-types |
| route AC-04 | Tuyến đường | SearchInput | road-routes/search · no seed |
| kmFrom/kmTo AC-05 | Km từ / đến | TextInput | KmTo optional |
| status AC-06 | Tình trạng | Select | init-data · default tot |
| gps AC-07 | Vị trí định vị | Text RO | deny on submit |
| photos AC-08 | Ảnh (thiết bị) | PhotoRow | local ≥1 · media GAP |
| btnSubmit AC-09 | Lưu | PrimaryButton | Source=manual · Pattern B |
| btnCancel AC-10 | Hủy | Secondary | leave dirty → hub |
| errBanner / leave / guest | … | Banner / Modal / Empty | Pattern B · DES |

## Screens / zones (ids only)
- DES-MOB-ASSET-COLLECT `#sc-tai-san-thu-thap` · AC-02…AC-10 · errBanner · acGuestGate · leave-modal · data-testid=tai-san-thu-thap · alias `#sc-asset-collect` OK
- tabs: none · Pattern=Sheet · FormMode=create (Pattern B)
- reviewUrlIos: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/ios/index.html#sc-tai-san-thu-thap
- reviewUrlAndroid: file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/android/index.html#sc-tai-san-thu-thap
- peerStdUrl: — · mfeStdUrl=cấm

## API / tasks (ids only)
- FormMode↔API: Create→POST asset/road-assets Source=manual · catalogs GET · opt sessions prefill
- T-IOS-TAI-SAN-THU-THAP: **PASS**
- T-AND-TAI-SAN-THU-THAP: **PASS**
- T-BE / T-BFF / T-KIT: n/a
- T-QA-TAI-SAN-THU-THAP: pending · `/agent-qa-mobile`
- OUT: invent CollectController · media POST · Excel · ERP · mfeStdUrl · demoItems · e2e@dev

## UNCLEAR
- none

## Full paths (Read only if needed)
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/implement/ios.md
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/implement/android.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/STATUS.md

<!-- compact schemaVersion=1 role=dev feature=tai-san-thu-thap taskId=task_130c2646 -->
