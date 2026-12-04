# UX analy — nhat-ky (mobile hub · Sổ nhật ký · new_page)

**Sources:** `ui/prototype/ios` · `ui/prototype/android` · `ui/design.md` · control-hint · real-data · PO compact  
**Brand tokens:** primary `#0C84C0` · error `#FF3B30`/`#F03C30` · surface iOS `#F2F2F7` · surface Android `#FFFBFE`  
**Peer:** `web-rmms-cam-journal` cite chrome/kit · **cấm** overwrite peer · **≠** `cong-viec-nhat-ky`

## 1. IA

```
(auth) Login → deep-link / shell → /nhat-ky
#sc-nhat-ky (TD-04) DES-MOB-NK-HUB
  → boot GET patrol/sessions (Đang tuần · self · 50)
  → pick first patrolType=Tuần đường
  → hit: replace → nhat-ky-session(sessionId)
  → miss: empty + btn-back-patrol → tuan-duong
  → error/offline: loadError · cấm fake redirect
  → cấm list/form/POST journal · FilterBar · export trên hub
```

- Hub BY-URL slug `nhat-ky` · children enqueue only (`nhat-ky-session` / `moi` / `line`).
- Sibling enqueue = `pending_confirm` · **cấm** start cùng task.
- **Cấm** re-scan demo (hash skip · GAP-DES-DEMO-RESCAN-01).

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-NK-HUB `#sc-nhat-ky` | Sổ nhật ký | large title · system back | top-bar · system back | resolve |
| DES-MOB-NK-LOADING | Đang tải | indicator | same | — |
| DES-MOB-NK-EMPTY | Chưa có ca | `LinmEmpty` + Primary | same | → `tuan-duong` |
| DES-MOB-NK-ERROR | Lỗi tải | banner/toast | same | retry opt |

## 3. Zone

### DES-MOB-NK-HUB / `#sc-nhat-ky`

| Zone | User thấy | Map | Native |
|------|-----------|-----|--------|
| Title | Sổ nhật ký | `.large-title` / `.top-title` | `LinmLargeTitle` / TopBar |
| Loading | Đang tải… | `#state-loading` | indicator |
| Empty | Chưa có ca · body · **Về tuần đường** | `#state-empty` · `#btn-back-patrol` | `LinmEmpty` + `LinmPrimaryButton` |
| Error | Không tải được ca | `#state-error` · `#btn-retry` | banner + retry |
| Hit redirect | (silent) | — | replace `nhat-ky-session` |

**Không** zone: FilterBar · export · typed CRUD · journal list/form · segment · KPI · map · tab invent.

**States:**

| State | Hành vi |
|-------|---------|
| loading | indicator · **cấm** fake session |
| hit | silent replace → session list sibling |
| no-session | empty + CTA Về tuần đường |
| error | banner · optional retry · **cấm** redirect |
| offline | toast · empty/error · **không** fake |
| leave dirty | **N/A** |

## 4. Copy SSOT

| ✅ HTML / strings | ❌ Cấm |
|-------------------|--------|
| Sổ nhật ký | Journal EN |
| Đang tải… | invent loading EN |
| Chưa có ca | invent empty EN |
| Mở ca tuần đường trước khi ghi nhật ký. | demo session copy |
| Về tuần đường | invent CTA EN |
| Không tải được ca | AlertDialog / fake redirect |

## 5. Brand

Primary `#0C84C0` · surface iOS `#F2F2F7` · Android `#FFFBFE` · error `#FF3B30`/`#F03C30`.  
**Cấm** skin CCCD · **cấm** M3 tím tab.

## 6. Dual parity

| Motif | iOS | Android |
|-------|-----|---------|
| Frame | 390×844 · SF chrome | 412×915 · Roboto / M3 surface |
| Title | LargeTitle 34 | Top title 28 |
| Empty CTA | pill Primary `#0C84C0` | rounded-20 Primary |
| Error | banner + toast | same copy |
| Back | system | system |

## 7. A11y / touch

- CTA `btn-back-patrol` ≥ 44×44 (iOS) / 48×48 (Android).
- Empty text contrast on surface.
- Loading announced (VoiceOver / TalkBack).

## 8. Gaps (design lock)

| ID | Design DoD |
|----|------------|
| GAP-MOB-NK-HUB-01 | Native `/nhat-ky` · `#sc-nhat-ky` |
| GAP-MOB-NK-HUB-02 | GET sessions · **cấm** invent hub ctrl |
| GAP-MOB-NK-HUB-03 | hit replace · miss empty + CTA |
| GAP-MOB-NK-HUB-04 | **cấm** FilterBar/export/CRUD trên hub |
| GAP-MOB-NK-HUB-05 | live DTO only · **cấm** demo |
| GAP-MOB-NK-HUB-06 | peer cite only · siblings enqueue |

## 9. Handoff

→ SA `/agent-sa-mobile` · compact `handoff/design-compact.md` · design_confirm=approve · e2e=QA only.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | 2026-11-20T01:10:00.000Z |
| versionGate | ok |
| contentHash | sha256:nhat-ky-control-hint-20261120 |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
