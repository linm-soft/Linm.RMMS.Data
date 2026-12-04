# QA — Scenarios — bien-ban (mobile)

| Field | Value |
|-------|-------|
| feature | `bien-ban` |
| title | [Mobile] Đề nghị biên bản |
| this role | `qa` · `/agent-qa-mobile` |
| status | **blocked** |
| changeScope | `new_page` |
| packKind | **`list`** |
| taskId | `task_39ffefd1` |
| autoApprove | ON |
| e2eQa | ON · `yarn e2e-qa-mobile` · Maestro ON |
| ios_test_phase | `phase1_iphone` · dest **iPhone 17 Pro Max** · **A4-IPAD DEFER** |
| store_qa | **skip** (worker default · Pending capture) |
| method | e2e runtime · yarn e2e-qa-mobile ×1 · **cấm** GenerateImage · **cấm** yarn start:std / mfeStdUrl |
| visual | `/review-align-ux-ios-android` · **SKIP** (no CORE PNG) |
| e2e result | **ok:false** · `2026-11-19T19:55:11.000Z` |
| GAP | `GAP-QA-E2E-MOB-01` |
| updatedAt | `2026-11-19T19:55:11.000Z` |

**Scope:** slug `bien-ban` only · Field/PatrolHome `#row-bien-ban` → `#sc-bien-ban` · GET `patrol/petitions?kind=hanh-lang` · **cấm** invent API / ERP.* / sibling create-detail.

## VERIFY GATE

| Gate | Result |
|------|--------|
| API docker `:5101` | **PASS** (health 200 · `--skip-start`) |
| Mobile.Bff `:5202` | **PASS** (A10-BFF · health 200) |
| iOS sim launch | **FAIL** · `simctl launch` default bundle `org.linmsoft.rmms` · installed `com.drvn.rmms.store` |
| Maestro iOS + Android | **FAIL** · not reached (stop after launch) |
| `yarn e2e-qa-mobile` | **FAIL** · `ok:false` · ×1 HARD |

## Device AC

| # | Scenario | Expected | Result | Evidence |
|---|----------|----------|--------|----------|
| 1 | Cold start guest home | `#sc-home` · CTA Đăng nhập | **FAIL** | A11-LAUNCH |
| 2 | Login Auth seed | `linm-soft` / `Linm@2026` → `#sc-home` | **FAIL** | A9 not run |
| 3 | BFF reachable | Mobile.Bff `:5202` healthy | **PASS** | A10-BFF |
| 4 | Entry PatrolHome → biên bản | `#row-bien-ban` → `#sc-bien-ban` | **FAIL** | Maestro not run |
| 5 | List chrome | search · CTA TD/TK · empty/error/list live | **FAIL** | no PNG |
| 6 | Guest gate | `#guest-gate` · `#guest-login` | **FAIL** | no PNG |
| 7 | Dual OS px | iOS 1320×2868 · Android 1080×1920 | **FAIL** | missing |
| 8 | Watermark | none «Gói N» / «gen realapp» | **SKIP** | no CORE |
| 9 | No invent API | GET petitions only · no ERP.* | **PASS** (code/SA) · runtime unproven | — |
| 10 | Child CTA/row | toast pending siblings | **FAIL** | not reached |

## E2E screenshots

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | BFF/API | :5202/:5101 | Probe **PASS** | **PASS** | — |
| A11-LAUNCH | Launch iOS | `#sc-home` | `simctl launch FAIL` FBSOpenApplicationServiceErrorDomain code=4 · target `org.linmsoft.rmms` · installed `com.drvn.rmms.store` | **FAIL** | — |
| A9-LOGIN | Login demo | form + home | not run | **FAIL** | — |
| A3-CORE | Core `#sc-bien-ban` iPhone | live PNG | missing | **FAIL** | — |
| P6-CORE | Play phone 1 | 1080×1920 | missing | **FAIL** | — |
| P6-CORE-2 | Play phone 2 | 1080×1920 | missing | **FAIL** | — |

## Align UX (live vs demo)

| Check | Result | Notes |
|-------|--------|-------|
| Read A3-CORE / P6-CORE vs prototype `#BB-01` | **SKIP** | No PNG · **cấm** PASS visual static |
| Title / search / CTA / cards | **FAIL** | Unproven runtime |
| GAP-MOB-E2E-VIS-01 | N/A | Missing PNG due launch · not intentional skip |

## Store × feature

| AC | Apple | Play | Result | Evidence |
|----|-------|------|--------|----------|
| Core UX | A3 · A11 | P6 · P11 | **FAIL** | no PNG |
| Login + BFF | A9 · A10 | P10 · P11 | A10 **PASS** · A9 **FAIL** | — |
| ≥2 phone core | — | P6 | **FAIL** | — |
| A4 iPad | A4 | — | **DEFER** Phase 1 | — |
| READY_TO_SUBMIT | — | — | **không** | — |

## Maestro

| Flow | Path | Result |
|------|------|--------|
| iOS | `qa/e2e/ios.yaml` | **FAIL** · not executed (launch) |
| Android | `qa/e2e/android.yaml` | **FAIL** · not reached |

## Gaps

| ID | Note | Block complete? |
|----|------|-----------------|
| GAP-QA-E2E-MOB-01 | Default CLI bundle `org.linmsoft.rmms` ≠ installed `com.drvn.rmms.store` · simctl code=4 | **Yes** |
| GAP-MOB-E2E-VIS-01 | No CORE PNG · visual SKIP | **Yes** (depends launch) |

## Notes

- CLI JSON: `ok:false` · steps only `A10-BFF=PASS` · error simctl launch.
- **Cấm** rerun Maestro / xcodebuild / assemble trong task này.
- Fix path (Pending capture / Dev): `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`.
- Next: queue `failed` → `qa_fail_rollback` / worker skip capture → review · **cấm** QA CLI ×2.
