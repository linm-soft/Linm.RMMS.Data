# QA — Scenarios — dang-nhap

| | |
|--|--|
| Feature | `dang-nhap` |
| Title | [Mobile] Đăng nhập |
| Role | `qa` |
| method | `e2e runtime · yarn e2e-qa-mobile` (1 lần) |
| ios-phase | `phase1_iphone` (autoApprove) |
| verdict | **FAIL** |
| GAP | `GAP-QA-E2E-MOB-01` · simctl launch org.linmsoft.rmms |
| writtenAt | `2026-11-18T18:24:30.000Z` |
| taskId | `task_b503d164` |

## Device AC (shell login)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cold start chưa auth → màn `#sc-login` | Brand + form + Đăng nhập | Không launch được app trên sim | **FAIL** |
| 2 | Điền `#f-user`/`#f-pass` demo → `#btn-login` | POST auth/login · vào DES-MOB-HOME-STUB | Chưa chạy Maestro (sim launch fail) | **FAIL** |
| 3 | Sai mật khẩu | Toast fail · không alert native | Chưa capture | **FAIL** |
| 4 | Offline / BFF down | Toast offline | A10-BFF probe PASS; UI chưa verify | **FAIL** |
| 5 | Quên mật khẩu? | Sibling stub · không ship forgot API | Chưa capture | **FAIL** |

## E2E screenshots

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | BFF/API reachable | :5202/:5101 listen | Probe **PASS** | **PASS** | — (no PNG) |
| A11-LAUNCH | Launch iOS app trên sim 6.9" | App foreground `#sc-login` | `simctl launch FAIL` FBSOpenApplicationServiceErrorDomain code=4 · org.linmsoft.rmms | **FAIL** | — |
| A9-LOGIN | Login demo linm-soft | Form fill + submit | Không chạy (stop sau launch) | **FAIL** | — |
| A3-CORE | Core UX login iPhone | PNG core job | Không harvest | **FAIL** | — |
| P6-CORE | Play phone shot 1 | 1080×1920 live | Không harvest | **FAIL** | — |
| P6-CORE-2 | Play phone shot 2 | 1080×1920 live | Không harvest | **FAIL** | — |

## Align-ux (Step 2a)

| Check | Result | Notes |
|-------|--------|-------|
| Read A3-CORE / P6-CORE vs demo `#sc-login` | **SKIP** | Không có PNG · **cấm** PASS visual |
| Title / tính năng / end-user | **FAIL** | Chưa chứng được việc cán bộ đăng nhập |
| GAP-MOB-E2E-VIS-01 | N/A | Không bỏ vision cố ý — thiếu PNG do launch |

## Store pack

| Slot | Result | Notes |
|------|--------|-------|
| A11 / A3 / A9 / A10 | **FAIL** / A10 PASS | Capture skip (1-run HARD) |
| P6-CORE / P6-CORE-2 | **FAIL** | Không PNG store-px |
| store_skip | **cấm** (e2eQa=ON) | Worker skip capture → Pending capture sau queue |

## Notes

- CLI JSON: `ok:false` · steps chỉ `A10-BFF=PASS` · error simctl launch.
- **Cấm** rerun Maestro / xcodebuild / assemble trong task này.
- Next: queue `failed` → board `qa_fail_rollback` · Dev fix launch rồi Pending capture.
