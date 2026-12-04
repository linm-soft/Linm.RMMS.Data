# SA — Solution — thong-bao (mobile list)

| Field | Value |
|-------|-------|
| feature | `thong-bao` |
| title | [Mobile] Thông báo |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_1a3fe78b`) |
| changeScope | `new_page` |
| packKind | **`list`** |
| formPattern | **N/A** (list + reload + unread tap · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **list inbox** · BY-URL `/thong-bao` · web `OpsInboxPage` SSOT · **cấm** invent `api/v1/ops` |
| domain | **Notification** · `NotificationInboxController` · **cấm ERP.*** |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **be_repo_confirm=rmms** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · `NotificationInboxMobileController` |
| prior · design | **confirmed** · `design_confirm=approve` · `real_view_parity=v1` · `task_f3249e7d` |
| prior · po | **confirmed** · AC-TB-01..15 · `task_e7c1831a` |
| prior · data_analy | **confirmed** · contentHash `sha256:thong-bao-analy-20261119` · bffHash `sha256:thong-bao-bff-20261119` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` |
| skillVersion | `2026.11.18.1` |
| schemaVersion | `2` |
| taskId | `task_1a3fe78b` |
| confirmedBy | agent autoApprove · `task_1a3fe78b` |
| updatedAt | `2026-11-19T10:12:00.000Z` |
| thisAction | **List OP-02** only · reload · unread → mark-read · guest → `trang-chu` · peer `ops` **no-overwrite** |

**Cấm:** invent `api/v1/ops` / filter query UI / mark-all / detail GET by id / typed CRUD · fork DTO · app `:5001` / `:5101` · DbContext trên BFF · ERP.* · `mfeStdUrl` / `yarn start:std` · overwrite peer `ops-*` · re-scan demo · WebView HTML · claim iPad family `1` · `localhost` store listing · SignalR `OpsHub` P1 · enqueue mark-read offline.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (list = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `Linm.RMMS.WebService` · Notification domain — **DONE** live |
| Domain API | `NotificationInboxController` · `[Route("api/v1/notification/inbox")]` |
| BFF mobile | `NotificationInboxMobileController` · `Route(…/notification/inbox)` · Order=-1 forward query/body · **không** logic nghiệp vụ |
| App | iOS `ApiClient` · Android Retrofit · base `{BffBase}/mobile-bff/api/v1` |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Peer | pack `ops` · same Notification API · **keep separate** · **cấm** overwrite |

### Route decision

| | Choice |
|--|--------|
| Slug | `thong-bao` → list inbox · zones OP-02 / OP-03 / OP-04 / OP-06 · DES-MOB-INBOX |
| App prefix | `mobile-bff/api/v1` |
| App paths | `GET notification/inbox?page=1&pageSize=50` · `POST notification/inbox/{id}/mark-read` |
| Step 4b | **N/A** — schema live · Signed list + mark-read · **cấm** BE align delta ở role SA |
| Rationale | Live Notification + Mobile.Bff đủ P1 — **cấm** invent filter/mark-all/detail |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity | mock |
|-------------------|-------------|-------------|--------|------|
| OP-02 DES-MOB-INBOX list | title · isUnread · priority · type · sentAt\|createdAt | `NotificationDto` page | Notification inbox | **cấm** mock list |
| OP-03 row | same + tap unread | DTO row | — | — |
| OP-04 unread | badge + mark-read | `IsUnread` + POST | — | — |
| OP-06 guest/empty/error | CTA / empty / error+retry | local + HTTP | — | guest → `trang-chu` |

formPattern: **N/A** · changeScope: **new_page** · packKind: **list** · filter=none · export=none · toolbar=reload

### controlHint → API shape

| controlHint (Design) | SA |
|----------------------|-----|
| LargeTitle pageTitle | static «Thông báo» · OPS_LOOKUP_STATIC |
| Toolbar btnReload | GET inbox refetch |
| Empty+primary guestGate | **local** nav → `trang-chu` · **không** API |
| Text empty / error | local copy · retry = GET |
| Text row.title | GET `Title` |
| Badge/dot unread | GET `IsUnread` |
| Chip priority / type | GET `Priority` / `Type` · hide empty |
| Text datetime sentAt | `SentAt` \|\| `CreatedAt` · ICT · `—` nếu null |
| Row action markRead | POST `…/{id}/mark-read` · unread only · read disabled |

### Persist gate (`no-parent-json-field`)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** |
| API shape | page of `NotificationDto` scalars · mark-read id |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## API catalog

Base: `{BffPrefix}` = `mobile-bff/api/v1` · path **không** lặp prefix · SSOT `_data-analy/thong-bao-bff-endpoints.md`.

### API-01: GET notification/inbox

| | |
|--|--|
| Purpose | Load list OP-02 · reload |
| Permission | `[Authorize]` · JWT · guest → OP-06 **không** gọi |
| Tenant | `X-Company-Id` interceptor · **cấm** query company khác |
| Request | `page=1` · `pageSize=50` · **OUT UI:** search/status/priority/type/unreadOnly/direction/orgUnitCode (**GAP-F-TB-01**) |
| Response | page · items: `Id` · `Title` · `IsUnread` · `Priority` · `Type` · `SentAt` · `CreatedAt` (+ DTO extras **OUT** list UI) |
| Errors | 401 → guest · 5xx/network → listError + retry · empty → listEmpty |
| Form surfaces | OP-02 / OP-03 / OP-04 |
| **gates.tz** | **tz_bind** — display ICT `SentAt`\|\|`CreatedAt` · **không** DATE filter UI · header `X-Timezone` interceptor |
| **gates.xco** | **xco_na** — list tenant session · **không** GET/{id} View cross-company |
| **gates.shared** | **share_na** — schema DONE · no new table |
| Migration | **none** |
| BFF | `NotificationInboxMobileController.List` → domain `GetList` |

### API-02: POST notification/inbox/{id}/mark-read

| | |
|--|--|
| Purpose | Unread row tap OP-03/04 → mark read |
| Permission | `[Authorize]` |
| Request | path `{id}` Guid · body none/empty |
| Response | success → clear unread badge local / refetch |
| Errors | fail → LinmToast · **không** silent · read row **disabled** |
| Form surfaces | OP-04 markRead |
| **gates.tz** | n/a |
| **gates.xco** | n/a |
| **gates.shared** | n/a |
| Migration | **none** |
| OUT | `POST …/mark-all-read` (**GAP-F-TB-02**) · GET by id detail · CRUD |

### OUT this slug (document only)

| Method | Path | Note |
|--------|------|------|
| GET | `notification/overview` | parent Home / Me badge — **không** DoD `thong-bao` |
| GET | `notification/inbox/{id}` | no detail P1 |
| POST | `notification/inbox/mark-all-read` | GAP-F-TB-02 OUT |
| SignalR | `OpsHub` | P2 DEFER |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Note |
|------|----------|----------------------|------|
| TZ | **tz_bind** | datetime row · ICT · `X-Timezone` | `/review-timezone-implement` · **không** filter ngày |
| XCO | **xco_na** | list session tenant | **cấm** invent company query |
| SHARE | **share_na** | no new table | schema live |
| Offline | **no queue** | GET fail → error/retry · mark-read **online-only** | **cấm** enqueue «thong-bao» · **cấm** fake cache list as SSOT |
| GPS | **n/a** | — | không location |
| Camera | **n/a** | — | — |
| Push | **n/a** this slug | overview badge = parent | **cấm** claim push owner P1 |
| Store | **N/A** | no signup | GAP-SA-STORE-01 · **cấm** localhost |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_bind` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T10:12:00.000Z`.

---

## Live vs delta

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| GET `notification/inbox` | Notification + Mobile.Bff | **Giữ** · page=1 pageSize=50 · no filter UI |
| POST `…/{id}/mark-read` | live | **Giữ** · unread tap only |
| Native OP-02…06 dual kit | **DELTA UI** iOS + Android | wire LargeTitle · reload · LinmListRow · badge · chips · EmptyChrome · LinmToast |
| Peer `ops` artifacts | done | **không** overwrite |
| Filter / mark-all / detail / invent ops | — | **Cấm** |
| Step 4b / migration / new endpoint | — | **SKIP** |

---

## SSOT / anti-duplicate

| Concern | Rule |
|---------|------|
| HTTP app | `ApiClient` iOS · `ApiService` Android · **cấm** URLSession/OkHttp trong View · **cấm** VM→ApiClient bỏ Repository |
| Token | Keychain / EncryptedSharedPreferences · Bearer + `X-Company-Id` + `X-Timezone` |
| Kit | Design `kit_missing_confirm=implement_kit` · LargeTitle/TopBar · LinmListRow · unread badge · chips · EmptyChrome · LinmToast dual |
| Peer | `ops` same API · separate pack · **cấm** merge/overwrite |
| Overview | Home/`trang-chu` owns badge prefetch · this pack owns inbox list only |
| Demo | hash skip · **cấm** re-scan (GAP-DES-DEMO-RESCAN-01) |

---

## Tasks hint (TL next)

| Id hint | Owner | Note |
|---------|-------|------|
| T-IOS-LIST | Dev iOS | OP-02 bind GET · reload · guest/empty/error |
| T-AND-LIST | Dev Android | same dual |
| T-IOS-MARK | Dev iOS | unread → POST mark-read · toast fail |
| T-AND-MARK | Dev Android | same |
| T-BFF / T-BE-API / T-BE-MIG | — | **n/a** live |
| T-PEER | TL | note no-overwrite `ops` |

---

## Open / OUT

- GAP-F-TB-01 filter query BE · UI **OUT**
- GAP-F-TB-02 mark-all **OUT**
- none blocking SA DoR

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T10:12:00.000Z |
| versionGate | ok |
| contentHashPrior | sha256:thong-bao-analy-20261119 |
| bffContentHash | sha256:thong-bao-bff-20261119 |
| poContentHash | sha256:thong-bao-po-req-20261119a |
| solutionContentHash | sha256:thong-bao-sa-sol-20261119a |
| taskId | `task_1a3fe78b` |
| status | confirmed · solution_confirm=approve |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
