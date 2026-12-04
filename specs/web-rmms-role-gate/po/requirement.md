# PO — requirement — web-rmms-role-gate (mobile)

| Field | Value |
|-------|-------|
| feature | `web-rmms-role-gate` |
| title | Quyền QL_HAT và vai theo chức danh |
| packKind | **`shell`** (PO confirm · BY-URL · **≠** Kind B desktop list) |
| changeScope | `edit_page` |
| lane | `mobile` |
| status | `confirmed` |
| skillId | `agent-po-mobile` |
| skillVersion | `2026.11.15.2` |
| schemaVersion | `1` |
| workflowVersion | `2026.11.15.2` |
| rulesVersion | `2026.11.15.2` |
| versionGate | `ok` |
| contentHash | `sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` |
| writtenAt | `2026-11-18T13:00:00.000Z` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-PO-DEMO-RESCAN-01**) |
| formPattern | Mobile full · phone ≤430 · Android 1-1 · profile + visibility · **không** ERP Modal/Slideout |
| mfe | `/Users/mac/LINM-ORG/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| mfeStdRoute | `/web-rmms-role-gate` |
| mfeStdUrl | `http://localhost:9301/web-rmms-role-gate` |
| productRoute | profile gate · consumers trên route **đã ship** |
| be | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · Integration `job-titles` + Auth profile · **cấm ERP.*** |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` · `:5202` · **cấm** web-bff |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| deltaCite | `docs/plan/web-rmms-mobile/PLAN-3-VAI.md` · `specs/_web-mobile-to-native/BY-URL.md` |
| analy | `specs/_data-analy/web-rmms-role-gate-{control-hint,real-data,bff-endpoints,action-tree}.md` · status=done · hash skip |
| context | `docs/context/features/web-rmms-role-gate.md` |
| taskId | `task_e0296822` |
| priorAnalyTask | `task_103f5856` |
| priorWebPo | keep AC spirit · bump packKind `list`→`shell` · lane mobile |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` · **cấm** e2e / `yarn start:std` / build ở PO |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |

> Nhãn: `useFormOptions()` / copy keys — **cấm** hardcode VN mới.  
> **HARD:** `edit_page` · **cấm** `new_page` · **cấm** route public mới · **cấm** suy `QL_HAT` từ `MANAGER-RMMS` · **cấm** invent `role-gate/*` · **cấm** Excel · **cấm** SLA 24h · **cấm** tiền Mục IV · **cấm** ERP.* · **cấm** demo-json / fake caps · **1 action = 1 feature** · **không** enqueue sibling (action-tree).

## 1. Goal / persona / DoD

| | |
|--|--|
| Goal | **edit_page:** sau login, profile mang `jobTitleCode` · `packageCode` · `roleCaps`; Home/hub/shell/CTA peers ẩn/hiện đúng vai; `HAT-*` → `QL_HAT`; CTA **Giao việc xử lý** chỉ `qlHat`; native iOS/Android bind **cùng** `GET auth/profile` enrich. |
| Persona | Tuần đường · Tuần kiểm · Nghiệm thu · Hạt trưởng/phó (`QL_HAT`). |
| Entry | Post-login profile · Home · PatrolHub · Incident · Finding · Nghiệm thu · Shell tab (đã ship). |
| DoD edit | Profile RO Live · seed HAT-* → `QL_HAT` · visibility theo roleCaps · assign CTA chỉ QL_HAT · dueAt TT41 editable · **cấm** `SlaHours=24` · Mobile.Bff only · ≤430 · native sameMobile. |
| DoD keep | Routes đã ship · peer CRUD owners · **không** invent host/tab/route · **không** re-enqueue peers. |
| Out | `new_page` · Excel/DES-GRID · Me* · Mục IV money · chấm 100 · web-bff · fake caps · invent controller. |

## 2. packKind confirm

| | |
|--|--|
| packKind | **`shell`** (PO confirm · analy BY-URL · prior web `list` superseded) |
| Kind UI | Phone **profile gate + visibility** — **≠** Kind B desktop |
| Grid AC Kind B | **N/A** — `LinErpListFilterBar` / `DES-GRID-*` **cấm** |
| Report AC | **N/A** |
| formPattern | Mobile full · peer sheet · **không** ERP Modal/Slideout |

## 3. changeScope `edit_page` — Current vs New (§ Delta only)

| Area | Current | New (this mobile PO) |
|------|---------|----------------------|
| packKind | web STATUS/PO `list` | **`shell`** |
| Profile bind | MFE + BFF enrich shipped | Native iOS/Android **same** GET · **cấm** in-app mock (**GAP-MOB-REAL-02**) |
| Artifacts | web `_data-analy/features/*` | Mobile `_data-analy/web-rmms-role-gate-*` |
| Seed HAT-* | Live BE `QL_HAT` · Data JSON may lag | Cite Live seed · Data sync **out** this role |
| Menu / Home / hub | gate theo roleCaps (prior) | **giữ** visibility AC · bind native |
| CTA Giao việc | chỉ `qlHat` (prior) | **giữ** · peer reuse · **không** enqueue |
| dueAt | TT41 · cấm SLA 24h | **giữ** |
| Sibling routes | PLAN peers | **không** enqueue lại (action-tree) |

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/web-rmms-role-gate.md` | feature P0 |
| CTX-02 | `docs/plan/web-rmms-mobile/PLAN-3-VAI.md` | delta HARD |
| CTX-03 | `docs/context/seed/job-title-seed.json` + Live `Seed_JobTitleQlHatNghiemThu` | HAT-* · NGHIEM-THU |
| CTX-04 | `specs/_web-mobile-to-native/BY-URL.md` | packKind shell |
| DEM | — | **N/A** · **cấm** crawl DemoRoot |
| DI | — | **no Excel** |
| DA-01 | `specs/_data-analy/web-rmms-role-gate-control-hint.md` | controlHint · done |
| DA-02 | `specs/_data-analy/web-rmms-role-gate-real-data.md` | §A+§B PASS |
| DA-03 | `specs/_data-analy/web-rmms-role-gate-bff-endpoints.md` | BFF table PASS |
| DA-04 | `specs/_data-analy/web-rmms-role-gate-action-tree.md` | 1 slug · no sibling enqueue |
| UI | iOS · Android · MFE Mobile peer | native + phone web |
| BE | `Linm.RMMS.WebService` | **cấm ERP.*** |

## 5. Screens / zones + action-tree

| id | productRoute / zone | Pattern | FormMode | Actions (this slug) | share/reuse |
|----|---------------------|---------|----------|---------------------|-------------|
| RG-00 | phone ≤430 | Full chrome | none | frame · dual copy | — |
| RG-01 | profile post-login | Full | none (RO) | show package · vai · caps | **this feature** |
| RG-02 | Master job-title (cite) | peer | Edit | seed `packageHint` HAT-* → `QL_HAT` | reuse Master · **no enqueue** |
| RG-03a | Home grid | Full | none | tiles gated | reuse `trang-chu` · visibility only |
| RG-03b | PatrolHub / Shell tab | Full / Tab | none | ẩn NT trên hub TD · tab theo vai | `shared_kit` shell · **no enqueue** |
| RG-03c | Incident / báo cáo ca | Full | Create assign (peer) | CTA **Giao việc xử lý** iff qlHat | reuse incident / giao-viec · **no enqueue submit** |
| RG-03d | Finding / Nghiệm thu | Full | peer | Pass/Fail iff tuanKiem · **cấm** assign NT | reuse finding · **no enqueue** |

**tabs:** `none` (1 surface gate · shell tabs = peer gated).  
**reviewUrl** = keep `file:///…/specs/web-rmms-role-gate/ui/prototype/index.html` (Design).  
**peerStdUrl** = `http://localhost:9301/web-rmms-role-gate`.  
**DES-GRID / Excel** = **N/A** shell.

## 6. Grid / Report AC

| AC id | Rule | Pass |
|-------|------|------|
| AC-GRID-KIND-B | Kind B toolbar / filter / DES-GRID | **N/A** packKind shell |
| AC-RPT | Report AC Lin* | **N/A** |
| AC-SHELL-01 | Phone Home/hub **không** desktop filter bar · tiles/tabs gated by `roleCaps` | Live profile |
| AC-SHELL-02 | Empty/error → toast in-app · **cấm** native alert · **cấm** fake caps | empty/error |
| AC-SHELL-03 | Nav peers giữ route đã ship · **cấm** route/tab/icon mới | edit_page |

## 7. Role / profile AC (Delta · keep + native bind)

| AC id | Rule | Pass |
|-------|------|------|
| AC-RG-01 | `GET auth/profile` (+ enrich) → RO `displayName` · `jobTitle*` · `packageCode` · `roleCaps.*` · **cấm** FE/native hardcode vượt seed | Live + BFF |
| AC-RG-02 | Seed/Master: `HAT-TRUONG`/`HAT-PHO` → `packageHint=QL_HAT` · Đội trưởng/Trưởng VP giữ `MANAGER-RMMS` | Live seed |
| AC-RG-03 | `roleCaps.qlHat` true **iff** `packageCode=QL_HAT` · **cấm** suy từ `MANAGER-RMMS` | HARD |
| AC-RG-04 | Tuần đường: thấy TD/nhật ký/vấn đề mới · **không** Giao việc · **không** TK lập · **không** NT mới | PLAN-3-VAI |
| AC-RG-05 | Tuần kiểm: ô TK · xác nhận phát hiện · **không** mở ca TD · **không** Giao việc · **không** tạo NT | PLAN-3-VAI |
| AC-RG-06 | Nghiệm thu: NT* · RO chuỗi đã xác nhận · **không** mở ca · **không** Giao việc · **không** Xác nhận đạt | PLAN-3-VAI |
| AC-RG-07 | `QL_HAT`: CTA **Giao việc xử lý** · form assignee/team/hangMuc/dueAt/note · **không** xác nhận hộ · **không** lập NT | PLAN-3-VAI |
| AC-RG-08 | `assign.dueAt`: gợi ý Phụ lục IV · editable · **cấm** default `SlaHours=24` | PLAN-3-VAI |
| AC-RG-09 | Hub TD: **ẩn** quick Nghiệm thu · Shell tab theo vai (`shared_kit`) | RG-03b |
| AC-RG-10 | Labels copy keys · toast fail · **cấm** invent `role-gate/*` | Live cite |
| AC-RG-11 | Native iOS/Android bind **same** BFF enrich DTO · **cấm** in-app mock caps (**GAP-MOB-REAL-02**) | sameMobile=yes |

## 8. Device AC (mobile HARD)

| AC id | Rule | Pass |
|-------|------|------|
| AC-DEV-01 | Typography: label/tab **13** · field ≥**16** | peer shell |
| AC-DEV-02 | Phone frame ≤430 · dual iOS/Android copy parity (`#i-*`) | 1-1 |
| AC-DEV-03 | GPS deny / offline: **N/A** trên RG-01 (none) · peers giữ rule riêng | control-hint tech |
| AC-DEV-04 | Leave dirty Master/assign → **LeaveConfirmModal** · **cấm** native `UIAlert`/`AlertDialog` / `window.alert` | Leave |
| AC-DEV-05 | Gate deny / 403 → toast in-app · **cấm** native alert | toast |
| AC-DEV-06 | **Cấm** AC watermark/process «bản Gói N» · **cấm** tap cycle device label «iPhone» | GAP-DEV-MOB-PLACEHOLDER-01 |
| AC-DEV-07 | Signup/account-delete: **N/A** (không signup trên feature này) | — |

## 9. ControlHint inventory (copy analy · hash skip)

| uiField | screen | controlHint | notes |
|---------|--------|-------------|-------|
| profile.displayName | RG-01 | Text RO | Auth profile |
| profile.jobTitleCode | RG-01 | Text/Chip RO | job-titles |
| profile.jobTitleName | RG-01 | Text RO | catalog / profile |
| profile.packageCode | RG-01 | Chip RO | `QL_HAT` only HAT-* |
| profile.roleCaps.tuanDuong | RG-01 | Flag RO | enrich |
| profile.roleCaps.tuanKiem | RG-01 | Flag RO | enrich |
| profile.roleCaps.nghiemThu | RG-01 | Flag RO | `NGHIEM-THU` resolved |
| profile.roleCaps.qlHat | RG-01 | Flag RO | `packageCode==QL_HAT` |
| seed.packageHint | RG-02 | Dropdown | HAT-* → `QL_HAT` |
| home.tile.* | RG-03a | Button/Nav gated | peer trang-chu |
| hub.quick.nghiemThu | RG-03b | Button gated | **ẩn** hub TD |
| shell.tab.* | RG-03b | Tab gated | shared_kit |
| incident.btnAssign | RG-03c | Button primary gated | qlHat only |
| assign.assignee / team / hangMuc | RG-03c | SearchInput / Dropdown | peer |
| assign.dueAt | RG-03c | DateTime | TT41 · editable |
| assign.note | RG-03c | Text | free |
| finding.btnPass / btnFail | RG-03d | Button gated | tuanKiem only |
| finding.slaLabel | RG-03d | Chip RO | Trong/Quá hạn · **không** trừ tiền |
| nghiemThu.btnAssign | RG-03d | — | **cấm** hiện |
| nghiemThu.linkPrior | RG-03d | Link RO | xem chuỗi trước |

## 10. Leave / alert

| Surface | Rule |
|---------|------|
| RG-01 profile RO | không dirty · không Leave |
| RG-02 Master (cite) | dirty → LeaveConfirmModal · **cấm** native confirm |
| RG-03c assign (peer) | dirty → LeaveConfirmModal · fail → toast · **cấm** alert |
| Gate 403 | toast · **cấm** native alert |

## 11. FormMode ↔ API

| Mode | API | Notes |
|------|-----|-------|
| Profile RO | `GET mobile-bff/api/v1/auth/profile` + enrich | packageCode · roleCaps |
| Job titles | `GET/PUT …/integration/job-titles` | seed HAT-* |
| Assign (cite) | Incident / Maintenance peers | chỉ qlHat · **không** enqueue submit |
| Findings (cite) | peer findings | chỉ tuanKiem |
| Home/shell (cite) | peer | visibility only |

**Cấm** invent `role-gate/*` · ERP.* · web-bff base.

## 12. UNCLEAR / GAP

| id | Status |
|----|--------|
| UNCLEAR-* | **none** · prior UNCLEAR-RG-NT-CODE / GAP-RG-* resolved (keep cite Live seed + DOMAIN-MAP) |
| note | Data `job-title-seed.json` may lag Live BE — runtime SSOT = Live seed + profile enrich |

## 13. Handoff → Design

| Packet | Value |
|--------|-------|
| changeScope | `edit_page` · hash skip · **cấm** re-scan demo |
| packKind | **`shell`** · Grid/Report **N/A** |
| zones | RG-00 · RG-01 · RG-02 · RG-03a..d |
| phone | ≤430 · Android 1-1 · typography 13/16 |
| controlHint | §9 + analy abs paths |
| Leave | LeaveConfirmModal · **cấm** native |
| peerStdUrl | `http://localhost:9301/web-rmms-role-gate` |
| reviewUrl | keep existing prototype |
| Device AC | §8 |
| next | `/agent-design-mobile` (khi tới lượt) · **GAP-PKT-ROLE-01** stop đây |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| autoApprove | ON |

## 14. Version meta

`skillId=agent-po-mobile` · `skillVersion=2026.11.15.2` · `schemaVersion=1` · `workflowVersion=2026.11.15.2` · `rulesVersion=2026.11.15.2` · `contentHash=sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` · `writtenAt=2026-11-18T13:00:00.000Z` · `autoApprove=ON` · `versionGate=ok` · `status=confirmed`
