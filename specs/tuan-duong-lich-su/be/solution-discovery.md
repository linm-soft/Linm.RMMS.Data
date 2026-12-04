# SA — Solution — tuan-duong-lich-su (mobile list · Nhật ký tuần đường)

| Field | Value |
|-------|-------|
| feature | `tuan-duong-lich-su` |
| title | [SA] [Mobile] [Tuần đường] → Nhật ký tuần đường |
| this role | `sa` · `/agent-sa-mobile` |
| status | **confirmed** |
| solution_confirm | **approve** (`autoApprove=ON` · `task_fd2574b6`) |
| changeScope | `new_page` |
| packKind | **`list`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **list** push `#sc-patrol-history` `DES-MOB-TDLS-LIST` · **cấm** Kind A–G web / Lin* grid / Report / typed CRUD |
| domain | **Patrol** check-ins journal RO · **cấm** `TuanDuongLichSuController` / invent `api/v1/tuan-duong-lich-su` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** · `be_repo_confirm` |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` · `ios_repo_confirm` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` · `android_repo_confirm` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-patrol-history` · compact `handoff/design-compact.md` · `task_7df12a9f` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · compact `handoff/po-compact.md` · `task_998be2c5` |
| prior · data_analy | **confirmed** · `_data-analy/tuan-duong-lich-su-*-{control-hint,bff-endpoints,real-data,action-tree}.md` · compact `handoff/data_analy-compact.md` · contentHash `sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06` · `task_48f831aa` |
| peer cite | `patrol-history` · **cấm** overwrite peer artifacts · **≠** primary `GET patrol/sessions` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / e2e ở role SA |
| versionGate | `ok` |
| taskId | `task_fd2574b6` |
| confirmedBy | agent autoApprove · `task_fd2574b6` |
| updatedAt | `2026-11-20T10:48:41.000Z` |
| thisAction | **Nhật ký tuần đường** `#sc-patrol-history` only · `GET patrol/check-ins` + `patrolType=Tuần đường` · filterScope `patrol-journal` · print official road local · row→`tuan-duong-detail` · **cấm** Excel · **cấm** mock rows |

**Cấm:** invent `GET tuan-duong-lich-su` / dedicated BFF controller · primary bind `GET patrol/sessions` trên slug này (GAP-MOB-TDLS-MAP-01) · app `:5101` · DbContext trên BFF · POST/PUT/DELETE · Excel export API · ERP.* · `mfeStdUrl` / `yarn start:std` · native alert · fake/demo journal rows · Step 4b / migration ở SA · overwrite peer `patrol-history*`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · sa-implement-gates · ios `networking.md` · android `api-client.md` · offline-sync (list = last-good cache + toast · **cấm** fake SSOT rows).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | Patrol `PatrolCheckInsController.Search` · **không** RMMS `tuan-duong-lich-su` controller |
| API downstream | `Search` → `GET api/v1/patrol/check-ins` |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · `MobileApiProxyController` catch-all → `ApiBase` · **không** DbContext · **không** package controller |
| App | iOS Patrol/journal repository · Android `ApiService` `@GET("patrol/check-ins")` · base `{BffBase}/mobile-bff/api/v1` |
| List bind | Live check-ins → client `groupJournal` day→ca→points · empty/error live Empty/Toast |
| Search / filter | **server** query `search`/`status`/`from`/`to` · sheet scope `patrol-journal` · span ≤62d ICT |
| Persist BE | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | Detail body · hub `tuan-duong` · open/close ca · điểm tuần writers · supervise lists · Excel |

### Route decision

| | Choice |
|--|--------|
| Slug | `tuan-duong-lich-su` → **list** · 1 màn `#sc-patrol-history` · route `/tuan-duong/lich-su` |
| App prefix | `mobile-bff/api/v1` |
| App path | **`GET patrol/check-ins`** (Bearer) · **required** `patrolType=Tuần đường` · `sort=asc` · `page`/`pageSize` |
| Downstream | `PatrolCheckInsController.Search` |
| Detail drill | nav `tuan-duong-detail` · cite `GET patrol/sessions/{id}` — **không** owner pack này |
| Print | **local** official road from loaded items · **không** print API |
| Filter session | local `phoneListFilterSession` · scope `patrol-journal` · **cấm** invent filter API |
| Step 4b | **N/A** — endpoint live · không BE align delta · **cấm** `/new-endpoint` ở SA |
| Rationale | Web HistoryPage SSOT = check-ins + road lock · peer sessions list = **khác** pack |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | `MobileApiProxyController` catch-all | **cấm** `TuanDuongLichSuController` local |
| BE HTTP | `PatrolCheckInsController` | live Search only trên slug |
| Response DTO | `PatrolCheckInSearchResult` → items[`PatrolCheckInSearchItem`] · hasMore · totalCount · page · pageSize | **cấm** invent fields |
| Item map | `checkIn` + sessionCode · userName · userDisplayName · sessionRoute/Name · sessionStatus · sessionKmFrom/ToLabel · routeCode · … | journal group keys |
| HTTP app | Repository/UseCase iOS · Repository + ApiService Android | **cấm** URLSession/OkHttp trong View |
| Token | Keychain / EncryptedSharedPreferences | Bearer + company headers · **cấm** biết `:5101` |
| Kit | LargeTitle · SearchField · IconButton print/filter · Chip · Section+Row+Rail · ListRow+Badge · Empty · Toast · Sheet | Design `kit_missing_confirm` **N/A** · dual reuse |
| Peer | `patrol-history*` | cite UI/kit parity · **cấm** overwrite · **≠** sessions primary |
| Entry | hub `tuan-duong` / nav nhật ký | **cấm** reimplement hub |

---

## BFF / API contract (data_analy SSOT)

| Action | App path | BFF | Downstream | Live | In slug? |
|--------|----------|-----|------------|------|----------|
| Load journal | `GET patrol/check-ins` | proxy | Search | **PASS** | **yes** |
| + search/status/from/to/sort/page | same | proxy | query | **PASS** | **yes** |
| Print | — | — | local items | — | **yes** local |
| Filter sheet persist | — | — | local session | — | **yes** local |
| Row → detail | — | — | nav sibling | — | cite only |
| Detail body | `GET patrol/sessions/{id}` | proxy | GetById | live | **no** owner |
| Sessions list | `GET patrol/sessions` | proxy | GetList | live | **cấm** primary trên slug |
| POST/PUT/DELETE | — | — | writers | live | **cấm** pack này |

### Query params (required lock)

| Param | Rule |
|-------|------|
| **patrolType** | **required** = `Tuần đường` (`PATROL_TYPE_ROAD`) |
| search | optional · max 80 · debounce 300 UI |
| status | optional · `Đang tuần` · `Hoàn thành` · `Bỏ sót` · `Offline queue` · empty=all |
| from / to | yyyy-MM-dd ICT · default today · **max span 62d** |
| sort | `asc` (web default) |
| page / pageSize | page 1..≤20 loops · web pageSize=500 journal load-all · native may page smaller **same path** |

### Response shape

`PatrolCheckInSearchResult` — `items[]` · `hasMore` · `totalCount` · `page` · `pageSize`. App maps → journal model → `groupJournal` (day → ca head+badge → points rail). **Cấm** invent DTO.

---

## Native screens / modules (Dev handoff)

| Zone / id | iOS | Android | Notes |
|-----------|-----|---------|-------|
| `#sc-patrol-history` | List/Journal VC/SwiftUI screen | Fragment/Compose screen | LargeTitle `history.title.road` |
| `history-search` | SearchField | same kit | debounce 300 · max 80 |
| `history-filter-*` / `sheet-history-filter` | Sheet | BottomSheet | status · from/to · Today/Apply · ≤62d |
| `history-filter-chip` | Chip | Chip | when filterOn |
| `row-history-*` / journal | Section+Row+Rail | same | day→ca→points |
| `caHead` | ListRow+Badge | same | tap → `tuan-duong-detail` |
| `history-list-empty` / `history-filter-empty` | Empty | Empty | live · **cấm** fake |
| navPrint | IconButton | IconButton | officialPrint road · disable empty |
| navFilter | IconButton | IconButton | open sheet |
| error | Toast | Toast | retry/appear · **cấm** UIAlert/AlertDialog |

Dev slash: `/agent-dev-ios` + `/agent-dev-android` · **cấm** Write MFE · **cấm** mfeStdUrl.

---

## Offline / GPS

| Topic | Decision |
|-------|----------|
| GPS | **N/A** trên list journal (no check-in capture) · cite writers sibling |
| Offline (AC-OFF) | Last-good cache của payload journal **nếu** đã load thành công · hiện Toast offline/error · Empty khi chưa từng có data · **cấm** demo/fake rows |
| Offline queue status | Filter enum `Offline queue` = **server** status value · không enqueue search từ màn này |
| Sync writers | **out of pack** · cite `tuan-duong` / điểm tuần |

---

## Non-goals / Gaps

| Id | Note | Block? |
|----|------|--------|
| GAP-MOB-TDLS-MAP-01 | URL-MAP vẫn ghi sessions — live = check-ins · **docs align** (TL/docs) · solution **locks check-ins** | **không** |
| Step 4b | N/A · no new endpoint | — |
| `tuan-duong-detail` | sibling `pending_confirm` · row nav only | không start |
| Excel / map / progress | none | — |
| Peer overwrite | `patrol-history*` cite only | — |

---

## Confirm gate

| Gate | Result |
|------|--------|
| Design confirmed | **PASS** · autoApprove · design_confirm=approve |
| API invent? | **no** · BFF proxy check-ins live |
| solution_confirm | **approve** · autoApprove=ON · `task_fd2574b6` |
| Roles sau | team-lead → dev → qa → review = **pending** |

---

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T10:48:41.000Z |
| versionGate | ok |
| contentHash | sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06 |
| analyHash | sha256:abe24fea811cac1fefbf07ec42e030c566b9d97b8720243ca92b3e696f561a06 |
| taskId | `task_fd2574b6` |
| status | confirmed |
| solution_confirm | approve |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
