# Control hint — cong-viec-nhat-ky (list · `/cong-viec/nhat-ky`)

| | |
|---|---|
| feature | `cong-viec-nhat-ky` |
| title | Nhật ký xử lý |
| kind | `list` |
| packKind đề xuất | `list` (timeline rows · WO header · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context / export) |
| changeScope | `new_page` (native greenfield · web `MntLogPage` SSOT · **≠** overwrite peer `mnt-log` / `web-rmms-mnt-log`) |
| status | **done** |
| taskId | `task_7e536c2e` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `WORK-G` · `data-field=timeline` / `woHeader` |
| ctx | `docs/context/features/cong-viec-nhat-ky.md` · peer `mnt-log.md` · parent `cong-viec.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMntLog/MntLogPage.tsx` |
| webRoute | `/cong-viec/nhat-ky` · product `/work/log` · alias `/web-rmms-mnt-log` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `cong-viec-nhat-ky` list |
| urlMap | `URL-MAP.md` · `MntLogPage` · **live** `GET /maintenance/work-orders/{id}` (+ init-data) — URL-MAP list path = drift · cite GetById |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-20T00:05:00.000Z` |
| thisAction | **Nhật ký xử lý** only · header WO · timeline derive · empty/retry · **không** POST / chat / progress write / GPS |
| parent | `cong-viec` · act.log (`status=done`) · `?id=` · back → list |
| peer | `mnt-log` · `web-rmms-mnt-log` — **không** overwrite |

**Cấm:** invent `api/v1/cong-viec-nhat-ky` · `…/logs` · `…/progress-history` · ERP.* · mfeStdUrl · typed CRUD · Excel/export · ship mock timeline · gộp chat/progress · raw alert · demo-json fallback.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`cong-viec-nhat-ky-bff-endpoints.md`](cong-viec-nhat-ky-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`cong-viec-nhat-ky-real-data.md`](cong-viec-nhat-ky-real-data.md) | 6b bind §A–§F |
| [`cong-viec-nhat-ky-action-tree.md`](cong-viec-nhat-ky-action-tree.md) | 7 tree + share/reuse |

## § Delta Current vs New (`new_page` · BY-URL list)

| ID | Current | New (BY-URL + MntLogPage) | Surface |
|----|---------|----------------------------|---------|
| GAP-MOB-CVNK-NAV-01 | peer `mnt-log` / toast entry | Native `/cong-viec/nhat-ky?id=` từ act.log | screen |
| GAP-MOB-CVNK-DATA-01 | demo / peer ship | GET `{id}` only · derive · empty/error · **cấm** fake | bind |
| GAP-MOB-CVNK-TL-01 | peer timeline | same derive table · newest-first | timeline |
| GAP-MOB-CVNK-HIST-01 | no history API | **CLOSED P1** · derive · DEFER SA | GAP |
| GAP-MOB-CVNK-URLMAP-01 | URL-MAP ghi list `work-orders` | **drift** · live = GetById · PO/SA align map | meta |
| GAP-MOB-CVNK-PACK-01 | peer packKind sheet | BY-URL/STATUS **list** · surface timeline | pack |
| GAP-MOB-CVNK-EXPORT-01 | — | **export: none** · **cấm invent** | pack |

**OUT:** invent LogController · ERP.* · mfeStdUrl · overwrite `mnt-log` / `web-rmms-mnt-log` · composer chat.

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Log page | `WORK-G` | `data-zone=WORK-G` · timeline list |
| — | In-page tabs | `tabs: none` | entry từ parent list |
| — | Filter bar | `filter: none` | **không** filter sheet trên nhật ký |
| — | Toolbar | `toolbar: none` | back only · **không** reload/export icon invent |
| — | Toolbar export | `export: none` | web **không** · **cấm invent** |

## UI control — như thế nào

Màn `WORK-G` = title «Nhật ký công việc» + header WO + section «Nhật ký xử lý» + timeline + roHint. Query `?id=` bắt buộc. Design kit dual · Dev **cấm** raw alert · **cấm** demo rows.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|-------------|-------------------------------|--------|
| pageTitle | LargeTitle / TopBar | `LinmLargeTitle` / `LinmTopBar` | «Nhật ký công việc» / «Nhật ký xử lý» |
| back | Nav back | system | → `cong-viec` |
| woHeader | Card / group | card | `data-field=woHeader` |
| woCode | Text | caption | `code` |
| woTitle | Text title | title | `title \|\| code` |
| woStatus | Status badge | badge | status VN map |
| woRouteName | Text | caption | `routeName` |
| woWorkType | Text | caption | init-data / fallback |
| sectionLog | SectionLabel | label | «Nhật ký xử lý» |
| timeline | TimelineList | list | derive rows · newest-first |
| tlTitle / tlBody / tlAt | Text | title/body/caption | row |
| listLoading | Loading | indicator | «Đang tải…» |
| listError / offline | Banner + toast | error | loadError · **cấm** fake |
| empty / emptyTimeline | Empty | empty | «Chưa có nhật ký» |
| emptyRetry | Button ghost | button | reload GET |
| emptyBack | Button ghost | button | → `cong-viec` |
| roHint | Caption | caption | «Nhật ký chỉ xem…» |
| export / typed CRUD / POST | — | **OUT** | **cấm invent** |

## Fields (`WORK-G` — dual copy VN · `MNT_LOG_LOOKUP_STATIC`)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Nhật ký công việc | LargeTitle | * | lookup | `mnt.log.title` |
| id | (WO id) | Hidden / query | * | `?id=` | missing → empty |
| woCode | (code) | Text | * | GET | header |
| woTitle | (title) | Text | * | GET | title\|\|code |
| woStatus | (badge) | Status | * | GET + init | VN map |
| woRouteName | (tuyến) | Text | | GET | optional |
| woWorkType | (loại) | Text | | init-data | optional |
| sectionLog | Nhật ký xử lý | SectionLabel | * | lookup | |
| timeline.* | (mốc) | Timeline row | | derived | P1 derive |
| emptyTitle | Chưa có nhật ký | Empty | | local | |
| retry / back | Thử lại / Về danh sách | Button | | local | |
| export / logs API / POST | — | **OUT** | | — | **cấm invent** |

### Status VN map

| API `status` | VN | chrome |
|--------------|----|--------|
| `new` | Chờ xử lý | warn |
| `in_progress` | Đang xử lý | info |
| `done` | Đã hoàn thành | ok |
| `cancelled` | Đã hủy | gray |

### Timeline derive (P1 · signed fields)

| kind | when | body VN | at |
|------|------|---------|-----|
| created | always | Tạo công việc | `CreatedAt` |
| due | DueAt set | Hạn: {fmt} | `DueAt` |
| description | Description≠"" | Mô tả: {Description} | `CreatedAt` |
| progress | %>0 hoặc in_progress/done | Tiến độ hiện tại {n}% | `UpdatedAt` |
| note | Note≠"" | {Note} | `UpdatedAt` |
| done | status=done | Hoàn thành | `UpdatedAt` |

## Không có trên slug `cong-viec-nhat-ky` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| List WO `/cong-viec` | parent `cong-viec` |
| Progress write | sibling `cong-viec-tien-do` |
| Chat composer | sibling `cong-viec-trao-doi` |
| Estimate | sibling `uoc-luong` |
| Excel / export toolbar | web **không** |
| GET `…/logs` | **MISSING** · DEFER SA · **cấm invent** |
| Peer overwrite `mnt-log` / `web-rmms-mnt-log` | cite only |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.content` `WORK-G` | log page | LargeTitle + scroll |
| `woHeader` card | header | card / list group |
| `.timeline` | timeline | timeline list |
| empty / retry / back | empty chrome | Empty + ghost buttons |
| toast fail | toast | `LinmToast` |

## Tech factors

| Factor | Value |
|--------|-------|
| Auth | JWT · entry từ parent done card |
| Query | `?id=` **required** |
| Datetime | ICT · `formatTimelineAt` |
| Dual | iOS SwiftUI + Android Compose · same BFF |
| Offline | GET fail → empty/toast · **cấm** fake |
| GPS / Camera / Map | **n/a** trên slug |
| DOMAIN | Maintenance · **cấm** ERP.* / Domains/Master |

## Open questions / GAP

| Id | Note |
|----|------|
| GAP-MOB-CVNK-HIST-01 | History API DEFER · P1 derive GetById |
| GAP-MOB-CVNK-URLMAP-01 | URL-MAP list path drift → GetById · SA/PO align |
| GAP-MOB-CVNK-PACK-01 | BY-URL list vs peer sheet — giữ **list** per STATUS/BY-URL |
| GAP-MOB-CVNK-ENTRY-01 | Entry chỉ `done` (parent act.log) — khớp cong-viec |
| GAP-MOB-CVNK-CMT-01 | Comments = `cong-viec-trao-doi` · **cấm** gộp |

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `cong-viec-nhat-ky` / **list** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| BFF | `cong-viec-nhat-ky-bff-endpoints.md` |
| Action tree | `cong-viec-nhat-ky-action-tree.md` |
| Real-data | `cong-viec-nhat-ky-real-data.md` |
| Next | `/agent-po-mobile` · **cấm** start trong task này |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T00:05:00.000Z |
| versionGate | ok |
| contentHash | sha256:cong-viec-nhat-ky-control-hint-20261120 |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
