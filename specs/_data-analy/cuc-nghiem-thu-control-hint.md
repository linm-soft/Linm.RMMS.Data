# Control hint — cuc-nghiem-thu (mobile · Cục · Hub nghiệm thu)

| | |
|---|---|
| feature | `cuc-nghiem-thu` |
| title | Nghiệm thu, thanh toán |
| role | `data_analy` · `/agent-data-analy-mobile` · mode `feature_context` |
| packKind | **`hub`** (STATUS · URL-MAP · BY-URL) |
| changeScope | `new_page` (native) · web page live · **cấm** typed CRUD |
| status | **done** |
| taskId | `task_20123560` |
| autoApprove | `ON` |
| demo | **N/A** (STATUS) · web SSOT `AcceptHubPage.tsx` zones `LAY-NT` · `PH-HUB` |
| ctx | `docs/context/features/cuc-nghiem-thu.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsActivity/AcceptHubPage.tsx` |
| webRoute | `/cuc/nghiem-thu` · twin `/hoat-dong/nghiem-thu` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T04:58:32.000Z` |
| thisAction | **Hub `/cuc/nghiem-thu` only** · 1 live tile → danh-sach · 1 placeholder pay · **cấm** invent API / typed CRUD / invent `to` pay / gộp list body |

**Cấm:** invent API hub · invent `to` / PhPay* cho tile pay · ERP.* · mfeStdUrl · ship list từ demoItems · watermark · typed CRUD new_page · gộp field list/detail / field `/nghiem-thu`.

## Skill packet — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech + tabs |
| [`cuc-nghiem-thu-bff-endpoints.md`](cuc-nghiem-thu-bff-endpoints.md) | 6 BFF · **không invent** |
| [`cuc-nghiem-thu-action-tree.md`](cuc-nghiem-thu-action-tree.md) | 7 tree + share |
| [`cuc-nghiem-thu-real-data.md`](cuc-nghiem-thu-real-data.md) | 6b real-data |

## § Source

| Source | Cite |
|--------|------|
| Web page | `AcceptHubPage.tsx` · `data-zone=LAY-NT` · `data-zone-hub=PH-HUB` · RowList 2 items (`accept` live · `pay` placeholder) |
| Hub chrome | `HubCards.tsx` · `ActivityScreen` · `RowList` · auth `guestLoginTo` · back `useActivityBase` |
| Lookup | `lookupStatic.ts` · `ACTIVITY_LOOKUP_STATIC` · `useFormOptions('web-rmms-activity')` |
| Paths | PhAccept `paths.ts` · `acceptListBase` · `ACCEPT_HUB` / twin · `PAY_HUB_FOCUS` |
| Entry parent | ActivityHome `id=accept` → `nghiem-thu` · deep-link `/cuc/nghiem-thu` · twin `/hoat-dong/nghiem-thu` |
| URL-MAP | `/cuc/nghiem-thu` · slug `cuc-nghiem-thu` · kind **hub** · **api: —** |
| BY-URL | `cuc-nghiem-thu` · hub · yes |

## § Delta Current vs New (`new_page` · BY-URL hub)

| ID | Current | New (BY-URL + AcceptHubPage) | Surface |
|----|---------|--------------------------------|---------|
| GAP-MOB-CNT-HUB-01 | slug specs draft · CTX thiếu | Native route `/cuc/nghiem-thu` · same hub RO | screen |
| GAP-MOB-CNT-HUB-02 | — | api none · LOOKUP + 1 live + 1 placeholder | BFF |
| GAP-MOB-CNT-HUB-03 | — | **cấm** invent `to` pay / PhPay list | pack |
| GAP-MOB-CNT-HUB-04 | — | children list+detail analy **done** | nav |

**OUT:** invent hub API · invent pay route · ERP.* · mfeStdUrl · typed CRUD · gộp list/detail · field `/nghiem-thu` CRUD.

## UI control — `#sc-cuc-nghiem-thu` (native dual)

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Nghiệm thu, thanh toán | Text | ≥16 | shell / `LinmTopBar` | LOOKUP `acceptTitle` |
| navBack | (chrome) | BackButton | 16 | `LinmTopBar` | → `cuc-dbvn` (`/cuc/…`) · twin → `/hoat-dong` |
| tileAccept | Nghiệm thu | HubTile / NavLink | ≥16 | `LinmHubTile` | `id=accept` · `to` → `cuc-nghiem-thu-danh-sach` · zone PH-HUB · feature `web-rmms-ph-accept` |
| tileAcceptSub | Quản lý hồ sơ, biên bản, kết quả nghiệm thu công tác bảo trì | Text | 13 | caption | LOOKUP `acceptListSub` |
| tilePay | Thanh toán | HubTile placeholder | ≥16 | `LinmHubTile` | `id=pay` · **no `to`** · `data-placeholder=1` · feature `web-rmms-ph-pay` · focus `acceptPay`/`pay` |
| tilePaySub | Quản lý hồ sơ, khối lượng, giá trị và tình hình thanh toán hợp đồng bảo trì | Text | 13 | caption | LOOKUP `acceptPaySub` |
| tilePayPending | Chưa có màn hình. | Text | 13 | pending | LOOKUP `placeholder` · **cấm** invent nav |

## Fields (inventory)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| title | Nghiệm thu, thanh toán | Text | * | LOOKUP `acceptTitle` | |
| tiles[accept].title | Nghiệm thu | HubTile | * | LOOKUP `acceptList` | live `to` |
| tiles[accept].sub | mô tả | Text | * | LOOKUP `acceptListSub` | |
| tiles[accept].to | nav | NavLink | * | `acceptListBase` | pathname-aware twin |
| tiles[pay].title | Thanh toán | HubTile | * | LOOKUP `acceptPay` | placeholder |
| tiles[pay].sub | mô tả | Text | * | LOOKUP `acceptPaySub` | |
| tiles[pay].pending | Chưa có màn hình. | Text | * | LOOKUP `placeholder` | **không** `to` |

## § Tab index (GAP-TAB-01)

`tabs: none` — 1 surface hub · không segment. Entry từ ActivityHome accept / deep-link / twin / `?focus=acceptPay`.

## § Demo dual

Cùng copy VN từ `ACTIVITY_LOOKUP_STATIC` · cùng zones `LAY-NT` / `PH-HUB` / `#sc-cuc-nghiem-thu` · cùng 2 tiles (1 live + 1 placeholder) · cùng auth gate · cùng focus scroll. **Cấm** invent FAB / export / `to` pay / tile thứ 3.

## § Filter / toolbar (hub pack)

| Area | Web SSOT | Native P1 |
|------|----------|-----------|
| Filter Zone C | **không** | **cấm** invent Kind B |
| Toolbar export | **không** | **cấm** invent export |
| Grid Kind B | RowList hub · không DES-GRID CRUD | giữ 2 hub tiles (1 live · 1 placeholder) |

## Tech factors

| Factor | P1 | Notes |
|--------|----|-------|
| GPS | no | |
| camera | no | |
| offline | **yes** (sau auth) | static hub · không BFF |
| map | no | |
| biometric | no | |
| push | no | |
| token | **required** | guest → `/dang-nhap?next=/cuc/nghiem-thu…` |

## Hành vi

| Case | UI |
|------|-----|
| Guest | Navigate login `next=` current path+search |
| Appear signed-in | Title + 2 tiles · **không** GET |
| Tap tileAccept | push `cuc-nghiem-thu-danh-sach` (twin list khi `/hoat-dong`) |
| Tap tilePay | **không** nav · giữ placeholder |
| `?focus=acceptPay\|pay` | scrollIntoView tile pay |
| Back | pop → `cuc-dbvn` / `/hoat-dong` |

## UNCLEAR

**none** — AcceptHubPage + URL-MAP api — · pay intentionally no `to` (paths comment deferred).

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T04:58:32.000Z |
| contentHash | sha256:cf58eec69e5db1be01f0231659dc60d980bcda26552cb08edb374420aa767589 |
| versionGate | ok |
| taskId | `task_20123560` |
| status | done |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
