# Handoff compact — team_lead

schemaVersion: 1
feature: toi
packKind: shell
role: team_lead
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-15T03:40:00.000Z
taskId: task_798ac6d5
autoApprove: ON
slash: /agent-tl-mobile
changeScope: new_page
route_confirm: approve
ios_repo_confirm: confirm
android_repo_confirm: confirm

## Decisions
- formPattern: N/A (shell · no submit)
- thisAction: 1 · slug `toi` hub only · **cấm** sibling implement
- mfe / be: native · BFF `mobile-bff/api/v1` · GET auth/profile live · logout reuse=login-logout · **cấm ERP.*** · **cấm mfeStdUrl** · T-BE=n/a · Step4b SKIP
- kit: shared_kit cite html-to-native-map · **cấm** T-KIT mới (reuse peer me)
- open questions: none · peer `me` separate
- next: `/agent-dev-ios` then `/agent-dev-android` · e2eQa queued QA

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| displayName | Họ tên | Text display | API-01 |
| orgSignal | companyId + signal | Text + SignalQuality | JWT + OS |
| views.* | Views | TileSelect | local |
| meOffline…meInfo | sibling rows | ListRow | nav only |
| meLogout | Đăng xuất | ListRow+Confirm | reuse logout |
| loginCta | Đăng nhập | Button | guest → login |

## Screens / zones (ids only)
- S-TOI-01 · DES-MOB-ME · #meRoot · #meProfile · #meOffline…#meLogout · route `/toi` · tab Tôi
- reviewUrlIos/Android = STATUS prototype · peerStdUrl= —

## API / tasks (ids only)
- FormMode↔API: view → GET auth/profile · logout reuse
- **T-IOS-TOI** · devSlash=`/agent-dev-ios` · deps=—
- **T-AND-TOI** · devSlash=`/agent-dev-android` · deps=—
- **T-BE-API / T-BE-MIG** = n/a
- **T-QA-TOI-01** queued · deps=T-IOS-TOI,T-AND-TOI · `/agent-qa-mobile`

## UNCLEAR
- none

## Full paths (Read only if needed)
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/task/toi.md
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/be/solution-discovery.md
- design: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/design.md
- html-map: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/ui/html-to-native-map.md
- prior sa: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/handoff/sa-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/STATUS.md
