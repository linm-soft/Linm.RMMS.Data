# BFF endpoints — tai-san (mobile · Hub Tài sản `/tai-san`)

| | |
|---|---|
| feature | `tai-san` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | proxy catch-all · **không** AssetHubController |
| downstream | `Linm.RMMS.WebService` · Integration + AiVision · **cấm ERP.*** |
| source | URL-MAP `/tai-san` · `assetHub/endpoint.ts` · CTX `tai-san.md` |
| **cấm** | invent `api/v1/asset-hub` · app biết `:5101` · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Table — `#sc-tai-san` (hub owner)

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Guest gate | — | — | — | — | `hasAccessToken` · CTA `/trang-chu` | — |
| Wallet title AH-03 | GET | `integration/road-routes/search?page=1&pageSize=1` | proxy | RoadRoutes search | `fetchWalletRouteTitle` | GAP-F-TS-01 |
| Wallet count AH-04 | GET | `integration/asset-types?page=1&pageSize=1` | proxy | AssetTypes | `fetchAssetTypeCount` · `totalCount` | GAP-F-TS-02 |
| AI pending AH-07 | GET | `ai-vision/asset-candidates?status=Draft&page=1&pageSize=20` | proxy | AiVision candidates | `fetchDraftCandidates` | empty → ẩn |
| Reload | GET | (3 path trên) | proxy | same | shell reload | — |
| Tile / row nav | — | — | — | local nav | `paths.ts` | sibling |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `tai-san-ket-cau` | GET | `/integration/asset-types` | hub tile · **không** bind list trên hub |
| `tai-san-danh-sach` | GET | `/asset/road-assets` | list sibling |
| `tai-san-thu-thap` | GET/POST | road-assets · asset-types · road-routes | sheet |
| `tai-san-ai` | POST/GET | detect-assets · uploads · candidates · road-routes | sheet |
| `tai-san-ai-hitl` | GET | `/ai-vision/asset-candidates` (+id) | sheet |
| `tai-san-dieu-chinh` | GET/DELETE | `/asset/road-assets` | list |
| `ban-do` | GET | gis layers / geojson | **done** · rowGis |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/tai-san` | 3 GET cited |
| `assetHub/endpoint.ts` | khớp 3 path |
| Mobile.Bff AssetHubController | **không** — đúng |
| RMMS `api/v1/asset-hub` | **không** |
| Step 4b | **N/A** — không endpoint mới · role data_analy **cấm** chạy |

## Cấm

- Invent hub summary / wallet org controller  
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
| generatedAt | 2026-11-19T13:03:13.000Z |
| versionGate | ok |
| taskId | `task_75549978` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
