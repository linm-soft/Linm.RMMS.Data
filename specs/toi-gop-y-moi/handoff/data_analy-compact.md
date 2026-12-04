# Handoff compact — data_analy

schemaVersion: 1
feature: toi-gop-y-moi
packKind: sheet
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T12:29:18.000Z
taskId: task_63f76500

## Decisions
- changeScope: new_page (sheet create · screen+body+optional ảnh+pin · **cấm** typed CRUD)
- formPattern: create sheet · minFiles=0 · max 10 · commit→POST→optional marks
- mfe / be: BY-URL `/toi/gop-y/moi` → FeedbackFormPage · POST `files/commit` · POST `integration/feedbacks` · POST `incident/image-marks` · AppFeedbacksController · **cấm ERP.***
- parent: `toi-gop-y` CTA · back only
- siblings: `toi-gop-y` (list) · `toi-gop-y-detail` (success target) — **không** gộp
- peer: `feedback` P1 sheet — **không** overwrite
- CTX: MISSING — PO tạo từ packet
- open questions: none
- filter: none · export: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Gửi góp ý | TopBar | createTitle |
| screenName | Màn hình/tính năng | TextField | required · max 256 · POST |
| body | Nội dung | TextArea | required · max 4000 · POST |
| images | Hình ảnh đính kèm | ImageUpload | optional 0–10 · purpose app-feedback |
| pins | ghim | Tap overlay | optional · soft-fail marks |
| btnSend | Gửi góp ý | PrimaryButton | commit→create→marks |
| toastOk / pinFail | Đã gửi… | Toast | success / soft |
| filter / export / ticket | — | OUT | cấm invent |

## Screens / zones (ids only)
- FEEDBACK-FORM · data-phone-frame=430 · reviewUrl= (Design next)
- peerStdUrl= — (native · cấm mfeStdUrl)
- demo=N/A · filter=none · export=none

## API / tasks (ids only)
- POST files/init · PUT files/{id}/object · POST files/commit {uploadId, entityType:app-feedback}
- POST integration/feedbacks {screenName, body, mediaIds}
- POST incident/image-marks {photoId, replaceKind:Pin, marks[]} optional soft
- OUT: list/status/PUT/DELETE · nhan-dan/gop-ys · invent api/v1/feedback · require image
- siblings: toi-gop-y · toi-gop-y-detail
- T-*: (PO/TL next)

## real-data
- §A/B: yes · §D map: none (pin on image only) · §E: validate/upload/create/pin-soft/nav

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-moi-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-moi-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-moi-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-moi-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-gop-y-moi.md (MISSING · PO)
