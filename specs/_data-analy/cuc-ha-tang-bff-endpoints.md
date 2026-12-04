# BFF endpoints — cuc-ha-tang (mobile · Chi tiết sổ hạ tầng)

| | |
|---|---|
| feature | `cuc-ha-tang` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| package | proxy → `ApiBase` · **không** dedicated Cuc controller |
| downstream | `RMMS.Service.Api` · `CucBoardController` · `CucInfraRules` |
| verify | URL-MAP `/cuc/:khuKey/ha-tang/:topic` · `GET /cuc/zones/{code}/infrastructure/{topic}` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master · POST/PUT/DELETE |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `CucBoardController` `[Route(api/v1/cuc)]` | **Không** — BFF forward |
| Dedicated Mobile controller | **không** — `MobileApiProxyController` `{**path}` | GET forward 1:1 |
| Web peer | `loadCucInfraDetail` → `/cuc/zones/{code}/infrastructure/{topic}` | cùng resource |

## Table — sheet `#sc-cuc-ha-tang` · `data-testid=cuc-infra-detail`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Detail load | GET | `cuc/zones/{code}/infrastructure/{topic}` | `MobileApiProxyController` | `CucBoardController.GetInfrastructureDetail` · `CucInfraRules.Detail` | path `khuKey`→code · `topic` · qs `id?` | RO |
| Retry | GET | same | same | same | same params | empty/error UI |
| Nav back | — | — | — | local nav | `cuc-khu` | **không** API |
| Auth miss | — | — | — | empty chrome | web: no token → empty | **không** invent |

## Path / query params

| Param | Value (owner) |
|-------|----------------|
| `code` | zone code = route `:khuKey` (URL-decode) · ví dụ `REG-II` |
| `topic` | một trong `INFRA_TOPICS` / `CucInfraRules.Topics` |
| `id` (query, opt) | slice id (route/office) · omit = topic aggregate |

## Có trên domain — **không** thuộc slug `cuc-ha-tang` P1

| Method | Path | Ghi |
|--------|------|-----|
| GET | `cuc/zones/{code}/infrastructure` | overview KPI — owner **`cuc-khu`** / InfraDashboard |
| GET | `cuc/zones/{code}` · `cuc/zones/{code}/dashboard` · `cuc/board` | hub/ops — **không** bind trên detail |
| POST/PUT/DELETE | — | **không tồn tại** infra write · **cấm** invent |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP | **GET /cuc/zones/{code}/infrastructure/{topic}`** |
| Web `loadCucInfraDetail` | GET + opt `?id=` |
| BE | `[HttpGet("zones/{code}/infrastructure/{topic}")]` · 404 Fail khi topic/id lạ |
| Mobile.Bff | catch-all proxy `mobile-bff/api/v1/cuc/...` → `api/v1/cuc/...` |
| Step 4b | **N/A** — endpoint đã có · role data_analy **cấm** migration |

## Cấm

- Invent `api/v1/cuc-ha-tang` / mobile-only DTO
- App gọi service URL trực tiếp
- Gộp overview / dashboard / GIS `/gis/ha-tang` vào BFF table owner
- ERP.WebService / Domains/Master

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T06:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:877ed23802789650dc8d3e5495ae6c1e1ea5b1ce34c29c07edcd912a8fef4db7 |
| taskId | `task_9fd062a5` |
| status | done |
