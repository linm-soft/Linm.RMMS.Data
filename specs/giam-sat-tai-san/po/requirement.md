# PO — Requirement — giam-sat-tai-san

> Status: **confirmed** · task `task_4526fedc` · roleOnly `po` · `/agent-po-mobile`  
> Prior: data_analy `confirmed` · compact `handoff/data_analy-compact.md` · hash skip (cấm re-scan demo)  
> autoApprove=ON · e2eQa=ON (queued `/agent-qa*` only)

| | |
|--|--|
| Feature | `giam-sat-tai-san` |
| Title | [Mobile] Thông tin tài sản (Giám sát) |
| Role | `po` · `/agent-po-mobile` |
| packKind | **hub** |
| changeScope | `new_page` |
| lane | mobile (iOS + Android) · **cấm** mfeStdUrl · **cấm** ERP.* |
| BY-URL | `/giam-sat/tai-san` → `SuperviseAssetDashPage` |
| Parent | `giam-sat` (list) |
| Peer | ≠ AssetHub `tai-san` · ≠ `cuc-tai-san` — **không gộp UX** |
| Demo | **N/A** |
| BE | `Linm.RMMS.WebService` · DOMAIN-MAP Gis · BFF `GET gis/summary-by-type` |

## 1. Goal / DoD

Người giám sát mở native `/giam-sat/tai-san` → **dash count by type** Live từ `GET gis/summary-by-type` (total + type rows), dual chrome iOS/Android khớp web `SuperviseAssetDashPage`, guest gate / empty / error+Retry đúng AC.

**DoD P1:** mở slug = `totalCount` (hoặc sum) + rows Live · không fake counts · không typed CRUD · không FilterBar/export · không WebView · typeRow → `tai-san-danh-sach?type=` · segMap → `ban-do`.

## 2. Out of scope (HARD)

| OUT | Lý do |
|-----|-------|
| Invent `api/v1/giam-sat-tai-san` | BY-URL owner · path Gis live |
| Primary `asset/road-assets/summary-by-type` | peer AssetHub — **không** bind trên hub này |
| Typed CRUD / invent popup | hub RO + nav only |
| FilterBar / export | GAP-MOB-ACT-07 · không trên hub |
| ERP.* | DOMAIN-MAP Gis |
| mfeStdUrl / WebView | native only |
| Gộp AssetHub `tai-san` / `cuc-tai-san` | khác URL-MAP · wallet/tiles |
| Hardcode / demoItems counts khi BFF OK | GAP-MOB-REAL-02 |
| Re-enqueue sibling list/map | GAP-MOB-ACT-06 · STATUS cite **done** |
| Map engine trên slug | segment → sibling `ban-do` |
| POST trên slug | refresh GET only |

## 3. Actors & entry

| Actor | Entry |
|-------|-------|
| Giám sát / điều hành (auth) | Shell → `giam-sat` → tile **Thông tin tài sản** · deep link `/giam-sat/tai-san` |
| Guest | Empty + CTA **Đăng nhập** → `/dang-nhap` |
| Back | pop → `giam-sat` list |

## 4. Screens / zones (GSTS-*)

| Zone | Label | controlHint | Notes |
|------|-------|-------------|-------|
| GSTS-00 | Entry | HubTile / Nav | từ parent `giam-sat` |
| GSTS-01 | TopBar | BackButton + NavTitle «Thông tin tài sản» | dual · LOOKUP fixed |
| GSTS-02 | Guest | Empty + PrimaryButton «Đăng nhập» | → `/dang-nhap` |
| GSTS-03 | Segment | Danh sách · Bản đồ | list on · map → `/ban-do` |
| GSTS-04 | Total | Text «Tổng số» + count | Live `totalCount` / sum · vi-VN |
| GSTS-05 | Type rows | ListRow / RichCard | icon · label · count · tap → list `?type=` |
| GSTS-06 | Empty | EmptyState + hint | hub **vẫn mở** · cấm fake |
| GSTS-07 | Error | Error + PrimaryButton «Thử lại» | re-GET · cấm fake |

`#sc-supervise-asset-dash` · `reviewUrl` = Design next (`prototype/ios|android`).

## 5. Action tree (1 action = 1 feature)

| feature | action | enqueue |
|---------|--------|---------|
| **`giam-sat-tai-san`** | Dash Thông tin tài sản (owner hub) | **this** |
| `giam-sat` | Back / parent list | không |
| `tai-san-danh-sach` | List theo loại (`?type=`) | **cite** STATUS=`done` · **cấm** re-enqueue |
| `ban-do` | Segment Bản đồ | **cite** STATUS=`done` · **cấm** re-enqueue |
| `dang-nhap` | Guest CTA | không |
| `tai-san` AssetHub / `cuc-tai-san` | peer khác | **cấm** |

Chrome same-slug (title, total, type display, loading, empty, error, retry, segList on) = **không** enqueue.

## 6. Data bind (cite analy §A+§B)

| uiField | Source | Notes |
|---------|--------|-------|
| totalCount | `GET gis/summary-by-type` → `totalCount` / `sum(items.count)` | appear / retry |
| typeRow | `items[]` · `type` · `count` · `assetCode?` | sort count desc · drop empty `type` |
| typeName | derived `assetTypeLabel(type)` | client map · **không** invent label API |
| typeIcon | `assetCode` / fallback | client mapAssetIcons |
| typeCount | `count` | Live |
| segList / segMap | local nav | map → sibling |
| guest* | local auth / token | Keychain / Encrypted |
| btnRetry | re-GET | same path |

Prefix: `mobile-bff/api/v1` · sameMobile yes · **cấm** invent resource · **cấm** primary road-assets summary trên hub.

## 7. Device AC (hub · no OMS map on slug)

| ID | AC |
|----|-----|
| AC-AUTH | Guest → Empty + Đăng nhập · auth → load summary |
| AC-LOAD | Appear → Progress «Đang tải…» → bind Live |
| AC-TOTAL | `shownTotal = totalCount ?? sum(items.count)` · vi-VN |
| AC-ROWS | Rows = items (non-empty type) · sort count desc · dual RichCard/ListRow |
| AC-NAV-TYPE | Tap row → `tai-san-danh-sach?type={type}` (sibling done) |
| AC-NAV-MAP | segMap → `/ban-do` (sibling done) · **không** fork map UX |
| AC-EMPTY | 0 loại → EmptyState + hint · hub mở · **cấm** fake |
| AC-ERR | GET fail → error + Retry · **cấm** fake counts |
| AC-OFFLINE | Offline = same AC-ERR |
| AC-DUAL | iOS/Android chrome khớp SuperviseAssetDashPage (Back · Title · Segment · Total · Rows) |
| AC-PEER | **không** wallet/tiles AssetHub · **không** CRUD |
| AC-LEAVE | dirty N/A RO · **cấm** leave alert |

## 8. PO decisions (open Q từ analy · autoApprove)

| GAP / Q | Decision |
|---------|----------|
| **GAP-MOB-GSTS-LABEL-01** | Label/icon = **client map** (assetTypeLabels / mapAssetIcons shared MFE) · Design owns visual · Dev bind derived · **cấm** invent label API |
| **GAP-MOB-GSTS-NAV-01** | Route native `/giam-sat/tai-san` · owner this pack · confirmed |
| **NAV-01 sibling** | `tai-san-danh-sach` STATUS=`done` · `ban-do` STATUS=`done` → **cite only** · **cấm** re-enqueue |
| **GAP-MOB-GSTS-PEER-01** | Hub giám sát dash only · ≠ AssetHub `tai-san` |
| **GAP-MOB-GSTS-CRUD-01** / **GAP-MOB-GSTS-DATA-01** | RO + GET `gis/summary-by-type` only |
| UNCLEAR live path | **none** — hash skip · không AskQuestion |

## 9. Handoff → Design

| Field | Value |
|-------|-------|
| DoD | GSTS-00…07 dual chrome · Live total/rows · guest/empty/error |
| controlHint | GSTS-* từ `_data-analy/giam-sat-tai-san-control-hint.md` |
| Prototype | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · zone ids only |
| OUT | invent API · CRUD · FilterBar · ERP · mfeStdUrl · gộp AssetHub · fake counts |
| Next | `/agent-design-mobile` · **cấm** start Dev/QA trong task PO |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T01:56:00.000Z |
| versionGate | ok |
| priorAnalyHash | sha256:giam-sat-tai-san-control-hint-20261119 |
| status | confirmed |
| taskId | `task_4526fedc` |
| changeScope | new_page |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
