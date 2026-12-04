# Handoff compact — sa

schemaVersion: 1
feature: luu-tru
packKind: list
role: sa
status: confirmed
skillVersion: 2026.11.15.2
writtenAt: 2026-11-19T12:12:00.000Z
taskId: task_6d6efd0d
slash: /agent-sa-mobile
mode: feature_context
changeScope: new_page
autoApprove: ON
e2eQa: ON (queued QA)
contentHash: sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507
bffContentHash: sha256:luu-tru-bff-offline-queue-20261119
solution_confirm: approve

## Decisions
- Sync DoD = replay `checkIn` → POST `patrol/sessions/{sessionId}/check-ins` · remove **only** 2xx
- Incident P2: body → POST `incident/incidents` · thiếu = keep · **cấm** clear-all
- offline-batch = optional receipt after OK · RecordCount=ok · **không** apply DB
- Enqueue persist sessionId + wire dual · peer store `linm.offline.queue.v1`
- new_page `#sc-luu-tru` · route `/luu-tru` · alias `/offline` · peer chrome+API · **cấm** fork/GET/ERP.*
- Gates: tz_na · xco_na · share_na · Offline=owner queue · Step 4b **N/A**
- solution_confirm **approve** · phase_to: team_lead

## API (slim)
| Action | Method path | Note |
|--------|-------------|------|
| apply | POST patrol/sessions/{sessionId}/check-ins | primary · live |
| incident | POST incident/incidents | P2 when body |
| receipt | POST integration/sync/offline-batch | optional after OK |
| queue | local store | **cấm** GET |

## Screens / zones
- DES-MOB-PAT-OFFLINE / #sc-luu-tru · #btn-sync replay
- SEG · BANNER · CARD · empty · guestGate · toast.*
- payload hidden: sessionId+wire

## Artifacts
- `be/solution-discovery.md` (confirmed)
- prior: design/po/data_analy compact

## VERIFY
- solution + compact + STATUS · roleOnly sa · cấm build/e2e/start:std · cấm Step 4b
- next: /agent-tl-mobile

## UNCLEAR
- none
