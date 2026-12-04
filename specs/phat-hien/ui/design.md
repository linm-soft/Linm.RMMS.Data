# Design — phat-hien (mobile hub · Phiếu phát hiện)

| Field | Value |
|-------|-------|
| feature | `phat-hien` |
| title | [Design] [Mobile] Phiếu phát hiện |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_87d9f102`) |
| changeScope | `new_page` |
| packKind | **`hub`** |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse hub kit dual (cite `tuan-kiem` · web `FindingEntryPage`) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/prototype/ios/index.html#sc-phat-hien` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/phat-hien/ui/prototype/android/index.html#sc-phat-hien` |
| peerStdUrl | **cấm** `mfeStdUrl` |
| peer | `tuan-kiem` · `web-rmms-cam-finding` — **cite only · cấm overwrite** · children FIND-* riêng |
| real_view_parity | `v1` · native_dual |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native-map | `ui/html-to-native-map.md` |
| prior | PO `confirmed` · analyHash `sha256:phat-hien-ctrl-hub-20261120a` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` ở Design |
| updatedAt | `2026-11-20T01:55:00.000Z` |
| taskId | `task_87d9f102` |

## § Delta (new_page · BY-URL hub)

| Zone / behavior | Design DoD |
|-----------------|------------|
| ROUTE | Native `/phat-hien` · zone `#sc-phat-hien` (web `TK-02`) · back → home/Field |
| RESOLVE | GET `patrol/sessions?status=Đang tuần&audience=self` · client first `patrolType=Tuần kiểm` → **replace** `/phat-hien/:sessionId` (+ optional `?status=`) |
| EMPTY | «Chưa có đợt» + hint + CTA **Về tuần kiểm** → `/tuan-kiem` |
| LOADING / ERROR | indicator · inline/toast message · **cấm** fake session |
| GUEST | empty + **Đăng nhập** → login |
| OUT | typed CRUD · FIND-L/F/D · journal · FilterBar/export · invent phat-hien API · ERP.* · mfeStdUrl · multi-pick · hardcode sessionId |

**Cấm** re-scan demo HTML (hash skip · GAP-DES-DEMO-RESCAN-01).

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | N/A (hub · FormMode=none) |
| Hub zones | pageTitle · loading · empty · error · btnToInspect · guestLogin · resolve.sessionId (nav) |
| SSOT | control-hint · real-data §A+§B · PO compact |
| **reviewUrl** | iOS + Android file:// … `#sc-phat-hien` |
| **peerStdUrl** | cấm mfeStdUrl |
| **real_view_parity** | `v1` |

### Wire (hub)

```
[Title] Phiếu phát hiện
[Loading] Đang tải… · GET sessions
[Resolve] first inspect active → replace /phat-hien/:sessionId (?status= forward)
[Empty] Chưa có đợt · hint mở đợt · CTA Về tuần kiểm → /tuan-kiem
[Error] API message · toast/inline · hub vẫn mở · CTA tuần kiểm vẫn tap
[Guest] Đăng nhập → login · cấm mock resolve
[OUT] list findings · form · detail · export · multi-pick
```

## 1. Pattern

| | |
|--|--|
| Surface | Field hub resolve · **không** Modal/Sheet CRUD · **không** in-page list |
| FormMode | none · formPattern **N/A** |
| Action this slug | GET sessions · replace list · empty CTA · guest login · **không** POST |
| Frame | iOS 390×844 · Android 412×915 |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-PH-HUB` `#sc-phat-hien` | Phiếu phát hiện | title · loading · empty · error | resolve / tuan-kiem / login |
| `DES-MOB-PH-LOADING` | Đang tải | indicator | — |
| `DES-MOB-PH-EMPTY` | Chưa có đợt | Empty + hint | → `/tuan-kiem` |
| `DES-MOB-PH-ERROR` | Lỗi tải | Text error + toast | retry / CTA tuần kiểm |
| `DES-MOB-PH-GUEST` | Chưa đăng nhập | Empty + login | → login |
| `DES-MOB-PH-RESOLVE` | (transient) | Nav replace | → `phat-hien-session` |
| `DES-MOB-TABBAR` | Tab 5 | shell | — |

### IA lock

```
#sc-phat-hien (TK-02)
  → !auth: guest + Đăng nhập → login
  → auth + loading: indicator
  → auth + first inspect: replace /phat-hien/:sessionId (+ ?status=)
  → auth + 0 inspect: empty + Về tuần kiểm → /tuan-kiem
  → load fail: error + toast · hub mở · CTA tuần kiểm OK
  → OUT: findings CRUD · multi-pick · invent API
```

## 3. Control inventory (slim · khớp control-hint)

| id | VN | controlHint | Kit |
|----|----|-------------|-----|
| pageTitle | Phiếu phát hiện | LargeTitle | `LinmLargeTitle` |
| loading | Đang tải… | Loading | indicator |
| emptyTitle | Chưa có đợt | Empty | empty state |
| emptyHint | Mở đợt tuần kiểm trước khi lập phiếu. | Text | muted |
| btnToInspect | Về tuần kiểm | Button primary | `LinmPrimaryButton` |
| errorText | (message) | Text error | inline / `LinmToast` |
| resolve.sessionId | (nav) | Nav replace | router |
| guestLogin | Đăng nhập | Button primary | `LinmPrimaryButton` |

## 4. States (real-data §E)

| State | UI |
|-------|-----|
| guest | empty + Đăng nhập |
| loading | indicator «Đang tải…» |
| resolved | replace navigate list (không stay hub) |
| noSession | empty + CTA tuần kiểm |
| loadFail | error + toast · **cấm** fake session |

## 5. OUT / cấm

- invent `api/v1/phat-hien` · ERP.* · mfeStdUrl  
- findings CRUD / journal / session write trên hub  
- FilterBar / export / typed CRUD / multi-pick  
- hardcode sessionId / mock resolve  
- gộp FIND-L/F/D · overwrite peers  
- re-scan demo (GAP-DES-DEMO-RESCAN-01)  

## 6. design_confirm

| | |
|--|--|
| Gate | `design_confirm` |
| Result | **approve** (autoApprove=ON) |
| Board | không chờ · chain SA next |
| Gaps design | GAP-MOB-PH-NAV/SCR/API/ACT/KIT-01 → PASS design surface |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T01:55:00.000Z |
| versionGate | ok |
| contentHash | sha256:phat-hien-des-hub-20261120a |
| analyHash | sha256:phat-hien-ctrl-hub-20261120a |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
