# QA — Scenarios — tai-san-thu-thap (mobile)

| Field | Value |
|-------|-------|
| feature | `tai-san-thu-thap` |
| title | [Mobile] Thêm tài sản thủ công |
| this role | `qa` · `/agent-qa-mobile` |
| status | **blocked** |
| changeScope | `new_page` |
| packKind | **`sheet`** |
| formPattern | create · Pattern B |
| taskId | `task_6289a14e` |
| priorTaskId | `task_130c2646` |
| autoApprove | ON |
| e2eQa | ON · `yarn e2e-qa-mobile` · Maestro ON |
| ios_test_phase | `phase1_iphone` · dest **iPhone 17 Pro Max** · **A4-IPAD DEFER** |
| store_qa | **skip** (worker default · Pending capture) |
| method | e2e runtime · yarn e2e-qa-mobile ×1 · **cấm** GenerateImage · **cấm** yarn start:std / mfeStdUrl |
| visual | `/review-align-ux-ios-android` · **SKIP** (no CORE PNG) |
| e2e result | **ok:false** · `2026-11-19T20:26:11.000Z` |
| GAP | `GAP-QA-E2E-MOB-01` · `GAP-MOB-E2E-VIS-01` |
| contentHashPrior | `sha256:tstt-ch-20261119a` |
| updatedAt | `2026-11-19T20:26:38.000Z` |

**Scope:** slug `tai-san-thu-thap` · hub `tai-san` tileCollect → `#sc-tai-san-thu-thap` · Pattern B create · POST `asset/road-assets` Source=`manual` · **cấm** invent CollectController / Excel / media POST / ERP.* / mfeStdUrl.

## VERIFY GATE

| Gate | Result |
|------|--------|
| API docker `:5101` | **PASS** (swagger 200 · compose up) |
| Mobile.Bff `:5202` | **PASS** (A10-BFF · container healthy) |
| iOS xcodegen / assemble | prior Dev **PASS** · this role **không** rebuild |
| iOS sim launch | **FAIL** · `simctl launch` default bundle `org.linmsoft.rmms` · installed `com.drvn.rmms.store` |
| Maestro iOS + Android | **FAIL** · not reached (stop after launch) |
| `yarn e2e-qa-mobile` | **FAIL** · `ok:false` · ×1 HARD |

## Device AC

| # | Scenario | Expected | Result | Evidence |
|---|----------|----------|--------|----------|
| 1 | Cold start guest home | `#sc-home` · CTA Đăng nhập | **FAIL** | A11-LAUNCH |
| 2 | Login Auth seed | demo user → `#sc-home` | **FAIL** | A9 not run |
| 3 | BFF reachable | Mobile.Bff `:5202` healthy | **PASS** | A10-BFF |
| 4 | Hub → thu thập | tileCollect → `#sc-tai-san-thu-thap` | **FAIL** | Maestro not run |
| 5 | Sheet chrome AC-02…10 | name/type/route/km/status/gps/photos/Lưu/Hủy | **FAIL** | no PNG |
| 6 | Pattern B | errBanner · CTA always-on · leave dirty | **FAIL** | no PNG |
| 7 | Guest gate | `#acGuestGate` · login | **FAIL** | no PNG |
| 8 | Dual OS px | iOS 1320×2868 · Android 1080×1920 | **FAIL** | missing |
| 9 | Watermark | none «Gói N» / «gen realapp» | **SKIP** | no CORE |
| 10 | No invent API | Source=manual · no ERP.* · media GAP ok | **PASS** (code/SA) · runtime unproven | — |

## E2E screenshots

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | BFF/API | :5202/:5101 | Probe **PASS** | **PASS** | — |
| A11-LAUNCH | Launch iOS | `#sc-home` | `simctl launch FAIL` FBSOpenApplicationServiceErrorDomain code=4 · target `org.linmsoft.rmms` · installed `com.drvn.rmms.store` | **FAIL** | — |
| A9-LOGIN | Login demo | form + home | not run | **FAIL** | — |
| A3-CORE | Core `#sc-tai-san-thu-thap` iPhone | live PNG | missing | **FAIL** | — |
| P6-CORE | Play phone 1 | 1080×1920 | missing | **FAIL** | — |
| P6-CORE-2 | Play phone 2 | 1080×1920 | missing | **FAIL** | — |

## Align UX (live vs demo)

| Check | Result | Notes |
|-------|--------|-------|
| Read A3-CORE / P6-CORE vs prototype `#sc-tai-san-thu-thap` | **SKIP** | No PNG · **cấm** PASS visual static |
| Title / fields AC-02…10 / CTA / leave | **FAIL** | Unproven runtime |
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
| GAP-MOB-ASSET-COLLECT-MEDIA-01 | photos local P1 · media POST MISSING | **No** (documented · không block create) |

## Notes

- CLI JSON: `ok:false` · steps only `A10-BFF=PASS` · error simctl launch.
- Devices: iPhone 17 Pro Max booted · Pixel_2 emulator-5554 booted · API/BFF docker up.
- **Cấm** rerun Maestro / xcodebuild / assemble trong task này.
- Fix path (Pending capture / Dev): `--bundle-id=com.drvn.rmms.store --package-name=com.drvn.rmms.store`.
- Next: queue `failed` → `qa_fail_rollback` / worker skip capture → review · **cấm** QA CLI ×2.

<!-- Version meta: skillId=agent-qa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.15.2 rulesVersion=2026.11.15.2 versionGate=rechecked -->
