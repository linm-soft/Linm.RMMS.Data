# SA — Solution — cuc-tai-san (mobile hub · Quản lý tài sản KCHT)

| Field | Value |
|-------|-------|
| feature | `cuc-tai-san` |
| title | [Mobile] Quản lý tài sản kết cấu hạ tầng |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_4ff8cb7c`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** · BY-URL `/cuc/tai-san` · web `AssetHubPage` (ActivityAssetPage) SSOT · **cấm** Kind A–G list · **cấm** invent CucTaiSanController |
| domain | **none** trên slug · static LOOKUP + auth gate + 6 placeholder tiles + CTA nav · **không** domain AssetHub API trên hub |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **none** trên slug |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-cuc-tai-san` · `real_view_parity=v1` · `design_confirm=approve` · `task_dd86f308` · `handoff/design-compact.md` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_c2da25f2` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-tai-san-*.md` · analyHash `sha256:4b10284165b74063dea01ac7bc36cecb0c10324fc0953fdd75cf98e72d8b1fb5` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / build ở SA |
| versionGate | `ok` |
| taskId | `task_4ff8cb7c` |
| confirmedBy | agent autoApprove · `task_4ff8cb7c` |
| updatedAt | `2026-11-19T01:42:48.000Z` |
| thisAction | **Hub `/cuc/tai-san`** only · 6 tiles placeholder no-op · CTA `assetSearch` → `cuc-tai-san-tra-cuu` (done) · twin `hoat-dong-tai-san` = pending_confirm · **cấm** invent hub / tile API |

**Cấm:** invent `api/v1/cuc/tai-san/*` / hub aggregate / tile product routes · invent 6 tile nav · fork DTO · app `:5001` / `:5101` · gộp list/detail (`GAP-MOB-ACT-01/02`) · enqueue submit trên hub (`GAP-MOB-ACT-07`) · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · re-scan demo · Write MFE/native · WebView HTML · Step 4b / migration / e2e / build ở SA.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | **không** RMMS AssetHub controller trên slug · titles = LOOKUP_STATIC · tiles = local placeholder · CTA = local nav |
| API host | **N/A** — URL-MAP `/cuc/tai-san` **api: —** · AssetHubPage **không** fetch hub body |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · **không** cuc-tai-san controller · package n/a |
| App | iOS `ApiClient` · Android Retrofit sẵn sàng cho sibling list · hub **không** call |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | `cuc-tai-san-tra-cuu` (list API owner) · `hoat-dong-tai-san` (twin hub) · tile type screens |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-tai-san` → **hub** · zones DES-MOB-CUC-TAI-SAN / HUB / CTA · `#sc-cuc-tai-san` · `LAY-ASSET` · `PH-HUB` · `data-testid=cuc-tai-san` |
| App prefix | `mobile-bff/api/v1` (shell) · **không** path hub |
| App paths (hub) | **none** |
| Step 4b | **N/A** — không endpoint mới · không BE align delta · **cấm** invent hub API |
| Rationale | Analy + URL-MAP static · 6 tiles placeholder · CTA → sibling list pack · auth required on appear |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| pageTitle | LOOKUP_STATIC app | `assetTitle` · Quản lý tài sản kết cấu hạ tầng · **cấm** GET invent |
| tileRoad..Other | HubTile placeholder | 6 loại TS · tap **no-op** · **cấm** invent tile routes |
| tilePending | LOOKUP placeholder | «Chưa có màn hình.» |
| btnSearch | HubCTA / NavLink | `data-field=assetSearch` → `cuc-tai-san-tra-cuu` (done cite) |
| navBack | BackButton | → `cuc-dbvn` / twin · `useActivityBase` |
| focus | `?focus=` | chrome scroll only |
| Auth session | Keychain / EncryptedSharedPreferences | appear gate · guest → login · **không** profile GET DoD hub |
| HTTP app | `ApiClient` iOS · `ApiService` Android | hub **không** call · **cấm** URLSession/OkHttp trong View |
| Kit | Text · HubTile · HubCTA · BackButton · shell shared_kit | Design kit_missing **N/A** · tabs content **none** |
| Persist | no-parent-json-field | hub **không** ghi inventory JSON |
| Sibling API | cite only | list API belongs `cuc-tai-san-tra-cuu` · **không** owner hub |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | **không** DATE filter / API | `/review-timezone-implement` | interceptor chung nếu shell đã có |
| XCO | **xco_na** | **không** GET/{id} View | `/implement-view-cross-company` | auth gate dùng session local |
| SHARE | **n/a** | **không** bảng mới | `/implement-shared-table` | static hub |
| Offline | **no queue** · hub **vẫn mở** | titles + tiles static · CTA vẫn tap · auth fail → login next | offline-sync | **cấm** block hub · **cấm** enqueue «cuc-tai-san» |
| GPS | **n/a** | — | — | — |
| Camera | **n/a** | — | — | — |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T01:42:48.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** |
| API shape | **none** (static LOOKUP + placeholder + CTA nav) |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta (audit 2026-11-19)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| URL-MAP `/cuc/tai-san` api — | web AssetHub static | **Giữ** · **cấm** invent BFF |
| Mobile.Bff cuc-tai-san | **không** | **Cấm** tạo |
| Titles + 6 tiles + CTA native | **DELTA UI** iOS + Android | wire DES-MOB-CUC-TAI-SAN · LOOKUP · HubTile placeholder · HubCTA → tra-cuu · dual parity |
| Appear auth | session gate | guest → login next · **không** invent auth API trên hub |
| CTA assetSearch | sibling `cuc-tai-san-tra-cuu` = **done** | push list pack · **không** gộp list vào hub |
| 6 tiles | placeholder only | tap no-op · **cấm** invent product routes |
| Twin hub | `hoat-dong-tai-san` pending_confirm | **cấm** auto start / invent |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| Hub `#sc-cuc-tai-san` LAY-ASSET PH-HUB | pageTitle · tileRoad..Other · tilePending · btnSearch · navBack · focus | LOOKUP_STATIC + placeholder + nav | **không** form entity |

### Field map (ui → dto → wire)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | — | LOOKUP_STATIC | assetTitle |
| navBack | Quay lại | — | nav | → `cuc-dbvn` / twin · useActivityBase |
| tileRoad..Other | 6 loại TS | — | placeholder | HubTile · tap no-op · **cấm** invent routes |
| tilePending | Chưa có màn hình. | — | LOOKUP_STATIC | placeholder copy |
| btnSearch | Tra cứu, thống kê tài sản | — | nav | `data-field=assetSearch` → `cuc-tai-san-tra-cuu` |
| focus | ?focus= | — | chrome | scroll only |

**FormMode↔API:** hub **N/A** (no create/edit/submit) · **API catalog: none**.

**Cấm** invent DTO hub aggregate / init-data / tile-type routes.

---

## API catalog

**none** — analy `cuc-tai-san-bff-endpoints.md` · URL-MAP `api: —` · Step 4b **N/A**.

### Sibling cite only (không row owner)

| Feature | Note |
|---------|------|
| `cuc-tai-san-tra-cuu` | list RO · GET `asset/road-assets` · **done** · CTA target |
| `hoat-dong-tai-san` | twin hub · pending_confirm · **cấm** invent |
| `cuc-dbvn` | parent activity hub · navBack |
| Tile type screens | **không** exist · placeholder only |

---

## Offline / GPS / camera / push

| Concern | Decision |
|---------|----------|
| Offline | Hub mở full static · 6 tiles vẫn tap (no-op) · CTA vẫn push nếu stack local · auth gate dùng cache session nếu có · **no queue** |
| GPS | **n/a** |
| Camera | **n/a** |
| Push `targetUrl` | **n/a** |
| Privacy / store | no signup/delete · **cấm** localhost/LAN trong listing |

---

## Dev handoff notes (TL)

| Item | Value |
|------|-------|
| Surfaces | `#sc-cuc-tai-san` · DES-MOB-CUC-TAI-SAN · DES-MOB-CUC-TAI-SAN-HUB · DES-MOB-CUC-TAI-SAN-CTA · `LAY-ASSET` · `PH-HUB` |
| APIs | **none** |
| FormMode↔API | **N/A** |
| TZ / XCO / SHARE | `tz_na` · `xco_na` · `share_na` |
| Migration | **none** |
| Step 4b | **N/A** |
| BFF vs API | BFF **none** trên slug · reuse Web N/A |
| Perm codes | staff hub · auth required appear |
| Device AC | offline open · auth required · dual parity · no native alert · CTA → tra-cuu · tiles no-op |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/ios/index.html#sc-cuc-tai-san` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-tai-san/ui/prototype/android/index.html#sc-cuc-tai-san` |
| peerStdUrl | — |
| enqueue siblings | `hoat-dong-tai-san` = **pending_confirm** (cấm auto start) · tile routes **cấm** invent |
| next | `/agent-team-lead-mobile` |
| devSlash | `/agent-dev-ios` + `/agent-dev-android` |

---

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-tai-san` / `hub` |
| phase_from / phase_to | `sa` → `team_lead` |
| STATUS | **confirmed** |
| Context / Demo / DI | CTX `docs/context/features/cuc-tai-san.md` · demo N/A · DI N/A |
| controlHint / UNCLEAR | `_data-analy/cuc-tai-san-control-hint.md` · none |
| Screens / Pattern / devSlash | `#sc-cuc-tai-san` LAY-ASSET · Hub · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · ios/android `#sc-cuc-tai-san` |
| APIs / FormMode↔API | **none** / **N/A** |
| entity / migration | **none** / **none** |
| TZ / XCO / SHARE | `tz_na` / `xco_na` / `share_na` |
| Open questions | none |
| Next AskQuestion | (TL) `route_confirm` khi tới lượt |

---

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.15.2 |
| contentHash | sha256:4b10284165b74063dea01ac7bc36cecb0c10324fc0953fdd75cf98e72d8b1fb5 |
| generatedAt | 2026-11-19T01:42:48.000Z |
