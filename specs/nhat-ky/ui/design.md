# Design — nhat-ky (mobile hub · Sổ nhật ký)

| Field | Value |
|-------|-------|
| feature | `nhat-ky` |
| title | [Design] [Mobile] Sổ nhật ký |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_840e266c`) |
| changeScope | `new_page` |
| packKind | **`hub`** |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse shell kit dual (LargeTitle · Empty · PrimaryButton · Toast) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/prototype/ios/index.html#sc-nhat-ky` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/nhat-ky/ui/prototype/android/index.html#sc-nhat-ky` |
| peerStdUrl | **cấm** `mfeStdUrl` |
| peer | `web-rmms-cam-journal` — **cite only · cấm overwrite** · **≠** `cong-viec-nhat-ky` |
| real_view_parity | `v1` · native_dual |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native-map | `ui/html-to-native-map.md` |
| prior | PO `confirmed` · analyHash `sha256:nhat-ky-control-hint-20261120` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` ở Design |
| updatedAt | `2026-11-20T01:10:00.000Z` |
| taskId | `task_840e266c` |

## § Delta (new_page · BY-URL hub)

| Zone / behavior | Design DoD |
|-----------------|------------|
| ROUTE | Native `/nhat-ky` · zone `#sc-nhat-ky` (web `TD-04` · `JournalEntryPage`) |
| BOOT | GET `patrol/sessions` status=`Đang tuần` audience=`self` pageSize=50 · pick first `patrolType=Tuần đường` |
| HIT | silent replace → `nhat-ky-session` (+ sessionId) · **không** list trên hub |
| MISS | empty «Chưa có ca» + body + CTA **Về tuần đường** → `tuan-duong` |
| ERROR | banner/toast loadError · **cấm** fake redirect |
| OUT | list/form/POST journal · FilterBar/export · typed CRUD · invent NhatKyController · ERP.* · mfeStdUrl · demo session |

**Cấm** re-scan demo HTML (hash skip · GAP-DES-DEMO-RESCAN-01).

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | N/A (hub · FormMode=none) |
| Hub zones | title · loading · empty · error · btnBackPatrol |
| SSOT | control-hint · real-data §A+§B · PO compact |
| **reviewUrl** | iOS + Android file:// … `#sc-nhat-ky` |
| **peerStdUrl** | cấm mfeStdUrl |
| **real_view_parity** | `v1` |

### Wire (hub)

```
[Title] Sổ nhật ký
[Loading] Đang tải… (GET in-flight)
[Empty] Chưa có ca · Mở ca tuần đường trước khi ghi nhật ký. · CTA Về tuần đường → tuan-duong
[Error] Không tải được ca (+ retry opt) · cấm fake session
[Hit] (no UI) replace → nhat-ky-session
OUT: journal list / form / export / FilterBar
```

## 1. Pattern

| | |
|--|--|
| Surface | Resolver hub · **không** Modal/Sheet CRUD |
| FormMode | none · formPattern **N/A** |
| Action this slug | GET sessions · pick road · replace / empty / error |
| Frame | iOS 390×844 · Android 412×915 |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-NK-HUB` `#sc-nhat-ky` | Sổ nhật ký | title · loading · empty · error | → `tuan-duong` / replace session |
| `DES-MOB-NK-LOADING` | Đang tải | indicator | — |
| `DES-MOB-NK-EMPTY` | Chưa có ca | empty + PrimaryButton | → `tuan-duong` |
| `DES-MOB-NK-ERROR` | Lỗi tải | banner + retry opt | retry GET |

### IA lock

```
#sc-nhat-ky (TD-04)
  → boot GET patrol/sessions (Đang tuần · self · 50)
  → pick first patrolType=Tuần đường
  → hit: replace nhat-ky-session(sessionId)
  → miss: empty + btnBackPatrol → tuan-duong
  → throw/offline: loadError · cấm fake redirect
  → cấm list/form/POST journal · FilterBar · export trên hub
```

## 3. Field inventory (kit dual)

| Field | VN | controlHint | Required | Kit dual | Notes |
|-------|----|-------------|----------|----------|-------|
| pageTitle | Sổ nhật ký | LargeTitle | * | `LinmLargeTitle` / TopBar | shell |
| loading | Đang tải… | Loading | * | indicator | GET boot |
| emptyTitle | Chưa có ca | Empty | * | `LinmEmpty` | no road |
| emptyBody | Mở ca tuần đường trước khi ghi nhật ký. | Caption | * | empty | |
| btnBackPatrol | Về tuần đường | PrimaryButton | * | `LinmPrimaryButton` | → `tuan-duong` · id `btn-back-patrol` |
| sessionPick | (hidden) | — | when hit | — | handoff sibling |
| loadError | Không tải được ca | Error | * | toast/banner | **cấm** fake |
| list/form/export | — | OUT | | — | siblings |

## 4. SF ↔ Material (cite peer)

| Motif `#i-*` | iOS / Android kit |
|--------------|-------------------|
| `#i-back` · `#i-book` · `#i-retry` | cùng `d=` dual · shell kit · cite cam-journal chrome only |

## 5. Brand tokens

primary `#0C84C0` · success `#34C759`/`#3CB448` · warn `#FF9500`/`#FCB43C` · error `#FF3B30`/`#F03C30` · surface iOS `#F2F2F7` · Android `#FFFBFE` · card `#FFFFFF` · muted `#8E8E93`/`#79747E`.

## 6. Behaviors

| Case | UI |
|------|-----|
| Appear | GET sessions · loading · **cấm** demo fallback |
| Hit road | silent replace → `nhat-ky-session` |
| No road | empty + CTA Về tuần đường |
| Load fail | error banner · optional retry · **cấm** fake redirect |
| Offline | toast · empty/error · **không** fake active session |
| Journal write | **OUT** — siblings only |

## 7. BFF (Design lock)

| Method | Path | Wire |
|--------|------|------|
| GET | `patrol/sessions` | status=`Đang tuần` · audience=`self` · pageSize=50 · pick road |

Step 4b **N/A**. **Cấm** invent `NhatKyController` · ERP.* · POST/PUT journal-lines trên hub.

## 8. Cấm

- Re-scan demo (GAP-DES-DEMO-RESCAN-01) · overwrite `web-rmms-cam-journal`
- WebView / mfeStdUrl / yarn start:std / e2e ở Design
- Native alert · FilterBar/export · typed CRUD · list/form trên hub
- Gộp `cong-viec-nhat-ky` / `nhat-ky-session`/`moi`/`line` vào hub · invent hub API
- Board thiếu prefix `ios/` · `android/`

## 9. Handoff → SA

| Field | Value |
|-------|-------|
| Next | `/agent-sa-mobile` |
| BFF | GET `patrol/sessions` only · Step 4b N/A |
| Gaps → Dev | GAP-MOB-NK-HUB-01..06 |
| Chain | roleOnly=`design` · **không** start SA cùng task |
| design_confirm | **approve** (autoApprove) |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T01:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:nhat-ky-control-hint-20261120 |
| analyHash | sha256:nhat-ky-control-hint-20261120 |
| hashSkip | yes |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
