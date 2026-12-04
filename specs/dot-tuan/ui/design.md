# Design — dot-tuan (mobile hub · Kết ca / đợt D)

| Field | Value |
|-------|-------|
| feature | `dot-tuan` |
| title | [Design] [Mobile] Kết ca |
| this role | `design` · `/agent-design-mobile` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_210366c2`) |
| changeScope | `new_page` |
| packKind | **`hub`** |
| stack | `native_dual` |
| kit_missing_confirm | **N/A** — reuse hub kit dual (cite `tuan-duong` · WaveDHubPage) |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/prototype/ios/index.html#sc-dot-tuan` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/dot-tuan/ui/prototype/android/index.html#sc-dot-tuan` |
| peerStdUrl | **cấm** `mfeStdUrl` |
| peer | `tuan-duong` · `web-rmms-mobile-d` — **cite only · cấm overwrite** · **≠** Activity `cuc/hoat-dong` |
| real_view_parity | `v1` · native_dual |
| ux-analy | `ui/ux-analy.md` §1–§9 |
| html-to-native-map | `ui/html-to-native-map.md` |
| prior | PO `confirmed` · analyHash `sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14` |
| autoApprove | **ON** |
| e2eQa | ON queued QA · **cấm** e2e / `yarn start:std` ở Design |
| updatedAt | `2026-11-20T10:10:00.000Z` |
| taskId | `task_210366c2` |

## § Delta (new_page · BY-URL hub)

| Zone / behavior | Design DoD |
|-----------------|------------|
| ROUTE | Native `/dot-tuan` · zone `#sc-dot-tuan` (web `D-00`) |
| RESOLVE | GET `patrol/sessions` active self · client filter `Tuần đường` · pick first · **cấm** invent hub ctrl |
| CARD | Live DTO: code · status/paused chip · route · chainage · trống → `—` · **cấm** sample |
| EMPTY | «Chưa có ca đang tuần» + hint mở ca · **không** mock card |
| CTA | Primary → `tuan-duong-ket-ca` · ghost → `kien-nghi` / `tuan-kiem` · **không** PUT/POST trên hub |
| OUT | typed CRUD · FilterBar/export · invent DotTuanController · ERP.* · mfeStdUrl · gộp Activity · mock session |

**Cấm** re-scan demo HTML (hash skip · GAP-DES-DEMO-RESCAN-01).

## Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | N/A (hub · FormMode=none) |
| Hub zones | pageTitle · loading · error · empty · card.* · btnClose · btnPetitions · btnInspect · toast.loadFail |
| SSOT | control-hint · real-data §A+§B · PO compact |
| **reviewUrl** | iOS + Android file:// … `#sc-dot-tuan` |
| **peerStdUrl** | cấm mfeStdUrl |
| **real_view_parity** | `v1` |

### Wire (hub)

```
[Nav] Back → tuan-duong · Title Kết ca
[Loading] Đang tải…
[Error] Banner + toast «Không tải ca» · hub vẫn mở
[Empty] Chưa có ca đang tuần · Mở ca tuần đường trước khi kết ca / bàn giao.
[Card live] code · chip Đang tuần|Tạm dừng · route · chainage(optional)
[Primary] Kết ca / bàn giao / tạm dừng → tuan-duong-ket-ca
[Ghost1] Sổ kiến nghị → kien-nghi
[Ghost2] Tuần kiểm (phiếu / giao BDTX) → tuan-kiem
```

## 1. Pattern

| | |
|--|--|
| Surface | Field hub standalone Wave D · **không** Modal/Sheet CRUD · **không** FilterBar |
| FormMode | none · formPattern **N/A** |
| Action this slug | GET sessions active self · filter road · nav siblings · toast · **không** PUT/POST |
| Frame | iOS 390×844 · Android 412×915 |

## 2. Screens / DES-MOB-*

| DES / sc-* | Tên VN | Zones | CTA |
|------------|--------|-------|-----|
| `DES-MOB-DT-HUB` `#sc-dot-tuan` | Kết ca | title · boot · card · CTAs | siblings |
| `DES-MOB-DT-LOADING` | Boot | loading Status | — |
| `DES-MOB-DT-EMPTY` | Empty | emptyTitle · emptyHint | → tuan-duong (mở ca) |
| `DES-MOB-DT-CARD` | Session card | card.code/status/route/chainage | — |
| `DES-MOB-DT-CTA` | Actions | btnClose · btnPetitions · btnInspect | ket-ca / kien-nghi / tuan-kiem |
| `DES-MOB-DT-ERROR` | Fail | Banner + toast.loadFail | retry GET |
| `DES-MOB-TABBAR` | Tab 5 | shell | — |

### IA lock

```
#sc-dot-tuan
  → Appear GET patrol/sessions?status=Đang tuần&audience=self
  → filter patrolType=Tuần đường · pick first
  → no road: empty + hint · ẩn CTAs primary (hoặc disable)
  → active: card + 3 CTAs
  → isPaused: chip Tạm dừng · CTA vẫn mở ket-ca
  → btnClose → tuan-duong-ket-ca (sibling owns PUT)
  → btnPetitions → kien-nghi
  → btnInspect → tuan-kiem
  → Back → tuan-duong (PEER_A_HUB)
  → load fail → toast · session=null · hub mở
```

## 3. Control inventory (slim · khớp control-hint)

| id | VN | controlHint | Kit |
|----|----|-------------|-----|
| pageTitle | Kết ca | NavTitle | shell `useShellPageTitle` |
| loading | Đang tải… | Status | Text |
| error | (api message) | Banner | `LinmBanner` danger |
| emptyTitle | Chưa có ca đang tuần | Empty | `LinmEmptyState` |
| emptyHint | Mở ca tuần đường trước khi kết ca / bàn giao. | Text | Empty |
| card.code | (code) | Text RO | card title |
| card.status | Đang tuần / Tạm dừng | Chip RO | `LinmChip` |
| card.route | (route) | Text RO | meta · trống → `—` |
| card.chainage | (chainage) | Text RO | meta · ẩn nếu trống |
| btnClose | Kết ca / bàn giao / tạm dừng | PrimaryButton | `LinmPrimaryButton` |
| btnPetitions | Sổ kiến nghị | SecondaryButton | Ghost |
| btnInspect | Tuần kiểm (phiếu / giao BDTX) | SecondaryButton | Ghost |
| toast.loadFail | Không tải ca | Toast | `LinmToast` · **cấm** alert |

## 4. States (real-data §E)

| State | UI |
|-------|-----|
| loading | Đang tải… |
| no active road | empty + hint |
| Đang tuần | card + CTAs |
| Tạm dừng | chip Tạm dừng · CTA mở ket-ca |
| load fail | error / toast · session=null |

## 5. Gaps design PASS

| GAP | Design |
|-----|--------|
| GAP-MOB-DT-HUB-01 | Native `/dot-tuan` · `#sc-dot-tuan` |
| GAP-MOB-DT-HUB-02 | GET only · filter road · **cấm** invent ctrl / PUT-POST hub |
| GAP-MOB-DT-HUB-03 | CTA → ket-ca · ghost → kien-nghi / tuan-kiem |
| GAP-MOB-DT-HUB-04 | **cấm** FilterBar/export/typed CRUD |
| GAP-MOB-DT-HUB-05 | CTX cite WaveDHub · URL-MAP |
| GAP-MOB-DT-PEER-01 | reuse Patrol API · **không** overwrite siblings |

## 6. Handoff

- Prototypes dual · `html-to-native-map.md` · SA giữ Patrol proxy · Step 4b N/A  
- next: `/agent-sa-mobile` · e2e = QA only  
- design_confirm: **approve** (autoApprove=ON)

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T10:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14 |
| analyHash | sha256:4f02f481c80b511e86fedc8d7b1ecb408c845c7d15eba70dff92d11e5cee5c14 |
| hashSkip | yes |
| status | confirmed |
| design_confirm | approve |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
