# SA — Solution — hoat-dong-tai-san (mobile hub · Quản lý tài sản KCHT)

| Field | Value |
|-------|-------|
| feature | `hoat-dong-tai-san` |
| title | [Mobile] Quản lý tài sản kết cấu hạ tầng |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_6dc831d5`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** · BY-URL `/hoat-dong/tai-san` · web `AssetHubPage` SSOT · **cấm** Kind A–G list · **cấm** invent HoatDongTaiSanController |
| domain | **none** trên slug · static LOOKUP + auth gate + 6 placeholder tiles + CTA nav · **không** domain AssetHub API trên hub |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **none** trên slug |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-hoat-dong-tai-san` · `real_view_parity=v1` · `design_confirm=approve` · `task_54d2ed11` · `handoff/design-compact.md` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_66ceb13d` |
| prior · data_analy | **confirmed** · `_data-analy/hoat-dong-tai-san-*.md` · analyHash `sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / build ở SA |
| versionGate | `ok` |
| taskId | `task_6dc831d5` |
| confirmedBy | agent autoApprove · `task_6dc831d5` |
| updatedAt | `2026-11-20T08:25:00.000Z` |
| thisAction | **Hub `/hoat-dong/tai-san`** only · 6 tiles placeholder no-op · CTA `assetSearch` → `hoat-dong-tai-san-tra-cuu` (pending_confirm · **cấm** auto start) · peer `cuc-tai-san` = **done** (cite · **không** overwrite) · GAP-LAY-HUB-7 không row trên `hoat-dong` root · **cấm** invent hub / tile API |

**Cấm:** invent `api/v1/hoat-dong/tai-san/*` / hub-summary / tile-count · invent 6 tile nav · fork DTO · app `:5001` / `:5101` · gộp list/detail (`GAP-MOB-ACT-01/02`) · enqueue submit trên hub (`GAP-MOB-ACT-07`) · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · re-scan demo · Write MFE/native · WebView HTML · Step 4b / migration / e2e / build ở SA · gộp `/tai-san` AssetHub wallet · overwrite `cuc-tai-san`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | **không** RMMS AssetHub controller trên slug · titles = LOOKUP_STATIC · tiles = local placeholder · CTA = local nav |
| API host | **N/A** — URL-MAP `/hoat-dong/tai-san` **api: —** · AssetHubPage **không** fetch hub body |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · **không** hoat-dong-tai-san controller · package n/a |
| App | iOS `ApiClient` · Android Retrofit sẵn sàng cho sibling list · hub **không** call |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | `hoat-dong-tai-san-tra-cuu` (list API owner · pending_confirm) · `cuc-tai-san` (peer hub done) · tile type screens |

### Route decision

| | Choice |
|--|--------|
| Slug | `hoat-dong-tai-san` → **hub** · zones DES-MOB-HOAT-DONG-TAI-SAN / HUB / CTA · `#sc-hoat-dong-tai-san` · `LAY-ASSET` · `PH-HUB` · `data-testid=hoat-dong-tai-san` |
| App prefix | `mobile-bff/api/v1` (shell) · **không** path hub |
| App paths (hub) | **none** |
| Step 4b | **N/A** — không endpoint mới · không BE align delta · **cấm** invent hub API |
| Rationale | Analy + URL-MAP static · 6 tiles placeholder · CTA → sibling list pack · auth required on appear · GAP-LAY-HUB-7 owner riêng |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| pageTitle | LOOKUP_STATIC app | `assetTitle` · Quản lý tài sản kết cấu hạ tầng · **cấm** GET invent |
| tileRoad..Other | HubTile placeholder | 6 loại TS · order road→other · tap **no-op** · **cấm** invent tile routes |
| tilePending | LOOKUP placeholder | «Chưa có màn hình.» |
| btnSearch | HubCTA / NavLink | `data-field=assetSearch` → `hoat-dong-tai-san-tra-cuu` (pending_confirm) |
| navBack | BackButton | → `hoat-dong` · `useActivityBase` |
| focus | `?focus=` | chrome scroll only |
| Auth session | Keychain / EncryptedSharedPreferences | appear gate · guest → login · **không** profile GET DoD hub |
| HTTP app | `ApiClient` iOS · `ApiService` Android | hub **không** call · **cấm** URLSession/OkHttp trong View |
| Kit | Text · HubTile · HubCTA · BackButton · shell shared_kit | Design kit_missing **N/A** · tabs content **none** |
| Persist | no-parent-json-field | hub **không** ghi inventory JSON |
| Sibling API | cite only | list API belongs `hoat-dong-tai-san-tra-cuu` · **không** owner hub |
| Peer hub | cite only | `cuc-tai-san` **done** · **không** overwrite |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | **không** DATE filter / API | `/review-timezone-implement` | interceptor chung nếu shell đã có |
| XCO | **xco_na** | **không** GET/{id} View | `/implement-view-cross-company` | auth gate dùng session local |
| SHARE | **n/a** | **không** bảng mới | `/implement-shared-table` | static hub |
| Offline | **no queue** · hub **vẫn mở** | titles + tiles static · CTA vẫn tap · auth fail → login next | offline-sync | **cấm** block hub · **cấm** enqueue «hoat-dong-tai-san» |
| GPS | **n/a** | — | — | — |
| Camera | **n/a** | — | — | — |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-20T08:25:00.000Z`.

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

## Live vs delta (audit 2026-11-20)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| URL-MAP `/hoat-dong/tai-san` api — | web AssetHub static | **Giữ** · **cấm** invent BFF |
| Mobile.Bff hoat-dong-tai-san | **không** | **Cấm** tạo |
| Titles + 6 tiles + CTA native | **DELTA UI** iOS + Android | wire DES-MOB-HOAT-DONG-TAI-SAN · LOOKUP · HubTile placeholder · HubCTA → tra-cuu · dual parity |
| Appear auth | session gate | guest → login next · **không** invent auth API trên hub |
| CTA assetSearch | sibling `hoat-dong-tai-san-tra-cuu` = **pending_confirm** | push list pack khi sibling ready · **không** gộp list vào hub · **cấm** auto start sibling |
| 6 tiles | placeholder only | tap no-op · **cấm** invent product routes |
| Peer hub | `cuc-tai-san` **done** | cite · **không** overwrite |
| GAP-LAY-HUB-7 | không row trên `hoat-dong` root | owner riêng slug này |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| Hub `#sc-hoat-dong-tai-san` LAY-ASSET PH-HUB | pageTitle · tileRoad..Other · tilePending · btnSearch · navBack · focus | LOOKUP_STATIC + placeholder + nav | **không** form entity |

### Field map (ui → dto → wire)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| pageTitle | Quản lý tài sản kết cấu hạ tầng | — | LOOKUP_STATIC | assetTitle |
| navBack | Quay lại | — | nav | → `hoat-dong` · useActivityBase |
| tileRoad..Other | 6 loại TS | — | placeholder | HubTile · tap no-op · **cấm** invent routes |
| tilePending | Chưa có màn hình. | — | LOOKUP_STATIC | placeholder copy |
| btnSearch | Tra cứu, thống kê tài sản | — | nav | `data-field=assetSearch` → `hoat-dong-tai-san-tra-cuu` |
| focus | ?focus= | — | chrome | scroll only |

**FormMode↔API:** hub **N/A** (no create/edit/submit) · **API catalog: none**.

**Cấm** invent DTO hub aggregate / init-data / tile-type routes.

---

## API catalog

**none** — analy `hoat-dong-tai-san-bff-endpoints.md` · URL-MAP `api: —` · Step 4b **N/A**.

### Sibling cite only (không row owner)

| Feature | Note |
|---------|------|
| `hoat-dong-tai-san-tra-cuu` | list RO · GET `asset/road-assets` · **pending_confirm** · CTA target · **cấm** auto start |
| `hoat-dong-tai-san-tra-cuu-detail` | sheet · GET `asset/road-assets/{id}` · **không** bind hub |
| `cuc-tai-san` | peer hub · api — · **done** · cite · **không** overwrite |
| `hoat-dong` | parent activity hub · navBack · **không** row GAP-LAY-HUB-7 |
| `/tai-san` AssetHub | wallet / candidates · **OUT** · khác URL-MAP |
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
| Surfaces | `#sc-hoat-dong-tai-san` · DES-MOB-HOAT-DONG-TAI-SAN · DES-MOB-HOAT-DONG-TAI-SAN-HUB · DES-MOB-HOAT-DONG-TAI-SAN-CTA · `LAY-ASSET` · `PH-HUB` |
| APIs | **none** |
| FormMode↔API | **N/A** |
| TZ / XCO / SHARE | `tz_na` · `xco_na` · `share_na` |
| Migration | **none** |
| Step 4b | **N/A** |
| BFF vs API | BFF **none** trên slug · reuse Web N/A |
| Perm codes | staff hub · auth required appear |
| Device AC | offline open · auth required · dual parity · no native alert · CTA → tra-cuu · tiles no-op · AC-HUB7-01 |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/prototype/ios/index.html#sc-hoat-dong-tai-san` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tai-san/ui/prototype/android/index.html#sc-hoat-dong-tai-san` |
| peerStdUrl | — |
| enqueue siblings | `hoat-dong-tai-san-tra-cuu` = **pending_confirm** (cấm auto start) · tile routes **cấm** invent |
| next | `/agent-team-lead-mobile` |
| devSlash | `/agent-dev-ios` + `/agent-dev-android` |

---

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `hoat-dong-tai-san` / `hub` |
| phase_from / phase_to | `sa` → `team_lead` |
| STATUS | **confirmed** |
| Context / Demo / DI | CTX `docs/context/features/hoat-dong-tai-san.md` · demo N/A · DI N/A |
| controlHint / UNCLEAR | `_data-analy/hoat-dong-tai-san-control-hint.md` · none |
| Screens / Pattern / devSlash | `#sc-hoat-dong-tai-san` LAY-ASSET · Hub · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · ios/android `#sc-hoat-dong-tai-san` |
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
| contentHash | sha256:1ae47497f0bec42c3dc5e4eb2720e473515e3e3bbf023683ab1e0bc553fcfdec |
| generatedAt | 2026-11-20T08:25:00.000Z |
| taskId | `task_6dc831d5` |
