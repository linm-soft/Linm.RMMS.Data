# PO — Requirement — web-rmms-layout

| Field | Value |
|-------|-------|
| feature | `web-rmms-layout` |
| title | Tờ home-support + layout-10-11 — khớp route/view Mobile MFE đang có |
| packKind | `list` (layout hub/nav phone — **không** Kind B catalog grid) |
| changeScope | `edit_page` (autoApprove · từ data_analy) |
| requestSource | queue task `task_6c316b3f` · prior data_analy `confirmed` · contentHash skip |
| demo | **N/A** · tờ JPG = visual ref only |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-layout` |
| mfeStdUrl | `http://localhost:9301/web-rmms-layout` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · Mobile.Bff `:5202` · **cấm ERP.*** |
| phoneFrame | `max-width: 430px` |
| activity_hub | `six` |
| formPattern | Full page (phone hub/nav) · **không** Modal/Slideout ERP Kind B |
| status | `done` |
| taskId | `task_6c316b3f` |

## 1. Mục tiêu / DoD

Khớp tờ **home-support** + **layout-10-11** lên **view/route đã có** trong Mobile MFE.

| DoD | Pass |
|-----|------|
| Hub `/cuc/dbvn` · `/hoat-dong` = **6** hàng + dòng phụ home-support | Không hàng tài sản trên hub |
| Menu tờ wire | Info works→`/cuc/tai-san` · map→`/ban-do` · Hotline mail→`/phan-anh` |
| Inner child actions | Placeholder only (đúng nhãn/sub) |
| Labels | `useFormOptions()` / LOOKUP_STATIC — **cấm** hardcode VN mới |
| Header media | File riêng `media/*` — **cấm** JPEG tờ nền |
| Frame | Phone ≤430 · **cấm** iOS/Android · **cấm** nhét vào MFE desktop |
| Auth toast | `useAlert` / Modal — **cấm** `window.alert` / `confirm` |
| API | Cite Auth/Gis/Incident/Asset · **cấm** invent Layout CRUD · **cấm** Web BFF base |

**Out:** thay `/trang-chu` · dựng `phan-quyen` / `time-line` thành màn · sub «Sổ nhật ký đã có» / «Mở đợt…» · deep từ ô trong child tới `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` `/ban-do` `/phan-anh`.

## 2. changeScope — Current vs New (edit_page)

| Area | Current | New (target) |
|------|---------|--------------|
| `/hoat-dong` hub | `ActivityHomePage` **7** hàng (+ tài sản) | **6** hàng home-support · tài sản chỉ `/…/tai-san` (**GAP-LAY-HUB-7**) |
| `/cuc/dbvn` | 6 hàng + sub | Giữ khớp tờ |
| Info / Hotline menu | map·mail có thể placeholder | Wire catalog: `/ban-do` · `/phan-anh` · works→`/cuc/tai-san` (**GAP-LAY-MENU-WIRE**) |
| Child hub inner | Có thể deep-link peers | **Placeholder only** (**GAP-LAY-INNER-DEEP**) |
| Child chrome | Plan/Patrol/NT/Storm/ATGT/Report/Asset | Khớp layout-10-11 nhãn/sub/icon |

## 3. Context / Demo inventory

| ID | Path | Loại | Bắt buộc |
|----|------|------|----------|
| CTX-01 | `D:/AI-QLBD/Linm.RMMS.Data/docs/context/features/web-rmms-layout.md` | feature CTX | P0 |
| SHEET-01 | `docs/img/layout/home-support.jpg` | visual tờ | P0 |
| SHEET-02 | `docs/img/layout/layout-10-11.jpg` | visual tờ | P0 |
| DEM | **N/A** | hash skip · **cấm** re-scan demo | — |
| CH | `specs/_data-analy/features/web-rmms-layout-control-hint.md` | controlHint | P0 |
| RD | `specs/_data-analy/features/web-rmms-layout-real-data.md` | real-data §A+§B | P0 |

`contentHash=sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009` · analy `done` → **GAP-PO-DEMO-RESCAN-01** không crawl DemoRoot.

## 4. Control hints (copy analy)

| uiField | screen | controlHint | notes |
|---------|--------|-------------|-------|
| phoneFrame | LAY-00 | Layout | max-width 430 |
| doorInfo/Work/Hot | LAY-M1 | Button/Nav | → `/cuc/thong-tin` · `/cuc/dbvn`(+login) · `/cuc/duong-day-nong` |
| infoNet | LAY-M2 | Row/Placeholder | chưa có màn |
| infoWorks | LAY-M2 | Button/Nav | menu → `/cuc/tai-san` |
| infoMap | LAY-M2 | Button/Nav | menu → `/ban-do` |
| hubPlan…Report | LAY-HUB | Button/Nav | 6 rows + sub · **cấm** row asset |
| assetTiles/Search | LAY-ASSET | Tile/Placeholder | **cấm** `/tai-san/danh-sach` |
| hotPhone | LAY-M4 | Link tel | `tel:1900545570` |
| hotAddress | LAY-M4 | Static | LOOKUP key |
| hotMail | LAY-M4 | Button/Nav | menu → `/phan-anh` |
| planZones | LAY-PLAN | Accordion/Placeholder | 4 khu · 3 việc · inner placeholder |
| patrolCards | LAY-PAT | ShotList/Placeholder | **cấm** `/tuan-duong` `/tuan-kiem` |
| acceptRows | LAY-NT | RowList/Placeholder | **cấm** deep `/nghiem-thu` |
| stormRows / safetyRows | LAY-STORM / LAY-ATGT | RowList/Placeholder | inner placeholder |
| reportTiles | LAY-RPT | TileGrid/Placeholder | 6 · no sub · **cấm** `/nhat-ky` |
| headerPhoto / iconKey | * | Image / Icon | media files · 1 silhouette/key |
| auth.gate | * | Button | `/dang-nhap?next=…` |
| profile.chip | * | Nav opt | `GET auth/profile` cite |

## 5. Real-data bind (slim)

| | |
|--|--|
| BFF | `mobile-bff/api/v1` · `http://localhost:5202` · **cấm** Web BFF base |
| Auth | login/session · optional `GET auth/profile` |
| Peers | Gis `/ban-do` · FieldReflect `/phan-anh` · Asset cite — **không** invent LayoutController |
| Labels | LOOKUP_STATIC cuc-public · activity · cuc |
| GPS hub | **không** · peer map/reflect theo peer rules |
| Mock | **FAIL if present** |

## 6. Grid list AC

| Area | Acceptance |
|------|------------|
| Kind B / DES-GRID-* / LinErpListFilterBar | **N/A** — phone hub/nav · **không** catalog list desktop (**GAP-PO-GRID-01** không apply Kind B) |
| Hub lists | Icon rows / tiles · **cấm** ERP list filter bar / `ErpListHeaderFilters` |
| Report AC | **N/A** — không report/dashboard pack |

`grid_standard`: **N/A (layout hub)** · Design clone phone LAY-* zones (không `shared-grid-example`).

## 7. Screens (REQUIRED)

| Zone | Route | Pattern | FormMode | Actions | devSlash |
|------|-------|---------|----------|---------|----------|
| LAY-00 | phone frame | Full page | n/a | frame ≤430 | `/agent-dev` |
| LAY-M1 | `/cuc` | Full page | n/a | 3 cửa SkyLayout | `/agent-dev` |
| LAY-M2 | `/cuc/thong-tin` | Full page | n/a | 3 hàng · menu wire | `/agent-dev` |
| LAY-HUB | `/cuc/dbvn` · `/hoat-dong` | Full page | n/a | 6 rows + sub | `/agent-dev` |
| LAY-ASSET | `/cuc/tai-san` · `/hoat-dong/tai-san` | Full page | n/a | 6 ô + tra cứu placeholder | `/agent-dev` |
| LAY-MAP | `/ban-do` | Full page (peer) | n/a | cite Gis | peer / `/agent-dev` |
| LAY-M4 | `/cuc/duong-day-nong` | Full page | n/a | tel · address · mail menu | `/agent-dev` |
| LAY-MAIL | `/phan-anh` | Full page (peer) | n/a | cite FieldReflect | peer / `/agent-dev` |
| LAY-PLAN | `…/ke-hoach` | Full page | n/a | 4 khu · 3 việc · placeholder | `/agent-dev` |
| LAY-PAT | `…/tuan` | Full page | n/a | 2 cards placeholder | `/agent-dev` |
| LAY-NT | `…/nghiem-thu` | Full page | n/a | 2 rows placeholder | `/agent-dev` |
| LAY-STORM | `…/thien-tai` | Full page | n/a | 4 + sub placeholder | `/agent-dev` |
| LAY-ATGT | `…/atgt` | Full page | n/a | 2 + sub placeholder | `/agent-dev` |
| LAY-RPT | `…/bao-cao` | Full page | n/a | 6 tiles no sub | `/agent-dev` |

**Assign Dev:** `/agent-dev` (web mobile MFE list/shell) · **không** `/agent-dev-oms-map` / camera / ai-detect trên slug layout.

## 8. Leave / alert (REQUIRED)

| Case | Rule |
|------|------|
| Dirty form leave | **N/A** — không master/CRUD form trên slug này |
| Chặn / lỗi / empty peer | **`useAlert` / `Modal`** — **cấm** `window.alert` / `confirm` native (**GAP-PO-LEAVE-01**) |
| Auth gate | CTA login · toast Modal nếu session fail |

## 9. Open questions (handoff — không block PO DoR; autoApprove)

| id | Owner | Note |
|----|-------|------|
| GAP-LAY-HUB-7 | Dev | Bỏ hàng tài sản trên `/hoat-dong` hub |
| GAP-LAY-MENU-WIRE | Dev | Wire menu tờ `/ban-do` · `/phan-anh` · `/cuc/tai-san` |
| GAP-LAY-INNER-DEEP | Dev | Inner = placeholder only |
| UNCLEAR-DOMAIN-MAP-LAYOUT | SA | Thêm DOMAIN-MAP row `web-rmms-layout` · chrome Auth · cite peers |
| UNCLEAR-CATALOG-PATH | Design | Follow tờ JPG + CTX (example screens.md có thể không resolve disk) |

## 10. Handoff → Design

| Field | Value |
|-------|-------|
| next | `/agent-design` |
| controlHint | `specs/_data-analy/features/web-rmms-layout-control-hint.md` |
| real-data | `specs/_data-analy/features/web-rmms-layout-real-data.md` |
| Screens | LAY-00…LAY-RPT (ids trên) |
| Pattern | Full page phone · **không** Modal/Slideout Kind B |
| grid_standard | **N/A** (hub/nav) — prototype phone zones + reviewUrl |
| report_standard | N/A |
| packKind confirm | `list` · layout hub · activity_hub=`six` |
| peerStdUrl gợi ý | `/ban-do` (Gis) · `/phan-anh` (FieldReflect) · shell/home peers |
| sheets | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` |
| reviewUrl | Design ghi sau prototype |
| autoApprove | ON → `design_confirm` khi DoR Design PASS |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở PO |

**Cấm PO:** implement · re-scan demo · e2e / `yarn start:std` / build.

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po |
| skillVersion | 2026.09.05.03 |
| schemaVersion | 1 |
| workflowVersion | 2026.09.19.02 |
| rulesVersion | 2026.11.14.2 |
| generatedAt | 2026-11-13T20:40:00.000Z |
| versionGate | ok |
| contentHash | sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009 |
| priorAnaly | confirmed · task_788ad4d7 |
