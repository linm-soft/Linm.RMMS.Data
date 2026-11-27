# Review — Findings — web-rmms-ph-net

| | |
|--|--|
| Feature | `web-rmms-ph-net` |
| Title | Hệ thống đường bộ thuộc Cục Đường bộ Việt Nam quản lý |
| Role | `review` · `/agent-review` |
| Mode | `review_only` · surface=`list` (phone List+Detail RO) |
| packKind | `list` · changeScope=`edit_page` |
| schemaVersion | `1` |
| skillVersion | `2026.09.19.01` |
| contentHash | `sha256:c4ac2d74283001c3de59efa43dbfa65b942eee85ef7ef888ca18b7398a42cd6e` |
| reviewHash | `sha256:rev-ph-net-20261114-r1` |
| reviewedAt | `2026-11-14T04:56:00.000Z` |
| taskId | `task_763877f8` |
| review_confirm | **accept** (autoApprove=ON) |
| Status | **done** |

## Scope

- Phone ≤430 List(+Detail RO) · Kind B DES-GRID / filterBar / form CRUD = **N/A** (WAIVE REV-UI-FILTER-* / FORM-GRID / CRUD-EMPTY write).
- Live shell: **cấm** `start:std` ở role review — evidence = QA `_capture_ph_net.result.json` S0/S1/QA-20 PASS + code read FE.
- Surfaces: QUERY · SEC · UI-FN · BE-FN.

## Gate summary

| Gate | Verdict | Notes |
|------|---------|-------|
| QUERY | PASS | GET list/search/{id} · pageSize clamp · encodeURI · no invent PhNet* path |
| SEC | PASS | token gate → `/dang-nhap?next=` · RO only · no alert/confirm · Mobile.Bff |
| UI-FN Kind B | N/A | phone list · no LinErpListFilterBar / DES-GRID |
| UI chrome / VI | PASS | VN labels · no CREATE / mojibake · toast not native |
| UI shell (LAYOUT-06) | PASS (QA) | S0 list+rows · S1 detail · QA-20 hub · not blank |
| BE-FN | PASS | Integration `road-routes*` RO · DOMAIN-MAP · no migration |
| CRUD write | N/A | P1 RO only |

## Findings

| ID | Class | Severity | Where | Repro | Fix hint |
|----|-------|----------|-------|-------|----------|
| REV-UI-01 | ui-fn | P3 | list S0 first rows · detail S1 | Live dump: row/detail `code`/`name` hiện `-` trên segment (Kind=`KHAC`) trong khi QL.* rows OK | BE/DTO segment thiếu Code/Name hoặc FE map fallback; lọc `routeKind=KHAC` / hide dash — **không block accept** |
| REV-UI-02 | ui-fn | P3 | NetList/Detail + shell | Text dump trùng title «Mạng lưới…» / «Chi tiết tuyến» (shell `useShellPageTitle` + page `<h1>`) | Ẩn page `<h1>` khi shell đã set title · hoặc bỏ shell title — soft UX |

**P0/P1:** none · **P2:** none · **P3:** 2 soft

## QUERY

- Client `phNetEndpoint`: `GET /integration/road-routes` · `/search` · `/{id}` only · `pageSize` ∈ {10,20,50,100}.
- `normalizeDto` drop row thiếu `id`/`code` · detail `encodeURIComponent`.
- Không N+1 invent · không POST/PUT/DELETE.

## SEC

- `hasAccessToken()` → Navigate `netLogin` (`next=/cuc/mang-luoi`).
- `foreignRolePath` allow `/cuc/mang-luoi*` (QA closed GAP-PH-FOREIGN-ROLE).
- Không `window.alert`/`confirm` · errors `dispatchAppToast`.
- Không ERP.* · không Web BFF client · secrets: none in feature paths.

## UI-FN

- Zones PH-HUB / PH-01..05 / PH-10 / PH-AUTH khớp compact.
- Hub `hub.net` → `/cuc/mang-luoi` · alias `/web-rmms-ph-net` → product (GAP-PH-ROUTE-ALIAS closed).
- QA e2eQa PASS S0/S1/QA-20 · PNG hashes distinct · runtimeUrl live (not static-only).
- Soft P3: REV-UI-01 · REV-UI-02 — deferred debt · **không** `fix_gaps`.

## BE-FN

- SA FormMode↔API: list/detail RO · entity/migration none · KEEP.
- Paths Integration `road-routes*` — khớp DOMAIN-MAP · GAP-PH-DOMAIN-MAP resolved.

## review_confirm

**accept** — autoApprove=ON · next chain stop (roleOnly) · debt P3 optional Dev later.

## Evidence

- QA compact: `handoff/qa-compact.md` · `qa/screens/_capture_ph_net.result.json`
- Code: `src/pages/WebRmmsCucPublic/Net{List,Detail}Page.tsx` · `src/services/phNet/endpoint.ts` · `index.tsx` alias
- Prior compact all confirmed · hash unchanged

## Cấm (honored)

- implement · e2e / start:std · Step 4b · ERP.* · phase=done pipeline
