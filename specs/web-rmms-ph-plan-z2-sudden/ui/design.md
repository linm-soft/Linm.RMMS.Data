# Design — web-rmms-ph-plan-z2-sudden

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-plan-z2-sudden` |
| title | Khu Quản lý đường bộ 2 — Sửa chữa đột xuất |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_bc78cee7`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone hub placeholder · **≠** Kind B desktop · Live list **Out P1** |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **hub placeholder card** · **N/A** ERP Modal/Slideout Kind B · **không** master write |
| DES-GRID / LinErpListFilterBar | **N/A** — phone hub · **cấm** Kind B |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| Grid AC | phone hub **N/A list AC-L*** P1 · Leave **N/A** (no dirty form) |
| real_view_parity | **v1** (hub placeholder parity) |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-sudden` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-plan-z2-sudden` |
| mfeStdRoute | `/web-rmms-ph-plan-z2-sudden` (alias review · hub-focus stub) |
| productRoute | hub `/cuc/ke-hoach` · list `/cuc/ke-hoach/khu-2/dot-xuat` **deferred** |
| twinHub | `/hoat-dong/ke-hoach` · twin list **deferred** |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · cite Maintenance `work-orders` · Integration `departments`/`org-units` · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-plan-z2-sudden-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-plan-z2-sudden-real-data.md` · §A+§B PASS (GAP documented) · `sourceFormReady=no` |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:fd06d5555abc2d10849a6ec48e4a9bc7647e2d82be59a9959476df5d45ee86d1` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T02:50:00.000Z` |
| taskId | `task_bc78cee7` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.11.14.4` |
| versionGate | `ok` |
| contentHash | `sha256:fd06d5555abc2d10849a6ec48e4a9bc7647e2d82be59a9959476df5d45ee86d1` |
| sourceFormReady | `no` |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PlanZ2Sudden* · POST/PUT/DELETE · map `workType=repair|inspect|emergency` (literal `emergency` ≠ nhãn tờ) · mock list SSOT · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS · map implement · wire sibling placeholders · Nav PH-LIST P1 · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-plan-z2-sudden.md` | feature CTX · hash `fd06d555…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-plan-z2-sudden-{control-hint,real-data}.md` | inventory + §B · Live none P1 |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · **giữ** placeholder |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title key) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | PlanHub `/cuc/ke-hoach` (+ twin `/hoat-dong/ke-hoach`) · zone `planZone2` · kid `emergency` / LOOKUP `planEmergency` · **giữ** `data-placeholder="1"` + dòng `placeholder` · **cấm** InAppLink/Nav P1 |
| List | **Out P1** — `/cuc/ke-hoach/khu-2/dot-xuat` deferred · **cấm** fake rows |
| Detail / Write | **Out** |
| Leave | **N/A** dirty · errors N/A (no Live form) · tap placeholder = no navigate |
| GPS / Map | **không** |
| Out | zone1/3/4 · zone2 routine/periodic · planInfo (peer) · invent controller · mock list |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/ke-hoach` | `PlanHubPage` · `planZone2`×`planEmergency` | **giữ** placeholder · expand only |
| **PH-HUB-TWIN** | `/hoat-dong/ke-hoach` | cùng PlanHubPage | cùng 1 nút nếu hàng có |
| **PH-LIST** | `/cuc/ke-hoach/khu-2/dot-xuat` | — | **deferred** · chưa mount P1 |
| **PH-LIST-TWIN** | `/hoat-dong/ke-hoach/khu-2/dot-xuat` | — | **deferred** |
| **PH-STD** | `/web-rmms-ph-plan-z2-sudden` | alias review | hub-focus stub · **không** list |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | `next=` hub path khi surface cần token |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

### IA

```
PH-HUB (/cuc/ke-hoach)
  planZone2 [Accordion LOOKUP] → expand
    planEmergency [Placeholder LOOKUP · data-placeholder=1 · "Chưa có màn hình."]
      ✗ no Nav · ✗ no PH-LIST P1
PH-HUB-TWIN (/hoat-dong/ke-hoach) cùng 1 nút
PH-STD alias /web-rmms-ph-plan-z2-sudden → hub-focus stub (GAP-PH-ROUTE-ALIAS)
PH-AUTH next= hub path khi cần
PH-PUBLIC /cuc + hotline giữ mở
siblings zone1/3/4 · zone2 routine/periodic · planInfo — Out
```

## 3. Control inventory (A–D) · cite controlHint

> Phone hub placeholder — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB · PH-HUB-TWIN)

| id | controlHint | note |
|----|-------------|------|
| hub.planZone2 | Accordion/Section | LOOKUP `planZone2` · expand only · **không** đổi scope task |
| hub.planEmergency | Placeholder card | LOOKUP `planEmergency` · kid `emergency` · **giữ** `data-placeholder="1"` · **cấm** InAppLink/Nav P1 |
| hub.placeholder | Text RO | LOOKUP `placeholder` «Chưa có màn hình.» · **giữ** trên đúng nút này |

### B — List (PH-LIST · TWIN) — N/A P1

| id | controlHint | note |
|----|-------------|------|
| list.* | — | **deferred** · **cấm** mock SSOT · **cấm** invent rows |

### C — Detail / write — N/A

| id | controlHint | note |
|----|-------------|------|
| — | — | **Out** P1 |

### D — Auth / public / alias (PH-AUTH · PH-PUBLIC · PH-STD)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=<hub-path>` khi cần |
| public.keep | — | `/cuc` + hotline **không** đổi |
| std.alias | — | `/web-rmms-ph-plan-z2-sudden` hub-focus · **không** mount list |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-activity')` / LOOKUP_STATIC | keys `planZone2` / `planEmergency` / `placeholder` · **cấm** hardcode VN mới |
| hub.planZone2 | — | accordion local state only |
| hub.planEmergency | — | **giữ** placeholder · **không** route · **không** Live GET |
| hub.placeholder | — | dòng phụ RO |
| list.* | — | **none P1** · `sourceFormReady=no` |
| auth | session · login `next=` | Mobile.Bff khi surface cần |
| Cite only (no bind) | `GET …/maintenance/work-orders` · `…/integration/departments|org-units` | GAP workType ≠ tờ · literal `emergency` = bẫy · chưa mã Khu 2 |
| Write | — | **OUT** · **cấm** invent PlanZ2Sudden* |
| Meta (Dev OK) | `data-feature` / focus | `web-rmms-ph-plan-z2-sudden` · `planZone2Sudden` · **không** Nav |

**real-data sourceKind:** context / mfe / api-near (GAP) — **không** `sourceKind=web` Live form → Design `design_confirm` autoApprove OK · user board BE+UI trước Dev vẫn theo workflow.

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-HUB-TWIN · PH-STD · PH-AUTH · PH-PUBLIC · (PH-LIST deferred — không fake) |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-plan-z2-sudden/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-plan-z2-sudden` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
PH-HUB/TWIN: planZone2 open · planEmergency focus · data-placeholder=1 · "Chưa có màn hình." · no Nav
PH-STD: alias hub-focus stub · no list mount
PH-AUTH: login next= hub path
PH-PUBLIC: keep /cuc + hotline
PH-LIST: deferred (not rendered as fake data)
```

## 6. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-WORKTYPE | **cấm** map AllowedWorkTypes → tờ (literal `emergency` ≠ «Sửa chữa đột xuất») | SA/BE khi API đúng |
| GAP-PH-ZONE-CODE | chưa mã Khu 2 trên departments/org-units | SA/BE |
| GAP-PH-LIST-API | **không** invent controller · list deferred | SA/BE |
| GAP-PH-DOMAIN-MAP | thêm row khi có Live bind | SA |
| GAP-PH-ROUTE-ALIAS | alias = hub-focus stub · Dev **không** mount list P1 | Dev |
| GAP-PH-META-ATTR | meta `data-feature`/focus OK · **cấm** Nav | Dev |
| DoD P1 | giữ 1 nút placeholder + LOOKUP · twin nếu có · auth/public giữ | Dev |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:fd06d5555abc2d10849a6ec48e4a9bc7647e2d82be59a9959476df5d45ee86d1` · `rulesVersion=2026.11.14.4` · `updatedAt=2026-11-14T02:50:00.000Z` · `changeScope=edit_page` · `sourceFormReady=no` · `design_confirm=approve` · `versionGate=ok`
