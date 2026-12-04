# BFF endpoints — hoat-dong-tuan (mobile · Hub tuần Hoạt động)

| | |
|---|---|
| feature | `hoat-dong-tuan` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| source | URL-MAP `api: —` · `PatrolActivityPage.tsx` (static) · CTX `docs/context/features/hoat-dong-tuan.md` · twin `cuc-tuan` |
| **cấm** | invent `api/v1/hoat-dong/tuan/*` · invent tile summary API · ERP.* · Domains/Master · app biết `:5101` |

## Table — `#sc-hoat-dong-tuan`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / auth gate | — | — | — | — | `hasAccessToken()` · login `next=/hoat-dong/tuan` | — |
| Title + 2 tiles | — | — | — | — | LOOKUP_STATIC + ShotList | — |
| tileRoad nav | — | — | — | nav `hoat-dong-tuan-tuan-duong` | `patrolRoadListBase` → `/hoat-dong/tuan/tuan-duong` | API trên sibling list |
| tileInspect nav | — | — | — | nav `hoat-dong-tuan-tuan-kiem` | `patrolInspectListBase` → `/hoat-dong/tuan/tuan-kiem` | API trên sibling list |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `hoat-dong-tuan-tuan-duong` | GET | `/patrol/sessions` | list · **không** bind trên hub |
| `hoat-dong-tuan-tuan-duong-detail` | GET | `/patrol/sessions/{id}` | sheet · **không** bind trên hub |
| `hoat-dong-tuan-tuan-kiem` | GET | `/patrol/findings` · `/patrol/sessions` · reviewed-journal-lines | list · **không** bind trên hub |
| `hoat-dong-tuan-tuan-kiem-detail` | GET | `/patrol/findings/{id}` | sheet · **không** bind trên hub |
| `cuc-tuan` | — | twin hub share page | api — · analy **done** · cite only |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/hoat-dong/tuan` | **api: —** |
| PatrolActivityPage fetch/API | **không** |
| Mobile.Bff hoat-dong-tuan controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới · role data_analy **cấm** chạy |

## Cấm

- Invent hub summary / tile-count API trên slug này
- App gọi service URL trực tiếp
- Gộp GET patrol/* vào BFF table owner
- Invent BFF cho hub chrome
- Overwrite twin `cuc-tuan` BFF packet

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T09:59:29.000Z |
| contentHash | sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4 |
| versionGate | ok |
| taskId | `task_83f4328a` |
| status | done |
