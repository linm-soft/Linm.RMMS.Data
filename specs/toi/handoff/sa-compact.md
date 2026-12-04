# Handoff compact — sa

schemaVersion: 1
feature: toi
packKind: shell
role: sa
status: done
skillVersion: 2026.11.15.2
writtenAt: 2026-11-15T03:40:00.000Z
taskId: task_32e7ec4f
autoApprove: ON
slash: /agent-sa-mobile
changeScope: new_page
solution_confirm: approve

## Decisions
- formPattern: N/A (shell · no submit)
- FormMode↔API: S-TOI-01 view → **API-01 GET auth/profile** · logout **reuse** POST auth/logout (login-logout)
- mfe / be: native · BFF `mobile-bff/api/v1` · Auth rewrite+enrich · **cấm ERP.*** · **cấm mfeStdUrl**
- entity/migration: **none** · Step 4b **SKIP**
- TZ/XCO/SHARE: tz_na · xco_na · share_na
- Offline: hub → luu-tru · GPS N/A · signal OS · Store: Auth existing · cấm localhost
- open questions: none · peer `me` separate
- next: team_lead · `/agent-tl-mobile` · T-BE n/a · e2eQa queued QA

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
- S-TOI-01 · DES-MOB-ME · #meRoot · #meProfile · #meOffline…#meLogout
- reviewUrlIos/Android = STATUS prototype paths · peerStdUrl= —

## API / tasks (ids only)
- API-01 GET `auth/profile` · API-02 POST `auth/logout` reuse only
- OUT siblings: PUT profile · change-password · sessions · feedbacks
- T-BE-*=n/a · T-IOS-* · T-AND-* (TL) · T-QA queued

## UNCLEAR
- none

## Full paths (Read only if needed)
- solution: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/be/solution-discovery.md
- bff: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-bff-endpoints.md
- control-hint: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-control-hint.md
- real-data: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/_data-analy/toi-real-data.md
- design compact: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/handoff/design-compact.md
- STATUS: /Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi/STATUS.md
