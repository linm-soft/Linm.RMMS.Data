# Handoff compact — data_analy

schemaVersion: 1
feature: tai-san-thu-thap
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T20:00:00.000Z
taskId: task_0f3a9d7f

## Decisions
- changeScope: new_page (native sheet create · Pattern B · POST · **cấm** invent CollectController/Excel)
- formPattern: create (Pattern B · CTA luôn bật trừ saving · GPS deny on submit)
- mfe / be: BY-URL `/tai-san/thu-thap` → AssetCollectPage · BE `Linm.RMMS.WebService` Asset · BFF `RoadAssetsMobileController` + Integration
- catalogs: init-data · asset-types · road-routes/search · optional patrol/sessions prefill
- photos: local P1 · media POST GAP-MOB-ASSET-COLLECT-MEDIA-01
- toolbar/export: Excel N/A · **cấm** invent
- open questions: none on live create path (media = documented GAP)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thêm tài sản thủ công | Text | LOOKUP title |
| navBack | Quay lại | BackButton | → tai-san · leave if dirty |
| name | Tên tài sản | TextInput | AC-02 · POST Name |
| type | Loại tài sản | Select | AC-03 · GET asset-types |
| route | Tuyến đường | SearchInput | AC-04 · road-routes/search · no seed |
| kmFrom/kmTo | Km từ / đến | TextInput | AC-05 · KmTo optional |
| status | Tình trạng | Select | AC-06 · init-data · default tot |
| gps | Vị trí định vị | Text RO | AC-07 · Lat/Lng · cấm gõ tay |
| photos | Ảnh (thiết bị) | PhotoRow | AC-08 · local · media GAP |
| btnSubmit | Lưu | PrimaryButton | AC-09 · POST create · Source=manual |
| btnCancel | Hủy | SecondaryButton | AC-10 → hub |
| errBanner | … | Banner | Pattern B string[] |
| leave | Huỷ thay đổi? | Modal | DES-LEAVE |

## Screens / zones (ids only)
- AC-02..AC-10 · errBanner · acGuestGate · `#sc-tai-san-thu-thap` · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A

## API / tasks (ids only)
- GET asset/road-assets/init-data
- GET integration/asset-types
- GET integration/road-routes/search
- GET patrol/sessions (optional prefill)
- POST asset/road-assets (Source=manual)
- OUT: invent CollectController · media POST · Excel · ERP · mfeStdUrl · list GET on form UI
- sibling enqueue: none (back/success → reuse tai-san)
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none · §E: create-once sheet · media GAP

## UNCLEAR
- none on live create path · media = GAP documented

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-thu-thap-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-thu-thap-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-thu-thap-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-thu-thap-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/tai-san-thu-thap.md
