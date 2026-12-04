# BFF endpoints — cau-hinh-chuc-vu (sheet · `/cau-hinh-chuc-vu`)

| | |
|---|---|
| feature | `cau-hinh-chuc-vu` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| controller | `JobTitlesMobileController` (`IntegrationCatalogMobileController.cs`) |
| downstreamRmms | DOMAIN **Integration** · `api/v1/integration/job-titles/**` |
| cite | URL-MAP `ChucVuConfigPage` · BY-URL sheet · peer CTX `job-title.md` · `ChucVuConfigPage.tsx` |
| **cấm** | invent path · app gọi Auth/RMMS host trực tiếp · ERP.* · Domains/Master · DbContext trên BFF · public `user-register/job-titles` |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Job-titles | `JobTitlesMobileController` forward | **Không** — chỉ path BFF |
| Init views | same controller `init-data` | **Không** |

Nguồn: URL-MAP → GET/POST/PUT `integration/job-titles` · GET `…/init-data`. **Cấm** bịa `api/v1/cau-hinh-chuc-vu`.

## Table

| Action / screen | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|-----------------|--------|--------------------|-----|------------|--------|-----|
| Init views | GET | `integration/job-titles/init-data` | `JobTitlesMobileController` | RMMS `api/v1/integration/job-titles/init-data` | ChucVuConfigPage | — |
| List / search | GET | `integration/job-titles?search=&page=1&pageSize=200` | same | RMMS list | ChucVuConfigPage | — |
| Create | POST | `integration/job-titles` | same | RMMS create | form add | — |
| Update | PUT | `integration/job-titles/{id}` | same | RMMS update | form edit | — |
| Get by id | GET | `integration/job-titles/{id}` | same | RMMS get | BFF có · web **không** dùng list→form | OUT wire |
| Delete | DELETE | `integration/job-titles/{id}` | web-bff có · Mobile forward **verify** | RMMS delete | web UI **không** | **OUT** CTA |
| Headers | — | — | forward `Authorization` · `X-Company-Id` | Auth + RmmsApi | middleware | Bearer (+ company) |

## Request / response bind

### GET `integration/job-titles/init-data`

| Field | Type | UI |
|-------|------|-----|
| `views[]` / `Views[]` | `{ value, label }[]` | Enable/Default matrix |

### GET `integration/job-titles`

Query: `search` · `page` · `pageSize` (web: 1 / 200).

| Field | Type | UI |
|-------|------|-----|
| `items[]` / `Items[]` | array | rows |
| `id` | string | form.id · PUT key |
| `code` | string | row + form.code |
| `name` | string | row + form.name |
| `viewCode` | string | default · normalize legacy |
| `enabledViewCodes` | string[] | Enable set |
| `titleGroup` | string | carry PUT |
| `packageHint` | string | carry PUT |
| `requireRouteConfirm` | bool | checkbox |
| `allowUserDataAccess` | bool | checkbox |
| `userDataAccess` | string | select · default `None` |
| `isActive` | bool | checkbox / row badge |

### POST `integration/job-titles`

| Field | Type | UI |
|-------|------|-----|
| `code` | string | form.code trim · required create |
| `name` | string | form.name trim · required |
| `viewCode` | string | default |
| `enabledViewCodes` | string[] | enabledViews |
| `requireRouteConfirm` | bool | checkbox |
| `allowUserDataAccess` | bool | checkbox |
| `userDataAccess` | string | allow ? select : `None` |
| `isActive` | bool | checkbox |

### PUT `integration/job-titles/{id}`

| Field | Type | UI |
|-------|------|-----|
| `name` | string | form |
| `titleGroup` | string | from row (hidden) |
| `packageHint` | string | from row (hidden) |
| `viewCode` | string | default |
| `enabledViewCodes` | string[] | enabled |
| `requireRouteConfirm` | bool | — |
| `allowUserDataAccess` | bool | — |
| `userDataAccess` | string | allow ? select : `None` |
| `isActive` | bool | — |

**Không** gửi `code` trên PUT (immutable).

## Có trên BFF / URL-MAP — **không** thuộc write chính

| Method | Path | Ghi |
|--------|------|-----|
| GET | `integration/job-titles/{id}` | detail · web dùng list map |
| DELETE | `integration/job-titles/{id}` | Master/web-bff · **OUT** native CTA |
| GET | `auth/profile` | `toi` · jobTitle* display — **không** list catalog |
| GET | `public/.../job-titles` | register — **OUT** |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/cau-hinh-chuc-vu` | GET/POST/PUT job-titles + init-data |
| Mobile.Bff `JobTitlesMobileController` | Route `mobile-bff/api/v{}/integration/job-titles` |
| RMMS `JobTitlesController` | DOMAIN Integration |
| Invent cau-hinh-chuc-vu controller | **không** |
| ERP.* / Domains/Master | **cấm** |

## Cấm

- Invent resource / path ngoài bảng  
- App → RMMS/Auth host trực tiếp  
- ERP.WebService · Domains/Master  
- Wire DELETE / export trên slug này  
- Gộp Master `job-title` web-bff routes vào native packet  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T18:16:00.000Z |
| versionGate | ok |
| contentHash | sha256:chuc-vu-bff-20261119a |
| status | done |
| taskId | task_1dc26712 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
