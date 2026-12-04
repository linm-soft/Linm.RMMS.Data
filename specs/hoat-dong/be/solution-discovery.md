# Solution discovery — hoat-dong (mobile hub)

| | |
|---|---|
| feature | `hoat-dong` |
| packKind | `hub` |
| changeScope | `new_page` |
| BY-URL | `/hoat-dong` |
| lane | native iOS + Android · Mobile.Bff · **cấm** mfeStdUrl / WebView |
| solution_confirm | **approve** (autoApprove) |
| formPattern | **N/A** (hub · no form · no submit) |
| migration | **none** |
| Step 4b | **N/A** — no new endpoint · BFF none on slug |
| taskId | `task_873ab65f` |
| prior · design | **confirmed** · DES-MOB-HD · dual proto · `real_view_parity=v1` |
| prior · po | **confirmed** · Device AC offline open · auth · 6 nav · no asset |
| prior · data_analy | **confirmed** · contentHash `sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d` |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios / android / bff | `Linm.RMMS.Mobile.iOS` · `Linm.RMMS.Mobile.Android` · `Linm.RMMS.Mobile.Bff` |
| autoApprove | **ON** |
| e2eQa | ON — queued `/agent-qa*` only · **cấm** e2e/start:std ở SA |
| versionGate | `ok` |
| confirmedBy | agent autoApprove · `task_873ab65f` |
| updatedAt | `2026-11-20T11:46:00.000Z` |

**Cấm:** invent `api/v1/hoat-dong*` / hub-summary / door-count · `HoatDongController` · ERP.* · app `:5101` · mfeStdUrl · GAP-LAY-HUB-7 row tài sản root · enqueue `hoat-dong-tai-san` · Lưu/submit · viewChip · Write MFE/native · Step 4b / migration / e2e · start role khác (GAP-PKT-ROLE-01) · re-scan demo.

Standards: api-endpoint · bff-api-structure · sa-implement-gates · offline-sync (hub = **no queue** · static open) · ios networking · android api-client (không gọi trên slug).

---

## 1. Goal

Native **Hoạt động quản lý, bảo trì đường bộ** hub (ActivityHomePage SSOT) — static LOOKUP title + hero + **6 HubRow** nav tới sibling hubs. **Không** typed CRUD · **không** BFF call trên slug · **không** row tài sản root.

## 2. Architecture

```
[Trang chủ / entry]
        │ guest? → dang-nhap (next=/cuc/dbvn)
        ▼
[iOS / Android · /hoat-dong · #sc-hoat-dong · LAY-HUB]
  LOOKUP static + hero asset + 6 HubRow · **không** ApiClient call
        │
        ×  (BFF none · URL-MAP api —)
        │
[Linm.RMMS.Mobile.Bff] — **không** HoatDongController · **cấm invent**
[Linm.RMMS.WebService] — DOMAIN-MAP · **cấm ERP.*** · API trên sibling packs only
```

| Layer | Path / note |
|-------|-------------|
| iOS | `Linm.RMMS.Mobile.iOS` · kit: BackButton · Text title L1/L2 · ImageHero · HubRow×6 · guest Navigate |
| Android | `Linm.RMMS.Mobile.Android` · cùng kit dual |
| BFF | `Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **không gọi** trên slug |
| BE | `Linm.RMMS.WebService` · no owner endpoint · sibling cite only |

### Route decision

| | Choice |
|--|--------|
| Slug | `hoat-dong` → **hub** · DES-MOB-HD · `#sc-hoat-dong` · `data-testid=activity-home` |
| App paths | **none** trên owner |
| Step 4b | **N/A** |
| Rationale | URL-MAP `api: —` · ActivityHome static · **cấm** invent hub aggregate |

---

## 3. API contract (owner · keep · cấm invent)

| Action / zone | Method | App path | Downstream | Notes |
|---------------|--------|----------|------------|-------|
| Appear / hero + 6 rows | — | — | — | LOOKUP_STATIC + hero asset · **CLOSED** |
| Auth guest | — | — | nav `dang-nhap` | `guestLoginTo` · next=`/cuc/dbvn` |
| rowPlan…rowReport | — | — | local nav | → 6 sibling hubs (cite) |
| navBack | — | — | local nav | → `trang-chu` |

### OUT (cấm)

- Invent `api/v1/hoat-dong*` / hub-summary / badge-count  
- `HoatDongController` trên BFF  
- App gọi `:5101` / WebService trực tiếp  
- ERP.* · web-bff · mfeStdUrl  
- Bind `hoat-dong-tai-san` / asset row trên root (GAP-LAY-HUB-7)  
- Gộp GET work-orders / sessions / findings vào owner table  

### Sibling cite (không owner · pending_confirm)

| Feature | Path | Note |
|---------|------|------|
| `hoat-dong-ke-hoach` | `/hoat-dong/ke-hoach` | rowPlan · cal |
| `hoat-dong-tuan` | `/hoat-dong/tuan` | rowPatrol · tools |
| `hoat-dong-nghiem-thu` | `/hoat-dong/nghiem-thu` | rowAccept · tasks |
| `hoat-dong-thien-tai` | `/hoat-dong/thien-tai` | rowStorm · cloud |
| `hoat-dong-atgt` | `/hoat-dong/atgt` | rowSafety · shield |
| `hoat-dong-bao-cao` | `/hoat-dong/bao-cao` | rowReport · chart |
| `hoat-dong-tai-san` | `/hoat-dong/tai-san` | **OUT root** · không enqueue từ HUB |

Source: `specs/_data-analy/hoat-dong-bff-endpoints.md` · control-hint · real-data §A/B.

---

## 4. §B bind (native · sameMobile)

| uiField | Source |
|---------|--------|
| pageTitleL1 / L2 | LOOKUP `rootLine1` / `rootLine2` · ≥16 |
| heroPhoto | decorative asset `bg-home-hq` · map:none |
| rowPlan…rowReport | static HubRow labels + icons · nav targets above |
| navBack | local → `trang-chu` |
| guestGate | local auth · Navigate login |
| filter / toolbar / export / viewChip | **none** |

Full: `specs/_data-analy/hoat-dong-real-data.md` §A/B · **không** DTO wire trên slug.

---

## 5. Offline / GPS / auth

| Concern | Decision |
|---------|----------|
| Auth | `hasAccessToken` · guest → login CTA · next=`/cuc/dbvn` |
| Offline | hub **vẫn mở** (static LOOKUP + hero + rows) · **no queue** · **cấm** invent offline API |
| GPS / map | **none** on slug · hero decorative only |
| Cache / sync | N/A · no write |
| Write / submit | **none** · cấm Lưu/AC submit |

---

## 6. UI zones → native (Design confirmed)

| Zone | Kit / behavior |
|------|----------------|
| DES-MOB-HD Top / Back | navBack → trang-chu |
| pageTitleL1/L2 | Text LOOKUP ≥16 |
| DES-MOB-HD-HERO | ImageHero decorative |
| DES-MOB-HD-ROWS | HubRow×6 · icons cal/tools/tasks/cloud/shield/chart |
| guestGate | Navigate login |
| tabs / filter / toolbar / export | none |

reviewUrlIos=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/ios/index.html#sc-hoat-dong`  
reviewUrlAndroid=`file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong/ui/prototype/android/index.html#sc-hoat-dong`  
peerStdUrl=—

---

## 7. Implement gates (confirm)

| Gate | Decision | Note |
|------|----------|------|
| TZ | **tz_na** | no DATE filter / write |
| XCO | **xco_na** | no GET/{id} View · tenant session only |
| SHARE | **n/a** | no new table |
| Offline | **no queue** · static open | **cấm** block hub for network |
| GPS | **n/a** | — |
| Camera | **n/a** | — |
| Persist | none · no-parent-json | no inventory JSON |
| Store | N/A | **cấm** localhost in store listing |

AskQuestion (autoApprove=ON): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-20T11:46:00.000Z`.

---

## 8. Gaps / risks

| Id | Severity | Note | Owner next |
|----|----------|------|------------|
| SIB-6 | cite | 6 sibling hubs pending_confirm · **cấm** auto start | TL cite · queue |
| GAP-LAY-HUB-7 | HARD | no asset row / no enqueue tai-san | Dev+QA |
| AUTH | P1 AC | guest gate next=/cuc/dbvn | Dev |
| OFFLINE | P1 AC | open static · dual parity | Dev+QA |
| BFF | CLOSED | none · **cấm invent** | — |

**No BE gap requiring Step 4b.**

---

## 9. Migration / DB

| Item | Value |
|------|-------|
| migration | **none** |
| new tables | none |
| seed | N/A (static hub) |
| Step 4b | **N/A** · **cấm** SA chạy migration |
| T-BE-API / T-BE-MIG | **n/a** |

---

## 10. Tasks hint (TL expands)

| Id | Scope |
|----|-------|
| T-HD-IOS-HUB | iOS `#sc-hoat-dong` · LOOKUP · hero · 6 HubRow · guest · back |
| T-HD-AND-HUB | Android dual parity |
| T-HD-NAV | 6 sibling routes · back trang-chu · **cấm** tai-san row |
| T-HD-AUTH | guest → dang-nhap next=/cuc/dbvn |
| T-HD-QA | scenarios + e2e-qa-mobile (queued QA only) |

FormMode↔API: **N/A** (hub).

---

## 11. Confirm

| Gate | Value |
|------|-------|
| design_confirm | approve (prior) |
| solution_confirm | **approve** (autoApprove ON · 2026-11-20T11:46:00.000Z) |
| next | `/agent-team-lead-mobile` · then `/agent-dev-ios` + `/agent-dev-android` |
| e2eQa | ON — queued `/agent-qa*` only |

---

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-20T11:46:00.000Z |
| versionGate | ok |
| contentHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
| contentHashPrior | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
| realDataHash | sha256:a4970ae4d3e6bf252fdf58e67895e098c046e3d826f4c67eb6079f1b93dfdf6d |
| analyReuse | hash skip · cấm re-scan demo |
| taskId | `task_873ab65f` |
| status | confirmed |

## Cấm

- ERP.* · invent hoat-dong API · mfeStdUrl · asset row root  
- Write MFE/native code ở SA · Step 4b / migration / e2e / start:std  
- start role khác trong task này (GAP-PKT-ROLE-01)

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
