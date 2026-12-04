# BFF endpoints — cuc-nghiem-thu-danh-sach-detail (mobile · Cục nghiệm thu sheet)

| | |
|---|---|
| feature | `cuc-nghiem-thu-danh-sach-detail` |
| bff | `Linm.RMMS.Mobile.Bff` · catch-all / proxy |
| prefix | `mobile-bff/api/v1` |
| package | MobileApiProxy catch-all · **cấm** invent dedicated NT controller |
| downstream | `ApiBase` → `RMMS.Service.Api` · Patrol · `NghiemThuController` |
| verify | URL-MAP `/cuc/nghiem-thu/danh-sach/:id` · `AcceptDetailPage.tsx` · `api/v1/patrol/nghiem-thu/{id}` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master · bind POST/PUT/DELETE trên slug |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.  
Web peer: cùng resource qua web-bff / MFE `apiClient` — mobile = `mobile-bff` cùng path `patrol/nghiem-thu/{id}`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `RMMS.Service.Api` · Patrol | **Không** — proxy rewrite |
| Dedicated Mobile NT controller | **không** | **cấm invent** |
| Web peer | MFE `patrolNghiemThuEndpoint.getById` | web only · cùng resource |

## Table — sheet `#sc-cuc-nghiem-thu-danh-sach-detail`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| Detail load | GET | `patrol/nghiem-thu/{id}` | catch-all | `NghiemThuController` GET `{id}` | path `:id` = Guid | fields RO |
| Retry | GET | `patrol/nghiem-thu/{id}` | same | same | same id | empty/error UI |
| Auth gate | — | — | — | local | `hasAccessToken` · login next | **không** API |
| Nav back | — | — | — | local nav | list `acceptListBase` | **không** API |

## Path params

| Param | Value (owner) |
|-------|----------------|
| `id` | Guid nghiệm thu id từ list row / deep link · URL decodeURIComponent · trim |

## DTO bind (detail · khớp AcceptDetailPage)

| Field | Detail zone |
|-------|-------------|
| `id` | path / retain |
| `code` | field.code |
| `templateLabel` / `templateType` | field.template |
| `route` | field.route |
| `kmFrom` · `kmTo` | field.km |
| `status` | field.status |
| `resultCode` | field.result |
| `resultNote` | field.resultNote |
| `inspectedAt` | field.inspectedAt |
| `workStartedAt` · `workEndedAt` | field.workStarted / workEnded |
| `assigneeName` / `assigneeCode` | field.assignee |
| `zoneOrgCode` / `vpOrgCode` | field.zone |
| `fieldInfo` | field.fieldInfo |
| `note` | field.note |
| `scores` / `mediaIds` | **OUT** P1 UI (web AcceptDetail không hiện) |

**Cấm** app fork DTO khác BFF table.

## Có trên domain — **không** thuộc slug detail P1

| Method | Path | Ghi |
|--------|------|-----|
| GET | `patrol/nghiem-thu` | list — owner `cuc-nghiem-thu-danh-sach` |
| GET | `patrol/nghiem-thu/init-data` | init — **không** trên detail RO P1 (web) |
| POST | `patrol/nghiem-thu` | create — field / other |
| PUT/DELETE | `patrol/nghiem-thu/{id}` | write — **OUT** AcceptDetail RO · field pack khác |
| Files | `mobile-bff/api/v1/files/*` | **OUT** AcceptDetail |
| Web `web-bff` nghiem-thu | — | web BFF · mobile = `mobile-bff` proxy |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `NghiemThuController.GetById` | `[HttpGet("{id:guid}")]` · `api/v1/patrol/nghiem-thu/{id}` |
| Mobile.Bff | catch-all · **không** NT-specific controller |
| URL-MAP `/cuc/nghiem-thu/danh-sach/:id` | `GET /patrol/nghiem-thu/{id}` |
| DOMAIN-MAP | Patrol · **cấm** ERP.* |
| Step 4b | **N/A** — reuse live · **role data_analy cấm migration** |
| `api/v1/nghiem-thu-detail` root | **không** — **cấm invent** |

## Cấm

- App → RMMS `:5101` trực tiếp  
- DbContext trên Mobile.Bff  
- Invent mobile-only NT path / DTO fork  
- Bind POST/PUT/DELETE / list GET trên slug detail này  
- Invent scores/media gallery UI không có trên AcceptDetail  
- Enqueue web Field / invent files-nt  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T04:29:53.000Z |
| versionGate | ok |
| contentHash | sha256:313fdcda35f111bdc3f7b86f40828e40465cac31e4fa16e3da9ca4746a5fdcea |
| taskId | `task_29587222` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
