# BFF endpoints — hoat-dong-tai-san (mobile · Hub tài sản Activity)

| | |
|---|---|
| feature | `hoat-dong-tai-san` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| backend | `Linm.RMMS.WebService` · DOMAIN-MAP — **cấm ERP.*** |
| changeScope | `new_page` · task `task_419bf0c9` |
| source | URL-MAP `api: —` · `AssetHubPage.tsx` (static) · CTX `docs/context/features/hoat-dong-tai-san.md` |
| **cấm** | invent `api/v1/hoat-dong/tai-san*` / hub-summary · invent tile API · ERP.* · Domains/Master · app biết `:5101` · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1` — **không** dùng trên slug này.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI / hub | iOS + Android · BY-URL `hoat-dong-tai-san` | Có — LOOKUP + tiles + nav CTA |
| BFF host | `Linm.RMMS.Mobile.Bff` | **Không gọi** trên slug |
| Dedicated HoatDongTaiSanController | **không** | **cấm invent** |

## Table — `#sc-hoat-dong-tai-san`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / auth gate | — | — | — | — | `hasAccessToken()` · login `next=` | reuse auth |
| Title + 6 tiles | — | — | — | — | LOOKUP_STATIC + TileGrid placeholder | **CLOSED** |
| focus scroll | — | — | — | — | `?focus=` local | — |
| btnSearch nav | — | — | — | nav `hoat-dong-tai-san-tra-cuu` | `assetSearchListBase` twin · `data-field=assetSearch` | API trên sibling list |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `hoat-dong-tai-san-tra-cuu` | GET | `/asset/road-assets` | list twin · **không** bind trên hub |
| `hoat-dong-tai-san-tra-cuu-detail` | GET | `/asset/road-assets/{id}` | sheet · **không** bind trên hub |
| `cuc-tai-san` | — | twin product hub · api — | peer cite **done** · **không** overwrite |
| `/tai-san` AssetHub | GET | wallet / candidates | **OUT** · khác URL-MAP |

## Có trên domain — **không** thuộc invent

| Method | Path | Ghi |
|--------|------|-----|
| * | `api/v1/hoat-dong/tai-san*` / hub-summary / tile-count | **cấm invent** |
| * | ERP.* / Domains/Master | **cấm** |

## Verify live (Dev/QA — **cấm** data_analy chạy)

| Check | Result |
|-------|--------|
| URL-MAP `/hoat-dong/tai-san` | **api: —** |
| AssetHubPage fetch/API | **không** |
| Mobile.Bff hoat-dong-tai-san controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới |

## Cấm

- Invent hub summary / tile-count / category API trên slug này
- App gọi service URL trực tiếp
- Gộp GET road-assets vào BFF table owner
- Invent BFF cho 6 placeholder tiles
- Bind peer `/tai-san` wallet APIs lên slug này

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-20T08:06:10.000Z` |
| taskId | `task_419bf0c9` |
| contentHash | sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec |
