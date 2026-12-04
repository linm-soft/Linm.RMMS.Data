# Handoff compact — design

schemaVersion: 1
feature: toi
packKind: shell
role: design
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-15T03:30:59.000Z
taskId: task_a2bac372

## Decisions
- changeScope: new_page (native greenfield · MeTabPage SSOT)
- formPattern: N/A (shell · no submit)
- real_view_parity: v1 · DES-MOB-ME
- kit_missing_confirm: implement_kit · LinmListRow dual
- design_confirm: approve (autoApprove ON)
- mfe / be: native only · BFF GET auth/profile · logout reuse=login-logout · **cấm ERP.*** · **cấm mfeStdUrl**
- open questions: none · peer `me` separate
- hash skip: cấm re-scan demo (GAP-DES-DEMO-RESCAN-01)

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| displayName | Họ tên | Text display | GET auth/profile |
| orgSignal | companyId + signal | Text + SignalQuality | Tốt/TB/Yếu/Mất mạng |
| views.* | Views | TileSelect | local viewRole |
| meOffline…meInfo | sibling rows | ListRow | nav only |
| meLogout | Đăng xuất | ListRow+Confirm | reuse login-logout |

## Screens / zones (ids only)
- S-TOI-01 · DES-MOB-ME · #meRoot · #meProfile · rows #meOffline…#meLogout
- DES-MOB-TABBAR · shell-tabs shared_kit · tabs:none in-page
- reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/prototype/ios/index.html`
- reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/prototype/android/index.html`
- peerStdUrl= —

## API / tasks (ids only)
- GET auth/profile only · logout = login-logout
- next: SA `/agent-sa-mobile` · then TL · devSlash=/agent-dev-ios + /agent-dev-android
- demo-parity: PASS · ux-analy §1–§9 done

## UNCLEAR
- none

## Full paths (Read only if needed)
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/design.md
- ux-analy: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/ux-analy.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/html-to-native-map.md
- parity: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/review/demo-parity.md
- ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/prototype/ios/index.html
- android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/prototype/android/index.html
- prior compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/handoff/po-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/STATUS.md
