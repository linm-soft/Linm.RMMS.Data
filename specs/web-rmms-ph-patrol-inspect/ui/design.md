# Design — web-rmms-ph-patrol-inspect

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-patrol-inspect` |
| title | Tuần kiểm |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_0337c11c`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone List(+Detail RO) · **≠** Kind B desktop |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **List(+Detail RO)** · **không** ERP Modal/Slideout Kind B · **không** write P1 · master = no demo |
| DES-GRID / LinErpListFilterBar | **N/A** — phone list · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone list · Kind B **N/A** · Leave **N/A** dirty · cite PO AC-G01..G14 |
| real_view_parity | **v1** |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-patrol-inspect` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-patrol-inspect` |
| mfeStdRoute | `/web-rmms-ph-patrol-inspect` (**alias** → product list) |
| productRoute | list `/cuc/tuan/tuan-kiem` · detail `/cuc/tuan/tuan-kiem/:id` |
| twinHub | `/hoat-dong/tuan` · twin list `/hoat-dong/tuan/tuan-kiem` nếu hàng có |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Patrol `patrol/findings` · `patrol/sessions/{id}/reviewed-journal-lines` · cite sessions picker · cite Auth · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-patrol-inspect-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-patrol-inspect-real-data.md` · §A+§B PASS · Live GET |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T09:35:00.000Z` |
| taskId | `task_0337c11c` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a` |
| sourceFormReady | **yes** (Live findings + journal + sessions picker cite §B · RO only) |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PhPatrolInspect* controller/DTO · POST/PUT/DELETE P1 · findings **không** `sessionId` · giữ `placeholder` / «Chưa có màn hình.» trên hàng `inspect` đã wire · đụng sibling `patrolRoad` · mock/demo SSOT list · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS bắt · implement map · bare old routes từ hub · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-patrol-inspect.md` | feature CTX · hash `0caee8fe…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-patrol-inspect-{control-hint,real-data}.md` | inventory + §B Live |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · picker→findings+journal · AC-G01..G14 |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |
| peer | `web-rmms-ph-patrol-road` · `patrolFindingsEndpoint` · cam-finding | List+Detail RO + session gate cite |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title LOOKUP `patrolInspect`) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | `PatrolActivityPage` `/cuc/tuan` (+ twin) · hàng `inspect` · **giữ** `patrolInspect`+`patrolInspectSub` · **bỏ** `placeholder` / pending · **Nav** → list |
| Session gate | Picker `GET sessions?patrolType=Tuần kiểm` → `sessionId` **required** trước findings (**GAP-PH-SESSION-ID chốt**) |
| List | Live GET findings?sessionId= · optional search/status/route/findingKind · pager · empty/error toast |
| Journal | `GET …/sessions/{id}/reviewed-journal-lines` RO cùng đợt (PH-06) |
| Detail | PatrolFindingDto RO · back → list (giữ sessionId) |
| Leave | **N/A** dirty (no write) · **cấm** native alert |
| GPS / Map | **không** · peer map/finding write **cite only** |
| Out | `patrolRoad` · invent PhPatrolInspect* · write · Kind B · bare `/tuan-kiem` từ hub · findings-without-session |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/tuan` | `PatrolActivityPage` · hàng `inspect` | **bỏ** pending · Nav → `/cuc/tuan/tuan-kiem` |
| **PH-TWIN** | `/hoat-dong/tuan` | cùng hub | cùng key · Nav twin list nếu hàng có |
| **PH-01** | `/cuc/tuan/tuan-kiem` top | back + title | back → hub · title = LOOKUP `patrolInspect` |
| **PH-02** | session picker + search | Select/List + Text/Search | sessions `patrolType=Tuần kiểm` → `sessionId` · optional filter |
| **PH-03** | list | ListRow + Pager | findings RO · code/kind/status/km/hangMuc/dueAt · **require** sessionId |
| **PH-04** | empty/error | Empty + retry | no session → prompt picker · empty catalog · toast retry · **cấm** alert |
| **PH-05** | row tap | Button/Nav | → `/cuc/tuan/tuan-kiem/:id` |
| **PH-06** | sổ lines | ListRow RO | reviewed-journal-lines cùng `sessionId` |
| **PH-10** | `/cuc/tuan/tuan-kiem/:id` | Detail RO | back → list · PatrolFindingDto RO |
| **PH-STD** | `/web-rmms-ph-patrol-inspect` | alias | **→ product list** (GAP-PH-ROUTE-ALIAS chốt) |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | `next=/cuc/tuan/tuan-kiem` |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/tuan) inspect [LOOKUP patrolInspect+patrolInspectSub · drop placeholder] → /cuc/tuan/tuan-kiem
PH-TWIN (/hoat-dong/tuan) cùng nút → /hoat-dong/tuan/tuan-kiem nếu hàng có
PH-01 back → hub · title patrolInspect
PH-02 picker sessions?patrolType=Tuần kiểm → sessionId (REQUIRED) · search optional
PH-03 rows findings code/kind/status/km/hangMuc/dueAt + pager · GET findings?sessionId=
PH-06 reviewed-journal-lines RO cùng đợt
PH-04 empty / no-session prompt / error toast+retry
PH-05 row → /cuc/tuan/tuan-kiem/:id
PH-10 detail RO · back list (giữ sessionId)
PH-STD alias /web-rmms-ph-patrol-inspect → mount/redirect product list
PH-AUTH: /dang-nhap?next=/cuc/tuan/tuan-kiem
PH-PUBLIC: /cuc · /cuc/duong-day-nong giữ mở
sibling patrolRoad — Out (1 nút / task)
NOTE-OLD-ROUTE: bare /tuan-kiem from hub Out
GAP-PH-SESSION-ID: cấm findings-without-session
```

### ROUTE-ALIAS (RESOLVED)

| | |
|--|--|
| Canonical product | `/cuc/tuan/tuan-kiem` (+ `/:id`) |
| Std alias | `/web-rmms-ph-patrol-inspect` → **same list page** (redirect or parallel mount) |
| Twin | `/hoat-dong/tuan/tuan-kiem` nếu hub twin có hàng |
| Dev | mount list(+detail) · wire hub Nav · **cấm** để alias = hub-focus stub only · **cấm** bare `/tuan-kiem` từ hub |

### SESSION-ID (RESOLVED Design)

| | |
|--|--|
| Rule | `GET findings` **require** `sessionId` |
| UX | PH-02 picker đợt `patrolType=Tuần kiểm` trước · chưa chọn → **không** gọi findings · empty/prompt PH-04 |
| After pick | GET findings?sessionId= + GET reviewed-journal-lines · giữ sessionId khi back từ detail |
| Cấm | invent findings-without-session endpoint |

## 3. Control inventory (A–D) · cite controlHint

> Phone list — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.patrolInspect | Button/Nav | LOOKUP `patrolInspect`/`patrolInspectSub` · → `/cuc/tuan/tuan-kiem` · **bỏ** placeholder trên hàng đã wire |
| hub.twin | Button/Nav | cùng keys · → twin list nếu hàng có |
| hub.siblings | — | `patrolRoad` · **Out** · không đụng |

### B — List + picker (PH-01…06)

| id | controlHint | note |
|----|-------------|------|
| navBack | Button/Nav | → `/cuc/tuan` |
| pageTitle | Text RO | copy LOOKUP `patrolInspect` |
| sessionPicker | Select/List | `GET patrol/sessions?patrolType=Tuần kiểm` · cung cấp `sessionId` |
| search | Text/Search | optional filter client / status·route·findingKind cite · **không** bỏ sessionId |
| list.sessionId | Query | **required** for findings |
| listRow | ListRow | code · findingKind · status · kmFrom/kmTo · hangMuc · dueAt (+ route) |
| pager | Pager | `page`/`pageSize` |
| journalLines | ListRow RO | reviewed-journal-lines · cùng sessionId |
| emptyState | Empty | LOOKUP / feature catalog · hoặc prompt chọn đợt |
| errorRetry | Button | reload GET · toast · **cấm** alert |
| rowTap | Button/Nav | → `/:id` |

### C — Detail (PH-10)

| id | controlHint | note |
|----|-------------|------|
| detail.* | Text RO | PatrolFindingDto RO fields |
| detailBack | Button/Nav | → list · giữ sessionId/filter |
| map/gps | — | **không** · peer cite only |
| write | — | **OUT** P1 |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=/cuc/tuan/tuan-kiem` |
| public.keep | — | `/cuc` + hotline · **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `patrolInspect` · `patrolInspectSub` · **cấm** hardcode VN mới |
| hub.patrolInspect | Nav product list | **remove** placeholder / pending line · **giữ** sub LOOKUP |
| session.picker | `GET mobile-bff/api/v1/patrol/sessions?patrolType=Tuần kiểm&search&page&pageSize` | → `sessionId` |
| list / search / pager | `GET …/patrol/findings?sessionId=&page&pageSize` (+ optional status·route·findingKind) | Live · **cấm** mock · **cấm** without sessionId |
| journal.lines | `GET …/patrol/sessions/{id}/reviewed-journal-lines` | RO · cùng đợt |
| detail.* | `GET …/patrol/findings/{id}` | RO only |
| auth | session · login `next=` | Mobile.Bff |
| Write | — | **OUT** P1 |
| Map / GPS | — | **OUT** · peer cite only |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-TWIN · PH-01…06 · PH-10 · PH-STD · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-patrol-inspect/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-patrol-inspect` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
Boards: Hub wire | Twin hub | No session | List loaded | Journal | Empty | Error toast | Search | Detail RO | Auth gate | Public keep
PH-HUB: tile inspect focus · patrolInspect+Sub · drop placeholder · tap → list
PH-TWIN: cùng nút · twin list note
PH-01…06: session picker · findings rows · journal · pager · empty/error toast
PH-10: PatrolFindingDto RO
PH-AUTH / PH-PUBLIC: next= · keep /cuc+hotline
cấm: invent PhPatrolInspect* · Kind B · write · alert · peer road wire · bare old routes · findings-without-session
```

## 6. API map (cite real-data §B)

| Action | API |
|--------|-----|
| Session picker | `GET mobile-bff/api/v1/patrol/sessions?patrolType=Tuần kiểm&search&page&pageSize` |
| Findings list | `GET mobile-bff/api/v1/patrol/findings?sessionId=&page&pageSize` (+ optional status·route·findingKind) |
| Journal lines | `GET mobile-bff/api/v1/patrol/sessions/{id}/reviewed-journal-lines` |
| Detail | `GET mobile-bff/api/v1/patrol/findings/{id}` |
| Hub Nav | client route `/cuc/tuan/tuan-kiem` (+ twin) |
| Auth | `/dang-nhap?next=/cuc/tuan/tuan-kiem` |
| Map/GPS / Write | **out** |

**BFF:** Mobile.Bff `:5202` · **cấm** Web BFF · **cấm ERP.*** · **cấm** invent PhPatrolInspect*.  
No session → PH-04 prompt · empty → PH-04 · error/503 → toast in-app · **cấm** `window.alert`.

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
| SESSION-ID chốt | **PASS** (picker trước findings) |
| 1 nút · drop placeholder · giữ Sub · Live RO | **PASS** |
| AC-G01..G14 surface | **PASS** (cite PO) |

## 8. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-DOMAIN-MAP | DOMAIN-MAP row slug `web-rmms-ph-patrol-inspect` · Patrol findings + reviewed-journal-lines · Mobile MFE · **cấm** invent controller | SA |
| GAP-PH-ROUTE-ALIAS | **RESOLVED** · std alias → product `/cuc/tuan/tuan-kiem` (+ `/:id`) | Dev mount |
| GAP-PH-SESSION-ID | **RESOLVED** · picker `patrolType=Tuần kiểm` trước · **cấm** without-session | Dev wire |
| NOTE-PEER-ROAD | Out · **cấm** wire `patrolRoad` | CLOSED Design |
| NOTE-OLD-ROUTE | bare `/tuan-kiem` từ hub Out · product = `/cuc/tuan/tuan-kiem` | CLOSED Design |
| NOTE-WRITE | write / recheck / sổ ký Out P1 | CLOSED Design |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |

## 9. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| handoff | SA · zone ids · control-map · Live bind · real_view_parity v1 · **cấm** paste HTML |

## Giờ ca (2026-11-27)

Mở đợt có khối «Chọn ca» (không có ô «Tự kết thúc») · thẻ hub + chi tiết: giờ ca, đỏ khi quá giờ, không tự kết ca, Kết ca vẫn mở wizard ký sổ. SSOT `docs/plan/patrol-shift-hours/ux-design.md`.

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:0caee8fee6d06115e7b30f5b7a4d33128ee6b5a88a156f496dede6691d92733a` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T09:35:00.000Z` · `changeScope=edit_page` · `design_confirm=approve` · `sourceFormReady=yes`
