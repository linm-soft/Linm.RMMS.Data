# BFF endpoints — cuc-thien-tai (mobile · Hub PCTT)

| | |
|---|---|
| feature | `cuc-thien-tai` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| source | URL-MAP `api: —` · `StormHubPage.tsx` (static) · CTX `docs/context/features/cuc-thien-tai.md` |
| **cấm** | invent `api/v1/cuc/thien-tai/*` · Forecast* · ERP.* · app biết `:5101` |

## Table — `#sc-cuc-thien-tai`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / auth gate | — | — | — | — | `hasAccessToken()` · `guestLoginTo` | — |
| Hero + title | — | — | — | — | LOOKUP `stormTitle` · asset `bg-storm-hq.jpg` | — |
| rowDoc / Forecast / Work / Result | — | — | — | — | LOOKUP + PlaceholderRow · **no `to`** | listDeferred OUT |
| focus scroll | — | — | — | — | query `focus` · local | — |
| Back | — | — | — | nav `cuc-dbvn` | `useActivityBase` | — |

## Sibling / twin (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `hoat-dong-thien-tai` | — | `/hoat-dong/thien-tai` hub · api — | twin · same StormHubPage · **không** bind riêng |
| `cuc-dbvn` | — | `/cuc/dbvn` | parent |
| alias redirect | — | `/web-rmms-ph-storm-*` → hub `?focus=` | chrome redirect · **không** enqueue |
| listDeferred | — | `/cuc/thien-tai/{van-ban,du-bao,ung-pho,ket-qua}` | **do not mount** · **cấm invent** API |
| `rpt-thien-tai` | GET | reports/disasters (leaf khác) | **không** bind trên hub |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/cuc/thien-tai` | **api: —** |
| StormHubPage fetch/API | **không** |
| Mobile.Bff cuc-thien-tai controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới |

## Cấm

- Invent hub summary / forecast / work-order API trên slug này
- App gọi service URL trực tiếp
- Gộp GET reports/disasters (`rpt-thien-tai`) vào BFF table owner
- Mount listDeferred P1

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:36:07.000Z |
| contentHash | sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba |
| versionGate | ok |
| status | done |
| taskId | `task_a13db312` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
