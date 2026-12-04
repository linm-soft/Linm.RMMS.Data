# Handoff compact — data_analy

schemaVersion: 1
feature: toi
packKind: shell
role: data_analy
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-15T03:23:31.000Z
taskId: task_d844c1dc

## Decisions
- changeScope: new_page (native greenfield · web MeTabPage SSOT)
- formPattern: N/A (shell list · no submit)
- mfe / be: native only · BFF `mobile-bff/api/v1` · Auth `GET auth/profile` · BE Linm.RMMS.WebService enrich only · **cấm ERP.***
- open questions: none (peer pack `me` kept separate)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| displayName | Họ tên | Text display | GET auth/profile |
| orgSignal | companyId + signal | Text + SignalQuality | token + OS |
| views.* | Views | TileSelect | local viewRole |
| meOffline | Hàng đợi mất sóng | ListRow | → luu-tru |
| meNotify | Thông báo | ListRow | → thong-bao |
| meFeedback | Góp ý hệ thống | ListRow | → toi-gop-y |
| meChainage | Lý trình của tôi | ListRow | → toi-ly-trinh |
| meDevices | Thiết bị đăng nhập | ListRow | → toi-thiet-bi |
| mePassword | Đổi mật khẩu | ListRow | → toi-doi-mat-khau |
| meInfo | Cập nhật thông tin | ListRow | → toi-cap-nhat |
| meLogout | Đăng xuất | ListRow+Confirm | reuse login-logout |
| loginCta | Đăng nhập | Button | guest → login |

## Screens / zones (ids only)
- DES-MOB-ME · #meRoot · #meProfile · rows #meOffline…#meLogout
- reviewUrl= (Design sau)
- peerStdUrl= — (cấm mfeStdUrl)

## API / tasks (ids only)
- GET auth/profile (enrich roleCaps/jobTitle*) · logout = login-logout
- real-data §A/B: PASS · map: none · progress: none
- siblings pending_confirm: toi-gop-y · toi-ly-trinh · toi-thiet-bi · toi-doi-mat-khau · toi-cap-nhat · thong-bao · luu-tru · (+ host/LinmSoft)

## UNCLEAR
- none

## Full paths (Read only if needed)
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-real-data.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-bff-endpoints.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-action-tree.md
- ctx: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/docs/context/features/toi.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/STATUS.md
