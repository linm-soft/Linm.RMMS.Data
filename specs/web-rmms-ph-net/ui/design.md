# Design — web-rmms-ph-net

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-net` |
| title | Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_4c788d83`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone List(+Detail RO) · **≠** Kind B desktop |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **List(+Detail RO)** · **N/A** ERP Modal/Slideout Kind B · **không** master write |
| DES-GRID / LinErpListFilterBar | **N/A** — phone list · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| real_view_parity | **v1** |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-net` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-net` |
| mfeStdRoute | `/web-rmms-ph-net` (alias review) · product = `/cuc/mang-luoi` |
| productRoute | `/cuc/mang-luoi` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Integration `road-route` · cite Auth · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-net-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-net-real-data.md` · §A+§B PASS |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e` |
| sheet | `docs/img/layout/home-support.jpg` (M2 row1 PH-net · visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T04:17:00.000Z` |
| taskId | `task_4c788d83` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e` |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PhNet* controller/DTO · POST/PUT/DELETE P1 · mock list SSOT · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map implement · `/hoat-dong` invent PH-net row · wire nút placeholder khác · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-net.md` | feature CTX · hash `c4ac2d74…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` | M2 hàng 1 PH-net · visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-net-{control-hint,real-data}.md` | inventory + §B |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · Live RO |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title key) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | InfoHub `/cuc/thong-tin` · hàng `infoNet` · LOOKUP `net`+`netSub` · **bỏ** `wait` · Nav → `/cuc/mang-luoi` |
| List | Single search box · ListRow Code/Name + meta RouteKind/RoadClass · pager · **cấm** ERP filter bar |
| Detail | RO full DTO fields · back → list · **không** edit |
| Leave | **N/A** dirty (RO) · errors = toast/`useAlert` · **cấm** native alert |
| GPS / Map | **không** · peer `/ban-do` cite only |
| Out | `/hoat-dong` PH-net · write CRUD · invent PhNet* · placeholders khác |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/thong-tin` | hub row `infoNet` | copy `net`+`netSub` · **bỏ** `wait` · → `/cuc/mang-luoi` |
| **PH-01** | `/cuc/mang-luoi` top | topbar | back → `/cuc/thong-tin` · title = LOOKUP `net` |
| **PH-02** | list search | Text/Search | query `search` · reload GET |
| **PH-03** | list body | ListRow + pager | Code · Name · RouteKind · RoadClass · `page`/`pageSize` |
| **PH-04** | empty/error | Empty + Button | empty copy LOOKUP · toast retry · **cấm** alert |
| **PH-05** | row tap | Button/Nav | → `/cuc/mang-luoi/:id` |
| **PH-10** | `/cuc/mang-luoi/:id` | Detail RO | Text RO DTO · back → list |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | `next=/cuc/mang-luoi` · hub giữ `infoLogin` |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/thong-tin) infoNet [net/netSub · no wait]
  → auth? PH-AUTH (/dang-nhap?next=/cuc/mang-luoi)
  → PH-01/02/03 (/cuc/mang-luoi) Live search/list RO
      → empty/error PH-04 toast retry
      → row tap PH-05 → PH-10 (/cuc/mang-luoi/:id) Detail RO
PH-PUBLIC (/cuc · /cuc/duong-day-nong) giữ mở
/hoat-dong — no PH-net row (NOTE-HOAT-DONG no-op)
std alias /web-rmms-ph-net → product /cuc/mang-luoi (GAP-PH-ROUTE-ALIAS Design chốt)
```

## 3. Control inventory (A–D) · cite controlHint

> Phone list — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB)

| id | controlHint | note |
|----|-------------|------|
| hubNet | Button/Nav | LOOKUP `net`/`netSub` · → `/cuc/mang-luoi` · **cấm** giữ `wait` |
| hub.wait | — | **remove** on wired row |

### B — List (PH-01…PH-05)

| id | controlHint | note |
|----|-------------|------|
| navBack | Button/Nav | → `/cuc/thong-tin` |
| pageTitle | Text RO | copy `net` |
| search | Text/Search | server `search` · single box |
| listRow | ListRow | Code · Name · RouteKind · RoadClass |
| pager | Pager | `page`/`pageSize` |
| emptyState | Empty | LOOKUP / feature catalog key |
| errorRetry | Button | reload GET · toast · **cấm** alert |
| rowTap | Button/Nav | → `/:id` |

### C — Detail (PH-10)

| id | controlHint | note |
|----|-------------|------|
| detail.* | Text RO | Code/Name/RouteKind/RoadClass (+ DTO RO) |
| detail.back | Button/Nav | → list |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=/cuc/mang-luoi` |
| public.keep | — | `/cuc` + hotline **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC | **cấm** hardcode VN mới |
| hub.net | route `/cuc/mang-luoi` | bỏ wait |
| list.search / rows | `GET mobile-bff/api/v1/integration/road-routes/search` | Live · **cấm** mock SSOT |
| list (+ opt) | `GET …/road-routes` | cite BFF |
| detail.* | `GET …/road-routes/{id}` | RO only |
| auth | session · login `next=` | Mobile.Bff |
| Map | peer `/ban-do` cite | **không** implement |
| Write | — | **OUT** P1 · **cấm** invent PhNet* |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-net/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-net` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
PH-HUB: net/netSub row · no wait chip · tap → list
PH-01/02/03: topbar back · search · ListRow Code/Name + Kind/Class · pager
PH-04: empty + retry toast (no alert)
PH-05/10: row → detail RO · back list
PH-AUTH: banner login next=/cuc/mang-luoi
PH-PUBLIC: note keep /cuc + hotline
alias note: /web-rmms-ph-net → /cuc/mang-luoi
```

## 6. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-ROUTE-ALIAS | std alias `/web-rmms-ph-net` → product `/cuc/mang-luoi` (deep-link / mount song song OK) | Dev mount |
| GAP-PH-DOMAIN-MAP | cite Integration `road-route` · **cấm** invent controller | SA row |
| NOTE-HOAT-DONG | no-op · **cấm** thêm nút | CLOSED |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |

## 7. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| handoff | SA · zone ids · control-map · real_view_parity v1 · **cấm** paste HTML |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e` · `rulesVersion=2026.09.25.2` · `updatedAt=2026-11-14T04:17:00.000Z` · `changeScope=edit_page` · `design_confirm=approve`
