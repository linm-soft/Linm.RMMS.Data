# Handoff compact — po

schemaVersion: 1
feature: cuc-duong-day-nong
packKind: sheet
role: po
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T14:30:00.000Z
taskId: task_f798c372
contentHash: sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002
changeScope: new_page

## Decisions
- changeScope: new_page (native) · web HotlinePage live
- packKind: sheet · formPattern: N/A · Grid/Report AC: N/A
- mfe / be: web `/cuc/duong-day-nong` · api none · BFF none · cấm invent hotline API · cấm ERP.* · cấm mfeStdUrl
- CTX: created `docs/context/features/cuc-duong-day-nong.md`
- DoD: static copy + tel:1900545570 + CTA → phan-anh + offline open + dual iOS/Android
- sibling: phan-anh pending_confirm · cấm auto start (GAP-MOB-ACT-06)
- autoApprove ON · e2eQa queued QA only
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| bandHot | hero | Image | bg-hotline.jpg |
| orgTitle | Cục Đường bộ Việt Nam | Text | LOOKUP org |
| hotlineNumber | 1900 545 570 | PhoneLink | tel:1900545570 |
| addressValue | Ô D20… Hà Nội | Text | LOOKUP addressValue |
| btnMail | Gửi phản ánh, kiến nghị | NavLink | → phan-anh |
| navBack | back | BackButton | → hub cuc |

## Screens / zones (ids only)
- HOT-00…HOT-06 · `#sc-cuc-hotline` · `LAY-M4` · tabs: none
- Pattern: Full sheet static · Leave: N/A
- peerStdUrl: — · reviewUrl: Design `ui/prototype/{ios,android}/index.html`
- Grid/Report AC: N/A · Device AC: typography 13/16 · offline · dialer · no watermark

## API / tasks (ids only)
- FormMode↔API: none (static) · OS tel derived
- sibling cite: phan-anh POST /incident/incidents (not this slug)
- `devSlash`: /agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-duong-day-nong-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-duong-day-nong-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/cuc-duong-day-nong-action-tree.md
- CTX: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/cuc-duong-day-nong.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/STATUS.md
