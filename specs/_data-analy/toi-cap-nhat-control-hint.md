# Control hint — toi-cap-nhat (sheet · `/toi/cap-nhat`)

| | |
|---|---|
| feature | `toi-cap-nhat` |
| title | Cập nhật thông tin |
| kind | `sheet` |
| packKind đề xuất | `sheet` (form contact · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `UpdateInfoPage` SSOT) |
| status | **done** |
| taskId | `task_550397d8` |
| autoApprove | `ON` |
| demo | **N/A** · zone web `ME-INFO` |
| ctx | `docs/context/features/toi-cap-nhat.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMe/UpdateInfoPage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/toi/cap-nhat` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `UpdateInfoPage` · `GET/PUT /auth/profile` · `PUT /integration/users/me/profile` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T10:41:28.000Z` |
| thisAction | **Sheet cập nhật thông tin** only · GET hydrate · dual PUT · back → `toi` |
| parent | `toi` `#meInfo` — **không** gộp shell |
| peer | `me-profile` form — **không** overwrite `me-profile-*` |

**Cấm:** invent `api/v1/cap-nhat` · ERP.* · mfeStdUrl · gộp password/sessions/avatar · watermark · fake toast ok · invent export/toolbar.

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`toi-cap-nhat-bff-endpoints.md`](toi-cap-nhat-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`toi-cap-nhat-real-data.md`](toi-cap-nhat-real-data.md) | 6b bind §A–§F |
| [`toi-cap-nhat-action-tree.md`](toi-cap-nhat-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|-----|------|
| 1 | Sheet page | `ME-INFO` | 1 surface scroll form · `data-phone-frame=430` |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: none` | web **không** filter |
| — | Toolbar export | `export: none` | **cấm** invent export |

## § Delta Current vs New (`new_page`)

| ID | Current (native / web) | New (CTX cite + Auth/RMMS live) | Surface |
|----|------------------------|--------------------------------|---------|
| GAP-MOB-TCN-NAV-01 | `toi` row `#meInfo` → `/toi/cap-nhat` | Push sheet · back → `toi` | parent · sheet |
| GAP-MOB-TCN-SCR-01 | Web `ME-INFO` | Dual Design pack + reviewUrl | screen |
| GAP-MOB-TCN-GET-01 | Web `loadAuthContact` GET Auth | GET `auth/profile` hydrate · fail → empty | load |
| GAP-MOB-TCN-PUT-01 | Web `updateMyInfo` dual PUT | PUT Auth + PUT RMMS me · 404 RMMS OK · toast · replace `toi` | CTA |
| GAP-MOB-TCN-LEAVE-01 | Native dirty leave modal | Confirm discard · **cấm** raw UIAlert | chrome |
| GAP-MOB-TCN-PEER-01 | `me-profile` cũng có form profile | Slug này = dedicated BY-URL · **cấm** gộp | peer |

**Không** đổi (OUT): shell rows khác · `toi-doi-mat-khau` · `toi-thiet-bi` · admin `integration/users/{id}`.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | n/a | |
| Camera | n/a | |
| Offline | yes | PUT fail → error copy · **cấm** fake 200 |
| Map | n/a | |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer · session **giữ** sau cập nhật |

## UI control — như thế nào

Màn `ME-INFO` = 3 TextField + primary submit + leave confirm. Design kit dual · Dev **cấm** raw alert.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | TopBar / LargeTitle | `LinmTopBar` / `LinmLargeTitle` | «Cập nhật thông tin» |
| navBack | BackButton | `LinmTopBar` leading | «Tôi» / system → `toi` · dirty → leave modal |
| fullName | TextField | `LinmTextField` | required · `testTag` `fullName` · autocomplete name |
| phone | TextField | `LinmTextField` | optional · tel · → Auth `phoneNumber` |
| email | TextField | `LinmTextField` | optional · email · `@` check |
| formError | Text error | error text | nameNeed / emailBad / API fail |
| btnSave | PrimaryButton | `LinmPrimaryButton` | «Lưu thông tin» · busy «Đang lưu…» |
| toastOk | Toast | `LinmToast` | «Đã cập nhật thông tin» · sau dual ok |
| leaveModal | Confirm | kit confirm `#leave-modal` | dirty back · stay / leave |
| back | Nav back | system | → parent `toi` |

## Fields (`ME-INFO` — dual copy VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Cập nhật thông tin | TopBar title | * | lookup `infoTitle` | shell title |
| fullName | Họ tên | TextField | * | GET → PUT `fullName` | empty → «Họ tên bắt buộc.» |
| phone | Điện thoại | TextField | | GET `phoneNumber`/`phone` → PUT | Auth wire `phoneNumber` · RMMS `phone` |
| email | Email | TextField | | GET → PUT `email` | non-empty && !`@` → «Email không đúng định dạng.» |
| btnSave | Lưu thông tin | PrimaryButton | * | dual PUT | disabled khi saving |
| btnSaving | Đang lưu… | PrimaryButton busy | | local | |
| toastOk | Đã cập nhật thông tin | Toast | | after dual ok | rồi navigate `/toi` replace |
| formError | Không cập nhật được thông tin | Text error | | API / validation | **cấm** fake ok |
| leaveTitle | (DES leave) | Confirm | dirty | local | **cấm** UIAlertController |

## Không có trên slug `toi-cap-nhat` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Shell `#meRoot` / logout / views | parent `toi` |
| `/toi/doi-mat-khau` · `/toi/thiet-bi` · `/toi/gop-y` · `/toi/ly-trinh` | sibling |
| `me-profile` form + pwd section | peer P1 — **cấm** overwrite |
| Admin `integration/users/{id}` | web users — **OUT** |
| Filter / search / export / map / avatar | web **không** |

## Kit map (Design → Dev)

Nguồn `docs/html-to-native-map.md`.

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `data-zone=ME-INFO` | sheet form | TopBar + scroll |
| `.field` + `input` | TextField | `LinmTextField` |
| `.btn` | primary CTA | `LinmPrimaryButton` |
| `.error` | error text | error meta |
| toast success | toast | `LinmToast` |
| (native leave) | confirm | kit confirm · **cấm** raw |

## UNCLEAR

**none** trên Auth/RMMS live + web copy. Open Q = Design dual HTML + reviewUrl · leave copy DES (**GAP-MOB-TCN-LEAVE-01**) — **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| feature / packKind | `toi-cap-nhat` / **sheet** |
| phase_from / phase_to | `data_analy` **done** → `po` |
| controlHint / UNCLEAR | file này · UNCLEAR **none** |
| Action tree | `toi-cap-nhat-action-tree.md` |
| BFF | `toi-cap-nhat-bff-endpoints.md` · GET/PUT `auth/profile` + PUT `integration/users/me/profile` |
| real-data | `toi-cap-nhat-real-data.md` |
| Next | `/agent-po-mobile` · AC 1 sheet `ME-INFO` + dual PUT + wire entry `#meInfo` |
| autoApprove | ON · full_pipeline `task_550397d8` |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở data_analy |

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
| contentHash | sha256:tcn-control-20261119a |
| ctxHash | sha256:tcn-ctx-update-info-20261119 |
| demoHash | sha256:tcn-demo-na-me-info-20261119 |
| status | done |
| taskId | `task_550397d8` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
