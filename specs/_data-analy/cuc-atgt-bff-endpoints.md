# BFF endpoints — cuc-atgt (mobile · Hub ATGT)

| | |
|---|---|
| feature | `cuc-atgt` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| source | URL-MAP `api: —` · `SafetyHubPage.tsx` (static) · CTX `docs/context/features/cuc-atgt.md` |
| **cấm** | invent `api/v1/cuc/atgt/*` · Safety* · ERP.* · app biết `:5101` |

## Table — `#sc-cuc-atgt`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / auth gate | — | — | — | — | `hasAccessToken()` · `guestLoginTo` | — |
| Hero + title | — | — | — | — | LOOKUP `safetyTitle` · asset `bg-safety-hq.jpg` | — |
| rowReport / rowResult | — | — | — | — | LOOKUP + PlaceholderRow · **no `to`** | listDeferred OUT |
| focus scroll | — | — | — | — | query `focus` · local | — |
| Back | — | — | — | nav `cuc-dbvn` | `useActivityBase` | — |

## Sibling / twin (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `hoat-dong-atgt` | — | `/hoat-dong/atgt` hub · api — | twin · same SafetyHubPage · **không** bind riêng |
| `cuc-dbvn` | — | `/cuc/dbvn` | parent |
| alias redirect | — | `/web-rmms-ph-safety-*` → hub `?focus=` | chrome redirect · **không** enqueue |
| listDeferred | — | `/cuc/atgt/ket-qua` (cite PhSafetyResult) | **do not mount** · **cấm invent** API |
| safety-report list | — | **không** paths.ts listDeferred | **cấm invent** path/API |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/cuc/atgt` | **api: —** |
| SafetyHubPage fetch/API | **không** |
| Mobile.Bff cuc-atgt controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới |

## Cấm

- Invent hub summary / safety-report / safety-result API trên slug này
- App gọi service URL trực tiếp
- Gộp asset ATGT / Excel vào BFF table owner
- Mount listDeferred P1

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T06:44:31.000Z |
| contentHash | sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1 |
| versionGate | ok |
| status | done |
| taskId | `task_5181928d` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
