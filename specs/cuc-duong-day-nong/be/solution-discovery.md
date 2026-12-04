# SA — Solution — cuc-duong-day-nong

> Status: **confirmed** · `solution_confirm` approve (autoApprove ON) · task `task_0e21a51f`  
> Lane: **mobile** · packKind: **sheet** · **cấm** invent API · **cấm** ERP.* · **cấm** mfeStdUrl

| | |
|--|--|
| Feature | `cuc-duong-day-nong` |
| Title | [Mobile] Cục — Đường dây nóng |
| Role | `sa` · `/agent-sa-mobile` |
| changeScope | `new_page` (native) · web peer HotlinePage live |
| formPattern | N/A (Full sheet static · no form submit) |
| Design | confirmed · `real_view_parity: v1` · DES-MOB-HOTLINE · HOT-00…HOT-06 |
| BFF | `Linm.RMMS.Mobile.Bff` · **api none** trên slug (URL-MAP `/cuc/duong-day-nong`) |
| Backend | `Linm.RMMS.WebService` · **no new endpoint** · Step 4b **N/A** |
| contentHash | `sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002` |
| skillVersion | `2026.11.15.2` |
| confirmedAt | `2026-11-18T14:50:00.000Z` |

## 1. Screen → data inventory

| Screen / FormMode | Fields (UI) | Source type | Persist entity | Notes |
|-------------------|-------------|-------------|----------------|-------|
| HOT-00 shell · `#sc-cuc-hotline` · `LAY-M4` | navBack | derived | — | → hub `cuc` |
| HOT-01 bandHot | hero photo | demo-json / asset | — | `bg-hotline.jpg` bundled |
| HOT-02 orgTitle | Cục Đường bộ Việt Nam | LOOKUP_STATIC | — | copy SSOT · **no** GET init-data |
| HOT-03 hotlineNumber | 1900 545 570 | LOOKUP_STATIC + OS | — | `tel:1900545570` · PhoneLink |
| HOT-04 addressValue | Ô D20… Hà Nội | LOOKUP_STATIC | — | Text |
| HOT-05 btnMail | Gửi phản ánh, kiến nghị | derived nav | — | → feature `phan-anh` (sibling) |
| HOT-06 footer copy | static | LOOKUP_STATIC | — | no submit |

Source types: **LOOKUP_STATIC** (bundled / CTX) · **OS tel** · **nav** — **không** master/transaction/import.

### 1a. controlHint → API shape

| controlHint (Design) | SA decision |
|----------------------|-------------|
| Image (bandHot) | Local asset — **no** API |
| Text (orgTitle, addressValue) | LOOKUP_STATIC copy — **cấm** invent GET lookup |
| PhoneLink (hotlineNumber) | OS `tel:` — **no** BFF |
| NavLink (btnMail) | Client route `phan-anh` — API cite-only ở sibling |
| BackButton | Pop hub `cuc` |
| UNCLEAR | none |

### 1b. Persist

| ✅ | ❌ |
|----|-----|
| No parent entity · no write | Parent JSON / hotline CRUD / duty-logs bind |

**GAP-SA-JSON:** N/A — không persist.

## 2. FormMode ↔ API

| FormMode / surface | API | Migration | Notes |
|--------------------|-----|-----------|-------|
| Appear / static sheet | **none** | none | Bundle + LOOKUP_STATIC |
| Dial hotline | **none** (OS tel) | none | `tel:1900545570` |
| CTA mail | **none** on owner | none | Nav `phan-anh` · POST `/incident/incidents` = sibling only |
| List / Create / Edit / Import | N/A | — | packKind sheet |

**API catalog:** empty on purpose — URL-MAP `api: —` · BFF table all `—` · **cấm** invent `api/v1/hotline/*`.

### Sibling cite only (GAP-MOB-ACT-02)

| Feature | Method | Path | Bind on this slug? |
|---------|--------|------|--------------------|
| `phan-anh` | POST | `/incident/incidents` (+ GIS/sessions per that feature) | **No** — CTA opens child surface |

## 3. BFF / networking

| Item | Decision |
|------|----------|
| Prefix | `mobile-bff/api/v1` — **không gọi** trên màn này |
| Controllers | none · **không** thêm HotlineController |
| App → service URL | **cấm** biết `:5101` / LAN IP (`GAP-SA-STORE-01`) |
| Offline | Sheet **mở được offline** (static assets + copy) · dialer cần cellular/voice · CTA nav local |
| GPS / camera / push | **N/A** màn này |
| Font / tab | Reuse DS tokens · tabs: **none** · **cấm** invent |

## 4. Gates — TZ / XCO / SHARE / entity

| Gate | Value |
|------|-------|
| TZ | N/A (no datetime filter/write) |
| XCO / SHARE | N/A (public static sheet · no tenant write) |
| Entity / table | **none** · **cấm** assume new table |
| Migration / Seed | **none** · Step 4b **skip** |
| Store privacy | tel dialer = OS capability · no new network privacy for this slug · no localhost |
| Family / iPad | N/A claim change |

## 5. Dual native scope (handoff TL)

| Platform | Scope | Notes |
|----------|-------|-------|
| iOS | `Linm.RMMS.Mobile.iOS` | Screen + `tel:` + route `phan-anh` + hub back · offline open |
| Android | `Linm.RMMS.Mobile.Android` | Same UX · ACTION_DIAL / tel intent |
| Dev slash | `/agent-dev-ios` + `/agent-dev-android` | **cấm** mfeStdUrl |
| Prototype | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` | zone ids HOT-* · **cấm** re-scan demo |

## 6. DoD (SA → TL)

1. Native sheet parity DES-MOB-HOTLINE · HOT-00…HOT-06 · no watermark.
2. Dial `tel:1900545570` · CTA → `phan-anh` (pending_confirm sibling · **cấm** auto start GAP-MOB-ACT-06).
3. Offline open static content · no BFF call on appear.
4. Dual iOS + Android · e2eQa queued QA only.
5. **No** BE/BFF code · **no** ERP.* · **no** invent hotline API.

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-duong-day-nong` · `sheet` |
| phase_from / phase_to | `sa` → `team-lead` |
| STATUS | **confirmed** |
| Context | `docs/context/features/cuc-duong-day-nong.md` |
| Demo | N/A (hash skip · cấm re-scan) |
| controlHint / UNCLEAR | Inventory slim · **none** |
| Screens / Pattern / devSlash | DES-MOB-HOTLINE · Full sheet static · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · `ui/prototype/{ios,android}/index.html` |
| APIs / FormMode↔API | **none** · OS tel · sibling cite `phan-anh` |
| entity / migration | none / none |
| TZ / XCO / SHARE | N/A / N/A / N/A |
| BFF vs API | BFF none · Web API none on slug |
| Open questions | none |
| Next AskQuestion | none (autoApprove) · TL: `task/cuc-duong-day-nong.md` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| analyContentHash | sha256:5631bb014b82e60630a00edd38ed3c69db98aa78e45b1821d94046d3f9fa8002 |
| solution_confirm | **approve** |
| generatedAt | 2026-11-18T14:50:00.000Z |
