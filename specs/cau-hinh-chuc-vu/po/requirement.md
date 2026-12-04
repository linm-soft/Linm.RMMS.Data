# PO — Requirement — cau-hinh-chuc-vu

| | |
|--|--|
| Feature | `cau-hinh-chuc-vu` |
| Title | Cấu hình chức vụ |
| Alias | `cau-hinh-chuc-vu` |
| Lane | `mobile` · packKind=`sheet` |
| changeScope | `new_page` (native sheet list+in-page form · web `ChucVuConfigPage` SSOT · **cấm** typed Kind B / Master pack / erp-form-context) |
| Role | `po` · `/agent-po-mobile` |
| Status | **confirmed** |
| Task | `task_5810191f` |
| Prior | data_analy `confirmed` · hash skip `sha256:chuc-vu-analy-20261119a` · **cấm** re-scan demo |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| demo | **N/A** · zone `RG-02` |
| CTX | `docs/context/features/cau-hinh-chuc-vu.md` (PO created · GAP-F-CV-01 closed) |
| peerStdUrl / mfeStdUrl | — · **cấm** |
| Parent | `toi` `#meChucVu` · gate `isLinmSoftSession` else → `/web-rmms-role-gate` |
| Peer | `job-title` (Master `/mas/chuc-vu` · cite only) · `xac-nhan-tuyen` (requireRouteConfirm consumer) |
| Out of scope | invent `api/v1/cau-hinh-chuc-vu` · ERP.* · DELETE CTA · export · Master CRUD · mfeStdUrl · mock list |

## 1. Goal / DoD

LinmSoft user cấu hình catalog chức vụ trên sheet native (list + form in-page) khớp web `ChucVuConfigPage`.

| DoD | Pass when |
|-----|-----------|
| List = GET thật | `GET integration/job-titles` · empty «Chưa có chức vụ» · **cấm** fake rows |
| Init views | `GET …/init-data` · Enable/Default matrix · normalize legacy → `quan-ly` |
| Create/Update = write thật | POST create · PUT edit · **cấm** fake 200 |
| Gate | `isLinmSoftSession` only · else replace → role-gate |
| Dual native | iOS + Android cùng inventory · kit · **cấm** raw alert |
| Carry | PUT gửi `titleGroup` + `packageHint` từ row (không form field) |
| OUT | no DELETE · no export · ≠ Master `/mas/chuc-vu` |

## 2. Screens / zones (1 surface)

| Screen id | Zone | Route | Chrome | Notes |
|-----------|------|-------|--------|-------|
| `RG-02` | `data-feature=web-rmms-role-gate` · `data-testid=rmms-chuc-vu-page` | `/cau-hinh-chuc-vu` | LargeTitle + scroll · list **hoặc** in-page form | Title «Cấu hình chức vụ» |

- tabs: none · filter: search only · export: none · toolbar: none (back + Thêm in-card)
- reviewUrl: (Design next) · peerStdUrl: —

## 3. Action tree (1 action = 1 feature)

```
toi (#meChucVu)                  ← parent · isLinmSoftSession only · không implement turn này
└── cau-hinh-chuc-vu             ← THIS · sheet list+form CRUD
    ├── gate !LinmSoft           ← replace → web-rmms-role-gate · peer · không enqueue
    ├── back → toi               ← Quay lại · không enqueue
    ├── search submit            ← GET job-titles?search= · in-page
    ├── init views               ← GET init-data · in-page
    ├── add                      ← EMPTY_FORM · in-page
    ├── row press                ← edit form · in-page
    ├── cancel                   ← clear form · in-page
    └── save                     ← POST|PUT → reload list
        └── (no child slug)      ← list+form cùng page · không enqueue
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `cau-hinh-chuc-vu` | Sheet list+form CRUD | sheet | **this** |
| `toi` | Entry `#meChucVu` | shell | không |
| `web-rmms-role-gate` | Gate redirect | sheet | không gộp |
| `job-title` | Peer Master catalog | master | không gộp / overwrite |
| `xac-nhan-tuyen` | Consumer requireRouteConfirm | sheet | không gộp |

## 4. Inventory (controlHint · copy analy)

| id | Label VN | controlHint | Required | Bind |
|----|----------|-------------|----------|------|
| pageTitle | Cấu hình chức vụ | LargeTitle | * | local |
| search | Tìm chức vụ | Text search | | GET `search` · placeholder «Mã hoặc tên» |
| btnBack | Quay lại | Button secondary | * | nav → `toi` |
| btnAdd | Thêm chức vụ | Button primary | * | EMPTY_FORM |
| listLoading | Đang tải… | Loading | | GET |
| listEmpty | Chưa có chức vụ | Empty | | GET empty |
| listError / formError | validation / API | Text error | | load/save/validation |
| row.code | (mã) | Text meta | * | GET · badge «Đã ẩn» nếu !isActive |
| row.name | (tên) | Text | * | GET |
| row.viewSummary | views · flags | Text caption | * | GET + init labels |
| enable.{view} | Enable | Checkbox | | init views → `enabledViewCodes` |
| default.{view} | Default | Radio | * if enabled>0 | `viewCode` ∈ enabled |
| requireRouteConfirm | Bắt buộc xác nhận đoạn tuyến | Checkbox | | GET/write |
| allowUserDataAccess | Cho phép truy cập dữ liệu nhân sự | Checkbox | | GET/write |
| userDataAccess | Loại truy cập | Select | * if allow | None\|PhongBan\|VanPhong\|Khu\|Org\|System |
| isActive | Hoạt động | Checkbox | * | default true |
| code | Mã | Text | * create | POST only · disabled edit · **cấm** Guid |
| name | Tên | Text | * | write · needName |
| titleGroup / packageHint | — | Hidden carry | | GET row → PUT |
| cancel | Huỷ | Button secondary | * | clear form |
| save | Lưu | Button primary | * | POST\|PUT · saving disable |

**Validation (web parity):** needName · needCode (create) · needDefault (≥1 enabled → pick default) · needAccess (allow → select ≠ None empty).

## 5. API (sameMobile · DOMAIN Integration · cấm invent)

| Method | Path | Role |
|--------|------|------|
| GET | `integration/job-titles/init-data` | views[] |
| GET | `integration/job-titles?search=&page=1&pageSize=200` | list |
| POST | `integration/job-titles` | create |
| PUT | `integration/job-titles/{id}` | update |

Prefix: `mobile-bff/api/v1` · BFF `JobTitlesMobileController`. **Cấm** ERP.* · invent controller · App→RMMS host trực tiếp · DELETE CTA.

## 6. Device AC (iOS + Android)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-CV-01 | LinmSoft session | Open `/cau-hinh-chuc-vu` | Title «Cấu hình chức vụ» · GET list + init-data |
| AC-CV-02 | !LinmSoft | Navigate entry | replace → `/web-rmms-role-gate` · **không** mock allow |
| AC-CV-03 | List loaded | Submit search | GET `search=` trim · reload rows |
| AC-CV-04 | Empty catalog | Appear | empty «Chưa có chức vụ» · **cấm** fake rows |
| AC-CV-05 | List OK | Tap Thêm | EMPTY_FORM · code editable · isActive true |
| AC-CV-06 | Row exists | Tap row | edit form · code disabled · fields hydrated · carry titleGroup/packageHint |
| AC-CV-07 | Form empty name | Tap Lưu | needName · no POST/PUT |
| AC-CV-08 | Create · empty code | Tap Lưu | needCode · no POST |
| AC-CV-09 | ≥1 Enable · no Default | Tap Lưu | needDefault · no write |
| AC-CV-10 | allowUserDataAccess · access empty | Tap Lưu | needAccess · no write |
| AC-CV-11 | Valid create | Tap Lưu | POST 200 · clear form · reload list |
| AC-CV-12 | Valid edit | Tap Lưu | PUT body includes titleGroup+packageHint · reload |
| AC-CV-13 | Save fail / offline | Submit | formError · **cấm** fake success |
| AC-CV-14 | Form open | Tap Huỷ | clear form → list |
| AC-CV-15 | Any | Tap Quay lại | → `toi` |
| AC-CV-16 | Row !isActive | List | badge «Đã ẩn» |
| AC-CV-17 | Dual | Same AC | iOS + Android kit parity · **cấm** raw alert |

## 7. Tech factors

| Factor | Value |
|--------|-------|
| Auth gate | `isLinmSoftSession` only |
| Page | `page=1` · `pageSize=200` |
| Views | normalize `nghiem-thu`/`ql-hat`/`hat` → `quan-ly` |
| Carry | titleGroup + packageHint on PUT |
| Dual | iOS SwiftUI + Android Compose · same BFF |
| DOMAIN | Integration `job-titles` · **cấm** ERP.* / Domains/Master |
| alert | **cấm** raw alert · kit toast/inline |
| offline | fail → inline/toast · không fake 200 |
| map / GPS / camera / biometric / push | no |
| tabBar | per Design (sheet from `toi`) |

## 8. Gaps → Design / SA / Dev

| Gap | Owner |
|-----|-------|
| GAP-F-CV-01 CTX created | PO · **closed** |
| GAP-F-CV-02 Export/DELETE OUT | Design · Dev · **cấm invent** |
| GAP-F-CV-03 carry-only titleGroup/packageHint | Design · Dev |
| GAP-F-CV-04 peer Master không gộp | SA · Design · Dev |
| GAP-MOB-CV-NAV-01 dual entry/gate/back | Design · Dev |
| GAP-MOB-CV-SCR-01 dual Design pack + reviewUrl | Design |
| GAP-MOB-CV-API-01 same Mobile.Bff paths | SA · Dev |
| GAP-MOB-CV-KIT-01 checkbox/radio/picker kit | Design · Dev |

## 9. Handoff Design

- Dual pack iOS+Android · zone `RG-02` · list+form toggle · view matrix · **cấm** export/DELETE/Master fields
- reviewUrl next · controlHint từ §4 · copy VN SSOT
- autoApprove ON → chain SA không chờ board

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T01:18:00.000Z |
| versionGate | ok |
| contentHash | sha256:chuc-vu-po-20261120a |
| status | confirmed |
| taskId | task_5810191f |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
