# SA — Solution — cuc-atgt (mobile hub · An toàn giao thông)

| Field | Value |
|-------|-------|
| feature | `cuc-atgt` |
| title | [Mobile] An toàn giao thông (Cục) |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_9fb159ee`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** · BY-URL `/cuc/atgt` · PH-HUB · **cấm** Kind A–G list · **cấm** invent Safety* / ATGT controller |
| domain | **none** trên slug · static LOOKUP + auth gate + hero + 2 PlaceholderRow · **không** domain ATGT API |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **none** trên slug |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-cuc-atgt` · `real_view_parity=v1` · `design_confirm=approve` · `task_e1eaf23f` |
| prior · po | **confirmed** · `po/requirement.md` · `task_274ff69e` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-atgt-*.md` · contentHash `sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` |
| taskId | `task_9fb159ee` |
| confirmedBy | agent autoApprove · `task_9fb159ee` |
| updatedAt | `2026-11-19T07:15:00.000Z` |
| thisAction | **Staff hub `/cuc/atgt`** only · 2 PlaceholderRow no-op · twin `hoat-dong-atgt` = `pending_confirm` · **cấm** invent hub / Safety* API · **cấm** invent row `to` |

**Cấm:** invent `api/v1/cuc/atgt/*` / Safety* / listDeferred (`/cuc/atgt/ket-qua`) / bao-cao typed CRUD · fork DTO · app `:5001` / `:5101` · gộp twin `hoat-dong-atgt` (`GAP-MOB-ACT-01/02`) · enqueue submit trên hub (`GAP-MOB-ACT-07`) · invent row `to` · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · re-scan demo · Write MFE/native · WebView HTML · Step 4b / migration.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | **không** RMMS Safety/ATGT controller · titles = LOOKUP_STATIC · rows = PlaceholderRow local |
| API host | **N/A** — URL-MAP `/cuc/atgt` **api: —** · hub **không** fetch |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · **không** cuc-atgt controller · package n/a |
| App | iOS `ApiClient` · Android Retrofit sẵn sàng cho twin/sibling · hub **không** call |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | `hoat-dong-atgt` (twin pending_confirm) · child bao-cao / ket-qua **chưa** có màn |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-atgt` → **hub** · zones DES-MOB-CUC-ATGT / HUB · `#sc-cuc-atgt` · `LAY-ATGT` · `PH-HUB` · `data-testid=cuc-atgt` |
| App prefix | `mobile-bff/api/v1` (shell) · **không** path hub |
| App paths (hub) | **none** |
| Step 4b | **N/A** — không endpoint mới · không BE align delta · **cấm** invent hub API |
| Rationale | Analy + URL-MAP static · 2 rows no `to` · auth required on appear · twin riêng pack |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| pageTitle | LOOKUP_STATIC app | safetyTitle · shield · **cấm** GET invent |
| heroPhoto | decorative Image | `bg-safety-hq.jpg` · **≠** map · **cấm** GIS bind |
| rowReport | PlaceholderRow | no `to` · pending · tap = no-op |
| rowResult | PlaceholderRow | no `to` · pending · tap = no-op |
| pendingCopy | LOOKUP_STATIC | «Chưa có màn hình.» |
| navBack | BackButton | → `cuc-dbvn` / hoat-dong |
| focus | `?focus=` | chrome scroll only · `safetyReport` \| `safetyResult` |
| Auth session | Keychain / EncryptedSharedPreferences | appear gate · guest → login · **không** invent auth API trên hub |
| HTTP app | `ApiClient` iOS · `ApiService` Android | hub **không** call · **cấm** URLSession/OkHttp trong View |
| Kit | Text · Image · PlaceholderRow · BackButton · shell shared_kit | Design kit_missing **N/A** · tabs **none** |
| Persist | no-parent-json-field | hub **không** ghi inventory JSON |
| Twin | cite only | `hoat-dong-atgt` = pending_confirm · **cấm** gộp · **cấm** auto start |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | **không** DATE filter / API | `/review-timezone-implement` | interceptor chung nếu shell đã có |
| XCO | **xco_na** | **không** GET/{id} View | `/implement-view-cross-company` | auth gate dùng session local |
| SHARE | **n/a** | **không** bảng mới | `/implement-shared-table` | static hub |
| Offline | **no queue** · hub **vẫn mở** | titles + hero + 2 rows static · auth fail → login next | offline-sync | **cấm** block hub · **cấm** enqueue «cuc-atgt» |
| GPS | **n/a** | — | — | decorative hero only · ≠ map |
| Camera | **n/a** | — | — | — |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T07:15:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** |
| API shape | **none** (static LOOKUP + PlaceholderRow) |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta (audit 2026-11-19)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| URL-MAP `/cuc/atgt` api — | static hub | **Giữ** · **cấm** invent BFF |
| Mobile.Bff cuc-atgt | **không** | **Cấm** tạo |
| Title + hero + 2 PlaceholderRow native | **DELTA UI** iOS + Android | wire DES-MOB-CUC-ATGT · LOOKUP · PlaceholderRow · dual parity |
| Appear auth | session gate | guest → login next · **không** invent auth API trên hub |
| Row tap | no `to` | no-op · pendingCopy visible · **cấm** invent route |
| Twin pack | pending_confirm | **cấm** auto start · **cấm** gộp |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| Hub `#sc-cuc-atgt` LAY-ATGT PH-HUB | pageTitle · heroPhoto · rowReport · rowResult · pendingCopy · navBack · focus | LOOKUP_STATIC + decorative + PlaceholderRow | **không** form entity |

### Field map (ui → dto → wire)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| pageTitle | An toàn giao thông | — | LOOKUP_STATIC | safetyTitle · shield |
| navBack | Quay lại | — | nav | → `cuc-dbvn` |
| heroPhoto | (safety) | — | Image asset | `bg-safety-hq.jpg` · decorative · ≠ map |
| rowReport | Báo cáo An toàn giao thông | — | PlaceholderRow | no `to` · pending · chart blue · tap no-op |
| rowResult | Kết quả xử lý | — | PlaceholderRow | no `to` · pending · bars · tap no-op |
| pendingCopy | Chưa có màn hình. | — | LOOKUP_STATIC | placeholder |
| focus | ?focus= | — | Scroll | chrome only · safetyReport \| safetyResult |

**FormMode↔API:** hub **N/A** (no create/edit/submit) · **API catalog: none**.

**Cấm** invent DTO Safety* / listDeferred / typed CRUD / hub aggregate.

---

## API catalog

**none** — analy `cuc-atgt-bff-endpoints.md` · URL-MAP `api: —` · Step 4b **N/A**.

### Sibling / twin cite only (không row owner)

| Feature | Note |
|---------|------|
| `hoat-dong-atgt` | twin · pending_confirm · **cấm** auto start · **cấm** gộp |
| `cuc-dbvn` | parent hub · navBack · rowSafety → this pack |
| bao-cao / ket-qua child | **chưa** có màn · **cấm** invent listDeferred / route |

---

## Offline / GPS / camera / push

| Concern | Decision |
|---------|----------|
| Offline | Hub mở full static · 2 PlaceholderRow vẫn render · tap no-op · auth gate dùng cache session nếu có · **no queue** |
| GPS | **n/a** (hero decorative ≠ map) |
| Camera | **n/a** |
| Push `targetUrl` | **n/a** |
| Privacy / store | no signup/delete · **cấm** localhost/LAN trong listing |

---

## Dev handoff notes (TL)

| Item | Value |
|------|-------|
| Surfaces | `#sc-cuc-atgt` · DES-MOB-CUC-ATGT · DES-MOB-CUC-ATGT-HUB · `LAY-ATGT` · `PH-HUB` · `data-testid=cuc-atgt` |
| APIs | **none** |
| FormMode↔API | **N/A** |
| TZ / XCO / SHARE | `tz_na` · `xco_na` · `share_na` |
| Migration | **none** |
| Step 4b | **N/A** |
| BFF vs API | BFF **none** trên slug · reuse Web N/A |
| Perm codes | staff hub · auth required appear |
| Device AC | AC-AUTH · AC-HUB-STATIC · AC-FOCUS/BACK · AC-OFFLINE · AC-OUT · dual parity · no native alert · 2 PlaceholderRow no-op |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/prototype/ios/index.html#sc-cuc-atgt` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-atgt/ui/prototype/android/index.html#sc-cuc-atgt` |
| peerStdUrl | — |
| enqueue twin | `hoat-dong-atgt` = **pending_confirm** (cấm auto start) |
| next | `/agent-team-lead-mobile` |
| devSlash | `/agent-dev-ios` + `/agent-dev-android` |

---

## OUT / non-goals

- invent hub API / Safety* / listDeferred / bao-cao typed CRUD
- invent PlaceholderRow `to` / child routes
- gộp twin `hoat-dong-atgt` · auto start twin
- ERP.* · mfeStdUrl · yarn start:std · Step 4b · migration
- Write MFE / native code (SA doc only)
- asset ATGT tile invent · WebView HTML proto bind
- localhost / LAN trong store listing · iPad family `1` claim

---

## Confirm log

| at | action | by |
|----|--------|-----|
| 2026-11-19T07:15:00.000Z | `solution_confirm=approve` · gates tz_na / xco_na / share_na | agent autoApprove · `task_9fb159ee` |
