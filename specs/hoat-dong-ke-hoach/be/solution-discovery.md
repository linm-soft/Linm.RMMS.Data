# SA — Solution — hoat-dong-ke-hoach (mobile hub · PlanHub kế hoạch bảo trì)

| Field | Value |
|-------|-------|
| feature | `hoat-dong-ke-hoach` |
| title | [Mobile] Kế hoạch bảo trì (Hoạt động) |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_309fbf8c`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** · BY-URL `/hoat-dong/ke-hoach` · web `PlanHubPage` SSOT · **cấm** Kind A–G list · **cấm** invent HoatDongKeHoachController |
| domain | **none** trên slug · static LOOKUP + auth gate + planInfo nav + 4 accordion × 3 placeholder kids · **không** domain PlanHub API |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **none** trên slug |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-hoat-dong-ke-hoach` · `real_view_parity=v1` · `task_65f8e5f1` |
| prior · po | **confirmed** · `po/requirement.md` · `task_916d231a` |
| prior · data_analy | **confirmed** · `_data-analy/hoat-dong-ke-hoach-*.md` · contentHash `sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` |
| taskId | `task_309fbf8c` |
| confirmedBy | agent autoApprove · `task_309fbf8c` |
| updatedAt | `2026-11-20T06:50:00.000Z` |
| thisAction | **PlanHub `/hoat-dong/ke-hoach`** only · kid routes pending · twin `cuc-ke-hoach` = **done** · share PlanHubPage · **cấm** invent hub summary / kid BY-URL / work-orders bind |

**Cấm:** invent `api/v1/hoat-dong/ke-hoach/*` / hub aggregate / zone-count / kid-list · fork DTO · app `:5001` / `:5101` · gộp GET `/maintenance/work-orders` vào owner hub · invent kid BY-URL / NavLink · toolbar-export · enqueue submit trên hub · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` trong store listing · claim iPad family `1` · re-scan demo · Write MFE/native · WebView HTML · overwrite twin `cuc-ke-hoach` · auto-start sibling `hoat-dong-ke-hoach-thong-tin`.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | **không** RMMS PlanHub controller · titles/zones = LOOKUP_STATIC · kids = PlaceholderRow local |
| API host | **N/A** — URL-MAP `/hoat-dong/ke-hoach` **api: —** · PlanHubPage **không** fetch |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · **không** hoat-dong-ke-hoach controller · package n/a |
| App | iOS `ApiClient` · Android Retrofit sẵn sàng cho sibling · hub **không** call |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | `hoat-dong-ke-hoach-thong-tin` · `hoat-dong-ke-hoach-thong-tin-detail` · kid screens pending · twin `cuc-ke-hoach` (cite share only) |

### Route decision

| | Choice |
|--|--------|
| Slug | `hoat-dong-ke-hoach` → **hub** · zones DES-MOB-HDKH / PLAN-INFO / ZONES / KIDS · `#sc-hoat-dong-ke-hoach` · `LAY-PLAN` · `PH-HUB` · `data-testid=hoat-dong-ke-hoach` |
| App prefix | `mobile-bff/api/v1` (shell) · **không** path hub |
| App paths (hub) | **none** |
| Step 4b | **N/A** — không endpoint mới · không BE align delta · **cấm** invent hub API |
| Rationale | Analy + URL-MAP static · planInfo = local nav · accordion/focus local · auth required on appear · API chỉ trên sibling `hoat-dong-ke-hoach-thong-tin*` · twin `cuc-ke-hoach` share PlanHubPage pattern |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| pageTitle | LOOKUP_STATIC app | planTitle · cal ≥16 · **cấm** GET invent |
| rowPlanInfo | HubRow local nav | → `hoat-dong-ke-hoach-thong-tin` · info · **cấm** bind work-orders trên hub |
| zone1..4 | Accordion local | LOOKUP planZone1..4 · zone1 default open · expand/collapse local |
| kidRoutine/Periodic/Emergency | PlaceholderRow | ×4 · pending copy · no-op · **cấm** invent route |
| pendingCopy | Text caption 13 | «Chưa có màn hình.» |
| focus | query `?focus=` | open zone + scroll kid · local only |
| navBack | BackButton | → `hoat-dong` |
| Auth session | Keychain / EncryptedSharedPreferences | appear gate · guest → login `next=/hoat-dong/ke-hoach` |
| HTTP app | `ApiClient` iOS · `ApiService` Android | hub **không** call · **cấm** URLSession/OkHttp trong View |
| Kit | LinmTopBar · HubRow · Accordion · PlaceholderRow · icons cal/info/road | Design kit_missing **N/A** · tabs/toolbar **none** |
| Persist | no-parent-json-field | hub **không** ghi inventory JSON |
| Twin share | PlanHubPage pattern | cite `cuc-ke-hoach` = **done** · **cấm** overwrite twin |
| Sibling API | cite only | GET work-orders trên `hoat-dong-ke-hoach-thong-tin*` · **không** owner hub |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | **không** DATE filter / API | `/review-timezone-implement` | interceptor chung nếu shell đã có |
| XCO | **xco_na** | **không** GET/{id} View | `/implement-view-cross-company` | auth gate dùng session local |
| SHARE | **n/a** | **không** bảng mới | `/implement-shared-table` | static hub |
| Offline | **no queue** · hub **vẫn mở** | LOOKUP + accordion + placeholders · auth fail → login next | offline-sync | **cấm** block hub · **cấm** enqueue «hoat-dong-ke-hoach» |
| GPS | **n/a** | — | — | không map / geo trên hub |
| Camera | **n/a** | — | — | — |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-20T06:50:00.000Z`.

---

## Persist gate (no-parent-json-field)

| | |
|--|--|
| Parent JSON string inventory | **none** |
| Child tables this pack | **n/a** |
| API shape | **none** (static LOOKUP + nav + local accordion) |
| Migration | **không** `Schema_*` · **không** `/database-migration` |
| T-BE-API / T-BE-MIG | **n/a** |

---

## Live vs delta (audit 2026-11-20)

| Surface | Live | SA chốt P1 |
|---------|------|------------|
| URL-MAP `/hoat-dong/ke-hoach` api — | web PlanHub static | **Giữ** · **cấm** invent BFF |
| Mobile.Bff hoat-dong-ke-hoach | **không** | **Cấm** tạo |
| Title + planInfo + 4 zones × 3 kids native | **DELTA UI** iOS + Android | wire DES-MOB-HDKH · LOOKUP · HubRow · Accordion · PlaceholderRow · dual parity |
| Appear auth | session gate | guest → login next · **không** invent auth API trên hub |
| focus query | local | open zone + scroll kid · **không** API |
| Kid screens | pending copy | toast / no-op · **cấm** invent BY-URL |
| Twin `cuc-ke-hoach` | **done** | share PlanHubPage · **cấm** overwrite |
| Sibling `hoat-dong-ke-hoach-thong-tin*` | pending_confirm | nav only từ hub · work-orders **không** bind hub · **cấm** auto start |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| Hub `#sc-hoat-dong-ke-hoach` LAY-PLAN PH-HUB | pageTitle · navBack · rowPlanInfo · zone1..4 · kidRoutine/Periodic/Emergency ×4 · pendingCopy · focus | LOOKUP_STATIC + nav + local accordion | **không** form entity |

### Field map (ui → dto → wire)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| pageTitle | Kế hoạch bảo trì | — | LOOKUP_STATIC | planTitle · cal ≥16 |
| navBack | Quay lại | — | nav | → `hoat-dong` |
| rowPlanInfo | Thông tin chung | — | nav | → `hoat-dong-ke-hoach-thong-tin` · info |
| zone1 | Khu QLĐB 1 | — | LOOKUP_STATIC | planZone1 · default open |
| zone2 | Khu QLĐB 2 | — | LOOKUP_STATIC | planZone2 |
| zone3 | Khu QLĐB 3 | — | LOOKUP_STATIC | planZone3 |
| zone4 | Khu QLĐB 4 | — | LOOKUP_STATIC | planZone4 |
| kidRoutine | BD thường xuyên | — | PlaceholderRow | ×4 · no-op · pending |
| kidPeriodic | SC định kỳ | — | PlaceholderRow | ×4 · no-op · pending |
| kidEmergency | SC đột xuất | — | PlaceholderRow | ×4 · no-op · pending |
| pendingCopy | Chưa có màn hình. | — | Text | caption 13 |
| focus | — | — | query local | open zone + scroll kid |

**FormMode↔API:** hub **N/A** (no create/edit/submit) · **API catalog: none**.

**Cấm** invent DTO hub aggregate / init-data / zone-count / kid-list / work-orders bind trên hub.

---

## API catalog

**none** — analy `hoat-dong-ke-hoach-bff-endpoints.md` · URL-MAP `api: —` · Step 4b **N/A**.

### Sibling cite only (không row owner)

| Feature | Note |
|---------|------|
| `hoat-dong-ke-hoach-thong-tin` | GET `/maintenance/work-orders` · nav từ rowPlanInfo · **không** bind hub · **pending_confirm** · cấm auto start |
| `hoat-dong-ke-hoach-thong-tin-detail` | GET `/maintenance/work-orders/{id}` · sibling qua list |
| `cuc-ke-hoach` | twin hub · `/cuc/ke-hoach` · api — · **done** · share PlanHubPage · **cấm** overwrite |
| `hoat-dong` | parent hub · navBack |
| `dang-nhap` | login chrome · reuse · **không** owner |

---

## Offline / GPS / camera / push

| Concern | Decision |
|---------|----------|
| Offline | Hub mở full static · accordion + placeholders vẫn tương tác · planInfo nav vẫn tap · auth gate dùng cache session nếu có · **no queue** |
| GPS | **n/a** |
| Camera | **n/a** |
| Push `targetUrl` | **n/a** |
| Privacy / store | no signup/delete · **cấm** localhost/LAN trong listing |

---

## Dev handoff notes (TL)

| Item | Value |
|------|-------|
| Surfaces | `#sc-hoat-dong-ke-hoach` · DES-MOB-HDKH · DES-MOB-HDKH-PLAN-INFO · DES-MOB-HDKH-ZONES · DES-MOB-HDKH-KIDS |
| APIs | **none** |
| FormMode↔API | **N/A** |
| TZ / XCO / SHARE | `tz_na` · `xco_na` · `share_na` |
| Migration | **none** |
| Step 4b | **N/A** |
| BFF vs API | BFF **none** trên slug · reuse Web N/A |
| Perm codes | staff hub · auth required appear |
| Device AC | offline open · auth required · dual parity · no native alert · planInfo nav · 4×3 placeholder · focus |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/ios/index.html#sc-hoat-dong-ke-hoach` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/hoat-dong-ke-hoach/ui/prototype/android/index.html#sc-hoat-dong-ke-hoach` |
| peerStdUrl | — |
| twin | `cuc-ke-hoach` = **done** · share PlanHubPage · **cấm** overwrite |
| enqueue sibling | `hoat-dong-ke-hoach-thong-tin` = **pending_confirm** (cấm auto start) |
| kid screens | **không** enqueue BY-URL · giữ placeholder |
| next | `/agent-team-lead-mobile` |
| devSlash | `/agent-dev-ios` + `/agent-dev-android` |

---

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `hoat-dong-ke-hoach` / `hub` |
| phase_from / phase_to | `sa` → `team_lead` |
| STATUS | **confirmed** |
| Context / Demo / DI | CTX `docs/context/features/hoat-dong-ke-hoach.md` · demo N/A · DI N/A |
| controlHint / UNCLEAR | `_data-analy/hoat-dong-ke-hoach-control-hint.md` · none |
| Screens / Pattern / devSlash | `#sc-hoat-dong-ke-hoach` LAY-PLAN PH-HUB · Hub · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · ios/android `#sc-hoat-dong-ke-hoach` |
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
| contentHash | sha256:6cc24e1639b12e970b5a0e7f52d36cd5d492864f2f6f30bf5aae609b933700f9 |
| generatedAt | `2026-11-20T06:50:00.000Z` |
