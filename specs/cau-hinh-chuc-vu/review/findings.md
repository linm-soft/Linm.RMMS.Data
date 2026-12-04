# Review — Findings — cau-hinh-chuc-vu

> Status: **fix_gaps** · `task_60c1458e` · 2026-11-20T01:51:00.000Z  
> slash: `/agent-review-mobile` · packKind=`sheet` · autoApprove=ON · **cấm** e2e@review

| | |
|--|--|
| Feature | `cau-hinh-chuc-vu` |
| Title | [Mobile] Cấu hình chức vụ — `/cau-hinh-chuc-vu` |
| Role | `review` |
| review_confirm | **fix_gaps** |
| analyHash | `sha256:chuc-vu-analy-20261119a` |
| bffContentHash | `sha256:chuc-vu-bff-20261119a` |

## Verdict

**fix_gaps** — chuỗi spec (data_analy→po→design→sa→team_lead→dev) **khớp** · Dev VERIFY compile **PASS** (cite compact) · inventory Sheet RG-02 dual native **OK trên paper** (spot-check iOS/Android gate·CRUD·validation·ids); **không** ship vì QA E2E **FAIL** (không CORE PNG · visual align blocked).

## Traceability (compact-first)

| Role | Compact status | Hash / key | Review |
|------|----------------|------------|--------|
| data_analy | done | sheet · GET init-data + list · POST/PUT · **cấm ERP.*** | OK |
| po | confirmed | AC-CV-01..17 · Me `#meChucVu` · dual · no DELETE/export | OK |
| design | done · design_confirm approve | DES-MOB-CHUC-VU · dual proto · real_view_parity=v1 | OK |
| sa | done · solution_confirm approve | BFF JobTitlesMobileController · Step4b SKIP · T-BE n/a | OK |
| team_lead | done · route_confirm approve | `/cau-hinh-chuc-vu` · T-IOS-CV · T-AND-CV | OK |
| dev | done | xcodegen+assembleDebug+BFF PASS · e2e ids | OK (compile) |
| qa | **fail** · blocked | GAP-QA-E2E-MOB-02 · GAP-MOB-E2E-VIS-01 · capture skip · A10-BFF only | **BLOCK** |

## Visual / UX align

| Check | Result | Notes |
|-------|--------|-------|
| A3-CORE vs iOS DES-MOB-CHUC-VU | **N/A** | no PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE vs Android proto | **N/A** | adb empty · Pixel_2 rớt · no PNG |
| Zones (`#chucVuPage` · `#listPane` · `#formPane` · Me `#meChucVu`) vs design-compact | **unproven device** | Spec inventory khớp Dev; runtime chưa chứng minh |
| reviewUrlIos / Android | cited | prototype/ios\|android/index.html — **cấm** embed HTML |
| demo-parity | prior Design PASS | paper only |

## Gaps (ordered)

| ID | Sev | Owner | Finding | Action |
|----|-----|-------|---------|--------|
| GAP-QA-E2E-MOB-02 | **P0** | QA | `adb devices` empty tại CLI · Pixel_2 rớt trước e2e · A11/A9/A3/P6 FAIL early-stop | `qa_fail_rollback` · Pending capture · re-QA `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store` |
| GAP-MOB-E2E-VIS-01 | **P0** | QA | Không CORE PNG → **cấm** PASS visual / store px | Harvest A3/P6 sau launch OK |
| GAP-QA-AND-01 | P1 | QA | Android AVD Pixel_2 not attached at e2e | Attach emulator trước re-QA |
| — | — | Dev | Không gap compile/spec P0/P1 mới | Giữ T-IOS-CV/T-AND-CV PASS · **cấm** re-claim / fix_gaps code |

## Spec / AC spot-check (no re-implement)

- Pattern Sheet RG-02 · search list + in-page form · view Enable/Default · flags · code/name · **cấm** Kind B / Master / DELETE / export / ERP.* / mfeStdUrl — **consistent** across compact chain.
- APIs: GET `integration/job-titles/init-data` · GET/POST/PUT `integration/job-titles` · BFF `JobTitlesMobileController` live · Step 4b SKIP — **consistent**.
- Nav: toi `#meChucVu` · LinmSoft gate else role-gate · back → toi · tabBar hidden — **paper OK** (iOS `AppRouter`/`MeView` · Android `MainTabScreen`/`MeScreen`).
- Validation dual: needName / needCode (create) / needDefault / needAccess / offline block — **paper OK** (`CauHinhChucVuViewModel` iOS+Android).
- Accessibility: `chucVuPage` · `listPane` · `formPane` · `search` · `btnAdd` · `meChucVu` — **paper OK**.
- Device AC-CV-01..17 — **not proven** on device (QA early-stop after A10-BFF).

## review_confirm

```
review_confirm: fix_gaps
reason: QA FAIL + no CORE PNG; spec/dev paper OK
next: qa_fail_rollback · Pending capture · re-QA store bundle · then re-review
ship: NO
```

autoApprove=ON → gate recorded **fix_gaps** (không chờ board approve “done”).

## OUT / cấm @review

- implement · yarn e2e / start:std / build · Step 4b · migration · invent path · ERP.* · mfeStdUrl

## Full paths

- findings: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/review/findings.md`
- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/handoff/review-compact.md`
- qa-compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/handoff/qa-compact.md`
- CAPTURE: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/qa/store/cau-hinh-chuc-vu/CAPTURE.md`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cau-hinh-chuc-vu/STATUS.md`

---
<!-- Version meta: skillId=agent-review-mobile skillVersion=2026.11.18.1 schemaVersion=1 rulesVersion=2026.11.15.2 versionGate=rechecked -->
