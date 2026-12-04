# route_confirm — luu-tru

| Field | Value |
|-------|-------|
| feature | `luu-tru` |
| changeScope | `new_page` |
| decision | **approve** |
| route option | **route_a** |
| confirmedBy | team_lead · `task_80db1362` |
| confirmedAt | `2026-11-19T19:05:00.000+07:00` |
| autoApprove | ON |

## Route

| Field | Value |
|-------|-------|
| web BY-URL / URL-MAP | `/luu-tru` · alias `/offline` |
| native route id | `luu-tru` |
| alias | `offline` → **same surface** |
| screen | DES-MOB-PAT-OFFLINE · `#sc-luu-tru` · `data-testid=luu-tru` |
| api | local queue · POST `patrol/sessions/{sessionId}/check-ins` · POST `incident/incidents` (P2 body) · optional POST `integration/sync/offline-batch` |
| BFF | Mobile.Bff proxy · **cấm** invent GET queue |
| mfeStdUrl | — · **cấm** |
| entry | homeTile · meOffline · patrolQuick |
| back | pop parent («Trang Chủ») |

## Notes

- Phone list · segment local · sync replay 2xx-only clear
- Peer reuse `patrol-offline` / `web-rmms-offline` chrome+API+store `linm.offline.queue.v1`
- **Cấm** Modal/Sheet child · Kind B FilterBar/Export · invent tab · ERP.*
