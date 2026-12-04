# Data-analy — controlHint — web-rmms-role-gate (mobile)

| Field | Value |
|-------|-------|
| feature | `web-rmms-role-gate` |
| title | Quyền QL_HAT và vai theo chức danh |
| packKind | `shell` (BY-URL · packet · **≠** Kind B desktop list) |
| changeScope | `edit_page` |
| mode | `feature_context` |
| status | `done` |
| skillId | `agent-data-analy-mobile` |
| skillVersion | `2026.11.15.2` |
| schemaVersion | `2` |
| workflowVersion | `2026.11.15.2` |
| rulesVersion | `2026.11.15.2` |
| versionGate | `ok` · rules bump from prior `2026.09.19.7` (autopilot regen) |
| contentHash | `sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` |
| analyzedAt | `2026-11-18T12:48:00.000Z` |
| demo | **N/A** |
| realData | `specs/_data-analy/web-rmms-role-gate-real-data.md` |
| bffTable | `specs/_data-analy/web-rmms-role-gate-bff-endpoints.md` |
| actionTree | `specs/_data-analy/web-rmms-role-gate-action-tree.md` |
| priorWeb | `specs/_data-analy/features/web-rmms-role-gate-control-hint.md` |
| beRepo | `Linm.RMMS.WebService` · Integration `job-titles` + Auth profile cite · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `mobile-bff/api/v1` · `:5202` · **cấm** web-bff |
| uiRepo | `MFE-Source/Linm.Web.RMMS.Mobile` · native `Linm.RMMS.Mobile.iOS` / `.Android` bind same BFF |
| mfeStdUrl | `http://localhost:9301/web-rmms-role-gate` |
| mfeStdRoute | `/web-rmms-role-gate` |
| productRoute | profile gate · consumers trên route **đã ship** |
| taskId | `task_103f5856` |
| priorTask | `task_e58600c5` (web analy done) |
| phoneFrame | `max-width: 430px` |
| formPattern | Mobile full · profile + visibility · **không** ERP Modal/Slideout · **không** typed CRUD new_page |
| deltaCite | `docs/plan/web-rmms-mobile/PLAN-3-VAI.md` · `specs/_web-mobile-to-native/BY-URL.md` |
| seedCite | `docs/context/seed/job-title-seed.json` · Live `Seed_JobTitleQlHatNghiemThu` |
| tabs | `none` (1 surface gate · shell tabs = peer gated) |

> Data-analy **đề xuất** controlHint. Design **chốt** control-map (giữ existing). SA **chốt** path đã cite.  
> Nhãn: `useFormOptions()` / copy key — **cấm** hardcode VN. **Cấm** toolbar/export Excel.  
> **HARD:** `changeScope=edit_page` · **cấm** `new_page` · **cấm** route public mới · **cấm** suy `QL_HAT` từ `MANAGER-RMMS`.

## § Delta Current vs New

| Area | Current (web pipeline / prior analy) | New (this mobile task) |
|------|--------------------------------------|-------------------------|
| packKind | STATUS/PO `list` | **`shell`** per BY-URL + run packet |
| Artifacts path | `specs/_data-analy/features/*` only | Mobile path `_data-analy/web-rmms-role-gate-{control-hint,real-data,bff,action-tree}` |
| Profile bind | MFE + BFF `AuthProfileEnrichMiddleware` shipped | Native iOS/Android **cùng** `GET auth/profile` enrich · **cấm** invent controller |
| Seed HAT-* | Live BE seed `QL_HAT` (Dev applied) · Data JSON may still show `MANAGER-RMMS` | Cite Live seed SSOT · sync Data JSON later **out** of this role |
| UNCLEAR-RG-NT / GAP-RG-* | PO/SA/Dev **resolved** | Compact: **none open** · keep cite |
| Inventory / zones | RG-00…03 · control rows | **giữ** · chỉ § Delta rows |
| Sibling routes | PLAN peers listed | **không** enqueue lại (edit_page · không nút/route mới trong diff) |
| Toolbar / export | N/A phone | **N/A** packKind shell |

## Sources

| Source | Path | note |
|--------|------|------|
| CTX | `docs/context/features/web-rmms-role-gate.md` | edit_page |
| PLAN-3-VAI | `docs/plan/web-rmms-mobile/PLAN-3-VAI.md` | delta HARD |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` | packKind=`shell` |
| Seed | `docs/context/seed/job-title-seed.json` + Live BE seed | HAT-* → QL_HAT · NGHIEM-THU |
| BFF live | `AuthProfileEnrichMiddleware` · `JobTitlesMobileController` · Auth rewrite profile | **cấm invent** |
| Peer | `trang-chu` · `web-rmms-shell` · incident / cam peers | consumers |

## Screens (ids)

| id | route / zone | surface |
|----|--------------|---------|
| RG-00 | phone | ≤430 · Android 1-1 |
| RG-01 | profile post-login | package + vai + caps RO |
| RG-02 | seed / Master job-title (cite) | packageHint HAT-* |
| RG-03a | Home grid (cite peer) | ô theo vai |
| RG-03b | PatrolHub / Shell tab (cite) | tab theo vai |
| RG-03c | Incident / báo cáo ca (cite) | CTA **Giao việc xử lý** chỉ QL_HAT |
| RG-03d | Finding / Nghiệm thu (cite) | xác nhận chỉ tuần kiểm · NT không giao việc |

**Out:** `/me*` host mới · Excel · Mục IV money · SLA 24h · ERP.* · invent `role-gate/*`.

## ControlHint inventory

| uiField | screen | controlHint | catalogKind / notes |
|---------|--------|-------------|---------------------|
| profile.displayName | RG-01 | Text RO | Auth profile |
| profile.jobTitleCode | RG-01 | Text RO / Chip | Integration job-titles |
| profile.jobTitleName | RG-01 | Text RO | from catalog / profile |
| profile.packageCode | RG-01 | Chip RO | `QL_HAT` \| … · **cấm** map MANAGER→Giao việc |
| profile.roleCaps.tuanDuong | RG-01 | Flag RO | enrich DTO |
| profile.roleCaps.tuanKiem | RG-01 | Flag RO | enrich DTO |
| profile.roleCaps.nghiemThu | RG-01 | Flag RO | seed `NGHIEM-THU` (resolved) |
| profile.roleCaps.qlHat | RG-01 | Flag RO | true iff `packageCode=QL_HAT` |
| seed.packageHint | RG-02 | Dropdown / LOOKUP_STATIC | HAT-TRUONG/HAT-PHO → `QL_HAT` |
| home.tile.* | RG-03a | Button/Nav gated | peer trang-chu / cam-home |
| hub.quick.nghiemThu | RG-03b | Button gated | **ẩn** hub tuần đường |
| shell.tab.* | RG-03b | Tab gated | peer shell · **shared_kit** |
| incident.btnAssign | RG-03c | Button primary gated | «Giao việc xử lý» · chỉ `qlHat` |
| assign.assignee | RG-03c | SearchInput | users |
| assign.team | RG-03c | SearchInput | đơn vị |
| assign.hangMuc | RG-03c | SearchInput / Dropdown | → gợi ý hạn |
| assign.dueAt | RG-03c | DateTime | TT41 gợi ý · editable · **cấm** SLA 24h default |
| assign.note | RG-03c | Text | free |
| finding.btnPass / btnFail | RG-03d | Button gated | chỉ `tuanKiem` |
| finding.slaLabel | RG-03d | Chip RO | Trong/Quá hạn · **không** trừ tiền |
| nghiemThu.btnAssign | RG-03d | — | **cấm** hiện |
| nghiemThu.linkPrior | RG-03d | Link RO | xem chuỗi trước |

## Filter / grid / toolbar

| | |
|--|--|
| LinErpListFilterBar / DES-GRID-* | **N/A** — phone shell |
| toolbar / export Excel | **N/A** packKind shell |

## Tech factors

| GPS | Camera | Offline | Map | Biometric | Push |
|-----|--------|---------|-----|-----------|------|
| none RG-01 | none RG-01 | none | none | none | none |

## Typography (mobile)

label **13** · field ≥**16** · tab **13** · peer shell.

## GAP / UNCLEAR

| ID | Note |
|----|------|
| — | none open · prior GAP-RG-* / UNCLEAR-RG-NT-CODE **resolved** (PO/SA/Dev) |
| note | Data `job-title-seed.json` may lag Live BE — SSOT runtime = Live seed + profile enrich |

## Version meta

`skillId=agent-data-analy-mobile` · `skillVersion=2026.11.15.2` · `schemaVersion=2` · `workflowVersion=2026.11.15.2` · `rulesVersion=2026.11.15.2` · `contentHash=sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` · `analyzedAt=2026-11-18T12:48:00.000Z` · `status=done`
