# Design — toi-ly-trinh (mobile sheet)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_d54f7c85`  
> `/agent-design-mobile` · packKind=`sheet` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `toi-ly-trinh` |
| Title | [Mobile] Lý trình của tôi |
| Role | `design` |
| thisAction | Sheet RO `ME-CHAINAGE` · segments + history · CTA nav sibling · **không** POST |
| parent | `toi` `#meChainage` · back only · **không** gộp shell |
| kit_missing_confirm | **implement_kit** · `LinmLargeTitle` / `LinmTopBar` · `LinmCard` · `LinmPrimaryButton` · `LinmToast` · EmptyChrome dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/prototype/android/index.html` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `MyChainagePage` zone `ME-CHAINAGE` |
| formPattern | N/A (2 cards display + primary CTA nav) |
| analyHash | `sha256:tlt-ctrl-20261119a` |
| updatedAt | `2026-11-19T08:00:00.000Z` |
| taskId | `task_d54f7c85` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/toi-ly-trinh.md` |
| DEM | **N/A** · zone web `ME-CHAINAGE` (hash skip) |
| CH | `_data-analy/toi-ly-trinh-control-hint.md` |
| RD | `_data-analy/toi-ly-trinh-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` · AC-TLT-01..12 |
| MAP | `docs/html-to-native-map.md` + `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |
| PARITY | `ui/review/demo-parity.md` |

## 1. Pattern

| Surface | Full-screen push từ `toi` · scroll sheet · **tabs: none** · **filter: none** · **export: none** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | LargeTitle / TopAppBar «Lý trình của tôi» + system back · **không** TabBar trên slug này |
| Action this slug | GET `auth/profile` enrich · bind segments + confirmations · CTA nav sibling |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-CHAINAGE` `ME-CHAINAGE` | Lý trình của tôi | 2 cards + primary CTA |
| `#currentCard` `data-field=segment` | Lý trình hiện tại | span lines / `#noSpan` |
| `#historyCard` `data-field=confirmation` | Lịch sử xác nhận | rows / `#noHistory` |
| `#updateChainage` `data-field=chainage.update` | Cập nhật lý trình | nav sibling |
| `#toastFail` | Toast fail | load error |

### IA lock

```
toi #meChainage → toi-ly-trinh / ME-CHAINAGE
  mount / appear / resume → GET auth/profile
  ready → segment lines + confirmation rows
  empty segments → #noSpan «Chưa có tuyến và lý trình.»
  empty history → #noHistory «Chưa có lần xác nhận.»
  manager row → meta «Xác nhận quản lý, không tuyến»
  fail → toast · giữ back · không mock
  tap Cập nhật lý trình → nav xac-nhan-tuyen?cap-nhat=1 · 0 POST
  back → toi
```

**Cấm** typed CRUD · invent `ly-trinh` API · GIS · filter/export · POST route-confirm trên slug · gộp `xac-nhan-tuyen` / shell `toi` · raw alert · mock segments.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| pageTitle | Lý trình của tôi | `LinmLargeTitle` / nav title | shell title |
| currentTitle | Lý trình hiện tại | SectionTitle | static |
| segment.line | (spanLine) | Text / list body | `{tên} - Km {cột} + {mét}m` · range ` – ` · **GAP-F-TLT-01** |
| noSpan | Chưa có tuyến và lý trình. | Text empty | segments.length=0 · **GAP-F-TLT-03** |
| historyTitle | Lịch sử xác nhận | SectionTitle | static |
| confirmation.when | (datetime) | Text datetime | `vi-VN` · invalid → raw / `—` |
| confirmation.meta | span / manager | Text | span **hoặc** «Xác nhận quản lý, không tuyến» · **GAP-F-TLT-04** |
| noHistory | Chưa có lần xác nhận. | Text empty | confirmations.length=0 |
| updateChainage | Cập nhật lý trình | `LinmPrimaryButton` | nav sibling · **GAP-F-TLT-02** · OUT POST |
| loading | Đang tải… | caption / busy | mount |
| loadError | Không tải được lý trình. | `LinmToast` / error | fail GET · giữ back |
| back | ← | system back | → `toi` |
| fromKm / toKm edit · map / GPS | — | **OUT** | **cấm** |

## 4. States

| State | UI |
|-------|-----|
| loading | «Đang tải…» · **không** fake spans |
| ready | current card lines + history rows |
| empty-segments | `#noSpan` copy trong current card |
| empty-history | `#noHistory` copy trong history card |
| error | toast «Không tải được lý trình.» · back OK · **không** mock |
| cta | tap → sibling nav |
| refresh | appear/resume → GET profile lại |
| leave dirty | N/A (RO) |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Sheet zones | `ME-CHAINAGE` · `data-field=segment` · `data-field=confirmation` · `data-field=chainage.update` |
| Form zones | N/A |
| SSOT | control-hint · MyChainagePage · `design-prototype-review` mobile dual |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/prototype/ios/index.html` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/toi-ly-trinh/ui/prototype/android/index.html` |
| **peerStdUrl** | — |
| **real_view_parity** | `v1` |

### Wire

```
[nav]        back · title Lý trình của tôi
[card]       #currentCard data-field=segment · title Lý trình hiện tại · lines / #noSpan
[card]       #historyCard data-field=confirmation · title Lịch sử xác nhận · rows / #noHistory
[cta]        #updateChainage data-field=chainage.update · Cập nhật lý trình
[toast]      #toastFail Không tải được lý trình.
[OUT]        filter · export · TabBar · POST · GIS · typed CRUD · edit km
```

## 6. Kit / tokens

| Token | Value |
|-------|-------|
| primary | `#0C84C0` |
| deep | `#086A9A` |
| danger | `#F03C30` |
| surface | `#F2F2F7` |
| card radius | 16 |
| type | ≥13 / 16 |

**kit_missing_confirm:** `implement_kit` — LargeTitle/TopBar · `LinmCard` · `LinmPrimaryButton` · `LinmToast` · EmptyChrome dual.

## 7. design_confirm

| Field | Value |
|-------|-------|
| design_confirm | **approve** |
| autoApprove | ON |
| board | dual `ios/index.html` · `android/index.html` (**GAP-MOB-DES-PFX-01**) |
| next | `/agent-sa-mobile` · then TL · Dev iOS+Android |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T08:00:00.000Z |
| versionGate | ok |
| contentHashPrior | sha256:tlt-ctrl-20261119a |
| status | done |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
