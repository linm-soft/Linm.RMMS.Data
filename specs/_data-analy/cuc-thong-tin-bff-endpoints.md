# BFF endpoints — cuc-thong-tin (mobile · Info hub Cục)

| | |
|---|---|
| feature | `cuc-thong-tin` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| source | URL-MAP `api: —` · `InfoHubPage.tsx` (static) · CTX `docs/context/features/cuc-thong-tin.md` |
| **cấm** | invent `api/v1/cuc/thong-tin/*` · ERP.* · app biết `:5101` |

## Table — `#sc-cuc-thong-tin`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / auth gate | — | — | — | — | `hasAccessToken()` · `infoLogin` | — |
| Band + 3 rows | — | — | — | — | InfoHub + LOOKUP_STATIC + asset | — |
| rowNet nav | — | — | — | nav `cuc-mang-luoi` | `publicCucPaths.net` | API trên sibling |
| rowWorks nav | — | — | — | nav `cuc-tai-san` | `publicCucPaths.works` | API trên sibling |
| rowMap nav | — | — | — | nav `cuc-ban-do-so` | `publicCucPaths.map` | API trên sibling |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `cuc-mang-luoi` | GET | `/integration/road-routes` (URL-MAP) | **không** bind trên hub info |
| `cuc-tai-san` | — / sibling APIs | `/cuc/tai-san` | ActivityAsset · **không** bind trên hub |
| `cuc-ban-do-so` | GET | `/gis/geojson/{layer}` · … | **không** bind trên hub info |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/cuc/thong-tin` | **api: —** |
| InfoHubPage fetch/API | **không** |
| Mobile.Bff cuc-thong-tin controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới |

## Cấm

- Invent hub summary / row-count API trên slug này
- App gọi service URL trực tiếp
- Gộp GET road-routes / geojson / asset vào BFF table owner

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T18:31:34.000Z |
| contentHash | sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba |
