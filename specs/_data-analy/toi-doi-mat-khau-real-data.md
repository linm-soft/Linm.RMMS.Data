# Real-data bind — toi-doi-mat-khau

| | |
|---|---|
| feature | `toi-doi-mat-khau` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · POST `auth/change-password` · Auth package |
| taskId | `task_301d897c` |
| packKind | `sheet` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01**

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP `/toi/doi-mat-khau` · `ChangePasswordPage.tsx` · `account.ts` · OpenAPI `MobileAuthChangePasswordRequest` | validation copy need | formError / toast · **cấm** fake 200 |
| `local` | confirm match · policy length/digit · leave dirty | rule idle | mismatch / short / digit |
| `copy` | `ME_ACCOUNT_LOOKUP_STATIC` / `LinmCopy` `pwd.*` | — | **cấm** invent policy khác Identity |

**Cấm** `demoItems` / hardcode password làm nguồn ship (`GAP-MOB-REAL-02`).

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Đổi mật khẩu | TopBar title | — | local | — | yes | yes |
| currentPassword | Mật khẩu hiện tại | SecureField | — | write POST | `currentPassword` | yes | yes |
| newPassword | Mật khẩu mới | SecureField | — | write POST | `newPassword` | yes | yes |
| againPassword | Nhập lại mật khẩu mới | SecureField | — | local only | — (**không** wire) | yes | yes |
| ruleLength | Tối thiểu 6 ký tự | Rule | — | local | — | yes | yes |
| ruleDigit | Có ít nhất 1 chữ số | Rule | — | local | — | yes | yes |
| ruleMatch | Khớp mật khẩu mới | Rule | — | local | — | yes | yes |
| btnSave | Đổi mật khẩu | PrimaryButton | — | POST `auth/change-password` | body Current+New | yes | yes |
| formError | (lỗi) | Text error | — | after validation/API | — | yes | yes |
| toastOk | Đã đổi mật khẩu | Toast | — | after POST 200 | — | yes | yes |
| leaveModal | (confirm) | Confirm | — | local dirty back | — | yes | yes |
| back | Tôi | BackButton | — | nav `toi` | — | n/a | yes |

§B path **khớp** `toi-doi-mat-khau-bff-endpoints.md` — **không** invent doi-mat-khau resource · **không** admin users change-password.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| — | — | không | Invent password policy master / CUC |

## §D — Map / vẽ (`packKind=sheet`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** — không map |
| Tools | **none** |
| Layer | — |
| Load | **none** GET trên slug (form empty) |
| Save | POST change-password |
| Pick | n/a |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| form fields | local | user | — | SecureField |
| canSubmit | local rules | derived | — | enable Primary |
| saving | local | submit | POST | busy label |
| success | Auth 200 | — | POST | toast + navigate `/toi` replace |
| fail | Auth 4xx/5xx / net | — | POST | formError · **cấm** fake ok |
| leave | dirty flag | back | — | confirm modal |

`progress: none` lifecycle entity — one-shot write.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «POST thật · confirm local · session giữ · dual + CTX» |
| Design | dual `ME-PASSWORD` · rules tone · leave · **cấm** export |
| SA | giữ Auth POST · **cấm invent** · **cấm ERP.*** |
| Dev iOS+Android | cùng §B · prefix mobile-bff · mirror web policy |

## Demo rows SSOT (fallback UI only — **không** fake BFF)

| Field | Value |
|-------|-------|
| Title | Đổi mật khẩu |
| Current | Mật khẩu hiện tại |
| New | Mật khẩu mới |
| Again | Nhập lại mật khẩu mới |
| Rules | Tối thiểu 6 ký tự · Có ít nhất 1 chữ số · Khớp mật khẩu mới |
| CTA | Đổi mật khẩu |
| Busy | Đang lưu… |
| Toast ok | Đã đổi mật khẩu |
| Fail | Không đổi được mật khẩu |
| Back | Tôi |
| Zone | `ME-PASSWORD` · `#passwordSheet` |

## § Delta Current vs New (real-data)

| ID | Current | New |
|----|---------|-----|
| GAP-MOB-TDMK-POST-01 | Web/native POST Auth | Bind §B POST only |
| GAP-MOB-TDMK-POLICY-01 | Identity 6+digit | Local rules mirror |
| GAP-MOB-TDMK-API-01 | Auth live | **cấm invent** RMMS path |

## § Cấm

- Mock / `demoItems` / hardcode password khi BFF OK → **GAP-MOB-REAL-02**  
- Invent `doi-mat-khau` API · ERP.* · mfeStdUrl · WebView  
- Wire Confirm lên POST · admin users change-password  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Gộp `me-profile` / `login-forgot` / `toi-cap-nhat`

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:42:00.000Z |
| versionGate | ok |
| contentHash | sha256:tdmk-real-20261119a |
| status | done |
| taskId | `task_301d897c` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
