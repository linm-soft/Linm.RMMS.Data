# BFF endpoints — cham-cong (mobile · Chấm công hub)

| | |
|---|---|
| feature | `cham-cong` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy `MobileApiProxyController` catch-all |
| downstream | `ApiBase` → `RMMS.Service.Api` · DOMAIN **Patrol** |
| source | peer CTX `attendance.md` · BY-URL `/cham-cong` · `AttendanceLogsController` · DES-MOB-ATT |
| **cấm** | invent `api/v1/attendance/*` report/zones/validate · ERP.* · Domains/Master · app `:5101` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`.

## Table — `#sc-attendance` / ATT-01

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| History 7d | GET | `patrol/attendance-logs` | proxy | `AttendanceLogsController.GetList` | CTX §3 · BY-URL | page/pageSize |
| Chấm vào | POST | `patrol/attendance-logs` | proxy | `CreateAsync` | CTX §3 | GPS body |
| Day / report aggregate | GET | `patrol/attendance-logs` | proxy | same list · **client** filter | siblings | **cấm invent** report API |
| Log detail (sibling) | GET | `patrol/attendance-logs/{id}` | proxy | GetById | `cham-cong-log` | not hub CTA |
| Báo cáo dedicated | — | — | — | — | MISSING P2 | toast/nav sibling only |

## Query params (list)

`search` · `status` · `route` · `onlyOutZone` · `page` · `pageSize` (50 default)

## POST body (`CreateAttendanceLogRequest`)

| Field | Type | P1 value |
|-------|------|----------|
| userName | string | auth displayName |
| route | string | ca Field / profile route · **cấm** hardcode seed-only |
| checkInAt | datetime | now UTC |
| kmPoint | string? | optional |
| lat / lng | decimal | GPS fix |
| inZone | bool | `true` default P1 (server validate P2) |
| status | string | `Đúng tuyến` / derived |
| note | string? | optional |

## Response DTO

`AttendanceLogDto`: `Id` · `Code` · `UserName` · `Route` · `CheckInAt` · `KmPoint` · `Lat` · `Lng` · `InZone` · `Status` · `Note`

IdCode pattern peer: `CC-yyyyMMdd-nnn` (BE Create).

## Verify live

| Check | Result |
|-------|--------|
| `AttendanceLogsController` | `[Route("api/v1/patrol/attendance-logs")]` GET/POST/PUT/DELETE |
| Mobile.Bff feature controller | **không** — catch-all |
| DOMAIN-MAP | Patrol · attendance-logs |
| Step 4b | **N/A** — endpoints live · role data_analy **cấm** migration |

## Cấm

- Invent `/attendance/report` · `/attendance/summary` · `/attendance/zones` · `/attendance/validate-checkin` trên mobile P1  
- App biết RMMS host trực tiếp  
- Fork path khác Supervise GET (cùng path OK · **≠** gộp UI)  
- ERP.* / Master domains  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T17:05:00.000Z |
| contentHash | sha256:cham-cong-mobile-bff-20261119 |
