# Design — web-rmms-role-gate (mobile)

| Field | Value |
|-------|-------|
| feature | `web-rmms-role-gate` |
| title | Quyền QL_HAT và vai theo chức danh |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_b6bbdffa`) |
| changeScope | `edit_page` |
| packKind | **`shell`** (BY-URL · PO confirm · ≠ Kind B desktop list) |
| lane | `mobile` |
| stack | native iOS + Android · bind Mobile.Bff · phone ≤430 · peer MFE `Linm.Web.RMMS.Mobile` |
| formPattern | Mobile **full** · profile RO + visibility gates · assign **peer sheet** · **không** ERP Modal/Slideout |
| DES-GRID / LinErpListFilterBar | **N/A** — packKind shell |
| Report AC / DES-RPT | **N/A** |
| real_view_parity | **v1** |
| peerStdUrl | `http://localhost:9301/web-rmms-role-gate` |
| mfeStdUrl | `http://localhost:9301/web-rmms-role-gate` |
| mfeStdRoute | `/web-rmms-role-gate` |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/android/index.html` |
| reviewUrl | dual · keep root `ui/prototype/index.html` as SSOT seed only |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `MFE-Source/Linm.Web.RMMS.Mobile` |
| ios | `Linm.RMMS.Mobile.iOS` |
| android | `Linm.RMMS.Mobile.Android` |
| beRepo | `Linm.RMMS.WebService` · Integration job-titles + Auth profile · Mobile.Bff `:5202` · **cấm ERP.*** |
| controlHint | `specs/_data-analy/web-rmms-role-gate-control-hint.md` |
| realData | `specs/_data-analy/web-rmms-role-gate-real-data.md` · §A+§B PASS |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` / build ở Design |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-18T13:10:00.000Z` |
| taskId | `task_b6bbdffa` |
| skillId | `agent-design-mobile` |
| skillVersion | `2026.11.15.2` |
| schemaVersion | `1` |
| workflowVersion | `2026.11.15.2` |
| rulesVersion | `2026.11.15.2` |
| versionGate | `ok` |
| contentHash | `sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent `role-gate/*` · Kind B DES-GRID · Excel · SLA 24h · tiền Mục IV · MANAGER→Giao việc · route mới · fake caps · hardcode label ngoài copy key · native `alert`/`confirm` · re-scan demo · confirm 1 platform · WebView-as-UI.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-role-gate.md` | edit_page P0 |
| CTX-02 | `docs/plan/web-rmms-mobile/PLAN-3-VAI.md` | delta 3 vai + QL_HAT |
| CTX-03 | `docs/context/seed/job-title-seed.json` + Live seed | HAT-* → QL_HAT |
| DEM | — | **N/A** · hash skip |
| DA | `_data-analy/web-rmms-role-gate-{control-hint,real-data}.md` | inventory + §B |
| PO | `po/requirement.md` · `handoff/po-compact.md` | Device AC · Leave |
| tokens | primary `#0C84C0` · phone 430 · label 13 · field ≥16 |

## 1. Pattern & ownership

| | |
|--|--|
| Frame | Phone **430px** · dual board `ios/` · `android/` (**GAP-MOB-DES-PFX-01**) |
| Feature owns | **RG-00…03d** — profile gate + visibility matrix |
| Peer owns | Home · Shell TabBar · PatrolHub · Incident assign · Finding · Nghiệm thu · Master job-title |
| DES-LEAVE | RG-01 RO **N/A** · RG-02 / RG-03c dirty → **LeaveConfirmModal** · **cấm** native alert |
| Action-tree | 1 slug gate · **cấm** vẽ hết child form peer (**GAP-MOB-ACT-02**) |
| Out | `/me*` · Excel · Mục IV money · invent host/tab/route · MANAGER→Giao việc |

## 2. Screens / zones (DES-MOB)

| Zone | Route / surface | iOS chrome | Android chrome | Wire |
|------|-----------------|------------|----------------|------|
| **DES-MOB-RG-00** | phone frame | HIG bezel | M3 radius 16 | ≤430 |
| **DES-MOB-RG-01** | profile post-login | NavigationStack title | SmallTopAppBar | displayName · jobTitle Chip · package Chip · roleCaps Flag RO |
| **DES-MOB-RG-02** | seed cite Master | peer | peer | HAT-* → `QL_HAT` · LeaveConfirm dirty |
| **DES-MOB-RG-03a** | Home grid peer | tab Trang chủ | same | tiles gated `roleCaps` |
| **DES-MOB-RG-03b** | Hub / Shell tab | `LinmTabBar` | same | ẩn NT trên hub TD · tab theo vai |
| **DES-MOB-RG-03c** | Incident + assign sheet | sheet | bottom sheet | CTA **Giao việc xử lý** iff `qlHat` · dueAt TT41 |
| **DES-MOB-RG-03d** | Finding / NT | Full | Full | Pass/Fail iff `tuanKiem` · NT **cấm** assign |

### IA (persona → visibility)

```
GET auth/profile (+enrich) → packageCode + roleCaps
  tuanDuong → Home TD · hub TD · ẩn Giao việc · ẩn Pass/Fail · ẩn NT mới
  tuanKiem  → ô Tuần kiểm · Pass/Fail · ẩn Giao việc · ẩn mở ca TD · ẩn tạo NT
  nghiemThu → NT link prior RO · ẩn Giao việc · ẩn Pass/Fail · ẩn mở ca
  qlHat     → CTA Giao việc · assign sheet · ẩn xác nhận hộ · ẩn lập NT
HAT-* seed  → packageHint=QL_HAT (≠ MANAGER-RMMS)
```

## 3. Field inventory (Control = controlHint)

| uiField | screen | controlHint | Required | Bind / notes |
|---------|--------|-------------|----------|--------------|
| phoneFrame | RG-00 | Layout | * | max-width 430 |
| profile.displayName | RG-01 | Text RO | * | `GET auth/profile` |
| profile.jobTitleCode | RG-01 | Text/Chip RO | * | job-titles · **không** free text |
| profile.jobTitleName | RG-01 | Text RO | * | catalog / profile |
| profile.packageCode | RG-01 | Chip RO | * | `QL_HAT` \| … · **cấm** MANAGER→assign |
| roleCaps.tuanDuong | RG-01 | Flag RO | * | enrich DTO |
| roleCaps.tuanKiem | RG-01 | Flag RO | * | enrich DTO |
| roleCaps.nghiemThu | RG-01 | Flag RO | * | seed `NGHIEM-THU` |
| roleCaps.qlHat | RG-01 | Flag RO | * | `packageCode==QL_HAT` |
| seed.packageHint | RG-02 | Dropdown | Master | HAT-* → `QL_HAT` |
| home.tile.* | RG-03a | Button/Nav gated | roleCap | peer trang-chu |
| hub.quick.nghiemThu | RG-03b | Button gated | — | **ẩn** hub TD |
| shell.tab.* | RG-03b | Tab gated | roleCap | shared_kit · label **13** |
| incident.btnAssign | RG-03c | Button primary gated | qlHat | «Giao việc xử lý» |
| assign.assignee | RG-03c | SearchInput | when open | users |
| assign.team | RG-03c | SearchInput | when open | đơn vị |
| assign.hangMuc | RG-03c | SearchInput/Dropdown | when open | → due hint |
| assign.dueAt | RG-03c | DateTime | when open | TT41 · editable · **cấm** SlaHours=24 |
| assign.note | RG-03c | Text | — | free |
| finding.btnPass / btnFail | RG-03d | Button gated | tuanKiem | peer |
| finding.slaLabel | RG-03d | Chip RO | — | Trong/Quá hạn · **không** trừ tiền |
| nghiemThu.btnAssign | RG-03d | — | — | **cấm** hiện |
| nghiemThu.linkPrior | RG-03d | Link RO | nt | xem phiếu đã xác nhận |

**Labels:** copy keys / `useFormOptions` — prototype VN review; Dev wire key.  
**GPS:** none RG-01. **Filter:** N/A shell.

## 4. Prototype (REQUIRED)

| | |
|--|--|
| Artifact iOS | `ui/prototype/ios/index.html` |
| Artifact Android | `ui/prototype/android/index.html` |
| List zones | **N/A** shell |
| Form zones | Profile RO · assign sheet peer · LeaveConfirm cite |
| SSOT | `design-prototype-review.md` · `artifact-prefix.md` · `ios-android-demo-parity` |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/ios/index.html` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-role-gate/ui/prototype/android/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-role-gate` |
| **real_view_parity** | `v1` |
| ux-analy | `ui/ux-analy.md` §1–§9 PASS |
| demo-parity | `ui/review/demo-parity.md` Must=0 open |

### Wire (phone gate — REQUIRED)

```
[RG-00] phone ≤430 dual ios|android
[RG-01] profile: tên · chức danh Chip · package Chip · caps Flag RO
[RG-02] seed cite: HAT-* packageHint=QL_HAT
[RG-03a] Home tiles gated theo roleCaps
[RG-03b] Hub quick ẩn NT trên TD · Shell tab theo vai
[RG-03c] CTA Giao việc iff qlHat · sheet assignee/team/hangMuc/dueAt/note
[RG-03d] Pass/Fail iff tuanKiem · NT link prior RO · cấm assign
Persona board: Tuần đường | Tuần kiểm | Nghiệm thu | Hạt trưởng (QL_HAT)
```

## 5. AC map (Design → prototype)

| AC | Prototype proof |
|----|-----------------|
| Device AC | label 13 · field ≥16 · dual copy · Leave modal cite |
| AC-RG-01 | RG-01 RO fields |
| AC-RG-02 | RG-02 chip QL_HAT cho HAT-* |
| AC-RG-03 | persona QL_HAT only assign CTA |
| AC-RG-04…07 | persona visibility matrix |
| AC-RG-08 | dueAt hint · editable · no «24h SLA» |
| AC-RG-09 | Hub TD ẩn NT · tab highlight |
| AC-RG-10 | no invent API path on wire |

## 6. Leave / alert

| Surface | Rule |
|---------|------|
| RG-01 | no dirty |
| RG-02 / RG-03c | **LeaveConfirmModal** · toast API fail · **cấm** `alert`/`confirm` |
| Gate deny | toast in-app |
| Route confirm | `/xac-nhan-tuyen` khi `needsRouteConfirm` · tick «Tôi là quản lý» bỏ validate tuyến · không tick thì tuần đường/tuần kiểm vẫn bắt buộc |
| Chức vụ view | `/cau-hinh-chuc-vu`: tick Enable nhiều view, một Default. `ViewCode` là default. Phiên đổi trong các view đã bật, vào default. |
| Boot | Sau login, `/web-rmms-role-gate` mount trong MemoryRouter. Không giữ “Đang tải hệ thống…” bằng cách gọi lại `session-window`. |

## 7. Handoff → SA / TL

| | |
|--|--|
| SA | DOMAIN-MAP keep · profile DTO enrich · seed HAT-* / NGHIEM-THU · **cấm** invent `role-gate/*` |
| TL/Dev | edit visibility bind native · Mobile.Bff only · dual `/agent-dev-ios` + `/agent-dev-android` |
| next | `/agent-sa` · roleOnly stop (**GAP-PKT-ROLE-01**) |

## Version meta

`skillId=agent-design-mobile` · `skillVersion=2026.11.15.2` · `schemaVersion=1` · `workflowVersion=2026.11.15.2` · `rulesVersion=2026.11.15.2` · `contentHash=sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` · `writtenAt=2026-11-18T13:10:00.000Z` · `design_confirm=approve` · `autoApprove=ON`
