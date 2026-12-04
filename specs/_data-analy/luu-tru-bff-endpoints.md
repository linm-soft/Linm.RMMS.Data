# BFF endpoints — luu-tru (new_page · OfflineQueue `/luu-tru`)

| | |
|---|---|
| feature | `luu-tru` |
| bff | `Linm.RMMS.Mobile.Bff` · catch-all `MobileApiProxyController` |
| prefix | `mobile-bff/api/v1` |
| downstream | `ApiBase` → `Linm.RMMS.WebService` |
| changeScope | `new_page` · packKind=`list` |
| taskId | `task_a94bf7d8` |
| peer | `patrol-offline` · `web-rmms-offline` — **reuse** paths · **cấm** fork |
| **cấm** | invent GET queue · `PatrolOfflineController` · app direct `:5101` · ERP.* · `/new-endpoint` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.

## Table — `#sc-patrol-offline` / `/luu-tru` sync

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| **Replay check-in** (primary) | POST | `patrol/sessions/{sessionId}/check-ins` | proxy | `PatrolSessionsController.CreateCheckIn` | `CreatePatrolCheckInRequest` | DoD apply DB |
| Sync receipt (optional) | POST | `integration/sync/offline-batch` | proxy | `IntegrationEndpointsController.OfflineBatch` | `OfflineBatchRequest` | after OK · **không** thay apply |
| Incident replay (P2) | POST | `incident/incidents` | proxy | Incident create | body đủ | P1 **keep** local |
| Queue list | — | — | — | **local store** | UserDefaults / prefs / IndexedDB peer | **không** GET API |
| Nav / segment / empty / banner | — | — | — | local | UI | **không** API |

## Request — check-ins

Path param: `sessionId` (Guid từ queue item).

Body: `PlanPointLabel` · `Route` · `Lat` · `Lng` · `AccuracyM` · `DistanceToPlanM` · `MatchOk` · `Content?` · `PhotoLocalIds?` / `AttachmentIds?`

## Request — offline-batch (unchanged shape)

`Partner` · `DeviceId` · `BatchId` · `RecordCount` · `Note`

## Replay algorithm (client · dual)

1. Read pending · filter `kind=checkIn` có `sessionId` + body đủ.
2. Online: foreach → POST check-ins · on 2xx remove item · on fail **keep**.
3. Optional: POST offline-batch với `RecordCount=okCount`.
4. `kind=incident` → keep (P1) · P2 POST incident khi body đủ · **cấm** clear-all.
5. Toast = okCount / partial / fail · EmptyChrome khi remaining=0.

## Verify live

| Check | Result |
|-------|--------|
| `POST api/v1/patrol/sessions/{id}/check-ins` | **live** · writes `PatrolCheckIns` |
| `POST api/v1/integration/sync/offline-batch` | live SyncJob stub · **không** apply check-ins |
| Mobile.Bff invent controller | **không** |
| DOMAIN-MAP | Patrol + Integration · **cấm ERP.*** |
| Step 4b | **N/A** — reuse endpoints · role analy **cấm** migration |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T11:51:23.000Z |
| contentHash | sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507 |
| bffContentHash | sha256:luu-tru-bff-offline-queue-20261119 |
