# BFF endpoints — cuc (mobile · Public hub Cục)

| | |
|---|---|
| feature | `cuc` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| source | URL-MAP `api: —` · `PublicHomePage.tsx` (static) · CTX `docs/context/features/cuc.md` |
| **cấm** | invent `api/v1/cuc/home/*` · ERP.* · app biết `:5101` |

## Table — `#sc-cuc`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / brand + doors | — | — | — | — | PublicHome + SkyLayout + LOOKUP_STATIC | — |
| doorInfo nav | — | — | — | nav `cuc-thong-tin` / login next | `publicCucPaths.info` · `infoLogin` | API trên sibling |
| doorWork nav | — | — | — | nav `cuc-dbvn` / login next | `publicCucPaths.work` · `login` | API trên sibling |
| doorHot nav | — | — | — | nav `cuc-duong-day-nong` | `publicCucPaths.hotline` | sheet static sibling |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `cuc-thong-tin` | — | `/cuc/thong-tin` · api — | Info hub · children mang-luoi / tai-san / ban-do-so |
| `cuc-dbvn` | — | `/cuc/dbvn` · api — | Staff work hub |
| `cuc-duong-day-nong` | — | `/cuc/duong-day-nong` · api — | Hotline sheet |
| `cuc-mang-luoi` | GET | `/integration/road-routes` | **không** bind trên hub `cuc` |
| `cuc-ban-do-so` | GET | `/gis/geojson/{layer}` · … | **không** bind trên hub `cuc` |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/cuc` | **api: —** |
| PublicHomePage fetch/API | **không** |
| Mobile.Bff cuc-home controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới |

## Cấm

- Invent hub summary / door-count API trên slug này
- App gọi service URL trực tiếp
- Gộp GET road-routes / geojson vào BFF table owner

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T14:49:42.000Z |
| contentHash | sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc |
