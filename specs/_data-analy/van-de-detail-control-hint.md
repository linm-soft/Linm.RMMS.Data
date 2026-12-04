# Control hint — van-de-detail (sheet · `/van-de/:id`)

| | |
|---|---|
| feature | `van-de-detail` |
| title | [Mobile] Chi tiết sự cố |
| kind | `sheet` |
| packKind đề xuất | `sheet` (BY-URL · STATUS · IncidentDetail · surface detail · **cấm** typed Kind A–G / Excel) |
| changeScope | `new_page` (native greenfield · web `IncidentDetailPage` SSOT · BY-URL sheet · **≠** overwrite peer `incident-detail`) |
| status | **confirmed** |
| taskId | `task_6ce155ad` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `INC-D` · `DES-MOB-INC-DETAIL` · Design dual pending |
| ctx | `docs/context/features/van-de-detail.md` · peers `incident-detail.md` · `web-rmms-incident.md` · `van-de.md` · `van-de-moi.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsIncident/IncidentDetailPage.tsx` |
| webRoute | `/van-de/:id` · product Incident detail |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `van-de-detail` sheet |
| urlMap | `URL-MAP.md` · `IncidentDetailPage` · GET `/incident/incidents/{id}` · POST close |
| agent | `agent-data-analy-mobile` · mode `feature_context` |
| at | `2026-11-20T11:11:48.000Z` |
| thisAction | **Chi tiết sự cố** only · GET by id · rows · photos · peer CTAs · Đóng · **không** list · **không** create form · **không** chat form |
| parent | `van-de` card / icon · after `van-de-moi` · back → `van-de` |
| peer | `incident-detail` · `web-rmms-incident` — **không** overwrite |

**Cấm:** invent `api/v1/van-de*` · ERP.* · Domains/Master · mfeStdUrl · fake lat/lng · Excel/export toolbar · sửa định vị / DELETE hard · gộp list/create/checklist/chat · Step 4b / MIG ở role này.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`van-de-detail-bff-endpoints.md`](van-de-detail-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`van-de-detail-real-data.md`](van-de-detail-real-data.md) | 6b bind §A–§F |
| [`van-de-detail-action-tree.md`](van-de-detail-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter / toolbar

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet→screen | `INC-D` · `DES-MOB-INC-DETAIL` | packKind=`sheet` · phone ≤430 · owns title |
| 2 | Hero | `hero` | code + status |
| 3 | Rows | `rows.*` | DetailView fields |
| 4 | Photos | `detail.photos` | gallery / RouteCapture view RO |
| 5 | Peer actions | `entry.chatIcon` · `peer.estimate` · `assignCta` | nav-only |
| 6 | Close | `close.note` · `detail.close` | roleCaps |
| — | In-page tabs | `tabs: none` | Shell tab `van-de` / incident active |
| — | Filter bar | `filter: none` | — |
| — | Toolbar | `toolbar: none` | title + back |
| — | Toolbar export | `export: none` | pack sheet · **cấm invent** |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New (BY-URL + IncidentDetailPage) | Surface |
|----|---------|-----------------------------------|---------|
| GAP-MOB-VDD-NAV-01 | Web `/van-de/:id` · peer `incident-detail` | Native owner slug `van-de-detail` · dual Design + reviewUrl | sheet→screen |
| GAP-MOB-VDD-SCR-01 | Peer demo rows slim | Full web inventory: type/route/km/severity/GPS/discoverer/phone/when/checks/desc/result/photos | INC-D |
| GAP-MOB-VDD-DATA-01 | GET by id | Same BFF GetById live · fail banner · **cấm** ship mock SSOT | BFF |
| GAP-MOB-VDD-CLOSE-01 | POST close + note | Same Close · toast · refresh · roleCaps | CTA |
| GAP-MOB-VDD-PEER-01 | Trao đổi / Ước lượng / Giao việc | nav `van-de-trao-doi` · `uoc-luong` · `cong-viec?mode=assign` · **không** assign API | CTA |
| GAP-MOB-VDD-MAP-01 | GPS open → map focus | `van-de?view=map&focus=` · **cấm** invent map CRUD | GPS |
| GAP-MOB-VDD-GPS-01 | Web `lat`/`lng` + HasGps | Bind live coords · thiếu → chip «Chưa có định vị» · **cấm** fake | row |
| GAP-MOB-VDD-DUAL-01 | Design pending | Dual iOS/Android proto + reviewUrl | dual |
| GAP-MOB-VDD-WIRE-01 | URL-MAP wire | Same BFF paths · **cấm** invent | BFF |

**Không** đổi (OUT): `van-de` list · `van-de-moi` create · checklist admin · chat form chrome · Excel · PUT/DELETE · peer overwrite `incident-detail`.

**Reuse:** `IncidentDetailPage` wire · `IncidentDto` · `CloseIncidentRequest` · lookup severity/status · `DES-MOB-INC-DETAIL` · RouteCapture view / photo gallery · roleCaps `camIncidentAccess`.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | **read-only** | display HasGps + lat/lng · open map focus · **cấm** sửa · **cấm** fake |
| Camera | no write | photos RO gallery / capture view |
| Offline | partial | GET fail = banner + retry · close **online** · **cấm** fake 200 |
| Map | no embed | GPS → parent map focus / peer ban-do |
| Biometric | n/a | |
| Push | n/a | |
| JWT | **yes** | mọi BFF · close/assign gated roleCaps |
| Sessions | n/a | detail không load sessions |

## § Demo dual

Cùng flow VN: open id → bind hero/rows/photos → Trao đổi / Ước lượng / Giao việc (caps) → Đóng (+ note).  
Demo packet **N/A** → Design `specs/van-de-detail/ui/prototype/{ios,android}/index.html` · reviewUrl trước Approve.  
Title chrome: «Chi tiết sự cố» · **cấm** invent icon — reuse `#i-chat` / kit chat · calc · briefcase · phone.

## controlHint — `INC-D` (`DES-MOB-INC-DETAIL`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| pageTitle | Chi tiết sự cố | LargeTitle / TopBar | 17 | | `incident.detail.title` |
| back | (back) | BackButton | — | | → `van-de` |
| loading | Đang tải… | Loading | 13 | | |
| loadError | Không tải chi tiết… | Banner + Retry | 13 | | |
| code | (mã) | Text hero | ≥24 | | `Code` \|\| id short |
| statusBadge | (TT) | Badge | 13 | | status label |
| rowType | Loại | ListRow | 13–16 | | Title · IncidentType |
| rowRoute | Tuyến | ListRow | 13–16 | | shownRouteName |
| rowKm | Km | ListRow | 13–16 | | chainage |
| rowSeverity | Mức | ListRow | 13–16 | | severity label |
| rowGps | Định vị | ListRow + chip | 13–16 | | HasGps · lat/lng · open map |
| rowDiscoverer | Người phát hiện sự cố | ListRow | 13–16 | | discoverer/reporter |
| rowPhone | Số điện thoại | Tel link | 13–16 | | `reporterPhone` · call |
| rowWhen | Thời gian | ListRow datetime | 13–16 | | ICT requestedAt\|\|createdAt |
| rowChecks | Hạng mục kiểm tra… | ListRow multiline | 13–16 | | nếu có checks |
| rowDesc | Mô tả | ListRow multiline | 13–16 | | nếu có |
| rowResult | Kết quả | ListRow multiline | 13–16 | | nếu resolvedOnSite |
| photos | Ảnh | Gallery / CaptureView RO | — | | mediaIds · pins |
| btnChat | Trao đổi | PeerButton | 13–16 | | → `van-de-trao-doi?id=` |
| btnEstimate | Ước lượng | PeerButton | 13–16 | | → `uoc-luong?incidentId=` |
| btnAssign | Giao việc xử lý | PeerButton | 13–16 | | roleCaps · → `cong-viec?…&mode=assign` |
| closeNote | Ghi chú đóng (tuỳ chọn) | Textarea | 13–16 | | roleCaps close · open only |
| btnClose | Đóng sự cố | PrimaryButton | 16 | | POST close · busy «Đang đóng…» |
| toastCloseOk | Đã đóng sự cố | Toast | 13–16 | | |
| toastCloseFail | Không đóng được. Thử lại. | Toast | 13–16 | | |
| empty404 | (không tìm thấy) | Empty | 13 | | back list |

## Fields (`INC-D` — dual copy VN · `INCIDENT_LOOKUP_STATIC`)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Chi tiết sự cố | LargeTitle | * | lookup | owns chrome |
| code | (code) | Text hero | * | GET | |
| status | (status) | Badge | * | GET | |
| type | Loại | Text | * | GET Title · Type | |
| route / km | Tuyến / Km | Text | | GET | |
| severity | Mức | Text | | GET | |
| gps | Định vị | Chip + coords | * | GET HasGps · lat/lng | **cấm** fake |
| discoverer / phone | … | Text / tel | | GET | |
| when | Thời gian | Datetime | * | GET | ICT |
| checks / desc / result | … | Multiline | | GET | conditional |
| photos | Ảnh | Gallery RO | | GET mediaIds · pins | |
| chat / estimate / assign | peer | Buttons | | nav | assign roleCaps |
| close note / CTA | Đóng | Textarea + Primary | | POST close | roleCaps · open |
| export / PUT / DELETE | — | **OUT** | | — | **cấm invent** |
| assign API | — | **OUT** | | sibling cong-viec | nav only |

## Không có trên slug `van-de-detail` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| List `/van-de` | parent · back / map-focus only |
| Create `/van-de/moi` | sibling · entry after create |
| Checklist `/van-de/checklist` | sibling admin |
| Chat form `/van-de/trao-doi` | sibling · CTA nav only |
| Estimate form `/uoc-luong` | sibling · CTA nav only |
| Assign POST | nav `cong-viec` · **không** POST trên detail |
| Excel / export | web **không** |
| Sửa định vị / Xóa hẳn | feature-guide **OUT** |

## UNCLEAR

**none** — CTX created this run từ BY-URL + IncidentDetailPage + peers · demo N/A = Design dual · Step 4b **skip**.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature | `van-de-detail` |
| packKind | **sheet** |
| control-hint | **PASS** · file này |
| real-data | **PASS** · `van-de-detail-real-data.md` |
| bff | **PASS** · `van-de-detail-bff-endpoints.md` |
| action-tree | **PASS** · `van-de-detail-action-tree.md` |
| next | `/agent-po-mobile` · autoApprove ON · **new_page** → requirement + Design prototype+reviewUrl |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở data_analy |
| note | BY-URL sheet owner · peer incident-detail keep · **cấm** invent van-de API · close/assign roleCaps |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T11:11:48.000Z |
| versionGate | first-write · CTX created this run |
| contentHash | sha256:van-de-detail-control-hint-20261120 |
| ctxHash | sha256:van-de-detail-ctx-20261120 |
| demoHash | sha256:van-de-detail-demo-NA |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
