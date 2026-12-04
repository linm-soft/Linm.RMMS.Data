# Handoff compact — qa

schemaVersion: 1
feature: toi
packKind: shell
role: qa
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-15T04:05:00.000Z
taskId: task_ba128c67
autoApprove: ON
e2eQa: ON
slash: /agent-qa-mobile
changeScope: new_page

## Decisions
- formPattern: N/A (shell · no submit)
- verdict: **PASS** · CLI e2e-qa-mobile PASS · visual **Aligned** DES-MOB-ME · Must 0
- T-QA-TOI-01: done · cases A11,A10,A9,A3,P6,P6-2
- mfeStdUrl: — (**cấm**)
- runtime: host Auth:5003 · API:5101 · BFF:5202 (`--skip-start`) · docker NuGet PAT download 401
- BFF local: iOS Debug `127.0.0.1:5202` · Android `10.0.2.2:5202`
- open questions: none · peer `me` separate
- next: `/agent-review-mobile` · phase=review

## Inventory (slim)
| id | label | controlHint | notes |
|----|-------|-------------|-------|
| displayName | Họ tên | Text | A3: Linm Soft Admin |
| orgSignal | companyId+signal | pill | RMMS · Tốt |
| views.* | Views | TileSelect | 4 tiles staff |
| meOffline…meInfo | sibling rows | ListRow | nav only |
| meLogout | Đăng xuất | ListRow | P6 fold |

## Screens / zones (ids only)
- S-TOI-01 · DES-MOB-ME · #meRoot · #meProfile · #orgSignal · rows · #meLogout
- PNG: `qa/screens/{A11,A9,A3,P6,P6-2}.png` · store `qa/store/toi/`
- reviewUrlIos/Android = STATUS prototype · peerStdUrl= —

## API / tasks (ids only)
- GET auth/profile live · login seed linm-soft/Linm@2026
- **T-QA-TOI-01** PASS · deps T-IOS-TOI,T-AND-TOI

## Debt
- kit signal thiếu grade Mất mạng (document)
- docker compose image build NuGet 401 (host run OK)

## UNCLEAR
- none

## Full paths (Read only if needed)
- scenarios: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/qa/scenarios.md
- CAPTURE: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/qa/store/toi/CAPTURE.md
- manifest: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/qa/store/toi/manifest.json
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/STATUS.md
