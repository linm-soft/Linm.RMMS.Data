# Data-analy — controlHint — web-rmms-layout

| Field | Value |
|-------|-------|
| feature | `web-rmms-layout` |
| title | Tờ home-support và layout-10-11 — tìm view đang có rồi khớp tờ |
| packKind | `list` |
| changeScope | `edit_page` |
| mode | `feature_context` |
| status | `done` |
| skillId | `agent-data-analy` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009` |
| analyzedAt | `2026-11-13T20:13:29.239Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/features/web-rmms-layout-real-data.md` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · chrome Auth + cite Gis/Incident/Asset/Notification · **cấm ERP.*** |
| bffRepo | `D:/AI-QLBD/Linm.RMMS.Mobile.Bff` · `:5202` |
| uiRepo | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdUrl | `http://localhost:9301/web-rmms-layout` |
| mfeStdRoute | `/web-rmms-layout` |
| taskId | `task_788ad4d7` |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile hub / nav · **không** ERP Modal/Slideout Kind B · **không** form master |
| activity_hub | `six` |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map + reviewUrl. SA **chốt** DOMAIN-MAP row.  
> Nhãn UI: `useFormOptions()` / LOOKUP_STATIC copy key — **cấm** hardcode nhãn mới trên JSX.  
> **Cấm** nhét phone layout vào MFE desktop · **cấm** iOS/Android · **cấm** thay `/trang-chu` · **cấm** dựng `phan-quyen.jpg` / `time-line.jpg` thành màn · **cấm** dán JPEG tờ làm nền.

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-layout.md` | new · this run · `c25ff2f8…` |
| Sheet home-support | `docs/img/layout/home-support.jpg` | M1 · M2 · M2-works · M4 |
| Sheet layout-10-11 | `docs/img/layout/layout-10-11.jpg` | child hubs |
| Catalog cite | `…/rmms-implement-new-layout-feature/example/home-support-screens.md` · `layout-10-11-screens.md` | path cite · không browse full catalog |
| MFE | `WebRmmsCucPublic` · `WebRmmsCuc` · `WebRmmsActivity` | existing routes only |
| DOMAIN-MAP | Auth · Notification · Gis · Incident · Asset cite | **GAP** slug `web-rmms-layout` |
| BFF | Mobile.Bff `:5202` · `mobile-bff/api/v1` | **cấm** Web BFF base |

## Screens / zones (ids)

| id | route | surface |
|----|-------|---------|
| LAY-00 | phone | frame ≤430 |
| LAY-M1 | `/cuc` | 3 cửa · SkyLayout · RMMS mark |
| LAY-M2 | `/cuc/thong-tin` | 3 hàng info · works→`/cuc/tai-san` · map→`/ban-do` |
| LAY-HUB | `/cuc/dbvn` · `/hoat-dong` | **6** hàng + dòng phụ home-support · **không** hàng tài sản |
| LAY-ASSET | `/cuc/tai-san` · `/hoat-dong/tai-san` | 6 ô + tra cứu |
| LAY-MAP | `/ban-do` | peer Gis |
| LAY-M4 | `/cuc/duong-day-nong` | hotline card |
| LAY-MAIL | `/phan-anh` | peer FieldReflect CTA |
| LAY-PLAN | `…/ke-hoach` | Thông tin chung placeholder · 4 khu · 3 việc (no «Kế hoạch» prefix) |
| LAY-PAT | `…/tuan` | Tuần đường · Tuần kiểm |
| LAY-NT | `…/nghiem-thu` | Nghiệm thu · Thanh toán |
| LAY-STORM | `…/thien-tai` | 4 hàng + sub |
| LAY-ATGT | `…/atgt` | 2 hàng + sub |
| LAY-RPT | `…/bao-cao` | 6 ô · **không** dòng phụ |

**Out:** `/trang-chu` replace · phan-quyen / time-line screens · sub «Sổ nhật ký đã có» / «Mở đợt để vào sổ» · invent product routes.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| phoneFrame | LAY-00 | Layout | `max-width: 430px` |
| doorInfo | LAY-M1 | Button/Nav | copy `info` · → `/cuc/thong-tin` (login gate) |
| doorWork | LAY-M1 | Button/Nav | copy `work` + sub lock · → `/cuc/dbvn` / login |
| doorHot | LAY-M1 | Button/Nav | copy `hot` · → `/cuc/duong-day-nong` |
| infoNet | LAY-M2 | Row/Placeholder | chưa có màn |
| infoWorks | LAY-M2 | Button/Nav | menu tờ → `/cuc/tai-san` |
| infoMap | LAY-M2 | Button/Nav | menu tờ → `/ban-do` |
| hubPlan…Report | LAY-HUB | Button/Nav | 6 rows + sub · **cấm** row asset trên hub |
| assetTiles | LAY-ASSET | TileGrid/Placeholder | 6 ô · **cấm** mở `/tai-san/danh-sach` |
| assetSearch | LAY-ASSET | Placeholder | đúng nhãn · **cấm** deep nav |
| hotPhone | LAY-M4 | Link tel | `tel:1900545570` · copy |
| hotAddress | LAY-M4 | Static | copy address key |
| hotMail | LAY-M4 | Button/Nav | menu tờ → `/phan-anh` |
| planZones | LAY-PLAN | Accordion/Placeholder | khu 1–4 · 3 việc · inner = placeholder |
| patrolCards | LAY-PAT | ShotList/Placeholder | 2 cards + sub · **cấm** `/tuan-duong` `/tuan-kiem` |
| acceptRows | LAY-NT | RowList/Placeholder | 2 + sub · **cấm** `/nghiem-thu` deep |
| stormRows | LAY-STORM | RowList/Placeholder | 4 + sub · inner placeholder |
| safetyRows | LAY-ATGT | RowList/Placeholder | 2 + sub · inner placeholder |
| reportTiles | LAY-RPT | TileGrid/Placeholder | 6 · no sub · **cấm** `/nhat-ky` |
| headerPhoto | * | Image | file riêng `media/*` · **cấm** JPEG tờ nền |
| iconKey | * | Icon | 1 silhouette / 1 key · tone đúng ô |

## Filter / grid (desktop HARD)

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone hub/nav · **không** Kind B desktop grid |
| Hub lists | icon rows / tiles · **cấm** ERP list filter bar |

## GPS

| Màn | Rule |
|-----|------|
| LAY-* hub/public | **không** bắt GPS |
| `/ban-do` · `/phan-anh` deep | peer · `navigator.geolocation` · deny → disable CTA cần tọa độ · **cấm** fake |

## UNCLEAR / GAP

| id | Issue | Action |
|----|-------|--------|
| GAP-LAY-HUB-7 | `ActivityHomePage` đang **7** hàng (+ tài sản) vs home-support **6** | Dev: bỏ hàng tài sản trên `/hoat-dong` hub · giữ `/…/tai-san` |
| GAP-LAY-MENU-WIRE | Info map / Hotline mail / Info works = menu tờ | Dev: wire `/ban-do` · `/phan-anh` · `/cuc/tai-san` |
| GAP-LAY-INNER-DEEP | Inner ô có thể deep-link peers | Dev: **placeholder only** · cấm `/tai-san/danh-sach` `/tuan-duong` `/tuan-kiem` `/nghiem-thu` `/nhat-ky` (và `/ban-do`/`/phan-anh` từ ô **trong** child) |
| UNCLEAR-DOMAIN-MAP-LAYOUT | DOMAIN-MAP chưa row `web-rmms-layout` | SA thêm row · chrome Auth · cite peers |
| UNCLEAR-CATALOG-PATH | example screens.md không resolve trên disk session | PO/Design follow tờ JPG + CTX |

## Handoff

| Role | Dùng |
|------|------|
| PO | edit_page · hub=6 · route map · DoD khớp tờ · cấm trang-chu / phan-quyen / time-line |
| Design | Phone 430 · zones LAY-* · prototype+reviewUrl · header photo files |
| SA | DOMAIN-MAP row · Mobile.Bff only · **cấm** invent Layout CRUD |
| TL/Dev | Hub=6 · menu tờ wire catalog · **inner = placeholder** · cấm deep list routes |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009` · `rulesVersion=2026.09.25.2` · `analyzedAt=2026-11-13T20:13:29.239Z`
