# Handoff compact — design

schemaVersion: 1
feature: toi-gop-y-moi
packKind: sheet
role: design
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T19:35:00.000Z
taskId: task_10fddcaa
autoApprove: ON
e2eQa: ON
design_confirm: approve
real_view_parity: v1
contentHashPrior: sha256:tgym-control-20261119a

## Decisions
- changeScope: new_page (sheet create · screen+body · ảnh 0–10 · pin soft · **cấm** typed CRUD)
- formPattern: TextField + TextArea + ImageUpload + pin · primary POST · confirm local
- thisAction: Sheet FEEDBACK-FORM only · commit app-feedback → POST feedbacks → marks soft
- parent: `toi-gop-y` CTA · back · dirty leave confirm · **không** gộp list/detail
- peer: `feedback` P1 Me — **cấm** overwrite
- siblings: `toi-gop-y` · `toi-gop-y-detail` (success target)
- kit_missing_confirm: implement_kit · LinmTextField · LinmTextArea · LinmImageUpload · pin · LinmPrimaryButton · confirm · LinmToast dual
- leave copy DES: «Rời khỏi trang?» · «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Rời đi
- mfe / be: native · POST files/commit · integration/feedbacks · incident/image-marks · **cấm** ERP.* · **cấm** mfeStdUrl
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)
- OUT: export · filter · ticket · status · require image · invent feedback paths · GPS pin
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Gửi góp ý | TopBar | createTitle |
| screenName | Màn hình/tính năng | TextField | required · max 256 |
| body | Nội dung | TextArea | required · max 4000 |
| images | Hình ảnh đính kèm | ImageUpload | optional 0–10 · app-feedback |
| pins | ghim | Tap overlay | optional · soft marks |
| btnSend | Gửi góp ý | PrimaryButton | commit→create→marks |
| toastOk / pinFail | Đã gửi… | Toast | success / soft |
| leaveModal | dirty discard | Confirm | **cấm** UIAlert |
| filter / export / ticket | — | OUT | cấm invent |

## Screens / zones (ids only)
- S-TGYM-01 · DES-MOB-FEEDBACK-FORM · FEEDBACK-FORM · #feedbackForm
- filter=none · export=none · tabs=none · Leave dirty confirm
- reviewUrlIos=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/ios/index.html
- reviewUrlAndroid=file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/android/index.html
- peerStdUrl= — · mfeStdUrl=cấm · real_view_parity=v1
- board: ios/index.html · android/index.html
- demo-parity: ui/review/demo-parity.md PASS

## API / tasks (ids only)
- POST files/commit {uploadId, entityType:app-feedback}
- POST integration/feedbacks {screenName, body, mediaIds}
- POST incident/image-marks {photoId, replaceKind:Pin, marks[]} soft
- OUT: list/status/PUT/DELETE · invent feedback · require image · ERP.*
- siblings: toi-gop-y · toi-gop-y-detail · peer feedback
- real-data §A/§B: PASS · map: none (pin on image only)
- next: /agent-sa-mobile · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- T-*: (TL next)

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/ux-analy.md
- html-to-native-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/html-to-native-map.md
- prototype ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/ios/index.html
- prototype android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/prototype/android/index.html
- demo-parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/ui/review/demo-parity.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-moi-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-moi-real-data.md
- prior po: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/STATUS.md
