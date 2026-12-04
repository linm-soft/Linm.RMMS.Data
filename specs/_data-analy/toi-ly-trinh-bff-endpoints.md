# BFF endpoints — toi-ly-trinh (sheet · `/toi/ly-trinh`)

| | |
|---|---|
| feature | `toi-ly-trinh` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| controller | Auth NuGet `GetProfile` `[Authorize]` · enrich `AuthProfileEnrichMiddleware` |
| downstreamRmms | `ServiceEndpoints` RmmsApi → `GET api/v1/integration/users/me` (segments / confirmations) |
| source | CTX `toi-ly-trinh.md` · URL-MAP `MyChainagePage` · `roleGate.ts` · enrich middleware |
| **cấm** | invent path · app gọi Auth/RMMS host trực tiếp · ERP.* · DbContext trên BFF |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Như thế nào (skill step 6)

| Tầng | Repo / package | App có biết? |
|------|----------------|--------------|
| UI | iOS + Android | Có — `{BffPrefix}` |
| BFF host | `Linm.RMMS.Mobile.Bff` | Có — một host |
| Profile GET | Auth rewrite + enrich | Không — forward JWT |
| RMMS gate | `integration/users/me` | **Không** |

Nguồn: URL-MAP → GET `auth/profile` → Auth + inject `segments`/`confirmations`. **Cấm** bịa `api/v1/ly-trinh`.

## Table

| Action / screen | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|-----------------|--------|--------------------|-----|------------|--------|-----|
| Load lý trình + lịch sử | GET | `auth/profile` | Auth `GetProfile` + `AuthProfileEnrichMiddleware` | Auth `users/me` · RMMS `integration/users/me` → inject arrays | URL-MAP · `MyChainagePage` · `useRoleGateProfile` | — |
| Headers | — | — | forward `Authorization` · `X-Company-Id` | Auth + RmmsApi | middleware | app gửi Bearer (+ company nếu shell có) |
| Cập nhật lý trình | — | **OUT** | — | sibling POST `integration/users/me/route-confirm` | URL-MAP `xac-nhan-tuyen` | **nav only** |

## Response bind (enrich trên profile)

| Field | Type | UI |
|-------|------|-----|
| `segments[]` | array | card «Lý trình hiện tại» |
| `segments[].routeCode` | string | name/code trong span |
| `segments[].kmFrom` | number | format chainage start |
| `segments[].kmTo` | number | format chainage end |
| `confirmations[]` | array | card «Lịch sử xác nhận» |
| `confirmations[].confirmedAt` | string (ISO) | datetime line |
| `confirmations[].routeCode` | string? | span / manager branch |
| `confirmations[].kmFrom` / `kmTo` | number? | span |
| `confirmations[].isManager` | bool | «Xác nhận quản lý, không tuyến» khi không route |

Root `{ data: { … } }` hoặc flat — mirror `roleGate.fromDto`.

## Có trên BFF / URL-MAP — **không** thuộc slug này

| Method | Path | Ghi |
|--------|------|-----|
| POST | `integration/users/me/route-confirm` | sibling `xac-nhan-tuyen` |
| GET | `auth/sessions` | `toi-thiet-bi` |
| PUT | `auth/profile` | `toi-cap-nhat` |
| POST | `auth/change-password` | `toi-doi-mat-khau` |
| GET | `gis/chainage` | patrol / map — **OUT** sheet này |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| URL-MAP `/toi/ly-trinh` | GET `/auth/profile` only |
| `AuthProfileEnrichMiddleware` | inject `segments` + `confirmations` |
| Web `MyChainagePage` | `useRoleGateProfile` · no extra fetch |
| Invent `ly-trinh` controller | **không** |

## Cấm

- App biết Auth / RmmsApi host trực tiếp  
- Invent RMMS ly-trinh domain  
- Wire POST route-confirm UI turn này  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:43:00.000Z |
| versionGate | ok |
| contentHash | sha256:tlt-bff-20261119a |
| status | done |
| taskId | task_062afa92 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
