# Data-analy — giam-sat-tai-san (controlHint · mobile Thông tin tài sản `/giam-sat/tai-san`)

| | |
|---|---|
| feature | `giam-sat-tai-san` |
| title | [Mobile] Thông tin tài sản (Giám sát) |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** |
| changeScope | `new_page` |
| status | **done** |
| taskId | `task_fece9d2c` |
| demo | **N/A** |
| ctx | `docs/context/features/giam-sat-tai-san.md` · BY-URL `/giam-sat/tai-san` → `SuperviseAssetDashPage` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsSupervise/SuperviseAssetDashPage.tsx` |
| generatedAt | `2026-11-19T18:54:00.000Z` |

**Cấm:** invent `api/v1/giam-sat-tai-san` · typed CRUD · FilterBar/export · ERP.* · mfeStdUrl · WebView · fake counts · gộp AssetHub `tai-san` · overwrite list owner `giam-sat` · bind `asset/road-assets` trên hub.

## Skill packet — 4 file

| File | Step |
|------|------|
| **file này** | 4–5 controlHint + tech |
| [`giam-sat-tai-san-bff-endpoints.md`](giam-sat-tai-san-bff-endpoints.md) | 6 BFF |
| [`giam-sat-tai-san-action-tree.md`](giam-sat-tai-san-action-tree.md) | 7 tree |
| [`giam-sat-tai-san-real-data.md`](giam-sat-tai-san-real-data.md) | 6b real-data |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + SuperviseAssetDashPage + Gis) | Surface |
|----|---------|---------------------------------------------|---------|
| GAP-MOB-GSTS-NAV-01 | slug specs draft | Native route `/giam-sat/tai-san` · dash count by type | screen |
| GAP-MOB-GSTS-DATA-01 | — | GET `gis/summary-by-type` · total + rows | BFF |
| GAP-MOB-GSTS-PEER-01 | AssetHub `tai-san` khác UX | **không** wallet/tiles · chỉ dash giám sát | share |
| GAP-MOB-GSTS-CRUD-01 | — | **cấm** typed CRUD new_page (hub RO + nav) | pack |

**OUT:** invent path · ERP · CRUD road-assets · FilterBar · export · gộp `cuc-tai-san`.

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| Map | n/a on slug | segment → sibling `ban-do` |
| GPS | n/a | |
| Camera | n/a | |
| Offline | yes | GET fail → error+Retry · hub mở · **cấm** fake |
| Biometric | n/a | |
| Push | n/a | |
| token | Keychain / Encrypted | Bearer Gis GET |

## § Tab index

`tabs: none` trên surface hub (segment list↔map = in-pack chrome). Shell Tab giữ. **GAP-TAB-01** N/A.

## § Demo dual

demo **N/A**. Dual chrome theo web `SuperviseAssetDashPage`:

| # | iOS | Android | notes |
|---|-----|---------|-------|
| Back | chevron → `giam-sat` | icon back | GSTS-01 |
| Title | Thông tin tài sản | **same** | LOOKUP |
| Guest | Đăng nhập… | **same** | → `/dang-nhap` |
| Segment | Danh sách · Bản đồ | **same** | GSTS-03 |
| Total | Tổng số + count | **same** | GSTS-04 |
| Type row | icon · label · count | **same** | → list `?type=` |
| Empty / Error | empty+hint · Retry | **same** | GSTS-06/07 |

## controlHint — GSTS-* (`packKind=hub`)

| Field | VN | controlHint | Size | Kit | Notes |
|-------|----|-------------|------|-----|-------|
| navBack | (list) | BackButton | 13/16 | TopBar leading | pop `giam-sat` |
| title | Thông tin tài sản | NavTitle | 17 | TopBar | fixed LOOKUP |
| guestMsg | Đăng nhập để xem… | Text | 15 | Empty | GSTS-02 |
| guestLogin | Đăng nhập | PrimaryButton | 15 | Button | → `/dang-nhap` |
| segList | Danh sách | Segment | 13 | Segment | this on |
| segMap | Bản đồ | Segment | 13 | Segment | → `/ban-do` |
| totalLabel | Tổng số | Text | 13 | Wallet/dash | GSTS-04 |
| totalCount | (n) | Text | 22 | Wallet/dash | vi-VN · Live |
| typeIcon | (icon) | AssetIcon | — | row leading | assetCode / fallback |
| typeName | (loại) | Text | 15 | ListRow title | assetTypeLabel |
| typeCount | (n) | Text | 15 | ListRow trailing | Live count |
| typeRow | (card) | ListRow / RichCard | 15 | List | tap → `tai-san-danh-sach?type=` |
| emptyTitle | Chưa có số liệu tài sản | EmptyState | 17 | Empty | GSTS-06 |
| emptyHint | Chưa có loại… | Text | 13 | Empty | |
| loading | Đang tải… | Progress | 13 | chrome | |
| errMsg | Không tải thông tin tài sản | Text | 15 | Error | |
| btnRetry | Thử lại | PrimaryButton | 15 | Button | re-GET |

### Entry (parent — không control riêng)

| Field | VN | controlHint | Notes |
|-------|----|-------------|-------|
| listEntry | Thông tin tài sản | HubTile / Nav | `giam-sat` → this |

## UNCLEAR

**none** trên path GET `gis/summary-by-type` live. Open Q = label/icon client map (LABEL-01) · sibling list/map status — PO/Design · **không** bịa path.

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/giam-sat/tai-san` mở = total + rows Live · guest/empty/error · dual chrome · nav sibling |
| Gaps | PEER/NAV/LABEL/EMPTY · CTX-01 closed by Write CTX |
| OUT | invent path · CRUD · ERP · mfeStdUrl · FilterBar/export · gộp AssetHub |
| Next | PO `po/requirement.md` · **cấm** start Design/Dev trong task này |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T18:54:00.000Z |
| versionGate | ok |
| contentHash | sha256:giam-sat-tai-san-control-hint-20261119 |
| status | done |
| taskId | `task_fece9d2c` |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
