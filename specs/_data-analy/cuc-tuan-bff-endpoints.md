# BFF endpoints — cuc-tuan (mobile · Hub tuần Cục)

| | |
|---|---|
| feature | `cuc-tuan` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| source | URL-MAP `api: —` · `PatrolActivityPage.tsx` (static) · CTX `docs/context/features/cuc-tuan.md` |
| **cấm** | invent `api/v1/cuc/tuan/*` · invent tile summary API · ERP.* · app biết `:5101` |

## Table — `#sc-cuc-tuan`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / auth gate | — | — | — | — | `hasAccessToken()` · login `next=` | — |
| Title + 2 tiles | — | — | — | — | LOOKUP_STATIC + ShotList | — |
| tileRoad nav | — | — | — | nav `cuc-tuan-tuan-duong` | `patrolRoadListBase` | API trên sibling list |
| tileInspect nav | — | — | — | nav `cuc-tuan-tuan-kiem` | `patrolInspectListBase` | API trên sibling list |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `cuc-tuan-tuan-duong` | GET | `/patrol/sessions` | list · **không** bind trên hub |
| `cuc-tuan-tuan-duong-detail` | GET | `/patrol/sessions/{id}` | sheet · **không** bind trên hub |
| `cuc-tuan-tuan-kiem` | GET | `/patrol/findings` · `/patrol/sessions` · reviewed-journal-lines | list · **không** bind trên hub |
| `cuc-tuan-tuan-kiem-detail` | GET | `/patrol/findings/{id}` | sheet · **không** bind trên hub |
| `hoat-dong-tuan` | — | twin hub share page | api — |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/cuc/tuan` | **api: —** |
| PatrolActivityPage fetch/API | **không** |
| Mobile.Bff cuc-tuan controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới · role data_analy **cấm** chạy |

## Cấm

- Invent hub summary / tile-count API trên slug này
- App gọi service URL trực tiếp
- Gộp GET patrol/* vào BFF table owner
- Invent BFF cho hub chrome

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T03:10:13.000Z |
| contentHash | sha256:9bf5f86868e49295f0707b3a3c2ed5b0aa7550f700a8afd3a64298218da414fa |
| versionGate | ok |
| taskId | `task_0e59f289` |
| status | done |
