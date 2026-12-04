# Handoff compact — po

schemaVersion: 1
feature: tai-san-thu-thap
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:05:00.000Z
taskId: task_b3f27fac

## Decisions
- changeScope: new_page (native sheet create · Pattern B · POST · **cấm** invent CollectController/Excel/media)
- formPattern: create (Pattern B · CTA luôn bật trừ saving · GPS deny on submit)
- Grid AC / Report AC: N/A (sheet form)
- mfe / be: native dual · BFF RoadAssetsMobile + Integration · BE Linm.RMMS.WebService · **cấm ERP.*** · **cấm** mfeStdUrl
- catalogs: init-data · asset-types · road-routes/search · optional patrol/sessions prefill
- photos: local P1 · UI ≥1 · media POST GAP-MOB-ASSET-COLLECT-MEDIA-01
- toolbar/export: Excel N/A · **cấm** invent
- peer: cite asset-collect · **cấm** overwrite
- sibling: none enqueue · success/cancel reuse tai-san
- open questions: none (UNCLEAR none · hash skip · GAP-PO-DEMO-RESCAN-01)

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
| btnSubmit | Lưu | PrimaryButton | AC-09 · POST · Source=manual |
| btnCancel | Hủy | SecondaryButton | AC-10 → hub |
| errBanner | … | Banner | Pattern B string[] |
| leave | Huỷ thay đổi? | Modal | DES-LEAVE |

controlHint cite: `specs/_data-analy/tai-san-thu-thap-control-hint.md`

## Screens / zones (ids only)
- Sheet: `#sc-tai-san-thu-thap` · AC-02..AC-10 · errBanner · acGuestGate
- Pattern: Sheet · FormMode create (Pattern B) · tabs: none
- reviewUrl= (Design next · dual file:// prototype)
- peerStdUrl= — (**cấm** mfeStdUrl)
- Frame: iOS 390×844 · Android 412×915
- demo=N/A · route `/tai-san/thu-thap` · alias `/asset/collect`

## API / tasks (ids only)
- In-slug: GET asset/road-assets/init-data · GET integration/asset-types · GET integration/road-routes/search · GET patrol/sessions (opt) · POST asset/road-assets (Source=manual)
- real-data §A/B: PASS · map: none · progress: create-once · media GAP
- Device AC: offline toast · GPS deny on submit · leave dirty · cấm native alert · camera local · guest gate
- OUT: invent CollectController · media POST · Excel · ERP · mfeStdUrl · demoItems · gõ tay GPS
- sibling enqueue: none
- devSlash: /agent-dev-ios + /agent-dev-android
- Next: /agent-design-mobile
- Step 4b: N/A create · media Pending SA

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-thu-thap-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-thu-thap-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-thu-thap-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-thu-thap-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/STATUS.md
