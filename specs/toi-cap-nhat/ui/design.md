# Design — toi-cap-nhat (mobile sheet)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_c664b4a9`  
> `/agent-design-mobile` · packKind=`sheet` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `toi-cap-nhat` |
| Title | [Mobile] Cập nhật thông tin |
| Role | `design` |
| thisAction | Sheet cập nhật contact only · GET hydrate · dual PUT Auth+RMMS · toast · replace `toi` · dirty leave |
| parent | `toi` `#meInfo` · back · dirty leave confirm · **không** gộp shell |
| peer | `me-profile` form — **cấm** overwrite |
| kit_missing_confirm | **implement_kit** · `LinmTextField` · `LinmPrimaryButton` · confirm kit · `LinmToast` dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/android/index.html` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `UpdateInfoPage` zone `ME-INFO` |
| formPattern | 3 TextField (fullName*/phone/email) + primary dual PUT · dirty leave confirm |
| analyHash | `sha256:tcn-control-20261119a` |
| updatedAt | `2026-11-19T10:46:09.000Z` |
| taskId | `task_c664b4a9` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/toi-cap-nhat.md` |
| DEM | **N/A** · zone web `ME-INFO` (hash skip) |
| CH | `_data-analy/toi-cap-nhat-control-hint.md` |
| RD | `_data-analy/toi-cap-nhat-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · S-TCN-01 |
| MAP | `docs/html-to-native-map.md` + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| PARITY | `ui/review/demo-parity.md` |

## 1. Pattern

| Surface | Full-screen push từ `toi` · scroll form · **tabs: none** · **filter: none** · **export: none** |
| Frame | iOS 390×844 · Android 412×915 · `data-phone-frame=430` |
| Chrome | LargeTitle / TopAppBar «Cập nhật thông tin» + back «Tôi» · **không** TabBar trên slug |
| Action this slug | GET `auth/profile` hydrate · dual PUT Auth+RMMS (404 RMMS OK) · toast · replace → `toi` · session **giữ** |
| Leave | Dirty back → confirm kit · **cấm** raw UIAlert (**GAP-MOB-TCN-LEAVE-01**) |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-INFO` `ME-INFO` `#infoSheet` | Cập nhật thông tin | form + save |
| `#fullName` | Họ tên | TextField required |
| `#phone` | Điện thoại | TextField · Auth `phoneNumber` |
| `#email` | Email | TextField · `@` nếu có |
| `#infoSave` | Lưu thông tin | Primary dual PUT |
| `#formError` | Lỗi | validation / API |
| `#toastOk` | Toast | «Đã cập nhật thông tin» |
| `#leave-modal` | Leave dirty | Ở lại / Rời đi |

### IA lock

```
toi #meInfo → toi-cap-nhat / ME-INFO
  mount → GET auth/profile hydrate fullName/phone/email (fail → empty)
  edit → dirty
  save → local validate → PUT auth/profile + PUT integration/users/me/profile
    Auth 200 + RMMS 2xx/404 → toast «Đã cập nhật thông tin» · replace → toi · session giữ
    fail → formError · cấm fake 200
  back clean → toi
  back dirty → #leave-modal · Ở lại / Rời đi
```

**Cấm** invent export/filter · invent `api/v1/cap-nhat` · password/sessions/avatar · admin users/{id} · gộp `me-profile` · mfeStdUrl · ERP.* · raw alert.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Cập nhật thông tin | `LinmLargeTitle` / `LinmTopBar` | `infoTitle` |
| navBack | Tôi | system back | → `toi` · dirty → leave |
| fullName | Họ tên | `LinmTextField` | required · empty → «Họ tên bắt buộc.» |
| phone | Điện thoại | `LinmTextField` | optional · tel · Auth `phoneNumber` · RMMS `phone` |
| email | Email | `LinmTextField` | optional · non-empty && !`@` → «Email không đúng định dạng.» |
| formError | Không cập nhật được thông tin | error text | API / validation · nameNeed / emailBad |
| btnSave | Lưu thông tin | `LinmPrimaryButton` | `#infoSave` · dual PUT · disabled !canSubmit/saving |
| btnSaving | Đang lưu… | Primary busy | during dual PUT |
| toastOk | Đã cập nhật thông tin | `LinmToast` | after dual ok |
| leaveTitle | Rời khỏi trang? | confirm kit | `#leave-modal` · **GAP-MOB-TCN-LEAVE-01** |
| leaveBody | Thay đổi chưa lưu sẽ bị mất. | confirm body | DES leave |
| leaveStay | Ở lại | secondary | dismiss |
| leaveGo | Rời đi | danger/primary | discard → `toi` |
| export / map / filter | — | **OUT** | **cấm** invent |

## 4. States

| State | UI |
|-------|-----|
| loading | GET hydrate · fields empty until response / fail→empty |
| hydrated | fields from Auth · dirty=false |
| editing | dirty · canSubmit = fullName non-empty + email `@` ok |
| invalid | formError nameNeed / emailBad · save disabled |
| saving | busy «Đang lưu…» · fields disabled |
| success | toast · navigate replace `/toi` |
| fail | formError · **cấm** fake ok · session giữ |
| leave-confirm | `#leave-modal` dirty back |
| offline | formError · **cấm** fake 200 |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | `ME-INFO` · `#infoSheet` · `DES-MOB-INFO` |
| SSOT | control-hint · UpdateInfoPage · `design-prototype-review` mobile dual |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/ios/index.html` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-cap-nhat/ui/prototype/android/index.html` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire

```
[nav]        back Tôi · title Cập nhật thông tin
[form]       #infoSheet · 3 TextField fullName*/phone/email
[error]      #formError
[cta]        #infoSave Lưu thông tin / Đang lưu…
[toast]      #toastOk Đã cập nhật thông tin
[leave]      #leave-modal dirty discard
[OUT]        export · filter · TabBar · password · avatar · map
```

## 6. Kit / tokens

| Token | Value |
|-------|-------|
| primary | `#0C84C0` |
| deep | `#086A9A` |
| success | `#3CB448` |
| danger | `#F03C30` |
| surface | `#F2F2F7` |
| card radius | 12–16 |
| type | ≥13 / 16 |

**kit_missing_confirm:** `implement_kit` — `LinmTextField` · `LinmPrimaryButton` · confirm · `LinmToast` dual.

## 7. design_confirm

| Field | Value |
|-------|-------|
| design_confirm | **approve** |
| autoApprove | ON |
| board | dual `ios/index.html` · `android/index.html` (**GAP-MOB-DES-PFX-01**) |
| next | `/agent-sa-mobile` · then TL · Dev iOS+Android |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T10:46:09.000Z |
| versionGate | ok |
| contentHashPrior | sha256:tcn-control-20261119a |
| status | done |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
