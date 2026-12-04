# Handoff compact — design

schemaVersion: 1
feature: tai-san-thu-thap
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-20T03:10:00.000Z
taskId: task_25073dec
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:tstt-ch-20261119a

## Decisions
- changeScope: new_page (native sheet create · Pattern B · POST Source=manual · **cấm** invent CollectController/Excel/media)
- formPattern: create (Pattern B · CTA luôn bật trừ saving · GPS deny on submit)
- thisAction: Sheet `#sc-tai-san-thu-thap` AC-02..AC-10 · guest gate · photos local · leave dirty
- parent: hub `tai-san` tile collect · success/cancel → hub · **không** gộp list/AI/adjust
- peer: web AssetCollectPage / asset-collect — **cấm** overwrite
- siblings: `tai-san` only · **không** enqueue media
- kit_missing_confirm: implement_kit · LinmTopBar · TextField · Select · SearchInput · PhotoRow · Banner · Primary/Secondary · LeaveConfirm · Toast dual
- leave copy DES: «Huỷ thay đổi?» · «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Thoát
- mfe / be: native dual · BFF RoadAssetsMobile + Integration · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- OUT: Excel · FilterBar · TabBar · map engine · gõ tay GPS · media POST · demoItems
- open questions: none · media GAP-MOB-ASSET-COLLECT-MEDIA-01 documented

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Thêm tài sản thủ công | TopBar | LOOKUP title |
| name AC-02 | Tên tài sản | TextInput | POST Name |
| type AC-03 | Loại tài sản | Select | GET asset-types |
| route AC-04 | Tuyến đường | SearchInput | road-routes/search · no seed |
| kmFrom/kmTo AC-05 | Km từ / đến | TextInput | KmTo optional |
| status AC-06 | Tình trạng | Select | init-data · default tot |
| gps AC-07 | Vị trí định vị | Text RO | deny on submit |
| photos AC-08 | Ảnh (thiết bị) | PhotoRow | local · media GAP |
| btnSubmit AC-09 | Lưu | PrimaryButton | Pattern B |
| btnCancel AC-10 | Hủy | Secondary | leave dirty |
| errBanner / leave / guest | … | Banner / Modal / Empty | DES |

## Screens / zones (ids only)
- DES-MOB-ASSET-COLLECT · `#sc-tai-san-thu-thap` · AC-02..AC-10 · errBanner · acGuestGate · leave-modal
- filter=none · export=none · tabs=none · Leave dirty confirm
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/ios/index.html#sc-tai-san-thu-thap
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/android/index.html#sc-tai-san-thu-thap
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- Frame: iOS 390×844 · Android 412×915
- demo=N/A · route `/tai-san/thu-thap`

## API / tasks (ids only)
- GET asset/road-assets/init-data · GET integration/asset-types · GET integration/road-routes/search · GET patrol/sessions (opt) · POST asset/road-assets (Source=manual)
- OUT: invent CollectController · media POST · Excel · ERP.* · mfeStdUrl
- siblings: tai-san hub · real-data §A/§B PASS · map: none · media GAP
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/ui/prototype/android/index.html
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-thu-thap-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/tai-san-thu-thap-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/tai-san-thu-thap/STATUS.md
