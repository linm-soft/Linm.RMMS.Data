# SA — Solution — luu-tru (mobile list · OfflineQueue `/luu-tru`)

| Field | Value |
|-------|-------|
| feature | `luu-tru` |
| title | [Mobile] Dữ liệu lưu trữ — replay apply check-ins |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_6d6efd0d`) |
| changeScope | `new_page` · native greenfield · BY-URL OfflineQueuePage |
| packKind | **`list`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **list** `#sc-luu-tru` · local-first queue · **replay apply** · **cấm** Kind B FilterBar/Export · **cấm** Kind A–G web / Lin* grid |
| domain | **Patrol** (CreateCheckIn apply) + **Integration** (optional offline-batch receipt) + **Incident** (P2 when body) · local queue owner · **cấm** PatrolOffline / ERP.* controller |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-luu-tru` · `task_5d78d0e0` · handoff `design-compact.md` · contentHash `sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507` |
| prior · po | **confirmed** · `po/requirement.md` · `task_2cc6cbc7` · handoff `po-compact.md` |
| prior · data_analy | **confirmed** · `_data-analy/luu-tru-*.md` · contentHash `sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507` · bffContentHash `sha256:luu-tru-bff-offline-queue-20261119` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` · **cấm** e2e ở SA |
| versionGate | `rechecked` |
| taskId | `task_6d6efd0d` |
| confirmedBy | agent autoApprove · `task_6d6efd0d` |
| updatedAt | `2026-11-19T12:12:00.000Z` |
| thisAction | **List Dữ liệu lưu trữ** · replay `checkIn` → POST check-ins · incident+body → POST incidents · remove only 2xx · optional offline-batch receipt · **cấm** invent GET queue · **cấm** gộp check-in/incident form |
| peer | `patrol-offline` / `web-rmms-offline` — **reuse** chrome+API+DTO · **cấm** fork · **cấm** overwrite peer analy |

**Cấm:** invent `GET` queue · `PatrolOfflineController` · treat offline-batch as apply · clear-all / clear without 2xx · app `:5101` trực tiếp · ERP.* · `mfeStdUrl` / `yarn start:std` · native alert · re-seed sau sync · Step 4b / migration.

Standards: api-endpoint · bff-api-structure · offline-sync · sa-implement-gates · ios networking · android api-client · no-parent-json-field (local store only).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Patrol `CreateCheckIn` (primary apply) · Integration `OfflineBatch` (optional receipt stub) · Incident create (P2 when body) |
| API downstream | `PatrolSessionsController.CreateCheckIn` · `IntegrationEndpointsController.OfflineBatch` · Incident create |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all → `ApiBase` |
| App | iOS `ApiClient` · Android Retrofit · base `{BffBase}/mobile-bff/api/v1` |
| Queue data | **Client-local** UserDefaults iOS · SharedPreferences/Room Android — **cấm** server queue GET |
| Persist BE | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | UI redesign beyond Design · invent GET · Export · Kind B FilterBar · ERP.* |

### Route decision

| | Choice |
|--|--------|
| Slug | `luu-tru` → **list** · 1 màn `#sc-luu-tru` · alias `/offline` same surface |
| App prefix | `mobile-bff/api/v1` |
| App path (primary) | **`POST patrol/sessions/{sessionId}/check-ins`** (Bearer) · apply `PatrolCheckIns` |
| App path (P2) | `POST incident/incidents` · khi `incidentBody` đủ · thiếu = **keep** |
| App path (optional) | `POST integration/sync/offline-batch` · `RecordCount` = synced OK · **không** apply DB |
| Downstream | `CreatePatrolCheckInRequest` · incident body · `OfflineBatchRequest` → SyncJob stub |
| Step 4b | **N/A** — endpoints live · **cấm** `/new-endpoint` |
| Rationale | DoD = replay apply · offline-batch chỉ receipt · peer reuse · **cấm** invent GET |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `MobileApiProxyController` catch-all | **cấm** `PatrolOfflineController` local |
| BE HTTP (primary) | `PatrolSessionsController.CreateCheckIn` | live writes `PatrolCheckIns` |
| BE HTTP (receipt) | `IntegrationEndpointsController.OfflineBatch` | SyncJob stub · **không** thay apply |
| BE HTTP (P2) | Incident create | body đủ → POST · thiếu = keep |
| Request DTO apply | `CreatePatrolCheckInRequest` + path `sessionId` | enqueue **must** persist dual |
| Request DTO receipt | `OfflineBatchRequest`: Partner · DeviceId · BatchId · RecordCount · Note | after OK only |
| HTTP app | `PatrolRepository` / check-in client + optional `IntegrationRepository.syncOfflineBatch` + incident client | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + company headers |
| Local store | `OfflineQueueStore` key `linm.offline.queue.v1` (peer reuse) | JSON · **payload**: sessionId + wire body |
| Kit | `LinmSegment` · `LinmBanner` · `LinmToast` · `LinmListRow` · `LinmTopBar` text | Design `#sc-luu-tru` · peer chrome · `kit_missing_confirm` prior |
| Badge | `pendingCount()` local | Me / home entry · **cấm** Home numeric badge API |

---

## BFF / API contract (reuse live · 2026-11-19)

| Action | App path | BFF | Downstream | Live |
|--------|----------|-----|------------|------|
| **Replay check-in (primary)** | `POST patrol/sessions/{sessionId}/check-ins` | proxy | `CreateCheckIn` | **PASS** · apply DB |
| Incident replay (P2) | `POST incident/incidents` | proxy | Incident create | when body · else keep |
| Sync receipt (optional) | `POST integration/sync/offline-batch` | proxy | `OfflineBatch` | PASS stub · **không** apply |
| Queue list | — | — | **local store** | **N/A** |
| Badge count | — | — | **local** | **N/A** |

### Request body — check-ins (wire)

Path: `sessionId` (Guid từ queue item).

Body fields (enqueue dual): `PlanPointLabel` · `Route` · `Lat` · `Lng` · `AccuracyM` · `DistanceToPlanM` · `MatchOk` · `Content?` · `PhotoLocalIds?` / `AttachmentIds?`

### Request body — offline-batch (optional receipt)

```json
{
  "Partner": "Mobile Lưu trữ",
  "DeviceId": "<uuid>",
  "BatchId": "<uuid>",
  "RecordCount": 2,
  "Note": "luu-tru sync receipt"
}
```

`RecordCount` = số check-in (và incident P2 OK) apply **2xx** trong lượt sync.

### Replay algorithm (client · dual · DoD)

1. Read pending · filter `kind=checkIn` có `sessionId` + body đủ.
2. Online: foreach → POST check-ins · on **2xx remove** · on fail **keep**.
3. `kind=incident` + `incidentBody` đủ → POST incident · 2xx remove · thiếu body = **keep** (P1 filter keep).
4. Optional: POST offline-batch với `RecordCount=okCount`.
5. Toast = ok / partial / fail / offline · EmptyChrome khi remaining=0 · **cấm** re-seed · **cấm** alert.

### Permissions

| Permission | Scope | Pack này |
|------------|-------|----------|
| `patrol.sessions.update` (hoặc live CreateCheckIn gate) | Replay apply | **reuse** |
| `integration.sync.offline-batch` | Optional receipt | **reuse** · stub OK |
| `incident.incidents.create` | Incident apply | **P2** when body |

**Cấm** thêm `[RequirePermission]` mới trên Mobile.Bff · **cấm** invent permission slug.

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | local timestamps display only | `/review-timezone-implement` | không DATE filter API |
| XCO | **xco_na** | **không** GET catalog | `/implement-view-cross-company` | current-user local queue |
| SHARE | **n/a** | **không** bảng RMMS mới | `/implement-shared-table` | queue = device store |
| Offline | **owner queue** · màn **vẫn mở** | local read · replay when online | offline-sync | fail → toast · **giữ** fail items |
| GPS | **n/a** (payload Lat/Lng đã enqueue) | — | sibling patrol enqueue |
| Camera | **n/a** | — | sibling incident enqueue |
| Push | **n/a** | — | — |
| Step 4b | **N/A** | không endpoint mới | — | reuse Patrol + Integration + Incident live |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T12:12:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory (BE) | **none** |
| Child tables this pack (BE) | **n/a** · apply vào `PatrolCheckIns` / Incidents qua live POST |
| Client store | `[OfflineQueueItem]` + **payload** `{ sessionId, body }` / incidentBody |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta (audit 2026-11-19)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| `POST …/patrol/sessions/{id}/check-ins` | BE + BFF proxy live · writes DB | **PRIMARY** sync apply |
| `POST …/incident/incidents` | live | **P2** when body · thiếu = keep |
| `POST …/integration/sync/offline-batch` | SyncJob stub | **Optional receipt** after OK · **không** thay apply |
| `PatrolOfflineController` / GET queue | **không** | **Cấm** tạo |
| Native `#sc-luu-tru` UI | Design dual proto | Design zones · peer chrome |
| Enqueue payload | peer writers | **MUST** persist sessionId + wire dual |
| Seed / clear-all | — | **cấm** re-seed · **cấm** clear-all |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| `#sc-luu-tru` list | nav · segment · banner · cards · hidden payload | local store + POST replay | **không** RMMS form entity mới |

### Field map (ui → dto → store)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| navBack | Trang Chủ | — | local nav | pop home/me |
| title | Dữ liệu lưu trữ | — | `offline.title` | fixed |
| syncBtn | Đồng bộ | — | **replay** POST | `#btn-sync` trailing |
| segCheckIn | Điểm tuần mất sóng | — | filter `checkIn` | index **0** |
| segIncident | Sự cố mất sóng | — | filter `incident` | index **1** · P2 |
| offlineBanner | Tín hiệu yếu… | — | local | ẩn khi tab empty |
| card* | title/location/content/time/status | — | `OfflineQueueItem.*` | display |
| empty / guestGate | EmptyChrome | — | local + CTA | guest |
| toast.* | ok/partial/fail/offline | — | Toast | **cấm** alert |
| **payload.*** | — | `sessionId` + wire / incidentBody | **Hidden** | enqueue dual |

**Cấm** invent DTO queue list / server badge / GET queue.

---

## Navigation / action (this pack)

| Control | Behavior P1 | Owner slug |
|---------|-------------|------------|
| Home tile / Me offline / patrol quick | push `#sc-luu-tru` · route `/luu-tru` · alias `/offline` | `luu-tru` |
| Back «Trang Chủ» | pop parent | local |
| Đồng bộ | replay · toast · remove 2xx only · optional receipt | `luu-tru` |
| Segment Sự cố | show keep / empty · POST when body | `luu-tru` |

**Cấm** native alert · invent GET · re-seed after sync · start non-TL roles this turn.

---

## GAP chốt (SA)

| ID | Decision |
|----|----------|
| GAP-LUUTRU-APPLY-01 | Sync DoD = POST check-ins per pending · remove **only** 2xx · partial fail keep |
| GAP-LUUTRU-APPLY-02 | offline-batch = optional receipt · RecordCount=ok · **không** apply DB |
| GAP-LUUTRU-APPLY-03 | Enqueue **must** persist sessionId + wire dual (peer store key) |
| GAP-LUUTRU-APPLY-04 | Incident = P2 · body → POST · thiếu = keep · **cấm** clear-all |
| GAP-LUUTRU-NEW-01 | new_page `#sc-luu-tru` · reuse peer API/DTO/chrome · **cấm** fork |
| Queue GET / Step 4b / T-BE-* | **Confirm cấm** / **N/A** |

---

## Client architecture (TL/Dev)

| Layer | iOS | Android |
|-------|-----|---------|
| Feature | `Presentation/Features/LuuTru/*` | `presentation/feature/luutru/*` |
| Store | `OfflineQueueStore` peer key + payload | same |
| Repo | OfflineQueue + Patrol check-in + optional Integration + Incident | same |
| API | `POST patrol/sessions/{id}/check-ins` primary | same |
| State | segment · banner · toast · pendingCount · guestGate | same |
| DI | `AppContainer` | Hilt |
| Route | `/luu-tru` · alias `/offline` | same |
| Post-sync | remove 2xx only · optional receipt · **cấm** re-seed | same |

**Cấm** WebView HTML · watermark · native alert · GET queue API · treat batch as apply · ERP.*.

---

## Handoff → TL

| Field | Value |
|-------|-------|
| feature / packKind | `luu-tru` / **`list`** |
| solution_confirm | **approve** |
| BFF | **primary** `POST patrol/sessions/{id}/check-ins` · P2 `POST incident/incidents` · optional `POST integration/sync/offline-batch` · Step 4b **N/A** |
| Tasks đề xuất | `T-IOS-LUUTRU-LIST` · `T-AND-LUUTRU-LIST` · enqueue payload dual · `T-BE` **n/a** |
| Kit / UI | Design `#sc-luu-tru` · peer chrome · TopBar text sync |
| Delta Dev | new_page · replay apply · remove-on-2xx · optional receipt · incident P2 · no clear-all |
| Verify (Dev) | iOS `xcodegen` + `xcodebuild` · Android `assembleDebug` · BFF `dotnet build` · **cấm** e2e ở SA |
| Next slash | `/agent-tl-mobile` |
| Chain this turn | **không** (roleOnly=`sa`) |
| e2eQa | ON khi QA · **cấm** mfeStdUrl |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.15.2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T12:12:00.000Z |
| versionGate | rechecked |
| contentHash | sha256:e65ac6fedc6acadd87f23da6fb1ee28196b6ad5883a7e9c123ed6fae29dfc507 |
| bffContentHash | sha256:luu-tru-bff-offline-queue-20261119 |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.15.2 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
