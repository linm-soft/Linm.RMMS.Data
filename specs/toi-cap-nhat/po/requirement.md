# PO Requirement — toi-cap-nhat

| | |
|---|---|
| feature | `toi-cap-nhat` |
| packKind | `sheet` |
| changeScope | `new_page` |
| lane | `mobile` · dual iOS + Android |
| demo | **N/A** · zone web `ME-INFO` |
| parent | `toi` `#meInfo` · back only |
| peer | `me-profile` — **không** overwrite |
| mfeStdUrl | — (**cấm**) |
| status | **done** |
| taskId | `task_274e9ff6` |
| prior | data_analy **confirmed** · hash skip |
| agent | `agent-po-mobile` |
| at | `2026-11-19T10:44:21.000Z` |

**Cấm:** invent `api/v1/cap-nhat` · ERP.* · mfeStdUrl · gộp password/sessions/avatar · typed CRUD Kind A–G · fake toast ok · invent export/filter/map · re-scan demo.

## 1. Goal

Màn sheet **Cập nhật thông tin** (`/toi/cap-nhat` · BY-URL `UpdateInfoPage`): hydrate contact từ Auth, cho user sửa Họ tên / Điện thoại / Email, dual PUT Auth+RMMS, toast ok rồi replace về `toi`. Dirty back → leave confirm (kit · **cấm** raw UIAlert).

## 2. Screens (1 surface)

| Screen id | Title | Zone | Frame | Notes |
|-----------|-------|------|-------|-------|
| `ME-INFO` | Cập nhật thông tin | `DES-MOB-INFO` · `data-zone=ME-INFO` | `data-phone-frame=430` | 1 scroll form · tabs/filter/export **none** |

### Control inventory (SSOT từ control-hint · **cấm** invent)

| id | Label VN | controlHint | Required | AC |
|----|----------|-------------|----------|-----|
| pageTitle | Cập nhật thông tin | TopBar / LargeTitle | * | title khớp lookup `infoTitle` |
| navBack | Tôi | BackButton | * | → `toi` · dirty → leaveModal |
| fullName | Họ tên | TextField | * | empty → «Họ tên bắt buộc.» |
| phone | Điện thoại | TextField | | GET `phoneNumber`\|`phone` · PUT Auth `phoneNumber` · RMMS `phone` |
| email | Email | TextField | | optional · non-empty && !`@` → «Email không đúng định dạng.» |
| formError | Không cập nhật được thông tin | Text error | | validation / API fail · **cấm** fake 200 |
| btnSave | Lưu thông tin | PrimaryButton | * | dual PUT · busy «Đang lưu…» · disabled khi saving |
| toastOk | Đã cập nhật thông tin | Toast | | sau dual ok · rồi navigate `/toi` replace |
| leaveModal | (DES leave copy) | Confirm | dirty | stay / leave · **cấm** UIAlertController / AlertDialog raw |

**OUT:** shell `#meRoot` · logout · `toi-doi-mat-khau` · `toi-thiet-bi` · `me-profile` form · admin `integration/users/{id}` · avatar · map · filter · export.

## 3. Action tree (1 action = 1 feature)

```
toi (#meInfo) ──push──► ME-INFO
  ├─ LOAD: GET auth/profile → hydrate fullName / phone / email
  │         fail → empty fields + formError (cấm fake profile)
  ├─ EDIT: dirty flag khi field ≠ hydrated
  ├─ SAVE (btnSave):
  │    validate name required · email `@` if set
  │    PUT auth/profile { fullName, phoneNumber, email }
  │    PUT integration/users/me/profile { fullName, phone, email }
  │      · RMMS 404 = OK (tolerate)
  │      · Auth fail / RMMS !404 fail / net → formError · cấm toast ok
  │    dual ok → toastOk → replace /toi
  └─ BACK: clean → pop toi · dirty → leaveModal (stay | leave discard)
```

**thisAction only:** sheet cập nhật thông tin · **không** gộp peer/sibling.

## 4. Device AC (dual · iOS + Android cùng turn)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-TCN-NAV-01 | User ở `toi` | Tap `#meInfo` | Push `ME-INFO` · title «Cập nhật thông tin» |
| AC-TCN-GET-01 | Session valid | Sheet appear | GET `auth/profile` hydrate 3 fields · fail → empty |
| AC-TCN-VAL-01 | fullName empty | Tap Lưu | «Họ tên bắt buộc.» · **không** gọi PUT |
| AC-TCN-VAL-02 | email non-empty không có `@` | Tap Lưu | «Email không đúng định dạng.» · **không** gọi PUT |
| AC-TCN-PUT-01 | form valid · BFF OK | Tap Lưu | dual PUT · busy «Đang lưu…» · toast «Đã cập nhật thông tin» · replace `toi` |
| AC-TCN-PUT-02 | Auth OK · RMMS 404 | Tap Lưu | vẫn toast ok + navigate (404 tolerated) |
| AC-TCN-PUT-03 | Auth 4xx/5xx hoặc net fail | Tap Lưu | formError · **cấm** toast ok · session giữ |
| AC-TCN-LEAVE-01 | dirty form | Back | leaveModal · stay giữ edit · leave discard → `toi` |
| AC-TCN-LEAVE-02 | clean form | Back | pop `toi` · **không** modal |
| AC-TCN-PEER-01 | — | Implement | **không** ghi đè `me-profile-*` · **không** ERP.* · **không** mfeStdUrl |
| AC-TCN-OFF-01 | Offline / PUT fail | Tap Lưu | error copy · **cấm** fake 200 |
| AC-TCN-KIT-01 | — | UI | LinmTextField / LinmPrimaryButton / LinmToast / kit Confirm · dual iOS+Android |

## 5. API contract (mirror web · prefix `mobile-bff/api/v1`)

| Method | Path | Body / notes |
|--------|------|----------------|
| GET | `auth/profile` | hydrate `fullName`, `phoneNumber`\|`phone`, `email` |
| PUT | `auth/profile` | `{ fullName, phoneNumber, email }` |
| PUT | `integration/users/me/profile` | `{ fullName, phone, email }` · **404 OK** |

**OUT:** invent `cap-nhat` resource · `integration/users/{id}` · change-password · sessions · ERP.*.

## 6. Copy SSOT (VN — từ real-data demo rows)

| Key | Value |
|-----|-------|
| title | Cập nhật thông tin |
| fullName | Họ tên |
| phone | Điện thoại |
| email | Email |
| btnSave | Lưu thông tin |
| btnSaving | Đang lưu… |
| toastOk | Đã cập nhật thông tin |
| formError | Không cập nhật được thông tin |
| nameNeed | Họ tên bắt buộc. |
| emailBad | Email không đúng định dạng. |
| back | Tôi |

Leave title/body → Design (**GAP-MOB-TCN-LEAVE-01**) · **không** bịa copy PO.

## 7. NFR / tech

| Factor | Value |
|--------|-------|
| Offline | PUT fail → error · cấm fake ok |
| Token | Keychain / Encrypted · Bearer · session **giữ** sau cập nhật |
| GPS / Camera / Map / Biometric / Push | n/a |
| Platforms | iOS sim 6.9" + Android emulator · same §B bind |

## 8. DoD / DoR

**DoR PO PASS khi:**
- [x] Screens `ME-INFO` + inventory + action-tree (1 action)
- [x] Device AC dual · changeScope=`new_page`
- [x] API GET/PUT Auth + PUT RMMS (404 OK) · **cấm** invent
- [x] Analy reuse hash skip · UNCLEAR none
- [x] Compact handoff ≤5KB
- [x] STATUS po → confirmed · design pending

**DoD feature (handoff Design→…→QA):** GET hydrate · dual PUT thật · 404 RMMS OK · dirty leave kit · dual + CTX · e2e chỉ `/agent-qa*`.

## 9. Open questions → Design

| ID | Question | Owner |
|----|----------|-------|
| GAP-MOB-TCN-LEAVE-01 | Leave confirm title/body dual VN | Design |
| GAP-MOB-TCN-SCR-01 | Dual prototype HTML + reviewUrl | Design |

**Không** block PO DoR.

## 10. Handoff → Design

| Field | Value |
|-------|-------|
| phase_from / phase_to | `po` **done** → `design` |
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios/index.html` · `prototype/android/index.html` |
| zone | `ME-INFO` · `DES-MOB-INFO` · frame 430 |
| kit | LinmTopBar · LinmTextField ×3 · LinmPrimaryButton · LinmToast · kit Confirm |
| leave | dirty confirm · **cấm** raw alert |
| **cấm** | export · filter · map · gộp peer · invent API |
| next slash | `/agent-design-mobile` |
| autoApprove | ON |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở Design |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T10:44:21.000Z |
| versionGate | ok |
| contentHash | sha256:tcn-po-req-20261119a |
| analyHash | sha256:tcn-control-20261119a |
| status | done |
| taskId | `task_274e9ff6` |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
