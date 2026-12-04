# BFF endpoints — cuc-tai-san (mobile · Hub tài sản Cục)

| | |
|---|---|
| feature | `cuc-tai-san` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| source | URL-MAP `api: —` · `AssetHubPage.tsx` (static) · CTX `docs/context/features/cuc-tai-san.md` |
| **cấm** | invent `api/v1/cuc/tai-san/*` · invent tile summary API · ERP.* · app biết `:5101` |

## Table — `#sc-cuc-tai-san`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / auth gate | — | — | — | — | `hasAccessToken()` · login `next=` | — |
| Title + 6 tiles | — | — | — | — | LOOKUP_STATIC + TileGrid placeholder | — |
| focus scroll | — | — | — | — | `?focus=` local | — |
| btnSearch nav | — | — | — | nav `cuc-tai-san-tra-cuu` | `assetSearchListBase` · `data-field=assetSearch` | API trên sibling list |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `cuc-tai-san-tra-cuu` | GET | `/asset/road-assets` | list · **không** bind trên hub |
| `cuc-tai-san-tra-cuu-detail` | GET | `/asset/road-assets/{id}` | sheet · **không** bind trên hub |
| `hoat-dong-tai-san` | — | twin hub share page | api — |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/cuc/tai-san` | **api: —** |
| AssetHubPage fetch/API | **không** |
| Mobile.Bff cuc-tai-san controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới · role data_analy **cấm** chạy |

## Cấm

- Invent hub summary / tile-count / category API trên slug này
- App gọi service URL trực tiếp
- Gộp GET road-assets vào BFF table owner
- Invent BFF cho 6 placeholder tiles

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T01:32:40.000Z |
| contentHash | sha256:4b10284165b74063dea01ac7bc36cecb0c10324fc0953fdd75cf98e72d8b1fb5 |
| versionGate | ok |
| taskId | `task_8128b914` |
| status | done |
