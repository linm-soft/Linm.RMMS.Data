# BFF endpoints — cuc-khu (mobile · Hub một khu)

| | |
|---|---|
| feature | `cuc-khu` |
| bff | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all |
| prefix | `mobile-bff/api/v1` |
| package | proxy → `ApiBase` · **không** dedicated Cuc controller |
| downstream | `RMMS.Service.Api` · `CucBoardController` · `CucInfraRules` |
| verify | URL-MAP `/cuc/:khuKey` · `GET /cuc/zones/{code}` · `GET /cuc/zones/{code}/infrastructure` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master · POST/PUT/DELETE |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `CucBoardController` `[Route(api/v1/cuc)]` | **Không** — BFF forward |
| Dedicated Mobile controller | **không** — `MobileApiProxyController` `{**path}` | GET forward 1:1 |
| Web peer | `loadCucZone` · `loadCucInfra` | cùng resource |

## Table — hub `#sc-cuc-khu` · `data-testid=cuc-khu`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Zone load | GET | `cuc/zones/{code}` | `MobileApiProxyController` | `CucBoardController.GetZone` | path `khuKey`→code | RO · ops + routes |
| Infra overview | GET | `cuc/zones/{code}/infrastructure` | same | `GetInfrastructure` · `CucInfraRules.Overview` | same code | RO · KPI/charts |
| Retry | GET | same ×2 | same | same | same params | empty/error UI |
| Face switch | — | — | — | local qs `mat` | segment | **không** API |
| Nav sibling infra | — | — | — | local nav | `cucPaths.infra` | **không** GET detail trên owner |
| Nav sibling ops | — | — | — | local nav | `cucPaths.ops` | **không** GET dashboard trên owner |
| Auth miss | — | — | — | empty chrome | web: no token → skip GET | **không** invent |

## Path / query params

| Param | Value (owner) |
|-------|----------------|
| `code` | zone code = route `:khuKey` (URL-decode) · ví dụ `REG-II` |
| `mat` (query, UI only) | `khu` = face area · omit = face work · **không** gửi BE |

## Có trên domain — **không** thuộc slug `cuc-khu` P1

| Method | Path | Ghi |
|--------|------|-----|
| GET | `cuc/zones/{code}/dashboard` | ops hub — owner **`cuc-van-hanh`** |
| GET | `cuc/zones/{code}/infrastructure/{topic}` | detail — owner **`cuc-ha-tang`** |
| GET | `cuc/board` | board cards parent — **không** bind trên khu |
| POST/PUT/DELETE | — | **không tồn tại** cuc write · **cấm** invent |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP | **GET /cuc/zones/{code}`** · **GET /cuc/zones/{code}/infrastructure`** |
| Web `loadCucZone` / `loadCucInfra` | GET 1:1 |
| BE | `[HttpGet("zones/{code}")]` · `[HttpGet("zones/{code}/infrastructure")]` · 404 Fail khi zone lạ |
| Mobile.Bff | catch-all proxy `mobile-bff/api/v1/cuc/...` → `api/v1/cuc/...` |
| Step 4b | **N/A** — endpoint đã có · role data_analy **cấm** migration |

## Cấm

- Invent `api/v1/cuc-khu` / mobile-only DTO
- App gọi service URL trực tiếp
- Gộp dashboard / infra detail / GIS vào BFF table owner
- ERP.WebService / Domains/Master

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T11:15:00.000Z |
| versionGate | ok |
| contentHash | sha256:00075a99e2120ca99395565b282951b396f3e58ae9a5ecc10ce3aca8f35f7c66 |
| taskId | `task_b283a3bb` |
| status | done |
