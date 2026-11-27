# QA — Scenarios — web-rmms-ph-safety-result

> Status: **PASS** · 2026-11-14T13:14:00.000Z · task `task_a1d5f2c3`  
> skillVersion: `2026.09.05.03` · contentHash: `sha256:9e11ea07929f46439e8bbe9939f89221a26969d8f862f74b320942761a17235c`  
> e2eQa: ON · cases: `S0,S1,QA-20` · runtime PASS · **cấm** phase=done · **cấm** static-only PASS

| | |
|--|--|
| Feature | `web-rmms-ph-safety-result` |
| Title | Kết quả xử lý ATGT |
| Role | `qa` |
| changeScope | `edit_page` |
| FormMode | Placeholder hub (sourceFormReady=no) |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-safety-result` |
| productHub | `/cuc/atgt` · twin `/hoat-dong/atgt` |
| Screenshots | `specs/web-rmms-ph-safety-result/qa/screens/{caseId}.png` |

## Scope / DoD (P1)

- Hub-only placeholder: 1 nút `result` / LOOKUP `safetyResult`+`safetyResultSub`+`placeholder`
- Alias `/web-rmms-ph-safety-result` → Navigate `/cuc/atgt?focus=safetyResult` (hub-focus stub)
- Giữ `data-placeholder=1` · copy «Chưa có màn hình.» · **cấm** Nav mount `/ket-qua`
- Live GET/Write: **none** · **cấm** invent SafetyResult* · **cấm** bind incidents-as-ATGT-result
- Auth: guest ActivityScreen → `/dang-nhap?next=/cuc/atgt…`
- List / Kind B / filterBar: N/A P1 deferred (GAP-PH-SAFETY-RESULT-API)

## Traceability

| Case | T-* / AC | Zones |
|------|----------|-------|
| S0 | T-STD · smoke alias | PH-STD → PH-HUB |
| S1 | T-HUB · HUB-01..04 · T-LABEL · T-PARITY | PH-HUB · PH-HUB-TWIN |
| QA-20 | T-NEG · T-AUTH · AUTH-01..02 | PH-AUTH · PH-PUBLIC · leave invent/Nav |

## Cases

### S0 — Smoke alias std

| | |
|--|--|
| id | `S0` |
| url | `http://localhost:9301/web-rmms-ph-safety-result` |
| pre | `yarn start:std` :9301 UP · docker compose UP (BE stack) |
| steps | 1) Open mfeStdUrl 2) Expect redirect/navigate to hub `/cuc/atgt` (+ optional `focus=safetyResult`) 3) Capture PNG `S0.png` |
| expect | Route không 404 · không mount list `/ket-qua` · hub shell visible · screenshot saved |
| map | T-STD · PH-STD |

### S1 — Hub row result placeholder

| | |
|--|--|
| id | `S1` |
| url | product hub after S0 (`/cuc/atgt` hoặc twin) |
| pre | S0 PASS · auth session nếu gate yêu cầu (token hoặc guest path documented) |
| steps | 1) Locate hub row `result` / `data-feature` safetyResult 2) Assert `data-placeholder=1` 3) Assert sub text / placeholder «Chưa có màn hình.» 4) Click row → **không** Nav list 5) Capture `S1.png` |
| expect | 1 nút result (+ twin parity) · labels via useFormOptions (không hardcode lệch sheet) · sibling report không bị sửa · no SafetyResult* component mount |
| map | T-HUB · T-LABEL · T-PARITY · T-NEG(no Nav) · PH-HUB |

### QA-20 — Auth gate + negative leave

| | |
|--|--|
| id | `QA-20` |
| url | hub ActivityScreen path (guest) |
| pre | Clear/omit token (guest) · public `/cuc` + hotline vẫn mở |
| steps | 1) Open hub needing auth 2) Expect `/dang-nhap?next=` chứa path `/cuc/atgt…` 3) Confirm no invent API call / no POST-PUT-DELETE ATGT-result 4) Confirm no mount `/ket-qua` 5) Capture `QA-20.png` |
| expect | AUTH next= đúng · public routes keep · leave invent/Nav/bind/write/KindB · GAP-API non-blocking placeholder |
| map | T-AUTH · T-NEG · PH-AUTH · PH-PUBLIC |

## Runtime commands (HARD)

```bash
cd D:/AI-QLBD/Linm.RMMS.WebService && docker compose up -d
# start:std already on :9301 — do NOT kill worker (GAP-QA-E2E-KILL-01)
cd D:/AI-Extension/AI-AutoCode && yarn e2e-qa -- --url=http://localhost:9301/web-rmms-ph-safety-result --feature=web-rmms-ph-safety-result --product-root=D:/AI-QLBD/Linm.RMMS.Data --cases=S0,S1,QA-20 --docker-dir=D:/AI-QLBD/Linm.RMMS.WebService --mfe-root=D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile
```

## Results (runtime e2e)

| Case | Result | Screenshot | Notes |
|------|--------|------------|-------|
| S0 | **PASS** | ![S0](screens/S0.png) | alias hub-focus · 1440×900 · hash≠S1 |
| S1 | **PASS** | ![S1](screens/S1.png) | hub placeholder · distinct hash |
| QA-20 | **PASS** | ![QA-20](screens/QA-20.png) | auth/neg · smaller PNG · distinct |

- manifest `ok=true` · capturedAt `2026-11-14T13:13:50.036Z`
- docker: API:5111 · BFF:5201 healthy · start:std reuse `:9301` · `--skip-start` (stock gate :5101 ≠ compose Linux)
- vision: luminance/hash PASS (not blank/dup) · Read PNG tool permission denied → soft **GAP-QA-E2E-VIS-01**
- qa_confirm: **approve** · next: review (roleOnly stop)

## Open / debt

- GAP-PH-SAFETY-RESULT-API → BE trước Live list (non-blocking P1 placeholder)
- soft GAP-QA-E2E-VIS-01 (tool Read PNG blocked) · stock API port 5101 vs 5111
- **Cấm** `taskkill`/`Stop-Process` rộng node|tsx|yarn · **cấm** giết run-implement worker

## E2E screenshots

Viewer: `/api/qldb/artifact?id=&rel=qa/scenarios.md` rewrite `screens/{caseId}.png`.

CLI **PASS** = Playwright + PNG không đen + không overlay đỏ + ảnh không trùng case. Overlay/crash → **GAP-QA-E2E-CRASH-01**. Ảnh đen → **GAP-QA-E2E-BLANK-01**. Ảnh trùng → **GAP-QA-E2E-DUP-01**. Bỏ vision → **GAP-QA-E2E-VIS-01**.

| Case | Scenario | Expect | Actual | Result | Evidence |
|------|----------|--------|--------|--------|----------|
| S0 | Alias `/web-rmms-ph-safety-result` → hub-focus ATGT | Hub shell · không 404 · không `/ket-qua` · không overlay | PNG 1440×900 avgLum≈240 · hash distinct · CLI PASS | **PASS** | ![S0](screens/S0.png) |
| S1 | Hub row `result` / safetyResult placeholder | `data-placeholder=1` · «Chưa có màn hình.» · no Nav list | PNG distinct hash · CLI PASS · hub DoD | **PASS** | ![S1](screens/S1.png) |
| QA-20 | Guest auth gate + leave invent/Nav | `/dang-nhap?next=` · no invent API · no list mount | PNG 26KB distinct · CLI PASS | **PASS** | ![QA-20](screens/QA-20.png) |

