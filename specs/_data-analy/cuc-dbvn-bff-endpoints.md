# BFF endpoints — cuc-dbvn (mobile · Staff hub hoạt động Cục)

| | |
|---|---|
| feature | `cuc-dbvn` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| source | URL-MAP `api: —` · `CucHomePage.tsx` (static) · CTX `docs/context/features/cuc-dbvn.md` |
| **cấm** | invent `api/v1/cuc/dbvn/*` · ERP.* · app biết `:5101` |

## Table — `#sc-cuc-dbvn`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / auth gate | — | — | — | — | `hasAccessToken()` · `publicCucPaths.login` | — |
| Hero + 6 rows | — | — | — | — | CucHome HOME[] + LOOKUP_STATIC + asset | — |
| viewChip (optional) | — | — | — | nav `web-rmms-role-gate` | `canPickRole` · `CUC_VIEW_LABEL` | profile API = sibling |
| rowPlan nav | — | — | — | nav `cuc-ke-hoach` | HOME `to=/cuc/ke-hoach` | API trên sibling |
| rowPatrol nav | — | — | — | nav `cuc-tuan` | HOME `to=/cuc/tuan` | API trên sibling |
| rowAccept nav | — | — | — | nav `cuc-nghiem-thu` | HOME `to=/cuc/nghiem-thu` | API trên sibling |
| rowStorm nav | — | — | — | nav `cuc-thien-tai` | HOME `to=/cuc/thien-tai` | API trên sibling |
| rowSafety nav | — | — | — | nav `cuc-atgt` | HOME `to=/cuc/atgt` | API trên sibling |
| rowReport nav | — | — | — | nav `cuc-bao-cao` | HOME `to=/cuc/bao-cao` | API trên sibling |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `cuc-ke-hoach` | — | `/cuc/ke-hoach` hub · api — | **không** bind trên dbvn |
| `cuc-tuan` | — | `/cuc/tuan` hub · api — | child lists có API riêng |
| `cuc-nghiem-thu` | — | `/cuc/nghiem-thu` hub · api — | |
| `cuc-thien-tai` | — | `/cuc/thien-tai` hub · api — | |
| `cuc-atgt` | — | `/cuc/atgt` hub · api — | |
| `cuc-bao-cao` | — | `/cuc/bao-cao` hub · api — | |
| `web-rmms-role-gate` | GET | `/auth/profile` (URL-MAP) | **không** bind trên dbvn hub body |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/cuc/dbvn` | **api: —** |
| CucHomePage fetch/API | **không** (chỉ auth + profile gate chip) |
| Mobile.Bff cuc-dbvn controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới |

## Cấm

- Invent hub summary / row-count API trên slug này
- App gọi service URL trực tiếp
- Gộp GET work-orders / sessions / report vào BFF table owner

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T20:51:33.000Z |
| contentHash | sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54 |
