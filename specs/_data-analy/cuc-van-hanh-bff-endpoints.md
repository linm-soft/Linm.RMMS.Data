# BFF endpoints — cuc-van-hanh (mobile · Hub vận hành theo khu)

| | |
|---|---|
| feature | `cuc-van-hanh` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| package | proxy → `ApiBase` · **không** dedicated Cuc controller |
| downstream | `RMMS.Service.Api` · `CucBoardController` · `CucBoardService.GetDashboardAsync` |
| verify | URL-MAP `/cuc/:khuKey/van-hanh` · `GET /cuc/zones/{code}/dashboard` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master · POST/PUT/DELETE |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `CucBoardController` `[Route(api/v1/cuc)]` | **Không** — BFF forward |
| Dedicated Mobile controller | **không** — `MobileApiProxyController` `{**path}` | GET forward 1:1 |
| Web peer | `loadCucDashboard` → `/cuc/zones/{code}/dashboard?from&to` | cùng resource |

## Table — hub `#sc-cuc-van-hanh` · `data-testid=cuc-ops`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Dashboard load | GET | `cuc/zones/{code}/dashboard` | `MobileApiProxyController` | `CucBoardController.GetDashboard` | path `khuKey`→code · qs `from` `to` | RO |
| Retry / apply filter | GET | same | same | same | same params | empty/error UI |
| Nav back | — | — | — | local nav | `cuc-khu` | **không** API |
| Auth miss | — | — | — | empty chrome | web: no token → no GET | **không** invent |
| Card nav | — | — | — | local nav | `cucDashboardLinks` | sibling owner |

## Path / query params

| Param | Value (owner) |
|-------|----------------|
| `code` | zone code = route `:khuKey` (URL-decode) · ví dụ `REG-I` / `REG-II` |
| `from` | ISO date `YYYY-MM-DD` · ICT · **required** (BE `CucDashboardRules.TryParseRange`) |
| `to` | ISO date `YYYY-MM-DD` · ICT · **required** |
| Default UI | `from`=`to`=`ictToday()` (Asia/Ho_Chi_Minh) khi Appear |

## Response DTO (`CucZoneDashboardDto`)

| field | UI bind |
|-------|---------|
| `code` | analytics / echo |
| `name` | NavTitle |
| `groupKey` | card href query `group` / `zone` |
| `from` / `to` | filter meta + link qs |
| `patrolCount` | cardPatrol |
| `inspectCount` | cardInspect |
| `incidentCount` | cardIncident |
| `workNewCount` | cardWorkNew |
| `workInProgressCount` | cardWorkProg |
| `workDoneCount` | cardWorkDone |
| `workOverdueCount` | cardWorkOver |

## Có trên domain — **không** thuộc slug `cuc-van-hanh` P1

| Method | Path | Ghi |
|--------|------|-----|
| GET | `cuc/board` · `cuc/zones/{code}` | board/khu — owner **`cuc-khu`** / board |
| GET | `cuc/zones/{code}/infrastructure` · `…/{topic}` | infra — owner `cuc-khu` / `cuc-ha-tang` |
| GET | `patrol/check-ins` · `patrol/sessions` · `incident/incidents` · `maintenance/work-orders` | sibling list bodies |
| POST/PUT/DELETE | — | **không tồn tại** dashboard write · **cấm** invent |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP | **GET /cuc/zones/{code}/dashboard** |
| Web `loadCucDashboard` | GET + `from`/`to` |
| BE | `[HttpGet("zones/{code}/dashboard")]` · 400 range · 404 zone |
| Mobile.Bff | catch-all proxy `mobile-bff/api/v1/cuc/...` → `api/v1/cuc/...` |
| Step 4b | **N/A** — endpoint đã có · role data_analy **cấm** migration |

## Cấm

- Invent `api/v1/cuc-van-hanh` / mobile-only DTO
- App gọi service URL trực tiếp
- Gộp infra / board / sibling list API vào BFF table owner
- ERP.WebService / Domains/Master

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T09:12:49.000Z |
| versionGate | ok |
| contentHash | sha256:f2de37433cc52e05de368ff0dc1ec7a1d708213a57b1ccfbea4cb01348e6d242 |
| taskId | `task_e1c49667` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
