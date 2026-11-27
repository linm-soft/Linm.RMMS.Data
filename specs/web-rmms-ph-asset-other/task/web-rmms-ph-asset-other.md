# Team lead — Task pack — web-rmms-ph-asset-other

| | |
|--|--|
| Feature | `web-rmms-ph-asset-other` |
| Title | Tài sản khác (Mobile hub placeholder) |
| packKind | `list` |
| changeScope | `edit_page` |
| formPattern | Mobile hub placeholder · N/A ERP Modal/Slideout · N/A Kind B |
| Role | `team_lead` |
| skillVersion | `2026.09.05.03` |
| contentHash | `sha256:269c7c518079003ba53bad6ee15bcb5f14b805811fa620718af73015a156648d` |
| sourceFormReady | `no` |
| taskId | `task_6c16c914` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*`) |
| Status | **ready** · writtenAt `2026-11-14T14:32:00.000Z` |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| be | `D:/AI-QLBD/Linm.RMMS.WebService` · DOMAIN-MAP → Asset/`asset` · **cấm ERP.*** |
| bff | Mobile.Bff `:5202` · **cấm** Web BFF client |
| mfeStdRoute | `/web-rmms-ph-asset-other` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-asset-other` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-asset-other/ui/prototype/index.html` |
| design_confirm | `approve` |
| solution_confirm | `approve` |

## Scope HARD

- **P1 = giữ** hub tile `other` / LOOKUP `assetOther` + `assetOtherSub` + `placeholder` · `data-placeholder=1` · copy «Chưa có màn hình.»
- **Cấm** Nav `/cuc/tai-san/khac` · **cấm** fake list · **cấm** Live GET bind
- **Cấm** siblings · ≠ ph-net `road-routes`
- Alias `/web-rmms-ph-asset-other` = **hub-focus stub** (GAP-PH-ROUTE-ALIAS) · không mount list
- cite only (không gọi P1): `GET …/integration/asset-types` · `GET …/asset/road-assets`
- entity/migration/Step 4b: **none** · write Out · **cấm** invent `PhAssetOther*` · **cấm** gán mã type
- GAP-PH-ASSET-TYPE-CODE · GAP-PH-LIST-API → BE/SA re-pass **trước Live** (non-blocking placeholder DoD)
- GAP-PH-DOMAIN-MAP ownership closed · Live deferred · NOTE-META: Dev meta-only · **cấm** Nav list P1

## route_confirm

| Route | Action | Notes |
|-------|--------|-------|
| `/cuc/tai-san` | **keep** | PH-HUB product hub |
| `/hoat-dong/tai-san` | **keep** | PH-HUB-TWIN |
| `/cuc/tai-san/khac` | **deferred** | PH-LIST · không mở P1 |
| `/web-rmms-ph-asset-other` | **confirm stub** | PH-STD hub-focus · peerStd = mfeStd |
| `/dang-nhap?next=` | **keep** | PH-AUTH |
| `/cuc` + hotline | **keep** | PH-PUBLIC |

`route_confirm=approve` (autoApprove) · URL mới = alias stub only · không đăng ký list path P1.

## T-* assignment

| id | owner | deps | DoD (PASS) | status |
|----|-------|------|------------|--------|
| **T-FE-01** | Dev | — | PH-HUB + PH-HUB-TWIN: tile `other` giữ `assetOther`/`assetOtherSub`/`placeholder` · `data-placeholder=1` · **không** Nav list · **không** đổi siblings | pending |
| **T-FE-02** | Dev | T-FE-01 | PH-STD `/web-rmms-ph-asset-other`: hub-focus stub (cùng hành vi hub / focus tile other) · **không** mount list · phone ≤430 | pending |
| **T-FE-03** | Dev | — | PH-AUTH: `/dang-nhap?next=` khi cần · PH-PUBLIC `/cuc`+hotline giữ mở · không regress | pending |
| **T-BE-01** | Dev | — | **SKIP P1** · không gọi Live API · không entity/migration · không invent DTO · cite-only documented | skip |
| **T-QA-01** | QA | T-FE-01..03 | scenarios: placeholder visible · cấm Nav list · alias hub-focus · auth/public keep · ≠ ph-net · E2E queued | pending |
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
| hub.assetOther | Placeholder | T-FE-01 · T-FE-02 |
| hub.assetOtherSub | Text RO | T-FE-01 |
| hub.placeholder | Text RO | T-FE-01 |
| list.* | — | N/A P1 · T-BE-01 skip |
| auth.gate | Navigate | T-FE-03 |
| std.alias | PH-STD | T-FE-02 |

## Out of scope (P1)

- Live list `/cuc/tai-san/khac` · filterBar Kind B · DES-GRID · Modal/Slideout ERP
- BE entity / migration / Step 4b · Web BFF · ERP.* controllers
- Nav siblings · ph-net road-routes · invent PhAssetOther*

## Handoff next

- **Dev** → `implement/web-rmms-ph-asset-other.md` · chỉ T-FE-* · T-BE-01 skip
- **QA** → `qa/scenarios.md` + E2E (e2eQa queued) · **cấm** TL chạy e2e
- compact: `handoff/team_lead-compact.md`

## Prior (compact)

- data_analy · po · design · sa — all `confirmed` · contentHash match
- Full: chỉ khi UNCLEAR / version lệch

## Notes

- retry SSOT: `tl-retry-ssot-rereview` N/A (first pass)
- changeScope HARD = `edit_page` · Mobile Activity MFE
- 1 lock / feature · roles sau = pending đến lượt
