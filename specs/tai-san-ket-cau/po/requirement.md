# PO — Requirement — tai-san-ket-cau

| | |
|--|--|
| Feature | `tai-san-ket-cau` |
| Title | [Mobile] Kết cấu hạ tầng |
| Role | `po` · `/agent-po-mobile` |
| packKind | **hub** |
| changeScope | `new_page` (native dual · web Live) |
| formPattern | **N/A** (type-grid · no submit) |
| demo | **N/A** |
| route | `/tai-san/ket-cau` · alias `/asset/kcht` |
| surface | `#sc-tai-san-ket-cau` |
| lane | mobile · iOS + Android |
| mfe / mfeStdUrl | — · **cấm** mfeStdUrl |
| BE | `Linm.RMMS.WebService` Integration · **cấm ERP.*** |
| BFF | `GET mobile-bff/api/v{v}/integration/asset-types` |
| peer cite | `web-rmms-asset-kcht` · **cấm** overwrite · **≠** `asset-kcht-dashboard` |
| sibling | `tai-san-danh-sach` **done** (cite) · parent `tai-san` · guest → `trang-chu` |
| prior | data_analy **confirmed** · hash skip · **cấm** re-scan demo |
| taskId | `task_1af5dc01` |
| status | **done** |
| autoApprove | ON |
| writtenAt | `2026-11-19T15:10:00.000Z` |

## 1. Goal / DoD

Native hub **Kết cấu hạ tầng**: user đã đăng nhập xem type-grid Live từ GET asset-types, tìm client, tap tile → danh sách theo `?type=`. Guest thấy gate. Không typed CRUD / export / invent kcht API.

**DoD (PASS khi):** auth gate + GET types pageSize=200 + search client fold + grid tiles pict+label + empty/error/retry+toast + tap → `tai-san-danh-sach?type={code}` · dual iOS/Android parity web `AssetKchtPage` zones AK-03…AK-06.

## 2. Screens (1 surface)

| Screen | id | Route | Owner |
|--------|-----|-------|-------|
| KCHT type-grid hub | `#sc-tai-san-ket-cau` | `/tai-san/ket-cau` | **this** |
| Parent hub | `tai-san` | `/tai-san` | cite / back |
| List by type | `tai-san-danh-sach` | `/tai-san/danh-sach?type=` | **done** · cite |
| Home (guest) | `trang-chu` | `/trang-chu` | reuse |

**tabs:** none · 1 surface hub.

### Zones / inventory (copy analy)

| id | VN | controlHint | Notes |
|----|-----|-------------|-------|
| pageTitle | Kết cấu hạ tầng | Text | LOOKUP `title` · LinmTopBar |
| navBack | Quay lại | BackButton | → `tai-san` |
| guestGate | Đăng nhập để xem kết cấu hạ tầng. | EmptyChrome | `akGuestGate` · **không** GET |
| guestLogin | Đăng nhập | PrimaryButton | `akGuestLogin` → `/trang-chu` |
| search AK-03 | Tìm loại tài sản… | SearchText | client fold name/code · **không** API |
| loading | Đang tải… | Text | `akLoading` · first load |
| grid AK-04 | loại KCHT | HubTile grid | Live · pict `LinmAssetKchtPict` |
| tile AK-06 | name / code | HubTile | `typeTile-{code}` → list `?type=` |
| empty AK-05 | Không có loại… / Không tìm thấy… | EmptyChrome | LOOKUP empty / emptyFilter |
| error AK-05 | Không tải được danh sách loại | Text + retry | LOOKUP error |
| btnRetry | Thử lại | Button | `errorRetry` · re-GET |
| toastLoadErr | Không tải được danh mục loại… | Toast | LOOKUP loadError · **cấm** alert |

### Bind (§A+§B real-data)

| uiField | Source | GET / write |
|---------|--------|-------------|
| pageTitle / search / empty / error / guest | LOOKUP static | — |
| tile.code / tile.name | asset-types | GET `integration/asset-types?page=1&pageSize=200` · write — |
| tile.icon | local code→pict | — |
| nav / tile tap | paths | — (nav) |

**map:** none · **progress:** none · **offline:** error+retry · **cấm** fake tiles.

## 3. Action-tree (1 action = 1 feature)

```
tai-san                              ← parent · cite
└── tai-san-ket-cau                  ← hub · this · auth
    ├── (search / loading / guest)   ← chrome · cấm enqueue
    ├── (grid AK-04/06)              ← same-slug · cấm enqueue per type
    ├── tai-san-danh-sach            ← tap ?type= · done (cite)
    └── trang-chu                    ← guest CTA · reuse
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `tai-san-ket-cau` | KCHT type-grid | hub | **this** |
| `tai-san-danh-sach` | List by type | list | **không** (done) |
| `tai-san` | Back | hub | **không** |
| `trang-chu` | Guest CTA | hub | **không** |

## 4. Device AC (iOS · Android · same)

| # | AC | Pass |
|---|-----|------|
| AC-01 | Guest: gate + CTA Đăng nhập → trang-chu · không GET | empty chrome visible |
| AC-02 | Signed-in appear: GET asset-types page=1 pageSize=200 | loading → grid Live |
| AC-03 | Search AK-03: client fold name/code · không re-GET | filter grid |
| AC-04 | Tile AK-06 tap: push `tai-san-danh-sach?type={code}` | nav sibling done |
| AC-05 | 0 types → empty; filter 0 → emptyFilter | AK-05 copy LOOKUP |
| AC-06 | GET fail → AK-05 error + Thử lại + toast · cấm alert · cấm hardcode 32/36 | retry re-GET |
| AC-07 | Back → pop `tai-san` | shell |
| AC-08 | Dual parity web AssetKchtPage / LOOKUP web-rmms-asset-kcht | iOS ≡ Android |
| AC-09 | Token required; leave dirty N/A (no form write) | — |

**OUT / cấm AC:** Lưu/submit · invent `api/v1/asset/kcht` · ERP.* · mfeStdUrl · CRUD asset-types · FilterBar Kind B · export · FAB · GPS · hardcode tile count · overwrite peer web · gộp hang-muc desktop.

## 5. API / BFF (cite analy · không invent)

| Method | Path | Role |
|--------|------|------|
| GET | `integration/asset-types?page=1&pageSize=200` | catalog tiles |

Step 4b / migration: **N/A** (hub RO · proxy giữ).

## 6. Gaps → Design / SA

| ID | Surface | Note |
|----|---------|------|
| GAP-MOB-TSKC-HUB-01 | screen | Native hub RO |
| GAP-MOB-TSKC-DATA-01 | BFF | GET asset-types only |
| GAP-MOB-TSKC-NAV-01 | nav | tap → list done |
| GAP-MOB-TSKC-SEARCH-01 | AK-03 | client only |
| GAP-MOB-TSKC-CRUD-01 | pack | cấm typed CRUD |

Open questions: **none**.

## 7. Handoff → Design

- packKind=`hub` · zones AK-03…AK-06 · kit LinmTopBar / SearchText / LinmHubTile / pict / Empty / Toast
- dual prototype iOS+Android · reviewUrl Design next
- peerStdUrl= — · demo=N/A
- Cite: control-hint + real-data + action-tree dưới `specs/_data-analy/tai-san-ket-cau-*`

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T15:10:00.000Z` |
| contentHash | sha256:tsk1af5dc01+po+hub+asset-types+ak03-06 |
| sources | data_analy-compact · control-hint · real-data · action-tree · CTX tai-san-ket-cau |
| versionGate | ok |
| priorAnalyHash | sha256:tsk6a952e6b+assetKchtPage+asset-types+ak03-06 |
| taskId | `task_1af5dc01` |
| status | done |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
