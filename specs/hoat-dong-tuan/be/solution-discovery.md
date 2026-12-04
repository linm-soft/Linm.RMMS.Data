# SA — Solution — hoat-dong-tuan (mobile hub · Tuần đường / Tuần kiểm)

| Field | Value |
|-------|-------|
| feature | `hoat-dong-tuan` |
| title | [Mobile] Hoạt động Tuần đường và Tuần kiểm đường bộ |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_803bafd8`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** · BY-URL `/hoat-dong/tuan` · web `PatrolActivityPage` SSOT (twin `cuc-tuan`) · **cấm** Kind A–G list · **cấm** invent PatrolActivityController |
| domain | **none** trên slug · static LOOKUP + auth gate + 2 HubTile nav · **không** domain hub API |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **none** trên slug |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-hoat-dong-tuan` · `real_view_parity=v1` · `task_d31c1140` |
| prior · po | **confirmed** · `po/requirement.md` · `task_7590680a` |
| prior · data_analy | **confirmed** · `_data-analy/hoat-dong-tuan-*.md` · contentHash `sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` |
| taskId | `task_803bafd8` |
| confirmedBy | agent autoApprove · `task_803bafd8` |
| updatedAt | `2026-11-20T17:10:00.000Z` |
| thisAction | **Staff hub `/hoat-dong/tuan`** only · đúng 2 live tiles · twin `cuc-tuan` share PatrolActivityPage · **cấm** invent hub API · **cấm** overwrite twin |

**Cấm:** invent `api/v1/hoat-dong/tuan/*` / hub aggregate / tile-count · fork DTO · app `:5001` / `:5101` · gộp list/detail (`GAP-MOB-ACT-01/02`) · enqueue submit trên hub (`GAP-MOB-ACT-07`) · invent tile 3+ · FAB · filter · export · typed CRUD · bind GET `patrol/*` trên hub · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · re-scan demo · Write MFE/native · WebView HTML · auto-start sibling `hoat-dong-tuan-tuan-duong` / `hoat-dong-tuan-tuan-kiem`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | **không** RMMS PatrolActivity controller · titles/subs = LOOKUP_STATIC · tiles = local nav |
| API host | **N/A** — URL-MAP `/hoat-dong/tuan` **api: —** · PatrolActivityPage **không** fetch |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · **không** hoat-dong-tuan controller · package n/a |
| App | iOS `ApiClient` · Android Retrofit sẵn sàng cho sibling list · hub **không** call |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | list/detail `hoat-dong-tuan-tuan-duong` · `hoat-dong-tuan-tuan-kiem` · twin `cuc-tuan` · field hubs `/tuan-duong` · `/tuan-kiem` |

### Route decision

| | Choice |
|--|--------|
| Slug | `hoat-dong-tuan` → **hub** · zones DES-MOB-HDTU / HUB / TILE-ROAD / TILE-INSPECT · `#sc-hoat-dong-tuan` · `LAY-PAT` · `PH-HUB` |
| App prefix | `mobile-bff/api/v1` (shell) · **không** path hub |
| App paths (hub) | **none** |
| Step 4b | **N/A** — không endpoint mới · không BE align delta · **cấm** invent hub API |
| Rationale | Analy + URL-MAP static · 2 tiles = local nav · auth required on appear · API chỉ trên sibling list packs · twin cite `cuc-tuan` share page |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| pageTitle | LOOKUP_STATIC app | `patrolTitle` · ≥16 · **cấm** GET invent |
| tileRoad / tileRoadSub | HubTile + Text | LOOKUP `patrolRoad` / `patrolRoadSub` · → `hoat-dong-tuan-tuan-duong` · pic `a` |
| tileInspect / tileInspectSub | HubTile + Text | LOOKUP `patrolInspect` / `patrolInspectSub` · → `hoat-dong-tuan-tuan-kiem` · pic `b` |
| navBack | BackButton | → `hoat-dong` (path `/hoat-dong/tuan`) · twin base `/cuc` |
| Auth session | Keychain / EncryptedSharedPreferences | appear gate · guest → login `next=/hoat-dong/tuan` · **không** invent auth API |
| HTTP app | `ApiClient` iOS · `ApiService` Android | hub **không** call · **cấm** URLSession/OkHttp trong View |
| Kit | Text · HubTile · BackButton · shell shared_kit | Design kit_missing **N/A** · tabs content **none** |
| Persist | no-parent-json-field | hub **không** ghi inventory JSON |
| Sibling API | cite only | GET `/patrol/sessions` · GET `/patrol/findings` · **không** bind hub · **không** owner `hoat-dong-tuan` |
| Twin | share page | `cuc-tuan` done · **cấm** overwrite PatrolActivityPage |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | **không** DATE filter / API | `/review-timezone-implement` | interceptor chung nếu shell đã có |
| XCO | **xco_na** | **không** GET/{id} View | `/implement-view-cross-company` | auth gate dùng session local |
| SHARE | **n/a** | **không** bảng mới | `/implement-shared-table` | static hub |
| Offline | **no queue** · hub **vẫn mở** | titles + 2 tiles static · auth fail → login next | offline-sync | **cấm** block hub · **cấm** enqueue «hoat-dong-tuan» |
| GPS | **n/a** | — | — | hub không map/progress |
| Camera | **n/a** | — | — | — |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-20T17:10:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** |
| API shape | **none** (static LOOKUP + nav) |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta (audit 2026-11-20)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| URL-MAP `/hoat-dong/tuan` api — | web PatrolActivity static (twin) | **Giữ** · **cấm** invent BFF |
| Mobile.Bff hoat-dong-tuan | **không** | **Cấm** tạo |
| Title + 2 HubTile native | **DELTA UI** iOS + Android | wire DES-MOB-HDTU · LOOKUP · HubTile · dual parity · share twin page |
| Appear auth | session gate | guest → login `next=/hoat-dong/tuan` · **không** invent auth API trên hub |
| Sibling packs | tuan-duong=pending_confirm · tuan-kiem=pending_confirm | nav `to` · **cấm** gộp body · **cấm** auto start |
| Twin `cuc-tuan` | done | share PatrolActivityPage · **cấm** overwrite |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| Hub `#sc-hoat-dong-tuan` LAY-PAT PH-HUB | pageTitle · tileRoad · tileRoadSub · tileInspect · tileInspectSub · navBack | LOOKUP_STATIC + nav | **không** form entity |

### Field map (ui → dto → wire)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| pageTitle | Hoạt động Tuần đường và Tuần kiểm đường bộ | — | LOOKUP_STATIC | patrolTitle ≥16 |
| tileRoad | Tuần đường | — | nav | → `hoat-dong-tuan-tuan-duong` · pic `a` |
| tileRoadSub | Ghi nhận, quản lý kết quả tuần đường… | — | LOOKUP_STATIC | patrolRoadSub |
| tileInspect | Tuần kiểm | — | nav | → `hoat-dong-tuan-tuan-kiem` · pic `b` |
| tileInspectSub | Kiểm tra, đánh giá hiện trạng… | — | LOOKUP_STATIC | patrolInspectSub |
| navBack | Quay lại | — | nav | → `hoat-dong` |

**FormMode↔API:** hub **N/A** (no create/edit/submit) · **API catalog: none**.

**Cấm** invent DTO hub aggregate / init-data / tile inventory GET · **cấm** bind GET `patrol/*` trên hub.

---

## API catalog

**none** — analy `hoat-dong-tuan-bff-endpoints.md` · URL-MAP `api: —` · Step 4b **N/A**.

### Sibling cite only (không tile owner)

| Feature | Note |
|---------|------|
| `hoat-dong-tuan-tuan-duong` | list/detail · **pending_confirm** · API riêng · **không** owner hub · **cấm** auto start |
| `hoat-dong-tuan-tuan-kiem` | list/detail · **pending_confirm** · API riêng · **không** owner hub · **cấm** auto start |
| `cuc-tuan` | twin hub · share PatrolActivityPage · **done** · **cấm** overwrite |
| `hoat-dong` | parent staff hub · navBack · entry |
| field `/tuan-duong` · `/tuan-kiem` | **≠** slug này |
| GET `/patrol/sessions` · `/patrol/findings` | sibling cite only · **không** bind hub |

---

## Offline / GPS / camera / push

| Concern | Decision |
|---------|----------|
| Offline | Hub mở full static sau auth · 2 tiles vẫn tap · auth gate dùng cache session nếu có · **no queue** |
| GPS | **n/a** |
| Camera | **n/a** |
| Push `targetUrl` | **n/a** |
| Privacy / store | no signup/delete · **cấm** localhost/LAN trong listing |

---

## Dev handoff notes (TL)

| Item | Value |
|------|-------|
| Surfaces | `#sc-hoat-dong-tuan` · DES-MOB-HDTU · DES-MOB-HDTU-HUB · TILE-ROAD · TILE-INSPECT |
| APIs | **none** |
| FormMode↔API | **N/A** |
| TZ / XCO / SHARE | `tz_na` · `xco_na` · `share_na` |
| Migration | **none** |
| Step 4b | **N/A** |
| BFF vs API | BFF **none** trên slug · reuse Web N/A |
| Perm codes | staff hub · auth required appear |
| Device AC | AC-HUB-01…07 · offline open · auth required · dual parity · đúng 2 tiles · no native alert |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/ios/index.html#sc-hoat-dong-tuan` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-tuan/ui/prototype/android/index.html#sc-hoat-dong-tuan` |
| peerStdUrl | — |
| siblings | `hoat-dong-tuan-tuan-duong`=pending_confirm · `hoat-dong-tuan-tuan-kiem`=pending_confirm · twin `cuc-tuan`=done (cấm auto start sibling · cấm overwrite twin) |
| next | `/agent-team-lead-mobile` |
| devSlash | `/agent-dev-ios` + `/agent-dev-android` |

---

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `hoat-dong-tuan` / `hub` |
| phase_from / phase_to | `sa` → `team_lead` |
| STATUS | **confirmed** |
| Context / Demo / DI | CTX `docs/context/features/hoat-dong-tuan.md` · demo N/A · DI N/A |
| controlHint / UNCLEAR | `_data-analy/hoat-dong-tuan-control-hint.md` · none |
| Screens / Pattern / devSlash | `#sc-hoat-dong-tuan` LAY-PAT PH-HUB · Hub · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · ios/android `#sc-hoat-dong-tuan` |
| APIs / FormMode↔API | **none** / **N/A** |
| entity / migration | **none** / **none** |
| TZ / XCO / SHARE | `tz_na` / `xco_na` / `share_na` |
| Open questions | none · sibling pending_confirm |
| Next AskQuestion | (TL) `route_confirm` khi tới lượt |

---

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| rulesVersion | 2026.11.18.1 |
| contentHash | sha256:cb1dd7e0088be1beec70e9b7ee6b0613bae251d52e9089c493aed87ad13873c4 |
| generatedAt | 2026-11-20T17:10:00.000Z |
