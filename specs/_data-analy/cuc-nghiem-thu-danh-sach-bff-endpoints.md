# BFF endpoints — cuc-nghiem-thu-danh-sach (mobile · Cục nghiệm thu list)

| | |
|---|---|
| feature | `cuc-nghiem-thu-danh-sach` |
| bff | `Linm.RMMS.Mobile.Bff` · catch-all / proxy |
| prefix | `mobile-bff/api/v1` |
| package | MobileApiProxy catch-all · **cấm** invent dedicated NT controller |
| downstream | `ApiBase` → `RMMS.Service.Api` · Patrol · `NghiemThuController` |
| verify | URL-MAP `/cuc/nghiem-thu/danh-sach` · `AcceptListPage.tsx` · `api/v1/patrol/nghiem-thu` |
| **cấm** | invent path · app gọi `:5101` · DbContext trên BFF · ERP.* · Domains/Master |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.  
Web peer: cùng resource qua web-bff / MFE `apiClient` — mobile = `mobile-bff` cùng path `patrol/nghiem-thu`.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Domain API | `RMMS.Service.Api` · Patrol | **Không** — proxy rewrite |
| Dedicated Mobile NT controller | **không** | **cấm invent** |
| Web peer | MFE `patrolNghiemThuEndpoint` | web only · cùng resource |

## Table — list `#sc-cuc-nghiem-thu-danh-sach`

| Action / zone | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|---------------|--------|--------------------|-----|------------|--------|-----|
| NT list | GET | `patrol/nghiem-thu` | catch-all | `NghiemThuController` GET | query: `search` `page` `pageSize` | list rows |
| Retry | GET | `patrol/nghiem-thu` | same | same | same query | error UI |
| Search submit | GET | `patrol/nghiem-thu` | same | same | `search` + page=1 | PH-02 |
| Pager | GET | `patrol/nghiem-thu` | same | same | `page` / `pageSize=20` | PH-05 |
| Auth gate | — | — | — | local | `hasAccessToken` · login next | **không** API |
| Nav back | — | — | — | local nav | hub `cuc-nghiem-thu` | **không** API |
| Row → detail | — | — | — | nav sibling | `acceptDetailPath` | GET by id trên **detail** slug |

## Query (list) — web SSOT owner

| Param | Value (owner) |
|-------|----------------|
| `search` | trim draft · optional |
| `page` | 1..N |
| `pageSize` | **20** (`PAGE_SIZE` trên `AcceptListPage`) |

**Cấm trên owner P1 UI:** invent `status=` / `resultCode=` / `templateType=` / Kind B chips không có trên page (domain có thể hỗ trợ — **không** bind UI P1).

## DTO bind (list)

| Field | List zone |
|-------|-----------|
| `id` | nav → detail |
| `code` | row.code |
| `route` | row.route (title) |
| `status` | row.status chip |
| `resultCode` | row.result chip · nullable |
| `kmFrom` · `kmTo` | row.km |
| `templateType` / scores / media | **OUT** list P1 UI (web không hiện) |

**Cấm** app fork DTO khác BFF table.

## Có trên domain — **không** thuộc slug list P1

| Method | Path | Ghi |
|--------|------|-----|
| GET | `patrol/nghiem-thu/{id}` | detail — owner `cuc-nghiem-thu-danh-sach-detail` |
| GET | `patrol/nghiem-thu/init-data` | init — **không** trên list RO P1 (web) |
| POST | `patrol/nghiem-thu` | create — field / other |
| PUT/DELETE | `patrol/nghiem-thu/{id}` | write — **OUT** list |
| Files | `mobile-bff/api/v1/files/*` | **OUT** list |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `NghiemThuController` | `[Route("api/v1/patrol/nghiem-thu")]` GET list + query |
| Mobile.Bff | catch-all · **không** NT-specific controller |
| URL-MAP `/cuc/nghiem-thu/danh-sach` | `GET /patrol/nghiem-thu` |
| DOMAIN-MAP | Patrol · **cấm** ERP.* |
| Step 4b | **N/A** — reuse live · **role data_analy cấm migration** |
| `api/v1/nghiem-thu` root | **không** — **cấm invent** |

## Cấm

- App → RMMS `:5101` trực tiếp  
- DbContext trên Mobile.Bff  
- Invent mobile-only NT path / DTO fork  
- Bind POST/PUT/DELETE / GET `{id}` trên slug list này  
- Enqueue web Field / invent files-nt  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T03:42:46.000Z |
| versionGate | ok |
| contentHash | sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3 |
| taskId | `task_25e4ad79` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
