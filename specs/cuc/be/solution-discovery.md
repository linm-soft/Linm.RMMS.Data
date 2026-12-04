# SA — Solution — cuc (mobile hub · Public Cục)

| Field | Value |
|-------|-------|
| feature | `cuc` |
| title | [Mobile] Cục Đường bộ Việt Nam (public hub) |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_1f3a60c3`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** · BY-URL `/cuc` · web `PublicHomePage` SSOT · **cấm** Kind A–G web list · **cấm** `CucController` / `PublicHomeController` |
| domain | **none** trên slug · static LOOKUP + local auth-gate nav · **không** domain Cuc / PublicHome API |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **none** trên slug |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-cuc` · `real_view_parity=v1` · `task_39fa3e60` |
| prior · po | **confirmed** · `po/requirement.md` · `task_13795c83` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-*.md` · contentHash `sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` |
| taskId | `task_1f3a60c3` |
| confirmedBy | agent autoApprove · `task_1f3a60c3` |
| updatedAt | `2026-11-18T15:06:55.000Z` |
| thisAction | **Hub public `/cuc`** only · sibling doors = backlog `pending_confirm` · **cấm** bind road-routes / geojson |

**Cấm:** invent `api/v1/cuc` / `api/v1/cuc/home/*` / door-count / hub aggregate · `CucController` · fork DTO · app `:5001` / `:5101` · gộp sibling screens (`GAP-MOB-ACT-01/02`) · enqueue submit trên hub (`GAP-MOB-ACT-07`) · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · re-scan demo · WebView HTML · gộp GET `integration/road-routes` / `gis/geojson` vào owner hub.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | **không** RMMS `cuc` / PublicHome controller · brand = LOOKUP_STATIC app |
| API host | **N/A** — URL-MAP `/cuc` **api: —** · PublicHomePage **không** fetch |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · **không** cuc-home controller · package n/a |
| App | iOS `ApiClient` · Android Retrofit sẵn sàng cho sibling · hub **không** call |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | `cuc-thong-tin` · `cuc-dbvn` · `cuc-duong-day-nong` · `cuc-mang-luoi` · `cuc-ban-do-so` · children mang-luoi / tai-san / ban-do-so |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc` → **hub** · zones DES-MOB-CUC / BRAND / DOORS · `#sc-cuc` · `LAY-M1` · `data-testid=cuc-public-home` |
| App prefix | `mobile-bff/api/v1` (shell) · **không** path hub |
| App paths (hub) | **none** |
| Step 4b | **N/A** — không endpoint mới · không BE align delta · **cấm** invent hub API |
| Rationale | Analy + URL-MAP static · doors = local nav / auth gate · API chỉ trên sibling |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| Brand org / mark | LOOKUP_STATIC app | `brandOrg` · `brandOrgEn` · `brandMark` · **cấm** GET init-data invent |
| Map stage | decorative Image | `homeMap` · `map:none` · **cấm** GIS bind |
| doorInfo | local nav | → `cuc-thong-tin` · **auth gate** · sibling pack |
| doorWork | local nav | → `cuc-dbvn` · **auth gate** · Lock sub · sibling pack |
| doorHot | local nav | → `cuc-duong-day-nong` · open · sibling pack |
| Auth session | Keychain / EncryptedSharedPreferences | gate info/work · **không** profile GET DoD hub |
| HTTP app | `ApiClient` iOS · `ApiService` Android | hub **không** call · **cấm** URLSession/OkHttp trong View |
| Kit | brand Text · HubDoor · map Image · shell-tabs shared_kit | Design `kit_missing_confirm` **N/A** · tabs content **none** |
| Persist | no-parent-json-field | hub **không** ghi inventory JSON |
| Sibling API | cite only | road-routes / geojson **không** owner `cuc` |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | **không** DATE filter / API | `/review-timezone-implement` | interceptor chung nếu shell đã có |
| XCO | **xco_na** | **không** GET/{id} View | `/implement-view-cross-company` | auth gate dùng session local |
| SHARE | **n/a** | **không** bảng mới | `/implement-shared-table` | static hub |
| Offline | **no queue** · hub **vẫn mở** | brand + doors static · auth fail → login next | offline-sync | **cấm** block hub · **cấm** enqueue «cuc» |
| GPS | **n/a** | — | — | decorative map only |
| Camera | **n/a** | — | — | — |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-18T15:06:55.000Z`.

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

## Live vs delta (audit 2026-11-18)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| URL-MAP `/cuc` api — | web PublicHome static | **Giữ** · **cấm** invent BFF |
| Mobile.Bff cuc-home | **không** | **Cấm** tạo |
| Brand + doors native | **DELTA UI** iOS + Android | wire DES-MOB-CUC · LOOKUP · HubDoor · dual parity |
| doorInfo / doorWork auth | session gate | guest → login next · **không** invent auth API trên hub |
| doorHot | open nav | → sibling pending_confirm |
| `GET integration/road-routes` | live sibling | **Không bind** hub |
| `GET gis/geojson/*` | live sibling | **Không bind** hub |
| Sibling packs | pending_confirm | toast / nav stub · **cấm** auto start |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| Hub `#sc-cuc` LAY-M1 | brandOrg · brandOrgEn · brandMark · homeMap · doorInfo · doorWork · doorHot | LOOKUP_STATIC + decorative + nav | **không** form entity |

### Field map (ui → dto → wire)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| brandOrg | Cục Đường bộ Việt Nam | — | LOOKUP_STATIC | ≥16 |
| brandOrgEn | Vietnam Road Administration | — | LOOKUP_STATIC | 13 |
| brandMark | AI-RMMS | — | LOOKUP_STATIC | hero |
| homeMap | map stage | — | Image asset | decorative · map:none |
| doorInfo | Thông tin về hệ thống đường bộ | — | nav | → `cuc-thong-tin` · auth |
| doorWork | Hoạt động quản lý, bảo trì đường bộ | — | nav | → `cuc-dbvn` · auth · Lock |
| doorHot | Đường dây nóng | — | nav | → `cuc-duong-day-nong` |

**FormMode↔API:** hub **N/A** (no create/edit/submit) · **API catalog: none**.

**Cấm** invent DTO hub aggregate / init-data cho brand.

---

## API catalog

**none** — analy `cuc-bff-endpoints.md` · URL-MAP `api: —` · Step 4b **N/A**.

### Sibling cite only (không row owner)

| Feature | Note |
|---------|------|
| `cuc-thong-tin` | info hub · auth · pending_confirm |
| `cuc-dbvn` | staff work hub · auth · Lock · pending_confirm |
| `cuc-duong-day-nong` | hotline sheet · pending_confirm |
| `cuc-mang-luoi` | GET road-routes — **không** bind hub |
| `cuc-ban-do-so` | GET geojson — **không** bind hub |

---

## Offline / GPS / camera / push

| Concern | Decision |
|---------|----------|
| Offline | Hub mở full static · doors vẫn tap được · auth gate dùng cache session nếu có · **no queue** |
| GPS | **n/a** |
| Camera | **n/a** |
| Push `targetUrl` | **n/a** |
| Privacy / store | no signup/delete · **cấm** localhost/LAN trong listing |

---

## Dev handoff notes (TL)

| Item | Value |
|------|-------|
| Surfaces | `#sc-cuc` · DES-MOB-CUC-BRAND · DES-MOB-CUC-DOORS |
| APIs | **none** |
| FormMode↔API | **N/A** |
| TZ / XCO / SHARE | `tz_na` · `xco_na` · `share_na` |
| Migration | **none** |
| Step 4b | **N/A** |
| BFF vs API | BFF **none** trên slug · reuse Web N/A |
| Perm codes | public hub · auth gate doors info/work only |
| Device AC | offline open · dual parity · no native alert |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/ios/index.html#sc-cuc` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc/ui/prototype/android/index.html#sc-cuc` |
| peerStdUrl | — |
| enqueue siblings | `cuc-thong-tin` · `cuc-dbvn` · `cuc-duong-day-nong` = **pending_confirm** (cấm auto start) |
| next | `/agent-team-lead-mobile` |
| devSlash | `/agent-dev-ios` + `/agent-dev-android` |

---

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `cuc` / `hub` |
| phase_from / phase_to | `sa` → `team_lead` |
| STATUS | **confirmed** |
| Context / Demo / DI | CTX `docs/context/features/cuc.md` · demo N/A · DI N/A |
| controlHint / UNCLEAR | `_data-analy/cuc-control-hint.md` · none |
| Screens / Pattern / devSlash | `#sc-cuc` LAY-M1 · Hub · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · ios/android `#sc-cuc` |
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
| contentHash | sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc |
| generatedAt | 2026-11-18T15:06:55.000Z |
