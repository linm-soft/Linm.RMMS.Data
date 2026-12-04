# Review — Findings — cuc-khu

| Field | Value |
|-------|-------|
| feature | `cuc-khu` |
| packKind | `hub` |
| role | `review` · `/agent-review-mobile` |
| taskId | `task_266e15f9` |
| priorQa | `task_fa9a7019` · **failed** |
| writtenAt | `2026-11-19T11:48:31.000Z` |
| skillVersion | `2026.11.18.1` |
| rulesVersion | `2026.11.15.2` |
| autoApprove | ON |
| review_confirm | **fix_gaps** |
| align_confirm | **blocked** — no CORE PNG · GAP-MOB-E2E-VIS-01 |
| changeScope | `new_page` |
| lane | `mobile` |
| demo | N/A |

## Verdict

**fix_gaps** — chuỗi PO→Design→SA→TL→Dev **PASS** (hub 2-face RO · GET zone + infra overview · sibling CTA ha-tang/van-hanh · EmptyChrome+retry · VERIFY xcodegen+assembleDebug+BFF · A10-BFF PASS).  
**Block:** QA E2E FAIL · **GAP-QA-E2E-MOB-02** (`simctl launch` FAIL `org.linmsoft.rmms` · adb empty · early-stop) · **GAP-MOB-E2E-VIS-01** (không CORE PNG → **cấm** visual PASS) · store_capture=skip.  
**Không** Dev rework product · **Pending:** store bundle `com.drvn.rmms.store` + Pixel_2 adb stable → re-QA → CORE harvest → align.

## Gate matrix

| Gate | Result | Notes |
|------|--------|-------|
| Spec chain (data→po→design→sa→tl) | PASS | compact confirmed · UNCLEAR none · contentHash `0841d17a…` · changeScope=new_page |
| Dev dual (iOS+Android) | PASS | CucKhuView/Screen · LinmSegment 2-face · KPI/donut/office/summary/ops · EmptyChrome · T-IOS-CKH/T-AND-CKH · **cấm** invent/CRUD/ERP/mfeStdUrl |
| API live | PASS | GET `cuc/zones/{code}` + GET `cuc/zones/{code}/infrastructure` · BFF MobileApiProxy · A10-BFF PASS · Step 4b N/A |
| AC map CKH-AC-01..10 · AC-OUT-01 | PARTIAL | Dev DoD claim · E2E A11/A9/A3/P6 blocked → runtime unverified |
| Visual align vs prototype | FAIL | no PNG · screens=[] · store_capture=skip |
| E2E mobile | FAIL | 1 run HARD · GAP-QA-E2E-MOB-02 early-stop |
| Security / DTO / REAL | PASS* | Keychain/shared client · no forked API · no demoItems · IDOR N/A (hub RO) · *device list unproven → GAP-QA-REAL-01 OPEN |
| Step 4b / migration / e2e@review | N/A | VERIFY GATE · **cấm** |
| Twin / siblings | noted | cuc-ha-tang / cuc-van-hanh pending_confirm · **cấm** auto start |

## Gaps (fix)

| id | sev | owner | action |
|----|-----|-------|--------|
| GAP-QA-E2E-MOB-02 | block | QA | Boot Pixel_2 AVD · `adb devices` stable · re-run `/agent-qa-mobile` bundle `com.drvn.rmms.store` (không `org.linmsoft.rmms`) |
| GAP-MOB-E2E-VIS-01 | block | QA→Review | Capture A3/P6 CORE PNG rồi align vs `#sc-cuc-khu` proto |
| GAP-QA-STORE-01 | block | QA | A3-CORE harvest (depends MOB-02) |
| GAP-QA-STORE-03 | block | QA | P6-CORE harvest (depends MOB-02) |
| GAP-QA-REAL-01 | block | QA | Chứng BFF/DB on-device sau launch (A10 host only) |

## Non-gaps (PASS / debt)

- Dual NAV·SEG·WORK·AREA·EMPTY·ERROR·LOADING · `data-testid=cuc-khu` · face `mat=khu` local — OK (static)
- KPI grid + donut LinmChartHost + office bars + summary + opsTile 4 metric · sibling open ha-tang/van-hanh — OK dual
- Route `/cuc/:khuKey` · qs mat · BFF 1:1 zone+infra — OK · Step 4b N/A
- **cấm** invent API · CRUD · ERP.* · GIS · toolbar/export · dashboard/detail/board bind · mfeStdUrl — OK
- Soft debt: Android KPI tile bg `primary` vs iOS `card` (visual polish · không block product) · parent board `loadCucBoard` → `cucPaths.khu` = parent feature · optional soft last-200 cache not shipped

## Security + permission

| Check | Result |
|-------|--------|
| Token Keychain / EncryptedSharedPreferences | **PASS** — feature không touch token; shared session |
| Bearer + `X-Company-Id` | **PASS** — live GET qua BFF proxy · path `cuc/zones/{code}` (+ `/infrastructure`) |
| IDOR `{id}` | **N/A** — hub RO · no mutate |
| Location/camera Info.plist / Manifest | **N/A** — GPS/camera OUT |
| alert / plaintext token / forked API | **PASS** — EmptyChrome + retry only · no invent path |
| GAP-MOB-REAL-02 demoItems | **closed** — live UseCase dual (Dev compact) |

## UI align (vision)

| Zone | Result |
|------|--------|
| A3-CORE vs `#sc-cuc-khu` | **OPEN** — no PNG · GAP-MOB-E2E-VIS-01 |
| P6-CORE / P6-CORE-2 | **OPEN** — no PNG · GAP-QA-STORE-03 |
| demo-parity / align-ux Must | **OPEN** — blocked missing CORE |
| E2E crawl `--crawl` (5d) | **SKIP** — roleOnly=review · **cấm** e2e; prior QA launch FAIL |

**Cấm** `review_confirm` PASS khi CORE vision / store OPEN.

## Screens / zones

- DES-MOB-CUC-KHU `#sc-cuc-khu` · data-testid=`cuc-khu`
- zones: NAV · SEG · WORK · AREA · EMPTY · ERROR · LOADING · tabs: content segment 2 face
- reviewUrlIos: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/prototype/ios/index.html#sc-cuc-khu`
- reviewUrlAndroid: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/ui/prototype/android/index.html#sc-cuc-khu`
- PNG: **none** · peerStdUrl=— · mfeStdUrl=—

## review_confirm

```
review_confirm=fix_gaps
align_confirm=blocked
reason=GAP-QA-E2E-MOB-02 + GAP-MOB-E2E-VIS-01 · product/spec PASS · re-QA store+adb rồi align
autoApprove=ON
post_review=re_qa
next=/agent-qa-mobile (Pixel_2 adb stable · store bundle com.drvn.rmms.store) · cấm e2e ở review · cấm Dev rework trừ sau re-QA product fail
```

## Full paths

- findings: this file
- compact: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/handoff/review-compact.md`
- CAPTURE: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/qa/store/cuc-khu/CAPTURE.md`
- manifest: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/qa/store/cuc-khu/manifest.json`
- STATUS: `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-khu/STATUS.md`
