# BFF endpoints — giam-sat-tai-san (mobile · Thông tin tài sản `/giam-sat/tai-san`)

| | |
|---|---|
| feature | `giam-sat-tai-san` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy catch-all · **không** SuperviseAssetController |
| downstream | `Linm.RMMS.WebService` · Gis · **cấm ERP.*** |
| source | URL-MAP `/giam-sat/tai-san` · `gis/endpoint.ts` · CTX `giam-sat-tai-san.md` |
| **cấm** | invent `api/v1/giam-sat-tai-san` · app biết `:5101` · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Table — `#sc-supervise-asset-dash` (hub owner)

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Guest gate | — | — | — | — | `hasAccessToken` · CTA `/dang-nhap` | — |
| Load dash GSTS-04/05 | GET | `gis/summary-by-type` | proxy | `GisMapController.GetSummaryByType` | `gisEndpoint.getSummaryByType` | — |
| Optional zone | GET | `gis/summary-by-type?zoneOrgCode=` | proxy | same · query | endpoint optional | P1 web thường omit |
| Retry | GET | same | proxy | same | btnRetry | — |
| Seg map | — | — | — | local nav | → `/ban-do` | sibling cite |
| Type row | — | — | — | local nav | → `/tai-san/danh-sach?type=` | sibling |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `tai-san-danh-sach` | GET | `/asset/road-assets` (+ type filter) | row tap · **không** bind list trên hub |
| `ban-do` | GET | gis layers / geojson / tiles | segment Bản đồ · cite |
| `giam-sat` | GET | `/patrol/check-ins` | parent list · back |

**Cấm** bind owner `asset/road-assets/summary-by-type` — web SSOT = **`gis/summary-by-type`**.

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/giam-sat/tai-san` | `GET /gis/summary-by-type` |
| `SuperviseAssetDashPage.tsx` | `gisEndpoint.getSummaryByType` |
| `GisMapController` | `[HttpGet("summary-by-type")]` |
| Invent SuperviseAsset ctrl | **không** |
| Step 4b | **N/A** — không endpoint mới · role data_analy **cấm** chạy |

## Cấm

- Invent dash / giam-sat-tai-san controller  
- App gọi service URL trực tiếp  
- Bind CRUD `asset/road-assets` trên BFF table owner hub  
- ERP.* · web-bff prefix trên mobile

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T18:54:00.000Z |
| versionGate | ok |
| taskId | `task_fece9d2c` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
