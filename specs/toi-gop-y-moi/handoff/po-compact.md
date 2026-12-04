# Handoff compact — po

schemaVersion: 1
feature: toi-gop-y-moi
packKind: sheet
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-19T12:35:00.000Z
taskId: task_6a1e22fd
changeScope: new_page

## Decisions
- Sheet create góp ý · 1 screen `FEEDBACK-FORM` · screen+body required · ảnh 0–10 optional · pin soft
- Write: commit `app-feedback` → POST `integration/feedbacks` → optional `incident/image-marks` · **cấm invent** · **cấm ERP.***
- Success toast «Đã gửi góp ý» → replace detail `/:id` hoặc list · pinFail soft
- Parent back → `toi-gop-y` · dirty leave confirm · peer `feedback` P1 **không** overwrite
- Dual kit · cấm mfeStdUrl / raw Alert / require image / filter/export/GPS
- CTX created · autoApprove ON · analy hash skip
- open questions: none

## Screens / zones (ids only)
- FEEDBACK-FORM · screenName · body · images · pins · btnSend · toastOk/pinFail · leaveModal
- reviewUrl= (Design next)
- peerStdUrl= — (native)
- demo=N/A · filter=none · export=none

## Inventory (slim)
| id | controlHint | notes |
|----|-------------|-------|
| pageTitle | TopBar | Gửi góp ý |
| screenName | TextField | required · max 256 · POST |
| body | TextArea | required · max 4000 · POST |
| images | ImageUpload | optional 0–10 · app-feedback |
| pins | Tap overlay | optional · soft marks |
| btnSend | PrimaryButton | commit→create→marks |
| toastOk / pinFail | Toast | success / soft |
| leaveModal | Confirm | dirty back |
| filter / export / ticket | OUT | cấm invent |

## Action tree (ids)
- toi-gop-y-moi (this) · back → toi-gop-y · upload/pin/validate · commit · POST create · marks soft · nav detail/list

## Device AC (ids)
- AC-TGYM-01..15 · open/val/no-image/busy/commit/pin/nav/fail/leave/dual/auth/no-filter

## API / gaps
- POST files/commit · integration/feedbacks · incident/image-marks (soft)
- OUT: list/status/PUT/DELETE · invent paths · ERP.* · require image
- Gaps: MOB-TGYM-NAV/SCR/POST/FILE/PIN/VAL/PEER · DEP-LIST · DEP-DETAIL

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-gop-y-moi/po/requirement.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi-gop-y-moi.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-moi-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-moi-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-gop-y-moi-action-tree.md
