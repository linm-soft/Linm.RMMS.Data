# Handoff compact — dev

schemaVersion: 1
feature: toi
packKind: shell
role: dev
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-15T10:45:00.000Z
taskId: task_b65b9008
autoApprove: ON
slash: /agent-dev-ios + /agent-dev-android
changeScope: new_page

## Decisions
- formPattern: N/A (shell · no submit)
- tree: Me-align `Features/Me` · `feature/me` = S-TOI-01 hub `/toi` · **cấm** sibling implement
- mfeStdUrl: — (**cấm**)
- mfe / be: native · BFF `mobile-bff/api/v1` · GET auth/profile live · logout reuse=login-logout · Step4b SKIP · **cấm ERP.***
- build: iOS xcodegen+xcodebuild iPhone 17 Pro Max **PASS** · Android assembleDebug **PASS** · BFF dotnet build **PASS**
- open questions: none · peer `me` separate
- next: `/agent-qa-mobile` · e2eQa ON queued · **cấm** e2e ở Dev

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| displayName | Họ tên | Text display | API-01 · guest Khách |
| orgSignal | companyId + signal | pill + NetSignalMark | OS · no tap row |
| views.* | Views | TileSelect | local · ẩn guest/≤1 |
| meOffline…meInfo | sibling rows | ListRow | nav only |
| meLogout | Đăng xuất | ListRow+Confirm | reuse logout |
| loginCta | Đăng nhập | PrimaryButton | `#meLoginCta` guest |

## Screens / zones (ids only)
- S-TOI-01 · DES-MOB-ME · #meRoot · #meProfile · #orgSignal · #meOffline…#meLogout · #meLoginCta
- reviewUrlIos/Android = STATUS prototype · peerStdUrl= —

## API / tasks (ids only)
- FormMode↔API: view → GET auth/profile · logout reuse POST auth/logout
- **T-IOS-TOI** done · **T-AND-TOI** done · T-BE=n/a
- **T-QA-TOI-01** queued · deps=T-IOS-TOI,T-AND-TOI

## Debt
- LinmSignalQuality thiếu grade Mất mạng (kit · cấm T-KIT pack này)
- folder name Me vs slug toi (Me-align documented)

## UNCLEAR
- none

## Full paths (Read only if needed)
- implement ios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/implement/ios.md
- implement android: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/implement/android.md
- task: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/task/toi.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/STATUS.md
