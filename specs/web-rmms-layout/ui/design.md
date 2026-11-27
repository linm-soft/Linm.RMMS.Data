# Design — web-rmms-layout

| Field | Value |
|-------|-------|
| feature | `web-rmms-layout` |
| title | Tờ home-support + layout-10-11 — khớp route/view Mobile MFE đang có |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_d043fd48`) |
| changeScope | `edit_page` · **cấm** `new_page` · **cấm** invent product route |
| packKind | **`list`** · phone hub/nav · **≠** Kind B desktop |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **Full page** hub/nav · **N/A** ERP Modal/Slideout Kind B · **không** master form |
| DES-GRID / LinErpListFilterBar | **N/A** — phone hub/nav · **cấm** clone Kind B |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| real_view_parity | **v1** |
| peerStdUrl | `http://localhost:9301/web-rmms-layout` · peers `/ban-do` · `/phan-anh` |
| mfeStdUrl | `http://localhost:9301/web-rmms-layout` |
| mfeStdRoute | `/web-rmms-layout` (alias review) · product = existing `/cuc*` · `/hoat-dong*` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · chrome Auth · cite Gis/Incident/Asset/Notification · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-layout-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-layout-real-data.md` · §A+§B PASS |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009` |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T03:40:00.000Z` |
| taskId | `task_d043fd48` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.27.1` |
| versionGate | `ok` |
| contentHash | `sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009` |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent Layout CRUD · invent product slug `/web-rmms-layout` làm route ship · thay `/trang-chu` · phan-quyen/time-line màn · Kind B DES-GRID · `LinErpListFilterBar` · JPEG tờ làm nền · hardcode VN labels (wire `useFormOptions`) · native `alert`/`confirm` · fake GPS · deep từ ô trong child · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-layout.md` | feature CTX |
| SHEET-01 | `docs/img/layout/home-support.jpg` | M1 · M2 · hub · M4 visual |
| SHEET-02 | `docs/img/layout/layout-10-11.jpg` | child hubs visual |
| DEM | — | **N/A** · hash skip · **cấm** re-scan |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-layout-{control-hint,real-data}.md` | inventory + §B |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · hub=six |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title key) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub | Icon rows / tiles · **activity_hub=six** · **cấm** hàng tài sản trên hub |
| Menu tờ | Info works→`/cuc/tai-san` · map→`/ban-do` · Hotline mail→`/phan-anh` |
| Inner child | **Placeholder only** (đúng nhãn/sub) · **cấm** deep list/map/reflect |
| Leave | **N/A** dirty form · errors = `useAlert`/Modal · **cấm** native |
| GPS | Hub **không** · peer `/ban-do` · `/phan-anh` theo peer |
| Out | `/trang-chu` replace · phan-quyen/time-line · invent CRUD · JPEG tờ nền |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **LAY-00** | phone frame | Layout ≤430 | Android 1-1 · center desktop review |
| **LAY-M1** | `/cuc` | 3 cửa SkyLayout | doorInfo→`/cuc/thong-tin` · doorWork→`/cuc/dbvn`(+login) · doorHot→`/cuc/duong-day-nong` |
| **LAY-M2** | `/cuc/thong-tin` | 3 hàng info | infoNet placeholder · infoWorks→`/cuc/tai-san` · infoMap→`/ban-do` |
| **LAY-HUB** | `/cuc/dbvn` · `/hoat-dong` | **6** hàng + sub | plan…report · **REMOVE** asset row trên hub (**GAP-LAY-HUB-7**) |
| **LAY-SUP** | cùng hub | Thẻ Giám sát, nội dung 2 thẻ | Nền thẻ `rgba(255,255,255,0.72)` · header trong · content `#f7fafc` |
| **LAY-ASSET** | `/cuc/tai-san` · `/hoat-dong/tai-san` | 6 ô + tra cứu | tiles/search **placeholder** · **cấm** `/tai-san/danh-sach` |
| **LAY-MAP** | `/ban-do` | peer Gis | cite only · menu tờ từ LAY-M2 |
| **LAY-M4** | `/cuc/duong-day-nong` | hotline card | tel · address · mail→`/phan-anh` |
| **LAY-MAIL** | `/phan-anh` | peer FieldReflect | cite only · menu tờ từ LAY-M4 |
| **LAY-PLAN** | `…/ke-hoach` | 4 khu + 3 việc | accordion · inner placeholder |
| **LAY-PAT** | `…/tuan` | 2 cards + sub | **cấm** `/tuan-duong` `/tuan-kiem` |
| **LAY-NT** | `…/nghiem-thu` | 2 rows + sub | **cấm** deep `/nghiem-thu` |
| **LAY-STORM** | `…/thien-tai` | 4 rows + sub | inner placeholder |
| **LAY-ATGT** | `…/atgt` | 2 rows + sub | inner placeholder |
| **LAY-RPT** | `…/bao-cao` | 6 tiles · no sub | **cấm** `/nhat-ky` |
| **BANNER** | overlay | Banner/Modal | auth/error · **cấm** `window.alert` |
| **auth.gate** | `/dang-nhap?next=…` | Button | next=`/cuc/dbvn` |

### IA

```
LAY-M1 (/cuc)
  → info → LAY-M2 (/cuc/thong-tin)
      → works → LAY-ASSET (/cuc/tai-san) · tiles placeholder
      → map → LAY-MAP peer /ban-do
      → net → placeholder (chưa có màn)
  → work → auth.gate? → LAY-HUB (/cuc/dbvn | /hoat-dong) = 6 rows
      → kế hoạch → LAY-PLAN · inner placeholder
      → tuần → LAY-PAT · cấm deep tuan-duong/tuan-kiem
      → nghiệm thu → LAY-NT · cấm deep
      → thiên tai → LAY-STORM
      → ATGT → LAY-ATGT
      → báo cáo → LAY-RPT · cấm /nhat-ky
      → (asset row REMOVED trên hub) · asset chỉ /…/tai-san
  → hot → LAY-M4 (/cuc/duong-day-nong)
      → mail → LAY-MAIL peer /phan-anh
      → phone tel:1900545570
std alias /web-rmms-layout → deep-link product /cuc (review)
```

## 3. Control inventory (A–D) · cite controlHint

> Phone hub — **không** DES-GRID A–D Kind B. Zones dưới = content inventory.

### A — LAY-M1 / LAY-M2 / LAY-M4 (menu tờ)

| id | controlHint | note |
|----|-------------|------|
| doorInfo / doorWork / doorHot | Button/Nav | LOOKUP_STATIC · routes `/cuc/*` |
| infoNet | Row/Placeholder | chưa có màn |
| infoWorks | Button/Nav | → `/cuc/tai-san` |
| infoMap | Button/Nav | → `/ban-do` |
| hotPhone | Link tel | `tel:1900545570` |
| hotAddress | Static | LOOKUP key |
| hotMail | Button/Nav | → `/phan-anh` |

### B — LAY-HUB

| id | controlHint | note |
|----|-------------|------|
| hubPlan…Report | Button/Nav | **6** rows + sub · **cấm** asset row |
| headerPhoto | Image | `media/*` file · **cấm** JPEG tờ nền |
| iconKey | Icon | 1 silhouette / key · tone đúng ô |

### C — LAY-ASSET + children

| id | controlHint | note |
|----|-------------|------|
| assetTiles | TileGrid/Placeholder | 6 ô · **cấm** `/tai-san/danh-sach` |
| assetSearch | Placeholder | đúng nhãn · **cấm** deep |
| planZones | Accordion/Placeholder | khu 1–4 · 3 việc |
| patrolCards | ShotList/Placeholder | **cấm** `/tuan-duong` `/tuan-kiem` |
| acceptRows | RowList/Placeholder | **cấm** deep `/nghiem-thu` |
| stormRows / safetyRows | RowList/Placeholder | inner placeholder |
| reportTiles | TileGrid/Placeholder | 6 · no sub · **cấm** `/nhat-ky` |

### D — Auth / chrome

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Button | `/dang-nhap?next=/cuc/dbvn` |
| profile.chip | Nav opt | optional `GET auth/profile` · cite role-gate |
| BANNER | Modal | `useAlert` · **cấm** native |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions()` / LOOKUP_STATIC cuc-public · activity · cuc | **cấm** hardcode VN mới |
| Auth | session · login CTA | Mobile.Bff |
| profile | optional `GET auth/profile` | cite |
| Peers | Gis `/ban-do` · Reflect `/phan-anh` · Asset cite | **không** invent LayoutController |
| Mock | **FAIL if present** | hash skip · demo N/A |

## 5. Open → next (SA/Dev)

| id | Owner |
|----|-------|
| GAP-LAY-HUB-7 | Dev — bỏ asset row trên `/hoat-dong` hub |
| GAP-LAY-MENU-WIRE | Dev — wire `/ban-do` · `/phan-anh` · `/cuc/tai-san` |
| GAP-LAY-INNER-DEEP | Dev — inner = placeholder only |
| UNCLEAR-DOMAIN-MAP-LAYOUT | SA — DOMAIN-MAP row `web-rmms-layout` |
| UNCLEAR-CATALOG-PATH | keep · tờ JPG + CTX |

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| List zones | **N/A** DES-GRID — phone LAY-* hub/nav |
| Form zones | **N/A** master form |
| SSOT | `design-prototype-review.md` · phone hub · controlHint |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-layout/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-layout` · `/ban-do` · `/phan-anh` |
| **real_view_parity** | `v1` |

### Wire (phone hub)

```
[LAY-00] phone ≤430
[LAY-M1] 3 cửa · [LAY-M2] info rows · [LAY-HUB] 6 rows (no asset)
[LAY-ASSET] 6 tiles+search placeholder · [LAY-M4] tel/address/mail
[LAY-PLAN…RPT] child chrome · inner = placeholder
[auth.gate] login CTA · BANNER Modal
```

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:c25ff2f81308a9e0f894d39c6de418c2cbad017d70c74e226bff271445f69009` · `rulesVersion=2026.09.27.1` · `updatedAt=2026-11-14T03:40:00.000Z` · `design_confirm=approve` · `taskId=task_d043fd48`
