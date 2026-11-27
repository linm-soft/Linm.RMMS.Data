# Design — web-rmms-ph-patrol-road

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-patrol-road` |
| title | Tuần đường |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_aca36150`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone List(+Detail RO) · **≠** Kind B desktop |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **List(+Detail RO)** · **không** ERP Modal/Slideout Kind B · **không** write P1 · master = no demo |
| DES-GRID / LinErpListFilterBar | **N/A** — phone list · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone list · Kind B **N/A** · Leave **N/A** dirty · cite PO AC-G01..G12 |
| real_view_parity | **v1** |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-patrol-road` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-road` |
| mfeStdRoute | `/web-rmms-ph-patrol-road` (**alias** → product list) |
| productRoute | list `/cuc/tuan/tuan-duong` · detail `/cuc/tuan/tuan-duong/:id` |
| twinHub | `/hoat-dong/tuan` · twin list `/hoat-dong/tuan/tuan-duong` nếu hàng có |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Patrol `patrol/sessions` · cite Auth · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-patrol-road-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-patrol-road-real-data.md` · §A+§B PASS · Live GET |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T08:45:00.000Z` |
| taskId | `task_aca36150` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb` |
| sourceFormReady | **yes** (Live `patrol/sessions` cite §B · RO only) |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PhPatrolRoad* controller/DTO · POST/PUT/DELETE P1 · giữ `placeholder` / «Chưa có màn hình.» trên hàng `patrolRoad` đã wire · đụng sibling `patrolInspect` · mock/demo SSOT list · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS bắt · implement map · bare old routes từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-patrol-road.md` | feature CTX · hash `a52052e5…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-patrol-road-{control-hint,real-data}.md` | inventory + §B Live |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · Live list+search · AC-G01..G12 |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | `web-rmms-ph-asset-search` · patrolSessionsEndpoint | List+Detail RO shape cite |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title LOOKUP `patrolRoad`) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `PatrolActivityPage` `/cuc/tuan` (+ twin) · hàng `road` · **giữ** `patrolRoad`+`patrolRoadSub` · **bỏ** `placeholder` / pending · **Nav** → list |
| List | Live GET sessions · filter `patrolType=Tuần đường` · search · pager · empty/error toast |
| Detail | PatrolSessionDto RO · back → list |
| Leave | **N/A** dirty (no write) · **cấm** native alert |
| GPS / Map | **không** · peer map/check-in **cite only** |
| Out | `patrolInspect` · invent PhPatrolRoad* · write · Kind B · bare `/tuan-duong` từ hub |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/tuan` | `PatrolActivityPage` · hàng `road` | **bỏ** pending · Nav → `/cuc/tuan/tuan-duong` |
| **PH-TWIN** | `/hoat-dong/tuan` | cùng hub | cùng key · Nav twin list nếu hàng có |
| **PH-01** | `/cuc/tuan/tuan-duong` top | back + title | back → hub · title = LOOKUP `patrolRoad` |
| **PH-02** | search | Text/Search | query `search` reload GET |
| **PH-03** | list | ListRow + Pager | code · route/routeName · status · plannedDate · userDisplayName · `patrolType=Tuần đường` |
| **PH-04** | empty/error | Empty + retry | toast retry · **cấm** alert |
| **PH-05** | row tap | Button/Nav | → `/cuc/tuan/tuan-duong/:id` |
| **PH-10** | `/cuc/tuan/tuan-duong/:id` | Detail RO | back → list · PatrolSessionDto RO |
| **PH-STD** | `/web-rmms-ph-patrol-road` | alias | **→ product list** (GAP-PH-ROUTE-ALIAS chốt) |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | `next=/cuc/tuan/tuan-duong` |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/tuan) road [LOOKUP patrolRoad+patrolRoadSub · drop placeholder] → /cuc/tuan/tuan-duong
PH-TWIN (/hoat-dong/tuan) cùng nút → /hoat-dong/tuan/tuan-duong nếu hàng có
PH-01 back → hub · title patrolRoad
PH-02 search → GET patrol/sessions?search&patrolType=Tuần đường
PH-03 rows code/route/status/plannedDate/user + pager
PH-04 empty / error toast+retry
PH-05 row → /cuc/tuan/tuan-duong/:id
PH-10 detail RO · back list
PH-STD alias /web-rmms-ph-patrol-road → mount/redirect product list
PH-AUTH: /dang-nhap?next=/cuc/tuan/tuan-duong
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
sibling patrolInspect — Out (1 nút / task)
NOTE-OLD-ROUTE: bare /tuan-duong from hub Out
```

### ROUTE-ALIAS (RESOLVED)

| | |
|--|--|
| Canonical product | `/cuc/tuan/tuan-duong` (+ `/:id`) |
| Std alias | `/web-rmms-ph-patrol-road` → **same list page** (redirect or parallel mount) |
| Twin | `/hoat-dong/tuan/tuan-duong` nếu hub twin có hàng |
| Dev | mount list(+detail) · wire hub Nav · **cấm** để alias = hub-focus stub only · **cấm** bare `/tuan-duong` từ hub |

## 3. Control inventory (A–D) · cite controlHint

> Phone list — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.patrolRoad | Button/Nav | LOOKUP `patrolRoad`/`patrolRoadSub` · → `/cuc/tuan/tuan-duong` · **bỏ** placeholder trên hàng đã wire |
| hub.twin | Button/Nav | cùng keys · → twin list nếu hàng có |
| hub.siblings | — | `patrolInspect` · **Out** · không đụng |

### B — List (PH-01…05)

| id | controlHint | note |
|----|-------------|------|
| navBack | Button/Nav | → `/cuc/tuan` |
| pageTitle | Text RO | copy LOOKUP `patrolRoad` |
| search | Text/Search | Live `search` query |
| list.patrolType | Query | `patrolType=Tuần đường` (AllowedPatrolTypes) |
| listRow | ListRow | code · route/routeName · status · plannedDate · userDisplayName |
| pager | Pager | `page`/`pageSize` |
| emptyState | Empty | LOOKUP / feature catalog |
| errorRetry | Button | reload GET · toast · **cấm** alert |
| rowTap | Button/Nav | → `/:id` |

### C — Detail (PH-10)

| id | controlHint | note |
|----|-------------|------|
| detail.* | Text RO | PatrolSessionDto RO fields |
| detailBack | Button/Nav | → list |
| map/gps | — | **không** · peer cite only |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=/cuc/tuan/tuan-duong` |
| public.keep | — | `/cuc` + hotline · **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `patrolRoad` · `patrolRoadSub` · **cấm** hardcode VN mới |
| hub.patrolRoad | Nav product list | **remove** placeholder / pending line · **giữ** sub LOOKUP |
| list.search / rows / pager | `GET mobile-bff/api/v1/patrol/sessions?patrolType=Tuần đường&search&page&pageSize` | Live · **cấm** mock SSOT |
| detail.* | `GET …/patrol/sessions/{id}` | RO only |
| auth | session · login `next=` | Mobile.Bff |
| Write | — | **OUT** P1 |
| Map / GPS | — | **OUT** · peer cite only |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-TWIN · PH-01…05 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-road/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-patrol-road` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub wire | Twin hub | List loaded | Empty | Error toast | Search | Detail RO | Auth gate | Public keep
PH-HUB: tile road focus · patrolRoad+Sub · drop placeholder · tap → list
PH-TWIN: cùng nút · twin list note
PH-01…05: search · rows · pager · empty/error toast · patrolType=Tuần đường
PH-10: PatrolSessionDto RO
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent PhPatrolRoad* · Kind B · write · alert · peer inspect wire · bare old routes
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| List/search | `GET mobile-bff/api/v1/patrol/sessions?patrolType=Tuần đường&search&page&pageSize` |
| Detail | `GET mobile-bff/api/v1/patrol/sessions/{id}` |
| Hub Nav | client route `/cuc/tuan/tuan-duong` (+ twin) |
| Auth | `/dang-nhap?next=/cuc/tuan/tuan-duong` |
| Map/GPS | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent PhPatrolRoad*.  
Empty → PH-04 · error/503 → toast in-app · **cấm** `window.alert`.

## 7. DES checklist

| ID | Result |
|----|--------|
| DES-A zones PH-* | **PASS** |
| DES-B control = controlHint | **PASS** |
| DES-C prototype + reviewUrl | **PASS** |
| DES-D Leave dirty | **N/A** (no write) |
| DES-GRID / filter-bar / DES-RPT | **N/A** phone list |
| real_view_parity | **v1** |
| ROUTE-ALIAS chốt | **PASS** (alias → product list) |
| 1 nút · drop placeholder · giữ Sub · Live RO | **PASS** |
| AC-G01..G12 surface | **PASS** (cite PO) |

## 8. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug `web-rmms-ph-patrol-road` · Patrol `sessions` · Mobile MFE · **cấm** invent controller | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std alias → product `/cuc/tuan/tuan-duong` (+ `/:id`) | Dev mount |
| NOTE-PEER-INSPECT | Out · **cấm** wire `patrolInspect` | CLOSED Design |
| NOTE-OLD-ROUTE | bare `/tuan-duong` từ hub Out · product = `/cuc/tuan/tuan-duong` | CLOSED Design |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |

## 9. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| handoff | SA · zone ids · control-map · Live bind · real_view_parity v1 · **cấm** paste HTML |

## Giờ ca (2026-11-27)

Mở ca có khối «Chọn ca» (prototype Mở ca B) · thẻ hub đỏ «Quá giờ» + 2 nút Kết ca / Giữ ca mở, cam «Tăng ca» · Chi tiết ca: ô «Giờ ca · mở», lưới «Kết thúc ca / Tự kết thúc / Tăng ca», dải cảnh báo chân màn · Nhân sự quản lý: hàng tổng + nhãn. SSOT `docs/plan/patrol-shift-hours/ux-design.md`.

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:a52052e5d673e36782ee6fc90916e7f6e73068d4adfe81c8afbe30d70a833fcb` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T08:45:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=yes`
