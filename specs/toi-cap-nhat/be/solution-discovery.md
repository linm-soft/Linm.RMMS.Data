# SA — Solution Discovery — toi-cap-nhat

> Status: **confirmed** · autoApprove=ON · `solution_confirm=approve` · task `task_2f1dd86c`  
> Role: `/agent-sa-mobile` · packKind=`sheet` · changeScope=`new_page`  
> **Cấm** invent API · **cấm** ERP.* · **cấm** mfeStdUrl · **cấm** Step 4b / migration

| | |
|--|--|
| Feature | `toi-cap-nhat` |
| Title | [Mobile] Cập nhật thông tin (ME-INFO) |
| Lane | mobile · dual iOS + Android |
| Parent | `toi` `#meInfo` · back only |
| Peer | `me-profile` — **không** overwrite form |
| Demo | N/A · hash skip (GAP-DES-DEMO-RESCAN-01) |

## 1. Quyết định kiến trúc

| Quyết định | Chi tiết |
|------------|----------|
| Pattern | Sheet form contact · 3 TextField + primary dual PUT · dirty leave confirm |
| Host API | **Reuse** Mobile.Bff existing · **không** controller mới · **không** RMMS CapNhat* |
| Auth | GET/PUT `auth/profile` qua Auth NuGet + rewrite (BFF) |
| RMMS sync | PUT `integration/users/me/profile` · **404 OK** (tolerated) |
| Offline | OFF-01: offline → block save + formError · không queue local mutate |
| GPS | **N/A** — không map / location |
| Step 4b | **Skip** — Auth + RMMS me/profile **DONE** |

## 2. Screen / zone → native

| Zone | Native target | Kit | Notes |
|------|---------------|-----|-------|
| S-TCN-01 · ME-INFO · DES-MOB-INFO · `#infoSheet` | iOS VC / Android Fragment `CapNhatThongTin` | LinmTextField ×3 · LinmPrimaryButton · Confirm · LinmToast | frame 430 · TopBar title |
| leaveModal | Confirm dialog | kit confirm | copy DES: «Rời khỏi trang?» · «Thay đổi chưa lưu sẽ bị mất.» · Ở lại / Rời đi · **cấm** UIAlert |
| toastOk / formError | Toast / inline error | LinmToast dual | after dual PUT ok / fail |
| navBack | TopBar back | — | dirty → leaveModal |

**OUT UI:** export · filter · map · password · avatar · sessions · typed CRUD.

## 3. API contract (BFF — app path)

`ApiClient.base` = `{BffBase}/mobile-bff/api/v1` · path **không** lặp prefix.

| Action | Method | Path | Body / bind | Fail |
|--------|--------|------|-------------|------|
| Hydrate | GET | `auth/profile` | `fullName` · `phoneNumber\|\|phone` · `email` | empty form (web parity) |
| Lưu Auth | PUT | `auth/profile` | `{ fullName, phoneNumber, email }` | hard fail → formError |
| Sync RMMS | PUT | `integration/users/me/profile` | `{ fullName, phone, email }` | **404 OK** · other → formError |

**Sequence SAVE:** validate → busy «Đang lưu…» → PUT Auth → PUT RMMS (404 OK) → toastOk → navigate `/toi` replace.

**OUT API:** invent `api/v1/cap-nhat` · `integration/users/{id}` · change-password · sessions · ERP.*.

## 4. Validation / AC map

| AC | Rule |
|----|------|
| NAV-01 | Entry từ `toi` `#meInfo` |
| GET-01 | Hydrate 3 fields từ GET auth/profile |
| VAL-01 | fullName required (trim) |
| VAL-02 | email optional · nếu set phải chứa `@` |
| PUT-01/02/03 | dual PUT · Auth hard · RMMS 404 OK · toast → /toi |
| LEAVE-01/02 | dirty back → confirm · discard / stay |
| PEER-01 | không overwrite me-profile |
| OFF-01 | offline block save |
| KIT-01 | LinmTextField · LinmPrimaryButton · confirm · LinmToast |

## 5. Repo / file plan (TL → Dev)

| Repo | Work | Notes |
|------|------|-------|
| `Linm.RMMS.Mobile.iOS` | Screen ME-INFO + ApiClient calls + leave confirm | implement/ios.md |
| `Linm.RMMS.Mobile.Android` | Same parity | implement/android.md |
| `Linm.RMMS.Mobile.Bff` | **no change** (endpoints live) | verify only |
| `Linm.RMMS.WebService` | **no change** · Step 4b skip | **cấm ERP.*** |

## 6. Task seeds (TL expand)

| id | title | deps | AC |
|----|-------|------|-----|
| T-TCN-IOS-01 | iOS ME-INFO form + GET hydrate | — | GET-01 · VAL · KIT |
| T-TCN-IOS-02 | iOS dual PUT + toast + nav | T-TCN-IOS-01 | PUT · OFF |
| T-TCN-IOS-03 | iOS dirty leave confirm | T-TCN-IOS-01 | LEAVE |
| T-TCN-AND-01 | Android ME-INFO form + GET hydrate | — | GET-01 · VAL · KIT |
| T-TCN-AND-02 | Android dual PUT + toast + nav | T-TCN-AND-01 | PUT · OFF |
| T-TCN-AND-03 | Android dirty leave confirm | T-TCN-AND-01 | LEAVE |
| T-TCN-QA-01 | Maestro dual e2e (queued `/agent-qa*`) | Dev done | all AC |

## 7. Risks / OUT

- Phone wire lệch Auth `phoneNumber` vs RMMS `phone` — bind đúng từng PUT.
- Peer `me-profile` share Auth — **cấm** gộp shell / overwrite.
- **Cấm** invent CapNhatController · **cấm** admin by-id.

## 8. Confirm gate

| Field | Value |
|-------|-------|
| solution_confirm | **approve** |
| autoApprove | ON |
| e2eQa | ON (queued QA — **cấm** e2e ở role SA) |
| next | `/agent-team-lead-mobile` → `/agent-dev-ios` + `/agent-dev-android` → `/agent-qa*` |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T10:49:00.000Z |
| versionGate | ok |
| contentHash | sha256:tcn-sa-sol-20261119a |
| priorDesignHash | sha256:tcn-control-20261119a |
| bffContentHash | sha256:tcn-bff-auth-rmms-profile-20261119 |
| status | confirmed |
| taskId | task_2f1dd86c |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
