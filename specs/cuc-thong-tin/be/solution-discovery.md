# SA — Solution — cuc-thong-tin (mobile hub · Info Cục)

| Field | Value |
|-------|-------|
| feature | `cuc-thong-tin` |
| title | [Mobile] Thông tin về hệ thống đường bộ (Info hub) |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_666bfe92`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** · BY-URL `/cuc/thong-tin` · web `InfoHubPage.tsx` SSOT · **cấm** Kind A–G web list · **cấm** invent InfoHubController |
| domain | **none** trên slug · static LOOKUP + local auth-gate · **không** domain InfoHub API |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **none** trên slug |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-cuc-thong-tin` · `real_view_parity=v1` · `task_565ef830` |
| prior · po | **confirmed** · `po/requirement.md` · `task_f01b3830` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-thong-tin-*.md` · contentHash `sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` |
| taskId | `task_666bfe92` |
| confirmedBy | agent autoApprove · `task_666bfe92` |
| updatedAt | `2026-11-19T01:42:00.000Z` |
| thisAction | **Info hub `/cuc/thong-tin`** only · 3 HubRow = backlog `pending_confirm` · **cấm** bind road-routes / geojson / asset |

**Cấm:** invent `api/v1/cuc/thong-tin/*` / hub summary / row-count · fork DTO · app `:5001` / `:5101` · gộp sibling screens (`GAP-MOB-ACT-01/02`) · enqueue submit trên hub (`GAP-MOB-ACT-07`) · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · re-scan demo · WebView HTML · gộp GET `integration/road-routes` / `gis/geojson` / asset vào owner hub.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | **không** RMMS InfoHub controller · labels = LOOKUP_STATIC app |
| API host | **N/A** — URL-MAP `/cuc/thong-tin` **api: —** · InfoHubPage **không** fetch |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · **không** cuc-thong-tin controller · package n/a |
| App | iOS `ApiClient` · Android Retrofit sẵn sàng cho sibling · hub **không** call |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | `cuc-mang-luoi` · `cuc-tai-san` · `cuc-ban-do-so` (row owners · pending_confirm) |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-thong-tin` → **hub** · zone DES-MOB-CUC-INFO · `#sc-cuc-thong-tin` · `LAY-M2` · `data-testid=cuc-info` |
| App prefix | `mobile-bff/api/v1` (shell) · **không** path hub |
| App paths (hub) | **none** |
| Step 4b | **N/A** — không endpoint mới · không BE align delta · **cấm** invent hub API |
| Rationale | Analy + URL-MAP static · rows = local nav / auth gate · API chỉ trên sibling |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| pageTitle | LOOKUP_STATIC app | `infoTitle` · **cấm** GET init-data invent |
| bandPhoto | decorative Image | `map:none` · **cấm** GIS bind |
| rowNet | local nav | → `cuc-mang-luoi` · sibling pack |
| rowWorks | local nav | → `cuc-tai-san` · sibling pack |
| rowMap | local nav | → `cuc-ban-do-so` · `data-field=map` · sibling pack |
| navBack | shell Back | → `cuc` |
| Auth session | Keychain / EncryptedSharedPreferences | Appear gate · guest → login · **không** profile GET DoD hub |
| HTTP app | `ApiClient` iOS · `ApiService` Android | hub **không** call · **cấm** URLSession/OkHttp trong View |
| Kit | Text · Image band · HubRow · Back · shell-tabs shared_kit | Design kit_missing **N/A** · tabs content **none** |
| Persist | no-parent-json-field | hub **không** ghi inventory JSON |
| Sibling API | cite only | road-routes / asset / geojson **không** owner `cuc-thong-tin` |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | **không** DATE filter / API | `/review-timezone-implement` | interceptor chung nếu shell đã có |
| XCO | **xco_na** | **không** GET/{id} View | `/implement-view-cross-company` | auth gate dùng session local |
| SHARE | **n/a** | **không** bảng mới | `/implement-shared-table` | static hub |
| Offline | **no queue** · hub **vẫn mở** | title + band + 3 rows static · auth fail → login next | offline-sync | **cấm** block hub · **cấm** enqueue «cuc-thong-tin» |
| GPS | **n/a** | — | — | decorative band only |
| Camera | **n/a** | — | — | — |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T01:42:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** |
| API shape | **none** (static LOOKUP + nav) |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |
| entity | **none** |

---

## Live vs delta (audit 2026-11-19)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| URL-MAP `/cuc/thong-tin` api — | web InfoHub static | **Giữ** · **cấm** invent BFF |
| Mobile.Bff cuc-thong-tin | **không** | **Cấm** tạo |
| Title + band + 3 HubRow native | **DELTA UI** iOS + Android | wire DES-MOB-CUC-INFO · LOOKUP · HubRow · dual parity |
| Appear auth | session gate | guest → login next · **không** invent auth API trên hub |
| rowNet / rowWorks / rowMap | local nav | → sibling pending_confirm · toast/stub OK |
| `GET integration/road-routes` | live sibling | **Không bind** hub |
| Asset / `GET gis/geojson/*` | live sibling | **Không bind** hub |
| Sibling packs | pending_confirm | **cấm** auto start (`GAP-MOB-ACT-06`) |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| Hub `#sc-cuc-thong-tin` LAY-M2 | pageTitle · bandPhoto · rowNet · rowWorks · rowMap · navBack | LOOKUP_STATIC + decorative + nav | **không** form entity |

### Field map (ui → dto → wire)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| pageTitle | Thông tin về hệ thống đường bộ | — | LOOKUP_STATIC | infoTitle ≥16 |
| bandPhoto | road band | — | Image asset | decorative · map:none |
| rowNet | Hệ thống đường bộ thuộc Cục… | — | nav | → `cuc-mang-luoi` · RoadMark |
| rowWorks | Công trình đường bộ (cầu, hầm, cống...) | — | nav | → `cuc-tai-san` · BridgeMark |
| rowMap | Bản đồ số & tra cứu thông tin | — | nav | → `cuc-ban-do-so` · Pin · data-field=map |
| navBack | Quay lại | — | Back | → `cuc` |

**FormMode↔API:** hub **N/A** (no create/edit/submit) · **API catalog: none**.

**Cấm** invent DTO hub aggregate / init-data cho title/rows.

---

## API catalog

**none** — analy `cuc-thong-tin-bff-endpoints.md` · URL-MAP `api: —` · Step 4b **N/A**.

### Sibling cite only (không row owner)

| Feature | Note |
|---------|------|
| `cuc-mang-luoi` | GET `/integration/road-routes` — **không** bind hub |
| `cuc-tai-san` | ActivityAsset / sibling APIs — **không** bind hub |
| `cuc-ban-do-so` | GET `/gis/geojson/{layer}` — **không** bind hub |

---

## Offline / GPS / camera / push

| Concern | Decision |
|---------|----------|
| Offline | Hub mở full static · 3 rows vẫn tap được · auth gate dùng cache session nếu có · **no queue** |
| GPS | **n/a** |
| Camera | **n/a** |
| Push `targetUrl` | **n/a** |
| Privacy / store | no signup/delete · **cấm** localhost/LAN trong listing |

---

## Dev handoff notes (TL)

| Item | Value |
|------|-------|
| Surfaces | `#sc-cuc-thong-tin` · DES-MOB-CUC-INFO · `data-testid=cuc-info` |
| APIs | **none** |
| FormMode↔API | **N/A** |
| TZ / XCO / SHARE | `tz_na` · `xco_na` · `share_na` |
| Migration | **none** |
| entity | **none** |
| Step 4b | **N/A** |
| BFF vs API | BFF **none** trên slug · reuse Web N/A |
| Perm codes | auth-gated info hub · public after login |
| Device AC | AUTH gate · 3 nav · Back→cuc · offline OK · no GPS · type 13/≥16 · no invent API · no submit |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/ios/index.html#sc-cuc-thong-tin` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thong-tin/ui/prototype/android/index.html#sc-cuc-thong-tin` |
| peerStdUrl | — |
| enqueue siblings | `cuc-mang-luoi` · `cuc-tai-san` · `cuc-ban-do-so` = **pending_confirm** (cấm auto start) |
| next | `/agent-team-lead-mobile` |
| devSlash | `/agent-dev-ios` + `/agent-dev-android` |

---

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-thong-tin` / `hub` |
| phase_from / phase_to | `sa` → `team_lead` |
| STATUS | **confirmed** |
| Context / Demo / DI | CTX `docs/context/features/cuc-thong-tin.md` · demo N/A · DI N/A |
| controlHint / UNCLEAR | `_data-analy/cuc-thong-tin-control-hint.md` · none |
| Screens / Pattern / devSlash | `#sc-cuc-thong-tin` LAY-M2 · Hub · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · ios/android `#sc-cuc-thong-tin` |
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
| contentHash | sha256:1cd0dc97cfb3332dbb37ba7d37cbe6806eafb403ac85cbe12b30dafd99481eba |
| generatedAt | `2026-11-19T01:42:00.000Z` |
