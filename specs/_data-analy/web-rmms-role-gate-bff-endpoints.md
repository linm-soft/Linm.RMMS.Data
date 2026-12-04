# BFF endpoints — web-rmms-role-gate (mobile · packKind=shell)

| | |
|---|---|
| feature | `web-rmms-role-gate` |
| bff | `Linm.RMMS.Mobile.Bff` · `bff/src/RMMS.Mobile.Bff` |
| prefix | `mobile-bff/api/v1` |
| packageAuth | `Linm.Platform.Authentication.Bff` (rewrite) · `AuthPrefixRewriteMiddleware` |
| enrich | `Startup/AuthProfileEnrichMiddleware.cs` — jobTitle* · packageCode · roleCaps · viewCode |
| enrichSource | `GET api/v1/integration/users/me` via `RmmsApi` client |
| jobTitles | `JobTitlesMobileController` → `api/v1/integration/job-titles/**` |
| users | `UsersMobileController` → `api/v1/integration/users/**` |
| downstreamAuth | `ServiceEndpoints:AuthenticationService` |
| domainApi | `Linm.RMMS.WebService` · Integration · **cấm ERP.*** |
| source | CTX · PLAN-3-VAI · BY-URL · live controllers |
| **cấm** | invent `role-gate/*` · app gọi `:500x` · web-bff base · ERP.* |

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix.

## Table

| Action / screen | Method | `{BffPrefix}` path | BFF | Downstream | Source | Gap |
|-----------------|--------|--------------------|-----|------------|--------|-----|
| RG-01 profile + caps | GET | `auth/profile` | Auth rewrite + **AuthProfileEnrichMiddleware** | Auth profile · merge `integration/users/me` | CTX RG-01 · middleware XML doc | — |
| Prefetch users/me (enrich only) | GET | `integration/users/me` | `UsersMobileController` | `api/v1/integration/users/me` | enrich source | app **ưu tiên** profile enriched |
| Job-title list / search | GET | `integration/job-titles` · `…/search` | `JobTitlesMobileController` | `api/v1/integration/job-titles` | RG-02 · seed | — |
| Job-title init-data (+QL_HAT) | GET | `integration/job-titles/init-data` | same | `…/init-data` | Master Dropdown | — |
| Job-title by id | GET | `integration/job-titles/{id}` | same | `…/{id}` | RG-02 | — |
| Update packageHint | PUT | `integration/job-titles/{id}` | same | `…/{id}` | HAT-* → QL_HAT | Master peer |
| Users search (assign) | GET | `integration/users` | `UsersMobileController` | `api/v1/integration/users` | assign.assignee peer | peer slug owns UX |
| Route confirm (if needed) | POST | `integration/users/me/route-confirm` | same | `…/me/route-confirm` | profile flags | peer |
| Assign / finding write | — | peer Incident/Maintenance paths | peer controllers | DOMAIN-MAP peers | RG-03c/d | **không** invent ở slug này |

## Có trên BFF — **không** thuộc slug (chỉ cite)

| Method | Path | Owner |
|--------|------|-------|
| PUT | `auth/profile` | `toi` / profile edit peer |
| POST | `auth/login` · `auth/logout` | shell login |
| * | `patrol/*` · `incident/*` · `maintenance/*` | consumer peers |

## Verify live (không invent)

| Check | Result |
|-------|--------|
| `AuthProfileEnrichMiddleware` | exists · merges roleCaps into GET auth/profile |
| `JobTitlesMobileController` Route | `mobile-bff/api/v{version}/integration/job-titles` |
| `RoleGateController` / `web-rmms-role-gate` API | **không** |
| ERP.WebService / Domains/Master | **cấm** |

## Cấm

| ❌ | ✅ |
|----|-----|
| invent role-gate controller | Auth profile + Integration cite |
| web-bff as Mobile base | `mobile-bff/api/v1` |
| fake caps in app memory | enrich + Live seed |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| contentHash | sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798 |
| analyzedAt | 2026-11-18T12:48:00.000Z |
| status | done |
| GAP-MOB-BFF-01 | no |
