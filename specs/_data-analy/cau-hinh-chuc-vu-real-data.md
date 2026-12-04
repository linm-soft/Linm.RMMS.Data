# Real-data bind — cau-hinh-chuc-vu

| | |
|---|---|
| feature | `cau-hinh-chuc-vu` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · GET init-data · GET/POST/PUT `integration/job-titles` |
| taskId | `task_1dc26712` |
| packKind | `sheet` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP `/cau-hinh-chuc-vu` · `ChucVuConfigPage.tsx` · BFF `JobTitlesMobileController` · peer `job-title.md` | empty «Chưa có chức vụ» | loadError inline · **cấm** fake rows |
| `api` | GET `integration/job-titles/init-data` views | empty view matrix | views=[] · form vẫn mở |
| `derived` | normalizeView legacy manager codes → `quan-ly` | — | — |
| `seedCite` | peer seed `job-title-seed.json` / Integration catalog | empty OK pre-seed | Dev/QA seed nếu AC cần |
| `gate` | `isLinmSoftSession` | redirect role-gate | **không** mock allow |

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Cấu hình chức vụ | LargeTitle | — | local | — | yes | yes |
| search | Tìm chức vụ | Text search | — | GET `search` | — | yes | yes |
| btnBack | Quay lại | Button secondary | — | nav | — | yes | yes |
| btnAdd | Thêm chức vụ | Button primary | — | local EMPTY | — | yes | yes |
| row.code | (mã) | Text meta | jobTitle | GET items | — | yes | yes |
| row.name | (tên) | Text | jobTitle | GET | — | yes | yes |
| row.viewSummary | views · flags | Text caption | jobTitle | GET + init labels | — | yes | yes |
| enable.{view} | Enable | Checkbox | viewOpt | GET init views / write | `enabledViewCodes` | yes | yes |
| default.{view} | Default | Radio | viewOpt | write | `viewCode` | yes | yes |
| requireRouteConfirm | Bắt buộc xác nhận đoạn tuyến | Checkbox | — | GET/write | `requireRouteConfirm` | yes | yes |
| allowUserDataAccess | Cho phép truy cập dữ liệu nhân sự | Checkbox | — | GET/write | `allowUserDataAccess` | yes | yes |
| userDataAccess | Loại truy cập | Select | accessEnum | GET/write | `userDataAccess` | yes | yes |
| isActive | Hoạt động | Checkbox | — | GET/write | `isActive` | yes | yes |
| code | Mã | Text | — | write POST only | `code` | yes | yes |
| name | Tên | Text | — | write | `name` | yes | yes |
| titleGroup | (hidden) | Hidden | — | GET row → PUT | `titleGroup` | yes | yes |
| packageHint | (hidden) | Hidden | — | GET row → PUT | `packageHint` | yes | yes |
| save | Lưu | Button primary | — | POST / PUT | body | yes | yes |
| cancel | Huỷ | Button secondary | — | local | — | yes | yes |
| formError | (messages) | Text error | — | validation / API | — | yes | yes |

§B path **khớp** `cau-hinh-chuc-vu-bff-endpoints.md` — **không** invent cau-hinh-chuc-vu resource · **không** bind ERP.*.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| jobTitle | `GET integration/job-titles` | peer seed job-title · Integration | Invent mobile master CRUD path |
| viewOpt | `GET integration/job-titles/init-data` | BE views enum | Hardcode view list lệch init-data |
| accessEnum | static `None|PhongBan|VanPhong|Khu|Org|System` | web `USER_DATA_ACCESS` | Invent values ngoài list |

## §D — Map / vẽ (`packKind=sheet`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** — không map |
| Tools | — |
| Layer | — |
| Load | GET list + init-data |
| Save | POST create · PUT update |
| Pick | search submit · row → form |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| allowed | LinmSoft session | login/mimic | local gate | redirect role-gate |
| query | search submit | user | GET list | reload list |
| form | null \| FormState | add/row/cancel | — | list ↔ form |
| saving | local | save | POST/PUT | disable Lưu |
| isActive | catalog | user | PUT/POST | badge Đã ẩn |
| requireRouteConfirm | catalog | user | write | peer xac-nhan-tuyen gate |

`progress: none` workflow entity — catalog active flag only.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «list+CRUD = BFF thật» · LinmSoft gate · dual · CTX missing |
| Design | control sheet §B · list+form · view matrix · **cấm** export/DELETE |
| SA | giữ Integration job-titles · Mobile.Bff forward · **cấm invent** · **cấm** ERP/Master |
| Dev iOS+Android | cùng §B · prefix mobile-bff · normalizeView · carry titleGroup/packageHint |

## § Cấm

- Mock / `demoItems` / hardcode rows khi BFF OK → **GAP-MOB-REAL-02**  
- Invent cau-hinh-chuc-vu API · ERP.* · mfeStdUrl · WebView  
- Filter chip bar / export toolbar / DELETE CTA  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Gộp Master `job-title` artifacts  

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T18:16:00.000Z |
| versionGate | ok |
| contentHash | sha256:chuc-vu-real-20261119a |
| status | done |
| taskId | task_1dc26712 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
