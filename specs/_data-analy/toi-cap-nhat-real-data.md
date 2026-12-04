# Real-data bind — toi-cap-nhat

| | |
|---|---|
| feature | `toi-cap-nhat` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · GET/PUT `auth/profile` · PUT `integration/users/me/profile` |
| taskId | `task_550397d8` |
| packKind | `sheet` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP `/toi/cap-nhat` · `UpdateInfoPage.tsx` · `account.ts` · OpenAPI profile | GET fail → empty fields | formError / toast · **cấm** fake 200 |
| `local` | name required · email `@` · leave dirty | — | nameNeed / emailBad |
| `copy` | `ME_ACCOUNT_LOOKUP_STATIC` / `LinmCopy` `info.*` | — | **cấm** invent label |

**Cấm** `demoItems` / hardcode profile làm nguồn ship (`GAP-MOB-REAL-02`).

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Cập nhật thông tin | TopBar title | — | local | — | yes | yes |
| fullName | Họ tên | TextField | — | GET `fullName` / PUT both | `fullName` | yes | yes |
| phone | Điện thoại | TextField | — | GET `phoneNumber`\|`phone` | Auth `phoneNumber` · RMMS `phone` | yes | yes |
| email | Email | TextField | — | GET/PUT `email` | `email` | yes | yes |
| btnSave | Lưu thông tin | PrimaryButton | — | PUT Auth + PUT RMMS | body dual | yes | yes |
| formError | (lỗi) | Text error | — | after validation/API | — | yes | yes |
| toastOk | Đã cập nhật thông tin | Toast | — | after dual ok | — | yes | yes |
| leaveModal | (confirm) | Confirm | — | local dirty back | — | yes | yes |
| back | Tôi | BackButton | — | nav `toi` | — | n/a | yes |

§B path **khớp** `toi-cap-nhat-bff-endpoints.md` — **không** invent cap-nhat resource · **không** admin by-id.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| — | — | không | Invent user master / CUC picker |

## §D — Map / vẽ (`packKind=sheet`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** — không map |
| Tools | **none** |
| Layer | — |
| Load | GET `auth/profile` |
| Save | dual PUT |
| Pick | n/a |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| form fields | GET Auth | user edit | GET | TextField |
| canSubmit | local name non-empty | derived | — | enable Primary |
| saving | local | submit | dual PUT | busy label |
| success | Auth 200 + RMMS 2xx/404 | — | PUT | toast + navigate `/toi` replace |
| fail | Auth 4xx/5xx / RMMS !404 fail / net | — | PUT | formError · **cấm** fake ok |
| leave | dirty flag | back | — | confirm modal |

`progress: none` lifecycle entity — one-shot write after hydrate.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «GET hydrate · dual PUT thật · 404 RMMS OK · dual + CTX» |
| Design | dual `ME-INFO` · leave · **cấm** export |
| SA | giữ Auth+RMMS paths · **cấm invent** · **cấm ERP.*** |
| Dev iOS+Android | cùng §B · prefix mobile-bff · mirror web `updateMyInfo` |

## Demo rows SSOT (fallback UI only — **không** fake BFF)

| Field | Value |
|-------|-------|
| Title | Cập nhật thông tin |
| fullName | Họ tên |
| phone | Điện thoại |
| email | Email |
| CTA | Lưu thông tin |
| Busy | Đang lưu… |
| Toast ok | Đã cập nhật thông tin |
| Fail | Không cập nhật được thông tin |
| nameNeed | Họ tên bắt buộc. |
| emailBad | Email không đúng định dạng. |
| Back | Tôi |
| Zone | `ME-INFO` · `data-phone-frame=430` |

## § Delta Current vs New (real-data)

| ID | Current | New |
|----|---------|-----|
| GAP-MOB-TCN-GET-01 | Web GET Auth | Bind §B GET |
| GAP-MOB-TCN-PUT-01 | Web dual PUT | Bind §B dual · 404 RMMS OK |
| GAP-MOB-TCN-API-01 | Auth+RMMS live | **cấm invent** path |

## § Cấm

- Mock / `demoItems` / hardcode profile khi BFF OK → **GAP-MOB-REAL-02**  
- Invent `cap-nhat` API · ERP.* · mfeStdUrl · WebView  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Gộp `me-profile` / `toi-doi-mat-khau` / admin users

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T10:41:28.000Z |
| versionGate | ok |
| contentHash | sha256:tcn-real-20261119a |
| status | done |
| taskId | `task_550397d8` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
