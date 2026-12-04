# Control hint — cau-hinh-chuc-vu (sheet · `/cau-hinh-chuc-vu`)

| | |
|---|---|
| feature | `cau-hinh-chuc-vu` |
| title | Cấu hình chức vụ |
| kind | `sheet` |
| packKind đề xuất | `sheet` (list + in-page form CRUD catalog · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context · **≠** Master MFE `/mas/chuc-vu`) |
| changeScope | `new_page` (native greenfield · web `ChucVuConfigPage` SSOT · BY-URL sheet) |
| status | **done** |
| taskId | `task_1dc26712` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `RG-02` |
| ctx | **MISSING** `docs/context/features/cau-hinh-chuc-vu.md` — cite peer `job-title.md` + `toi.md` `#meChucVu` · PO tạo CTX slug |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsChucVu/ChucVuConfigPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/cau-hinh-chuc-vu` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `ChucVuConfigPage` · GET/POST/PUT `integration/job-titles` · GET `…/init-data` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T18:16:00.000Z` |
| thisAction | **Sheet cấu hình chức vụ** only · gate LinmSoft · list+search · add/edit in-page form · **không** gộp Master `job-title` / role-gate / toi |
| parent | `toi` `#meChucVu` · `isLinmSoftSession` only → else redirect `/web-rmms-role-gate` |
| peer | `job-title` (web Master `/mas/chuc-vu`) · `web-rmms-role-gate` · `toi` · `xac-nhan-tuyen` (requireRouteConfirm consumer) — **không** overwrite |

**Cấm:** invent `api/v1/cau-hinh-chuc-vu` · ERP.* · Domains/Master · mfeStdUrl · typed Kind B Master pack · Excel/export toolbar · ship mock list SSOT · gộp mimic/role-gate · raw alert · free-text chức vụ ngoài catalog.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`cau-hinh-chuc-vu-bff-endpoints.md`](cau-hinh-chuc-vu-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`cau-hinh-chuc-vu-real-data.md`](cau-hinh-chuc-vu-real-data.md) | 6b bind §A–§F |
| [`cau-hinh-chuc-vu-action-tree.md`](cau-hinh-chuc-vu-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet page | `RG-02` · `data-feature=web-rmms-role-gate` · `data-testid=rmms-chuc-vu-page` | list **hoặc** in-page form (toggle `form`) |
| — | In-page tabs | `tabs: none` | form ≠ tab |
| — | Filter bar | `filter: search only` | submit search → `query` · **không** chip/status filter bar |
| — | Toolbar | `toolbar: none` | back + Thêm in-card · **không** reload icon riêng |
| — | Toolbar export | `export: none` | pack sheet · web **không** · **cấm invent** |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX + live API) | Surface |
|----|------------------------|----------------------|---------|
| GAP-MOB-CV-NAV-01 | `toi` `#meChucVu` → `/cau-hinh-chuc-vu` · non-LinmSoft → role-gate | Dual sheet · same gate · back → `toi` | entry · gate |
| GAP-MOB-CV-SCR-01 | Web `RG-02` list+form | Dual Design pack + reviewUrl | screen |
| GAP-MOB-CV-API-01 | Web GET/POST/PUT job-titles + init-data | Native cùng Mobile.Bff paths | data |
| GAP-MOB-CV-KIT-01 | Checkbox/radio view matrix + fields | Native kit dual · **cấm** raw alert | form |

## UI control — như thế nào

Màn `RG-02` = title «Cấu hình chức vụ» + (list: search · Quay lại · Thêm · rows) **hoặc** (form: view enable/default · flags · code/name · Huỷ/Lưu). Design kit dual · Dev **cấm** raw alert.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | LargeTitle | `LinmLargeTitle` / nav title | «Cấu hình chức vụ» |
| search | Text search | search field | «Tìm chức vụ» · placeholder «Mã hoặc tên» · submit → GET |
| btnBack | Button secondary | ghost / nav | «Quay lại» → `toi` / previous |
| btnAdd | Button primary | primary | «Thêm chức vụ» → EMPTY_FORM |
| listLoading | Loading | indicator | «Đang tải…» |
| listError / formError | Text error | inline / toast | loadError / saveError / validation |
| listEmpty | Empty | empty state | «Chưa có chức vụ» |
| row | List row press | pressable row | code · name · viewSummary · badges |
| row.hidden | Badge | caption | «Đã ẩn» khi !isActive |
| form.enabledViews | Checkbox list | multi checkbox rows | Enable per view từ init-data |
| form.viewCode | Radio default | radio per enabled view | Default · need ≥1 enabled → pick |
| form.requireRouteConfirm | Checkbox | toggle row | «Bắt buộc xác nhận đoạn tuyến» |
| form.allowUserDataAccess | Checkbox | toggle row | «Cho phép truy cập dữ liệu nhân sự» |
| form.userDataAccess | Select | picker | None/PhongBan/VanPhong/Khu/Org/System · disabled nếu !allow |
| form.isActive | Checkbox | toggle | «Hoạt động» |
| form.code | Text | text field | «Mã» · create only · disabled khi edit |
| form.name | Text | text field | «Tên» · required |
| cancel | Button secondary | ghost | «Huỷ» → clear form |
| save | Button primary | primary | «Lưu» · POST create / PUT edit |
| gate.redirect | Nav replace | system | !LinmSoft → `/web-rmms-role-gate` |

## Fields (`RG-02` — dual copy VN · `CHUC_VU_LOOKUP_STATIC`)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Cấu hình chức vụ | LargeTitle | * | lookup | `title` |
| search | Tìm chức vụ | Text search | | GET `search` | submit trim |
| btnBack | Quay lại | Button secondary | * | nav | → parent `toi` |
| btnAdd | Thêm chức vụ | Button primary | * | local | EMPTY_FORM |
| row.code | (mã) | Text meta | * | GET | + badge Đã ẩn |
| row.name | (tên) | Text | * | GET | — |
| row.viewSummary | views · flags | Text caption | * | GET + init labels | Default tag · requireRoute · access |
| enable.{view} | Enable | Checkbox | | init-data views | toggle enabledViews |
| default.{view} | Default | Radio | * if enabled>0 | local | viewCode ∈ enabled |
| requireRouteConfirm | Bắt buộc xác nhận đoạn tuyến | Checkbox | | GET/write | peer xac-nhan-tuyen |
| allowUserDataAccess | Cho phép truy cập dữ liệu nhân sự | Checkbox | | GET/write | — |
| userDataAccess | Loại truy cập | Select | * if allow | GET/write | None…System · needAccess |
| isActive | Hoạt động | Checkbox | * | GET/write | default true |
| code | Mã | Text | * create | write POST only | disabled edit · **cấm** Guid |
| name | Tên | Text | * | write | needName |
| titleGroup / packageHint | — | Hidden carry | | GET row → PUT | web **không** edit UI · preserve on PUT |
| save / cancel | Lưu / Huỷ | Button | * | POST/PUT | saving disable |
| export / DELETE / Master CRUD | — | **OUT** | | — | web **không** DELETE · Master = peer slug |

## Không có trên slug `cau-hinh-chuc-vu` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Master `/mas/chuc-vu` Kind B | peer `job-title` web Master · **không** overwrite |
| Mimic / role-gate UI | peer `web-rmms-role-gate` · redirect only |
| `toi` shell rows | parent · entry `#meChucVu` only |
| Excel / export toolbar | web **không** |
| DELETE job-title | web UI **không** gọi · **cấm invent** native delete CTA |
| Public register job-titles | khác path · OUT |

## Kit map (Design → Dev)

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.root` `RG-02` | sheet page | LargeTitle + scroll |
| `.card` list chrome | search + actions | search + button row |
| `.item` row | list row | pressable |
| form view matrix | checkbox + radio rows | form section |
| flags + select + inputs | form fields | checkbox / picker / text |
| `.btn` primary/ghost | CTA | primary / secondary |
| `.err` / `.sub` | error / empty / loading | inline + empty |

## Tech factors

| Factor | Value |
|--------|-------|
| Auth gate | `isLinmSoftSession` only · else replace → role-gate |
| Page | `page=1` · `pageSize=200` · search query |
| Views | GET init-data `views[]` · normalize legacy `nghiem-thu`/`ql-hat`/`hat` → `quan-ly` |
| Carry | edit PUT gửi `titleGroup` + `packageHint` từ row (không form field) |
| Dual | iOS SwiftUI + Android Compose · same BFF |
| DOMAIN | Integration `job-titles` · **cấm** ERP.* / Domains/Master |

## Open questions / GAP

| Id | Note |
|----|------|
| GAP-F-CV-01 | CTX `cau-hinh-chuc-vu.md` MISSING — PO tạo từ packet + peer `job-title` / `toi` |
| GAP-F-CV-02 | Export / DELETE OUT · **cấm invent** |
| GAP-F-CV-03 | titleGroup/packageHint carry-only — Design **không** thêm Master fields trừ web thêm |
| GAP-F-CV-04 | Peer Master `job-title` · **cấm** gộp artifact / route `/mas/chuc-vu` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T18:16:00.000Z |
| versionGate | ok |
| contentHash | sha256:chuc-vu-analy-20261119a |
| taskId | `task_1dc26712` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
