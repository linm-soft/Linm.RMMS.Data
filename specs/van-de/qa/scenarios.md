# QA — Scenarios — van-de (mobile list · Quản lý vấn đề)

| Field | Value |
|-------|-------|
| feature | `van-de` |
| this role | `qa` · `/agent-qa-mobile` |
| status | **fail** |
| packKind | **`list`** |
| taskId | `task_af8b82f8` |
| e2eQa | **ON** · `yarn e2e-qa-mobile` · **1 run only** · A4-IPAD DEFER |
| store_qa | **skip_capture** (CLI FAIL · worker default) |
| e2e result | **ok:false** · A10-BFF PASS · launch FAIL (`org.linmsoft.rmms` not installed on sim) |
| method | e2e runtime · yarn e2e-qa-mobile · Maestro + simctl/adb · **cấm** GenerateImage · **cấm** yarn start:std / mfeStdUrl |
| align | **blocked** — no A3-CORE / P6-CORE PNG · skip `/review-align-ux-ios-android` Read |
| updatedAt | `2026-11-19T18:09:38.000Z` |

**Scope:** slug `van-de` list `#sc-van-de` / INC-L only. **Cấm** AC sibling (`van-de-moi` · `van-de-detail` · `van-de-checklist` · `van-de-trao-doi`).

## VERIFY GATE

| Gate | Result |
|------|--------|
| API docker :5101 | **PASS** (healthy · `--skip-start`) |
| BFF docker :5202 | **PASS** (healthy · `--skip-start`) |
| Android emulator Pixel_2 | **PASS** (booted · emulator-5554) |
| iOS sim iPhone 17 Pro Max | **booted** · app **missing** |
| `yarn e2e-qa-mobile` (1×) | **FAIL** · `ok:false` |

## CLI (1 run)

```text
cd /Users/mac/LINM-ORG/AI-Extension/AI-AutoCode
yarn e2e-qa-mobile -- --feature=van-de \
  --product-root=/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data \
  --ios-root=/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS \
  --android-root=/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android \
  --docker-dir=/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService \
  --bff-root=/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff \
  --cases=A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2 \
  --skip-start
```

**error:** `simctl launch FAIL` · `FBSOpenApplicationServiceErrorDomain code=4` · request to open `org.linmsoft.rmms` failed · `simctl get_app_container` → no such file (app not installed).

**HARD:** no 2nd CLI / Maestro / xcodebuild / assemble in this task.

## Device AC (mapped AC-VD-01..16)

| ID | Expect | Result |
|----|--------|--------|
| QA-01 / AC-VD-01 | Login → Home «Vấn đề» / shell Incident → `#sc-van-de` | **BLOCKED** (no launch) |
| QA-02 / AC-VD-02..03 | Title **Quản lý vấn đề** · segment · filter/chips/orgBand | **BLOCKED** |
| QA-03 / AC-VD-04..06 | Live GET cards · empty/error chrome · no mock | **BLOCKED** |
| QA-04 / AC-VD-07..09 | Filter sheet Apply → GET · chips persist · orgBand | **BLOCKED** |
| QA-05 / AC-VD-10..12 | banner.vis / FAB / checklist toast P1 write-nav | **BLOCKED** |
| QA-06 / AC-VD-13..14 | Map segment → peer ban-do · dual iOS/Android | **BLOCKED** |
| QA-07 / AC-VD-15..16 | Token/offline toast · no raw alert · no ERP.* | **BLOCKED** |

## Store Must

| Case | Store | Evidence | Result |
|------|-------|----------|--------|
| A11-LAUNCH | A11 | — (no PNG) | **FAIL** (not reached) |
| A10-BFF | A10 · P11 | — | **PASS** |
| A9-LOGIN | A9 · P10 | — (no PNG) | **FAIL** (not reached) |
| A3-CORE | A3 · A11 | — (no PNG) | **FAIL** (not reached) |
| P6-CORE | P6 · P11 | — (no PNG) | **FAIL** (not reached) |
| P6-CORE-2 | P6 | — (no PNG) | **FAIL** (not reached) |
| A4-IPAD | A4 | DEFER Phase 1 | DEFER |

## Maestro

| Flow | Path | Result |
|------|------|--------|
| iOS | `qa/e2e/ios.yaml` (CLI-managed) | **FAIL** · launch before Maestro |
| Android | `qa/e2e/android.yaml` (CLI-managed) | **FAIL** · not reached |

## Gaps

| ID | Note | Block complete? |
|----|------|-----------------|
| GAP-MOB-E2E-LAUNCH-01 | iOS sim missing `org.linmsoft.rmms` · simctl launch code=4 | **yes** |
| GAP-MOB-E2E-CAPTURE-01 | No CORE PNG · align deferred · skip_capture | **yes** (Pending capture) |
| GAP-MOB-E2E-VIS-01 | Skip vision / align Read (no A3/P6) | **yes** until re-capture |

## Align

- zone: `#sc-van-de` · DES-MOB-VD-LIST · INC-L
- reviewUrlIos / reviewUrlAndroid: prototype paths in STATUS
- live vs demo: **N/A** — no A3-CORE / P6-CORE
- Must: GAP-MOB-E2E-LAUNCH-01 · GAP-MOB-E2E-CAPTURE-01
- verdict visual: **blocked**

## Verdict

- CLI: **FAIL** · `ok:false` · 1 run
- store_qa: **skip_capture** (default on FAIL)
- next: Pending capture re-run when queue allows · review code may proceed with skip capture
- **cấm** mark DoR PASS / queue `completed` until E2E `ok:true` + CORE PNG + align
