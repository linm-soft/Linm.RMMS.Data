# Data-analy — real-data bind — web-rmms-layout

| Field | Value |
|-------|-------|
| feature | `web-rmms-layout` |
| title | Layout home-support + layout-10-11 — nav bind live peers |
| packKind | `list` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_788ad4d7` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · host `http://localhost:5202` |
| prefix BFF web (cite only) | `web-bff/api/v1/*` · **không** base client MFE này |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-layout` |
| domain | Layout chrome nav · cite Auth · Gis · Incident(phan-anh) · Asset · Notification · Patrol/Maintenance peers |
| contentHash | `sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `2` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| analyzedAt | `2026-11-13T20:13:29.239Z` |
| demo | **N/A** · tờ JPG = visual ref only · **cấm** demo-json / in-app mock SSOT · **cấm** JPEG tờ làm nền |

## § Scope

| In | Out |
|----|-----|
| Edit existing `/cuc*` · `/hoat-dong*` hubs/children · menu tờ wire `/ban-do` · `/phan-anh` · `/cuc/tai-san` | Product route mới · invent LayoutController · ERP.* · Web BFF · iOS/Android · thay `/trang-chu` · phan-quyen/time-line · deep-nav từ ô trong màn |
| LOOKUP_STATIC / useFormOptions · header media · hub=6 · inner placeholder | Mock list · hardcode VN mới · invent CRUD slug này |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-layout.md` | — | — |
| `sheet` | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | — | visual only |
| `mfe` | `WebRmmsCucPublic` · `WebRmmsCuc` · `WebRmmsActivity` paths | placeholder UI | — |
| `peer` | `web-rmms-gis` · `web-rmms-field-reflect` · asset list · shell/home | peer empty | peer toast |
| `api` | Auth login/profile · optional role-gate | gate login CTA | toast · **cấm** `window.alert` |
| `bff` | Mobile.Bff `:5202` proxy | 503 | retry |
| `domain-map` | Auth · Gis · Incident · Asset · Notification cite | — | **cấm ERP.*** · **cấm** invent slug API |
| `catalog` | LOOKUP_STATIC `web-rmms-cuc-public` · `web-rmms-activity` · `web-rmms-cuc` | — | hardcode VN |
| `demo` | — | N/A | **cấm** mock SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMfe | sameMobile |
|---------|-------------|-------------|-------------|-----|-------------|---------|------------|
| door.* | info/work/hot | Button/Nav | LOOKUP_STATIC | — | routes `/cuc/*` | yes | n/a |
| hub.rows | rootPlan…Report + Sub | Button/Nav | LOOKUP_STATIC | — | `/cuc/dbvn`·`/hoat-dong` child paths | yes | n/a |
| info.works | works | Button/Nav | LOOKUP_STATIC | — | menu → `/cuc/tai-san` | yes | n/a |
| info.map | map | Button/Nav | LOOKUP_STATIC | — | menu → `/ban-do` | yes | peer gis |
| info.net | net | Placeholder | LOOKUP_STATIC | — | — | yes | chưa có |
| asset.tiles | asset* | TileGrid/Placeholder | LOOKUP_STATIC | — | **cấm** `/tai-san/danh-sach` | yes | n/a |
| asset.search | assetSearch | Placeholder | LOOKUP_STATIC | — | **cấm** deep | yes | n/a |
| hot.phone | hotline | Link | LOOKUP_STATIC | — | `tel:` | yes | n/a |
| hot.mail | mail | Button/Nav | LOOKUP_STATIC | — | menu → `/phan-anh` | yes | peer |
| plan.* | plan* | Accordion/Placeholder | LOOKUP_STATIC | — | — | yes | inner placeholder |
| patrol.* | patrol* | ShotList/Placeholder | LOOKUP_STATIC | — | **cấm** `/tuan-duong` `/tuan-kiem` | yes | n/a |
| accept.* | accept* | RowList/Placeholder | LOOKUP_STATIC | — | **cấm** deep `/nghiem-thu` | yes | n/a |
| storm.* / safety.* / report.* | * | Row/Tile/Placeholder | LOOKUP_STATIC | — | **cấm** `/nhat-ky` từ ô trong | yes | n/a |
| auth.gate | login | Button | — | session | `/dang-nhap?next=…` | yes | n/a |
| profile.chip | role gate | Nav opt | — | `GET auth/profile` | `/web-rmms-role-gate` | yes | cite |

**Cấm** invent Layout domain CRUD · **cấm** ERP.* · **cấm** fake GPS · **cấm** hardcode VN form labels · **cấm** mock list khi peer BFF đã có GET.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| LOOKUP_STATIC | FE `useFormOptions` / keys cuc-public · activity · cuc | CTX + tờ labels | hardcode VN mới trên JSX |
| asset-types | peer `GET …/integration/asset-types` | Integration | Dropdown cứng demo |
| profile | `GET auth/profile` | Auth | invent user API trên layout |
| gis | peer Gis tiles/geojson | Gis DOMAIN-MAP | MapService browser `:5021` |
| reflect | peer Incident field-reflect | `web-rmms-field-reflect` | invent mail controller |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| Engine | Peer `/ban-do` · Mobile.Bff gis/tiles — **không** implement map trên slug layout |
| Surfaces | LAY-MAP cite only |
| HARD | **cấm** browser MapService `:5021` · **cấm** Web BFF tile · **cấm** OSM.org TileUrl SSOT |

## §E — Progress / chrome

| Item | Status |
|------|--------|
| Phone 430 · hub=6 · routes existing | PASS (doc) |
| Live Auth gate / profile chip | PASS cite |
| Menu tờ Gis/Reflect/Asset hub | wire catalog routes |
| Inner child actions | placeholder only · no deep list |
| Mock / demo SSOT | **FAIL if present** — cấm |
| filterBar Kind B | N/A |

## Handoff

| Role | Dùng |
|------|------|
| PO | live vs placeholder matrix · no demo |
| Design | zones + media files · reviewUrl |
| SA | DOMAIN-MAP row · cite only |
| Dev | hub 6 · menu wire · inner placeholder |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=2` · `contentHash=sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-13T20:13:29.239Z`
