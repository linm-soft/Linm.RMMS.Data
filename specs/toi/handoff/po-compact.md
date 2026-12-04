# Handoff compact — po

schemaVersion: 1
feature: toi
packKind: shell
role: po
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-15T03:30:00.000Z
taskId: task_06b06582

## Decisions
- changeScope: new_page (native greenfield · MeTabPage SSOT)
- formPattern: N/A (no submit on slug toi)
- Pattern: Full-screen shell tab · scroll list
- Grid AC: N/A · Report AC: N/A · Leave: N/A
- mfe / be: native only · BFF `mobile-bff/api/v1` · GET auth/profile · logout reuse=login-logout · **cấm ERP.*** · **cấm mfeStdUrl**
- open questions: none (peer `me` separate)
- autoApprove: ON · next Design

## Inventory (slim) · controlHint cite
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| displayName | Họ tên | Text display | GET auth/profile |
| orgSignal | companyId + signal | Text + SignalQuality | token + OS |
| views.* | Views | TileSelect | local viewRole |
| loginCta | Đăng nhập | Button | guest → login |
| meOffline…meInfo | sibling rows | ListRow | nav only · sibling AC |
| meLogout | Đăng xuất | ListRow+Confirm | reuse login-logout |

## Screens / zones (ids only)
- S-TOI-01 · DES-MOB-ME · #meRoot · #meProfile · rows #meOffline…#meLogout
- tabs: none (in-page) · chrome shell-tabs shared_kit
- reviewUrl= (Design sau) · peerStdUrl= —

## API / tasks (ids only)
- GET auth/profile only · logout = login-logout
- real-data §A/B: PASS · map: none · progress: none
- Device AC: offline hub open · GPS N/A · Leave N/A · signal Tốt/TB/Yếu/Mất mạng · type ≥13/≥16
- siblings pending_confirm: toi-gop-y · toi-ly-trinh · toi-thiet-bi · toi-doi-mat-khau · toi-cap-nhat · thong-bao · luu-tru
- next: Design · then SA · devSlash=/agent-dev-ios + /agent-dev-android

## UNCLEAR
- none

## Full paths (Read only if needed)
- requirement: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/po/requirement.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-real-data.md
- action-tree: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-action-tree.md
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/handoff/data_analy-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/STATUS.md
