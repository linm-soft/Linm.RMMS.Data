# BFF endpoints — cuc-nghiem-thu (mobile · Hub nghiệm thu Cục)

| | |
|---|---|
| feature | `cuc-nghiem-thu` |
| bff | `Linm.RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| package | n/a — **không** gọi BFF trên màn này |
| downstream | n/a |
| source | URL-MAP `api: —` · `AcceptHubPage.tsx` (static) · CTX `docs/context/features/cuc-nghiem-thu.md` |
| **cấm** | invent `api/v1/cuc/nghiem-thu/*` · invent PhPay / tile summary API · ERP.* · app biết `:5101` |

## Table — `#sc-cuc-nghiem-thu`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Appear / auth gate | — | — | — | — | `guestLoginTo` · login `next=` | — |
| Title + 2 tiles | — | — | — | — | LOOKUP_STATIC + RowList | — |
| tileAccept nav | — | — | — | nav `cuc-nghiem-thu-danh-sach` | `acceptListBase` | API trên sibling list |
| tilePay | — | — | — | **none** (placeholder) | no `to` · LOOKUP `placeholder` | deferred PhPay — **cấm** invent |

## Sibling API (cite only · không row owner)

| Feature | Method | Path (URL-MAP) | Note |
|---------|--------|----------------|------|
| `cuc-nghiem-thu-danh-sach` | GET | `/patrol/nghiem-thu` | list · **không** bind trên hub |
| `cuc-nghiem-thu-danh-sach-detail` | GET | `/patrol/nghiem-thu/{id}` | sheet · **không** bind trên hub |
| `hoat-dong-nghiem-thu` | — | twin hub share page | api — |
| field `nghiem-thu` / PhPay | — | **≠** this slug | **cấm** invent trên hub |

## Verify live

| Check | Result |
|-------|--------|
| URL-MAP `/cuc/nghiem-thu` | **api: —** |
| AcceptHubPage fetch/API | **không** |
| Mobile.Bff cuc-nghiem-thu controller | **không** — đúng |
| Step 4b | **N/A** — không endpoint mới · role data_analy **cấm** chạy |

## Cấm

- Invent hub summary / tile-count / PhPay API trên slug này
- App gọi service URL trực tiếp
- Gộp GET `patrol/nghiem-thu` vào BFF table owner
- Invent BFF cho hub chrome / pay placeholder

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T04:58:32.000Z |
| contentHash | sha256:cf58eec69e5db1be01f0231659dc60d980bcda26552cb08edb374420aa767589 |
| versionGate | ok |
| taskId | `task_20123560` |
| status | done |
