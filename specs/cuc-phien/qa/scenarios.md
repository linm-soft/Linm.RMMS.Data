# QA — Scenarios — cuc-phien

> Status: **FAIL** · 2026-11-18T16:17:49.000Z · task `task_d63f365c`  
> method: `e2e runtime · yarn e2e-qa-mobile` · **1 lần** · **cấm** re-run CLI/Maestro/xcodebuild/assemble  
> ios_test_phase: `phase1_iphone` (autoApprove ON) · dest iPhone 17 Pro Max (Booted)

| | |
|--|--|
| Feature | `cuc-phien` |
| Title | Tuần kiểm |
| Role | `qa` |
| packKind | `list` |
| Verdict | **FAIL** |
| GAP | `GAP-QA-E2E-02` · simctl launch `org.linmsoft.rmms` |

## Device AC (pre-runtime)

| # | Scenario | Expect | Actual | Result |
|---|----------|--------|--------|--------|
| 1 | Cán bộ mở Tuần kiểm `#sc-cuc-phien` qua deep link `/cuc/phien?zone&from&to` | Title **Tuần kiểm** · filter khu·kỳ RO · list GET `patrol/sessions` | App **không launch** trên sim → không vào màn | **FAIL** |
| 2 | List real BFF (cấm demoItems) | Row từ BFF/DB hoặc empty chrome | Không capture | **FAIL** |
| 3 | Dual iOS+Android store CORE | PNG A3-CORE · P6-CORE · P6-CORE-2 đúng px | `qa/screens/` trống | **FAIL** |

## E2E screenshots

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| A10-BFF | BFF Mobile listen `:5202` | health OK | PASS (CLI) | **PASS** | — (no PNG) |
| A11-LAUNCH | Launch app trên iPhone 17 Pro Max | App mở ổn định | `simctl launch FAIL` FBSOpenApplicationServiceErrorDomain code=4 · `org.linmsoft.rmms` | **FAIL** | — |
| A9-LOGIN | Login demo `linm-soft` | Vào app sau login | Không chạy (blocked by launch) | **FAIL** | — |
| A3-CORE | CORE UX Tuần kiểm iPhone | Title + list/empty khớp prototype | Không PNG | **FAIL** | — |
| P6-CORE | CORE UX Android Pixel 2 | ≥1 phone shot core job | Không PNG | **FAIL** | — |
| P6-CORE-2 | CORE UX Android shot 2 | ≥2 phone shot | Không PNG | **FAIL** | — |

## Visual align (Step 2a)

- CLI PASS ≠ visual Aligned.
- **Read CORE PNG:** skipped — không có `A3-CORE.png` / `P6-CORE.png` (launch fail trước harvest).
- Verdict visual: **blocked** · **GAP-MOB-E2E-VIS-01** tránh bằng cách **không** claim Aligned.
- Design zones: `#sc-cuc-phien` · FILTER · ROW · EMPTY · ERROR (from design-compact).

## Store pack

- e2eQa=ON → **cấm** store_skip.
- Capture: **skip** (worker default khi CLI FAIL) · re-run chỉ từ Pending capture khi queue xong.
- PNG paths expected: `qa/screens/{A11-LAUNCH,A10-BFF,A9-LOGIN,A3-CORE,P6-CORE,P6-CORE-2}.png` · **missing**.

## CLI raw

```json
{
  "ok": false,
  "outDir": ".../specs/cuc-phien/qa/screens",
  "storeDir": ".../specs/cuc-phien/qa/store/cuc-phien",
  "steps": [{ "id": "A10-BFF", "result": "PASS", "store": ["A10", "P11"] }],
  "error": "simctl launch FAIL: Simulator device failed to launch org.linmsoft.rmms. (FBSOpenApplicationServiceErrorDomain code=4)"
}
```

## Notes

- API host `:5101` + Mobile.Bff `:5202` already listen (native RMMS.Serv / RMMS.Mobi) · `--skip-start`.
- Docker compose rebuild WebService hit NuGet 401 — không dùng; health host OK.
- Emulator Pixel_2 `emulator-5554` device · Maestro present · iPhone 17 Pro Max Booted.
- **Cấm** QA tự Dev fix · queue → `failed` · board `qa_fail_rollback`.
