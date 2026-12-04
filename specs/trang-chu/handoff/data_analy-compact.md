# Handoff compact — data_analy

schemaVersion: 1
feature: trang-chu
packKind: hub
role: data_analy
status: done
skillVersion: 2026.11.18.1
writtenAt: 2026-11-18T11:43:32.000Z
taskId: task_f20fca47

## Decisions
- changeScope: new_page (native greenfield · web HomePage SSOT · BY-URL `/trang-chu`)
- formPattern: N/A (hub · no submit)
- mfe / be: native only · BFF `mobile-bff/api/v1` · Auth `GET auth/profile` · `GET notification/overview` · `GET integration/road-routes/search` · `GET integration/asset-types` · BE Linm.RMMS.WebService · **cấm ERP.***
- open questions: none (peer pack `home` kept separate)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| profile.fullName | Họ tên | Text display | GET auth/profile |
| orgSignal | companyId + signal | Text + SignalQuality | token + OS |
| activeView | View chip | Chip nav | → web-rmms-role-gate |
| guestLoginCta | Đăng nhập | Button | → dang-nhap |
| guestFaq/privacy | FAQ / Privacy | Sheet static | local · no API |
| qaPatrolPoint | Điểm tuần | QuickItem | → tuan-duong |
| qaIncidentNew | Ghi sự cố | QuickItem | → van-de-moi |
| supervise* | Giám sát | HomeTile/Card | → giam-sat-* |
| grid* | Nghiệp vụ | HomeTile | roleCaps filter |
| walletAsset | Hồ sơ tài sản | WalletCard | routes/search + asset-types |

## Screens / zones (ids only)
- HM-00…HM-06 · LAY-SUP · guest `#sc-faq` / privacy
- reviewUrl= (Design sau)
- peerStdUrl= — (cấm mfeStdUrl)

## API / tasks (ids only)
- GET auth/profile · notification/overview · integration/road-routes/search · integration/asset-types
- real-data §A/B: PASS · map: none · progress: none
- siblings pending_confirm: dang-nhap · web-rmms-role-gate · tuan-duong · van-de-moi · giam-sat-tuan-duong · giam-sat-tk-gs-td · giam-sat-tuan-kiem · giam-sat-ban-do-camera · giam-sat-tai-san · tuan-kiem · cong-viec · van-de · tai-san · luu-tru · nghiem-thu

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/trang-chu-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/trang-chu-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/trang-chu-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/trang-chu-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/trang-chu.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/trang-chu/STATUS.md
