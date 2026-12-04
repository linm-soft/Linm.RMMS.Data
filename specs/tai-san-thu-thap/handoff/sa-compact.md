# Handoff compact — sa

schemaVersion: 1
feature: tai-san-thu-thap
packKind: sheet
role: sa
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T20:10:00.000Z
taskId: task_62588555
autoApprove: ON
e2eQa: ON
solution_confirm: approve
contentHash: sha256:tstt-sa-20261119a
contentHashPrior: sha256:tstt-ch-20261119a

## Decisions
- changeScope: new_page (native sheet create · Pattern B · POST Source=manual · **cấm** invent CollectController/Excel/media)
- formPattern: create (Pattern B · CTA luôn bật trừ saving · GPS deny on submit)
- stack: native_dual · BFF RoadAssetsMobile + Integration · optional Patrol prefill
- domain: Asset create+init × Integration catalogs · BackendRoot Linm.RMMS.WebService · **cấm ERP.***
- Step 4b: N/A create · reuse Signed · media GAP optional later · **cấm** migration @ SA
- offline: toast fail · **cấm** fake 200 · **cấm** invent outbox queue P1
- GPS: device Lat/Lng RO · deny on submit · **cấm** gõ tay
- photos: local ≥1 UI · GAP-MOB-ASSET-COLLECT-MEDIA-01 · **không** block Dev create
- peer: cite asset-collect · **cấm** overwrite · sibling enqueue: none · nav hub tai-san
- kit: implement_kit · TopBar · TextField · Select · SearchInput · PhotoRow · Banner · Primary/Secondary · LeaveConfirm · Toast
- OUT: CollectController · media POST · Excel · ERP.* · mfeStdUrl · list GET on form · Finance assets · Write MFE/native @ SA
- open questions: none · UNCLEAR none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thêm tài sản thủ công | TopBar | LOOKUP title |
| name AC-02 | Tên tài sản | TextInput | POST Name |
| type AC-03 | Loại tài sản | Select | GET asset-types |
| route AC-04 | Tuyến đường | SearchInput | road-routes/search · no seed |
| kmFrom/kmTo AC-05 | Km từ / đến | TextInput | KmTo optional |
| status AC-06 | Tình trạng | Select | init-data · default tot |
| gps AC-07 | Vị trí định vị | Text RO | Lat/Lng device |
| photos AC-08 | Ảnh (thiết bị) | PhotoRow | local · media GAP |
| btnSubmit AC-09 | Lưu | PrimaryButton | POST create |
| btnCancel AC-10 | Hủy | Secondary | leave dirty → hub |
| errBanner / leave / guest | … | Banner / Modal / Empty | Pattern B · DES |

## Screens / zones (ids only)
- DES-MOB-ASSET-COLLECT · `#sc-tai-san-thu-thap` · AC-02..AC-10 · errBanner · acGuestGate · leave-modal
- filter=none · export=none · tabs=none · map=none
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/ios/index.html#sc-tai-san-thu-thap
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/android/index.html#sc-tai-san-thu-thap
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- route `/tai-san/thu-thap` · alias `/asset/collect` · demo=N/A

## API / tasks (ids only)
- GET asset/road-assets/init-data · GET integration/asset-types · GET integration/road-routes/search · GET patrol/sessions (opt) · POST asset/road-assets (Source=manual)
- CreateRoadAssetRequest: Name* Type* Route* KmFrom* KmTo Status* Lat/Lng* Source=manual
- OUT: invent CollectController · media POST · Excel · ERP.* · mfeStdUrl · list GET on form
- Step 4b: N/A · media Pending later
- siblings: tai-san hub only · T-*: TL next
- next: /agent-team-lead-mobile · then /agent-dev-ios + /agent-dev-android · QA e2e queued

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/design.md
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/po/requirement.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-thu-thap-bff-endpoints.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-thu-thap-real-data.md
- prior design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/STATUS.md
