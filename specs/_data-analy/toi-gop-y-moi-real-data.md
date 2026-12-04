# Real-data bind — toi-gop-y-moi (sheet create)

| | |
|---|---|
| feature | `toi-gop-y-moi` |
| prefix | `mobile-bff/api/v1` |
| sameMobile | yes · Integration feedbacks + FileService + image-marks |
| packKind | `sheet` |
| taskId | `task_63f76500` |
| webPage | `FeedbackFormPage.tsx` · zone `FEEDBACK-FORM` |

Skill: `data-analy-real-data.md` · **GAP-MOB-REAL-01** · §B path khớp `toi-gop-y-moi-bff-endpoints.md`

## §A — Nguồn

| sourceKind | sourceCite | empty | error |
|------------|------------|-------|-------|
| `api` | URL-MAP · POST `integration/feedbacks` · `files/commit` · `incident/image-marks` · `AppFeedbacksController.Create` | form empty on open | formError / toast · **cấm** fake 200 |
| `session` | Bearer · employeeId BE fill sender | — | 401 → reuse login |
| `local` | screen/body/pins/images · dirty leave | validation copy | screenNeed / bodyNeed / imageBusy |
| `copy` | `FEEDBACK_LOOKUP_STATIC` | — | **cấm** invent copy lệch lookup |
| `derived` | mediaIds từ commit · canSubmit | — | — |

**Cấm** `demoItems` / hardcode feedback làm nguồn ship (`GAP-MOB-REAL-02`).

## §B — Bind field (HARD · khớp BFF table)

| uiField | Label | controlHint | catalogKind | GET / write | write field | sameMfe | sameMobile |
|---------|-------|-------------|-------------|-------------|-------------|---------|------------|
| pageTitle | Gửi góp ý | TopBar title | — | local | — | yes | yes |
| screenName | Màn hình/tính năng | TextField | — | write POST | `screenName` | yes | yes |
| body | Nội dung | TextArea | — | write POST | `body` | yes | yes |
| images | Hình ảnh đính kèm | ImageUpload | — | write files/* + commit | → `mediaIds[]` | yes | yes |
| pins | (ghim) | Tap pin | — | write POST marks | `tapNx`/`tapNy` | yes | yes |
| btnSend | Gửi góp ý | PrimaryButton | — | POST create (+commit +marks) | body+mediaIds | yes | yes |
| formError | (lỗi) | Text error | — | after validation/API | — | yes | yes |
| toastOk | Đã gửi góp ý | Toast | — | after POST 200 | — | yes | yes |
| toastPinFail | Đã gửi…chưa lưu ghim | Toast | — | marks fail soft | — | yes | yes |
| leaveModal | (confirm) | Confirm | — | local dirty back | — | yes | yes |
| back | (back) | BackButton | — | nav `toi-gop-y` | — | n/a | yes |
| filter / export / status / ticket | — | **OUT** | — | — | — | no | no |

§B path **khớp** BFF table — create + file + optional marks trên slug.

## §C — Catalog

| catalogKind | search/list API | seed/import cite | Cấm |
|-------------|-----------------|------------------|------|
| — | copy = static lookup | `FEEDBACK_LOOKUP_STATIC` | Invent dropdown catalogKind · master CUC |

## §D — Map / vẽ (`packKind=sheet`)

| Mục | Ghi |
|-----|-----|
| Engine | **none** — không map |
| Tools | tap pin trên ảnh (normalized nx/ny) · **không** GIS |
| Layer | — |
| Load | **none** GET feedback trên slug (form empty) |
| Save | commit → POST feedbacks → optional marks |
| Pick | gallery/camera file pick |

## §E — Progress / vòng đời

| stateField | Nguồn | Ai đổi | API | UI |
|------------|-------|--------|-----|-----|
| form fields | local | user | — | TextField/Area/Upload |
| uploading | local | upload kit | files init/PUT | busy block submit |
| canSubmit | local rules | derived | — | enable Primary |
| saving | local | submit | commit+POST(+marks) | busy «Đang gửi…» |
| success | Integration 200 | — | POST | toast + replace detail/list |
| pinFail | marks error | — | POST marks | soft toast · keep created |
| fail | 4xx/5xx / net | — | POST/commit | formError · **cấm** fake ok |
| leave | dirty flag | back | — | confirm modal |

`progress: none` lifecycle entity — one-shot create · status `pending` BE.

## §F — Handoff

| Role | Dùng packet |
|------|-------------|
| PO | DoD «POST create thật · ảnh optional · pin soft · dual + CTX» |
| Design | zone `FEEDBACK-FORM` · dual · upload+pin · **cấm** export/filter |
| SA | giữ Integration + File + marks · **cấm** ERP.* / invent path |
| Dev iOS + Android | cùng §B · purpose `app-feedback` · **cấm** mock SSOT |

## Demo / web rows (tham chiếu UI — **không** fake POST 200)

| Field | Value |
|-------|-------|
| Zone | `FEEDBACK-FORM` · `data-phone-frame=430` |
| Title | Gửi góp ý |
| CTA | Gửi góp ý · busy Đang gửi… |
| Required | screen + body · ảnh **không** bắt buộc |
| Success | Đã gửi góp ý → detail `/:id` hoặc list |
| Pin soft | Đã gửi góp ý, chưa lưu được ghim. |
| filter/export | **none** |

## § Cấm

- In-app mock create 200 làm SSOT (`GAP-MOB-REAL-02`)  
- Invent mobile-only feedback path / `nhan-dan/gop-ys`  
- Bind `mfeStdUrl` / ERP.*  
- Skip §B ≠ BFF → **GAP-MOB-REAL-01**  
- Wire list/status/ticket trên slug create  
- Overwrite peer `feedback-*` P1 sheet artifacts  
- Require ≥1 ảnh (web minFiles=0 · `imageNeed` OUT create)

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T12:29:18.000Z |
| versionGate | ok |
| contentHash | sha256:tgym-real-20261119a |
| taskId | `task_63f76500` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
