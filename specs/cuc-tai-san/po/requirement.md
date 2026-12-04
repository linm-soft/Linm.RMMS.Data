# PO requirement — cuc-tai-san (mobile · Hub tài sản Cục)

| | |
|---|---|
| feature | `cuc-tai-san` |
| role | `po` · `/agent-po-mobile` |
| packKind | **`hub`** |
| changeScope | `new_page` (native) · web live |
| formPattern | **N/A** (hub · no submit) |
| lane | mobile · iOS + Android |
| demo | **N/A** · web SSOT `AssetHubPage.tsx` (hash skip · **cấm** re-scan) |
| taskId | `task_c2da25f2` |
| prior | data_analy **confirmed** · `handoff/data_analy-compact.md` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| at | `2026-11-19T01:36:00.000Z` |

**thisAction:** 1 feature = hub `/cuc/tai-san` only · auth + LOOKUP title + 6 placeholder tiles + CTA `assetSearch` → `cuc-tai-san-tra-cuu`.

**Cấm:** invent hub/summary API · invent `to` cho 6 tile · typed CRUD / Lưu · ERP.* · mfeStdUrl · gộp list/detail / `cuc-tai-san-tra-cuu` body · invent PH asset-* product screens · re-scan DemoRoot.

## 1. Goal / persona

| | |
|--|--|
| Persona | Cán bộ Cục · đã đăng nhập · vào hub tài sản từ `cuc-thong-tin` / deep-link |
| Job | Xem 6 loại TS (placeholder) · mở «Tra cứu, thống kê tài sản» |
| Success | Màn mở đủ chrome hub · CTA nav đúng sibling · không GET trên slug |
| Twin | `/hoat-dong/tai-san` share page · feature `hoat-dong-tai-san` = **pending_confirm** (không ship body twin trong pack này) |

## 2. changeScope HARD

| Item | Value |
|------|-------|
| Scope | `new_page` native dual · parity web `AssetHubPage` / `ActivityAssetPage` |
| API | URL-MAP **api: —** · BFF **none** trên slug |
| Filter / export | **không** · **cấm** invent Kind B / toolbar export |
| tabs | `none` · 1 surface hub |
| OUT | invent tile routes · bind `road-assets` trên hub · `/tai-san` WebRmmsAssetHub · ERP · mfeStdUrl |

## 3. Screens (ids)

| Screen id | Zone | Surface | Device |
|-----------|------|---------|--------|
| `sc-cuc-tai-san` | `LAY-ASSET` · `PH-HUB` · `#sc-cuc-tai-san` | Hub full · dual | iOS 6.9" sim · Android emulator |
| peerStdUrl | — | native · **cấm** mfeStdUrl | — |
| reviewUrl | (Design next) | prototype dual | Design |

### Screen map — `#sc-cuc-tai-san`

| Zone / control | VN | controlHint | Kit | Behavior |
|----------------|----|-------------|-----|----------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | Text | `LinmTopBar` / shell | LOOKUP `assetTitle` |
| navBack | (chrome) | BackButton | `LinmTopBar` | → `cuc-dbvn` (`/cuc/tai-san`) · twin base `/hoat-dong` |
| tileRoad | Tuyến đường | HubTile | `LinmHubTile` | `data-field=road` · placeholder · **no-op** |
| tileBridge | Cầu | HubTile | `LinmHubTile` | `bridge` · placeholder |
| tileTunnel | Hầm | HubTile | `LinmHubTile` | `tunnel` · placeholder |
| tileCulvert | Cống | HubTile | `LinmHubTile` | `culvert` · placeholder |
| tileAtgt | Hệ thống ATGT | HubTile | `LinmHubTile` | LOOKUP `assetAtgt` + sub · placeholder |
| tileOther | Tài sản khác | HubTile | `LinmHubTile` | LOOKUP `assetOther` + sub · placeholder |
| tilePending | Chưa có màn hình. | Text | caption | LOOKUP `placeholder` · mọi tile thiếu `to` |
| btnSearch | Tra cứu, thống kê tài sản | HubCTA / NavLink | primary | `data-field=assetSearch` → push `cuc-tai-san-tra-cuu` |
| focusScroll | `?focus=` | Scroll | chrome | scrollIntoView tile · **không** route mới |

## 4. Action tree (1 action = 1 feature)

```
cuc-thong-tin / deep-link
└── cuc-tai-san                         ← this pack · hub · auth · LAY-ASSET
    ├── (6 placeholder tiles)           ← same-slug · cấm enqueue
    ├── (focus scroll)                  ← chrome · cấm enqueue
    ├── cuc-tai-san-tra-cuu             ← CTA assetSearch · done (cite) · cấm re-enqueue
    └── hoat-dong-tai-san               ← twin · pending_confirm · cấm auto start
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `cuc-tai-san` | Asset hub | hub | **this** `task_c2da25f2` |
| `cuc-tai-san-tra-cuu` | Search CTA child | list | **không** (done cite) |
| `hoat-dong-tai-san` | Twin hub | hub | **pending_confirm** |
| `dang-nhap` | Auth gate | sheet reuse | **không** (chrome) |

**GAP-MOB-ACT-07:** không enqueue placeholder / focus / login submit.  
**GAP-PO-DEMO-RESCAN-01:** hash skip · không re-scan demo.

## 5. Real-data bind (cite analy · §A+§B)

| uiField | Source | GET |
|---------|--------|-----|
| pageTitle / tiles / pending / btnSearch labels | `ACTIVITY_LOOKUP_STATIC` · `lookupStatic.ts` | **—** |
| 6 HubTile | static HubItem · AssetHubPage | **—** |
| btnSearch nav | paths · `assetSearchListBase` → sibling slug | nav only |
| focus | `URLSearchParams.focus` | derived |
| auth | `hasAccessToken` → else login `next=` | derived |

Cite: `specs/_data-analy/cuc-tai-san-control-hint.md` · `cuc-tai-san-real-data.md` · contentHash `sha256:4b10284165b74063dea01ac7bc36cecb0c10324fc0953fdd75cf98e72d8b1fb5`.

## 6. Device AC (DoD)

### AC-AUTH
- [ ] Guest mở hub → Navigate login với `next=` = path+search hiện tại (`/cuc/tai-san…`).
- [ ] Signed-in → hiện title + 6 tiles + CTA · **không** gọi GET hub/summary.

### AC-HUB-STATIC
- [ ] Title = LOOKUP `assetTitle` («Quản lý tài sản kết cấu hạ tầng»).
- [ ] Đúng 6 tile: road / bridge / tunnel / culvert / atgt / other · copy LOOKUP khớp web.
- [ ] Mỗi tile thiếu `to` hiện pending «Chưa có màn hình.» · tap = no-op (không push route).
- [ ] ATGT / Other hiện sub LOOKUP khi web có.

### AC-CTA
- [ ] Tap `assetSearch` → push `cuc-tai-san-tra-cuu` (slug list) · không gộp body list vào hub.
- [ ] Twin path `/hoat-dong/tai-san` dùng cùng page chrome · back base `/hoat-dong` (twin feature pending_confirm).

### AC-FOCUS / BACK
- [ ] `?focus=` khớp key → scroll tile; unknown key → không scroll · hub vẫn đủ.
- [ ] Back → `cuc-dbvn` (path cuc) / `/hoat-dong` (twin).

### AC-OFFLINE / TECH
- [ ] Sau auth · offline vẫn mở hub (static · không BFF).
- [ ] GPS / camera / map / biometric / push = **no** · token **required**.
- [ ] Dual iOS + Android parity zones `LAY-ASSET` / `PH-HUB` / `#sc-cuc-tai-san`.

### AC-OUT (must fail nếu ship)
- [ ] **Không** invent `GET …/cuc/tai-san` / tile product routes / ERP.* / mfeStdUrl.
- [ ] **Không** Lưu/submit / export / filter Kind B / FAB invent.
- [ ] **Không** bind `road-assets` trên hub · list thuộc sibling.

## 7. Open questions

**none** — analy UNCLEAR=none · api — · CTA sibling done cite · twin pending_confirm stamped.

## 8. Handoff → Design

| Field | Value |
|-------|-------|
| packKind | hub |
| Screens | `#sc-cuc-tai-san` · LAY-ASSET · PH-HUB |
| control-map | khớp §3 + real-data §B |
| dual | prototype/ios + android · reuse ActivityIcon / LinmHubTile |
| reviewUrl | Design tạo |
| peerStdUrl | — |
| OUT | invent tile `to` · CRUD chrome · mfeStdUrl |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T01:36:00.000Z |
| analyContentHash | sha256:4b10284165b74063dea01ac7bc36cecb0c10324fc0953fdd75cf98e72d8b1fb5 |
| versionGate | ok |
| taskId | `task_c2da25f2` |
| status | done |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
