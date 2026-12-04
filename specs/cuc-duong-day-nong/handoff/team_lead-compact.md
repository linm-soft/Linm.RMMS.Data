# Handoff compact — team_lead

schemaVersion: 1
feature: cuc-duong-day-nong
packKind: sheet
role: team_lead
status: done
skillVersion: 2026.11.15.2
rulesVersion: 2026.11.15.2
writtenAt: 2026-11-18T14:42:00.000Z
taskId: task_d7fdc498
contentHash: sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002
changeScope: new_page
formPattern: N/A

## Decisions
- changeScope: new_page (native · web HotlinePage peer `/cuc/duong-day-nong`)
- packKind: sheet · formPattern: N/A · tabs: none
- ios_repo_confirm / android_repo_confirm: confirm
- route_confirm: approve (deep link `/cuc/duong-day-nong` · entry hub cuc door hot · no new tab · back→cuc · CTA→phan-anh cite only)
- scaffold_new: N/A · T-KIT n/a (reuse html-to-native-map) · T-BE n/a (Step 4b N/A · api none)
- mfe / be: native dual · BFF none · **cấm invent hotline API** · **cấm ERP.*** · **cấm mfeStdUrl**
- sibling: phan-anh pending_confirm · **cấm** auto start (GAP-MOB-ACT-06)
- autoApprove ON · e2eQa queued QA only
- open questions: none

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| bandHot | hero | Image | LinmHeroImage · bg-hotline.jpg |
| orgTitle | Cục Đường bộ Việt Nam | Text | LinmSectionTitle |
| hotlineNumber | 1900 545 570 | PhoneLink | LinmListRow + tel:1900545570 |
| addressValue | Ô D20… Hà Nội | Text | LinmListRow |
| btnMail | Gửi phản ánh, kiến nghị | NavLink | LinmPrimaryButton → phan-anh |
| navBack | back | BackButton | LinmTopBar → hub cuc |

## Screens / zones (ids only)
- DES-MOB-HOTLINE · HOT-00…HOT-06 · `#sc-cuc-hotline` · `LAY-M4`
- reviewUrl: `ui/prototype/ios/index.html` · `ui/prototype/android/index.html`
- peerStdUrl: — · real_view_parity: v1

## API / tasks (ids only)
- FormMode↔API: none · OS tel derived · BFF none
- T-IOS-CUC-HOTLINE · devSlash=/agent-dev-ios · deps=—
- T-AND-CUC-HOTLINE · devSlash=/agent-dev-android · deps=—
- T-BE n/a · T-KIT n/a
- Gates: tz_na · xco_na · share_n/a
- next: /agent-dev-ios + /agent-dev-android · e2eQa queued QA

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/task/cuc-duong-day-nong.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/design.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/ui/html-to-native-map.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-duong-day-nong/STATUS.md
