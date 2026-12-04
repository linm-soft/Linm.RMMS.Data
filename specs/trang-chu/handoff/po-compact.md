# Handoff compact — po

schemaVersion: 1
feature: trang-chu
packKind: hub
role: po
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T11:48:14.000Z
taskId: task_4a28611b

## Decisions
- changeScope: new_page (native greenfield · web HomePage SSOT · BY-URL `/trang-chu`)
- formPattern: N/A (hub · no submit · Leave dirty N/A)
- Grid AC / Report AC: N/A (hub ≠ list/report)
- mfe / be: native dual · BFF `mobile-bff/api/v1` · GET auth/profile · notification/overview · integration/road-routes/search · integration/asset-types · **cấm ERP.*** · **cấm** mfeStdUrl · **cấm** HomeController
- peer pack `home`: keep separate · **cấm** overwrite
- sibling tap: toast VN label · **cấm** start pending_confirm
- open questions: none (UNCLEAR none · hash skip)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| profile.fullName | Họ tên / Khách | Text / LargeTitle | GET auth/profile |
| orgSignal | companyId + signal | Text + SignalQuality | JWT + OS · 4 hạng |
| activeView | View chip | Chip nav | → web-rmms-role-gate |
| guestLoginCta | Đăng nhập | Button | → dang-nhap |
| guestFaq/privacy | FAQ / Privacy | Sheet static | local · no API |
| qaPatrolPoint | Điểm tuần | QuickItem | → tuan-duong |
| qaIncidentNew | Ghi sự cố | QuickItem | → van-de-moi |
| supervise* | Giám sát | HomeTile/Card | → giam-sat-* |
| grid* | Nghiệp vụ | HomeTile | roleCaps filter |
| walletAsset | Hồ sơ tài sản | WalletCard | live routes + asset-types |

controlHint cite: `specs/_data-analy/trang-chu-control-hint.md`

## Screens / zones (ids only)
- Hub: HM-00…HM-06 · LAY-SUP · guest `#sc-faq` / privacy
- Pattern: Hub scroll · FormMode none · tabs: none (in-page)
- reviewUrl= (Design sau · dual file:// prototype)
- peerStdUrl= — (**cấm** mfeStdUrl)
- Frame: iOS 390×844 · Android 412×915

## API / tasks (ids only)
- In-slug: GET auth/profile · notification/overview · road-routes/search · asset-types
- real-data §A/B: PASS · map: none · progress: none
- Device AC: offline hub mở · GPS N/A · leave N/A · cấm native alert · signal 4 hạng
- devSlash: /agent-dev-ios + /agent-dev-android
- Next: /agent-design-mobile

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/trang-chu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/trang-chu-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/trang-chu-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/trang-chu-action-tree.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/STATUS.md
