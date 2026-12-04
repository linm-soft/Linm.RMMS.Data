# Data-analy — real-data bind — web-rmms-role-gate (mobile)

| Field | Value |
|-------|-------|
| feature | `web-rmms-role-gate` |
| title | Quyền QL_HAT và vai theo chức danh |
| packKind | `shell` |
| changeScope | `edit_page` |
| status | `done` |
| taskId | `task_103f5856` |
| priorTask | `task_e58600c5` |
| prefix BFF mobile (HARD) | `mobile-bff/api/v1` · `:5202` · cùng `{resource}` |
| beRepo | `Linm.RMMS.WebService` · **cấm ERP.*** |
| bffRepo | `Linm.RMMS.Mobile.Bff` · **cấm** Route mobile trên web-bff |
| mfeStdUrl | `http://localhost:9301/web-rmms-role-gate` |
| mfeStdRoute | `/web-rmms-role-gate` |
| domain | Integration `job-titles` + Auth profile enrich · consumers peers |
| contentHash | `sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` |
| skillId | `agent-data-analy-mobile` |
| skillVersion | `2026.11.15.2` |
| schemaVersion | `2` |
| workflowVersion | `2026.11.15.2` |
| rulesVersion | `2026.11.15.2` |
| analyzedAt | `2026-11-18T12:48:00.000Z` |
| demo | **N/A** · **cấm** demo-json / fake caps |
| deltaCite | `docs/plan/web-rmms-mobile/PLAN-3-VAI.md` · BY-URL |
| bffAlign | paths khớp `web-rmms-role-gate-bff-endpoints.md` (**GAP-MOB-REAL-01**) |

## § Scope

| In | Out |
|----|-----|
| edit Profile gate + seed packageHint HAT-* → `QL_HAT` | `new_page` · route mới · Excel |
| roleCaps → visibility Home/hub/shell/CTA peers | suy giao việc từ `MANAGER-RMMS` |
| hạn gợi ý Phụ lục IV trên form giao (cite peer) | SLA 24h · tiền Mục IV · chấm 100 |
| Mobile.Bff only · 430px · native bind same BFF | invent `role-gate/*` · ERP.* · web-bff base |

## § Delta Current vs New

| Bind / UX | Current | New |
|-----------|---------|-----|
| packKind | list (web STATUS) | **shell** (BY-URL) |
| profile DTO | BFF enrich shipped (`jobTitle*` · `packageCode` · `roleCaps`) | Native clients bind **same** GET · **cấm** in-app mock (**GAP-MOB-REAL-02**) |
| seed HAT-* / NGHIEM-THU | Live BE applied | Data JSON lag OK · runtime Live |
| §B paths | features/real-data cite | Mobile §B = BFF table rows |
| APIs | auth/profile · job-titles · users/me | **không invent** path mới |

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `context` | `docs/context/features/web-rmms-role-gate.md` | — | edit_page HARD |
| `plan` | `docs/plan/web-rmms-mobile/PLAN-3-VAI.md` | — | delta QL_HAT |
| `by-url` | `specs/_web-mobile-to-native/BY-URL.md` | — | packKind shell |
| `seed` | `job-title-seed.json` · Live `Seed_JobTitleQlHatNghiemThu` | — | HAT-* / NGHIEM-THU |
| `auth` | `GET mobile-bff/api/v1/auth/profile` + `AuthProfileEnrichMiddleware` | guest → login | toast · **cấm** alert |
| `catalog` | `JobTitlesMobileController` → `api/v1/integration/job-titles` | empty → GAP seed | toast |
| `users-me` | BFF `integration/users/me` (enrich source) | — | enrich skip log |
| `api-assign` | cite Incident / Maintenance peers | — | toast 4xx |
| `demo` | — | N/A | **cấm** demo SSOT |

## §B — Bind field (HARD)

| uiField | Label (key) | controlHint | catalogKind | GET | write field | sameMobile | editNote |
|---------|-------------|-------------|-------------|-----|-------------|------------|----------|
| profile.displayName | tên | Text RO | — | `GET auth/profile` | — | yes | giữ |
| profile.jobTitleCode | chức danh | Text/Chip RO | job-titles | profile enrich | — | yes | bind Live |
| profile.packageCode | package | Chip RO | LOOKUP packages | profile enrich | — | yes | QL_HAT only HAT-* |
| roleCaps.tuanDuong | cap tuần đường | Flag RO | derived | `roleCaps.tuanDuong` | — | yes | **cấm** FE map vượt seed |
| roleCaps.tuanKiem | cap tuần kiểm | Flag RO | derived | `roleCaps.tuanKiem` | — | yes | |
| roleCaps.nghiemThu | cap nghiệm thu | Flag RO | derived | `roleCaps.nghiemThu` | — | yes | NGHIEM-THU resolved |
| roleCaps.qlHat | cap giao việc | Flag RO | — | `roleCaps.qlHat` / `packageCode==QL_HAT` | — | yes | **cấm** MANAGER-RMMS |
| seed.packageHint | packageHint | Dropdown | LOOKUP | `GET integration/job-titles` · init-data | `PUT integration/job-titles/{id}` | peer Master | HAT-* → QL_HAT |
| home.tiles | ô Home | Nav gated | — | roleCaps | — | peer trang-chu | visibility |
| hub.quick | thao tác nhanh | Nav gated | — | roleCaps | — | peer | |
| shell.tabs | tab | Tab gated | — | roleCaps | — | peer shell | shared_kit |
| incident.btnAssign | Giao việc xử lý | Button gated | — | qlHat | mở form peer | peer | |
| assign.assignee | người nhận | SearchInput | users | `GET integration/users` | Assignee* | peer | |
| assign.team | đơn vị | SearchInput | org/partner cite | Live peer | Team* | peer | |
| assign.hangMuc | hạng mục | SearchInput/Dropdown | LOOKUP | peer | hangMuc | peer | due hint |
| assign.dueAt | hạn | DateTime | — | TT41 catalog | DueAt | peer | **cấm** SlaHours=24 |
| assign.note | ghi chú | Text | — | — | Note | peer | |
| finding.btnPass/Fail | xác nhận | Button gated | — | tuanKiem | POST peer | peer | |
| finding.slaLabel | Trong/Quá hạn | Chip RO | derived | dueAt vs now | — | peer | **không** trừ tiền |
| nghiemThu.writePrior | — | — | — | — | — | — | RO only · **cấm** assign |

**Cấm** invent `role-gate/*` · ERP.* · fake caps · `demoItems` · web-bff base trên Mobile.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| job-titles | `GET integration/job-titles` · `/search` · `/init-data` | Live seed · Data JSON | Dropdown demo |
| users | `GET integration/users` | users peer | free text assignee |
| LOOKUP packages | FE keys + package codes | CTX · PLAN | hardcode VN mới |
| hạng mục → hạn TT41 | PLAN-3-VAI table | Phụ lục IV | SLA 24h · tiền Mục IV |

## §D — Map / vẽ

| Mục | Ghi |
|-----|-----|
| map | **none** trên RG-01 |
| GPS | none · peer camera |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| packageCode | job-title.packageHint → profile | Admin / seed | job-titles PUT | Chip RO |
| roleCaps.* | Integration users/me → enrich | seed / Master | profile GET | flags |
| incident.assignState | sau giao (peer) | QL_HAT | peer Incident/WO | CTA gated |
| finding.confirmState | tuần kiểm | tuanKiem | peer findings | Pass/Fail |
| progress money Mục IV | — | — | — | **none** |

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD profile + QL_HAT · giữ existing AC § Delta only |
| Design | giữ prototype/reviewUrl · control-map RG-* |
| SA | giữ path §B · **cấm** đổi path không gap |
| Dev iOS/Android | bind BFF enrich · **cấm** in-app mock |

## Version meta

`skillId=agent-data-analy-mobile` · `skillVersion=2026.11.15.2` · `schemaVersion=2` · `workflowVersion=2026.11.15.2` · `rulesVersion=2026.11.15.2` · `contentHash=sha256:b91063493cef4341a85c8f87155a86b1630a387773ebc55aa3e298a3eb54a798` · `analyzedAt=2026-11-18T12:48:00.000Z` · `status=done`
