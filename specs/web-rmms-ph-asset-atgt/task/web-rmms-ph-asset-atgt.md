# Team lead — Task pack — web-rmms-ph-asset-atgt

| | |
|--|--|
| Feature | `web-rmms-ph-asset-atgt` |
| Title | Hệ thống ATGT (Mobile hub placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B |
| Role | `team_lead` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:5a21fa708e75d3235cf5b9791abb511d6a56a174fe4948e802489519cc9f1d56` |
| sourceFormReady | `no` |
| taskId | `task_769566b6` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*`) |
| Status | **ready** · writtenAt `2026-11-14T14:06:57.417Z` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP → Asset · **cấm ERP.*** |
| bff | Mobile.Bff `:5202` · **cấm** Web BFF client |
| mfeStdRoute | `/web-rmms-ph-asset-atgt` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-atgt` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-atgt/ui/prototype/index.html` |
| design_confirm | `approve` |
| solution_confirm | `approve` |

## Scope HARD

- **P1 = giữ** hub tile `atgt` / LOOKUP `assetAtgt` + `assetAtgtSub` + `placeholder` · `data-placeholder=1` · copy «Chưa có màn hình.»
- **Cấm** Nav `/cuc/tai-san/he-thong-atgt` · **cấm** fake list · **cấm** Live GET bind
- **Cấm** siblings · ≠ ph-net `road-routes` · ≠ Safety `/cuc/atgt`
- Alias `/web-rmms-ph-asset-atgt` = **hub-focus stub** (GAP-PH-ROUTE-ALIAS) · không mount list
- cite only (không gọi P1): `GET …/integration/asset-types` · `GET …/asset/road-assets`
- entity/migration/Step 4b: **none** · write Out · **cấm** invent `PhAssetAtgt*` · **cấm** gán mã type
- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API → BE/SA re-pass **trước Live** (non-blocking placeholder DoD)

## route_confirm

| Route | Action | Notes |
|-------|--------|-------|
| `/cuc/tai-san` | **keep** | PH-HUB product hub |
| `/hoat-dong/tai-san` | **keep** | PH-HUB-TWIN |
| `/cuc/tai-san/he-thong-atgt` | **deferred** | PH-LIST · không mở P1 |
| `/web-rmms-ph-asset-atgt` | **confirm stub** | PH-STD hub-focus · peerStd = mfeStd |
| `/dang-nhap?next=` | **keep** | PH-AUTH |
| `/cuc` + hotline | **keep** | PH-PUBLIC |

`route_confirm=approve` (autoApprove) · URL mới = alias stub only · không đăng ký list path P1.

## T-* assignment

| id | owner | deps | DoD (PASS) | status |
|----|-------|------|------------|--------|
| **T-FE-01** | Dev | — | PH-HUB + PH-HUB-TWIN: tile `atgt` giữ `assetAtgt`/`assetAtgtSub`/`placeholder` · `data-placeholder=1` · **không** Nav list · **không** đổi siblings | pending |
| **T-FE-02** | Dev | T-FE-01 | PH-STD `/web-rmms-ph-asset-atgt`: hub-focus stub (cùng hành vi hub / focus tile ATGT) · **không** mount list · phone ≤430 | pending |
| **T-FE-03** | Dev | — | PH-AUTH: `/dang-nhap?next=` khi cần · PH-PUBLIC `/cuc`+hotline giữ mở · không regress | pending |
| **T-BE-01** | Dev | — | **SKIP P1** · không gọi Live API · không entity/migration · không invent DTO · cite-only documented | skip |
| **T-QA-01** | QA | T-FE-01..03 | scenarios: placeholder visible · cấm Nav list · alias hub-focus · auth/public keep · ≠ Safety hub · E2E queued | pending |
| **T-RV-01** | Review | T-QA-01 | findings vs design/sa · GAP open documented · no Live invent | pending |

## FormMode → API (P1)

| Mode | API | Notes |
|------|-----|-------|
| Placeholder hub | **none** | no Live GET/write |
| List Live | deferred | GAP-PH-LIST-API · GAP-PH-ASSET-TYPE-CODE |
| Write / map | Out | — |

## Inventory → task map

| id | controlHint | task |
|----|-------------|------|
| hub.assetAtgt | Placeholder | T-FE-01 · T-FE-02 |
| hub.assetAtgtSub | Text RO | T-FE-01 |
| hub.placeholder | Text RO | T-FE-01 |
| list.* | — | N/A P1 · T-BE-01 skip |
| auth.gate | Navigate | T-FE-03 |
| std.alias | PH-STD | T-FE-02 |

## Out of scope (P1)

- Live list `/he-thong-atgt` · filterBar Kind B · DES-GRID · Modal/Slideout ERP
- BE entity / migration / Step 4b · Web BFF · ERP.* controllers
- Nav sang Safety `/cuc/atgt` · ph-net road-routes · sibling tiles

## Handoff next

- **Dev** → `implement/web-rmms-ph-asset-atgt.md` · chỉ T-FE-* · T-BE-01 skip
- **QA** → `qa/scenarios.md` + E2E (e2eQa queued) · **cấm** TL chạy e2e
- compact: `handoff/team_lead-compact.md`

## Prior (compact)

- data_analy · po · design · sa — all `confirmed` · contentHash match
- Full: chỉ khi UNCLEAR / version lệch

## Notes

- retry SSOT: `tl-retry-ssot-rereview` N/A (first pass)
- changeScope HARD = `edit_page` · Mobile Activity MFE
- 1 lock / feature · roles sau = pending đến lượt
