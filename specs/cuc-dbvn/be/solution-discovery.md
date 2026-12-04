# SA — Solution — cuc-dbvn (mobile hub · Staff hoạt động Cục)

| Field | Value |
|-------|-------|
| feature | `cuc-dbvn` |
| title | [Mobile] Hoạt động quản lý, bảo trì đường bộ (Cục) |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_32913f61`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** · BY-URL `/cuc/dbvn` · web `CucHomePage` SSOT · **cấm** Kind A–G list · **cấm** invent CucDbvnController |
| domain | **none** trên slug · static LOOKUP + auth gate + 6 row nav · **không** domain CucHome API |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **none** trên slug |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-cuc-dbvn` · `real_view_parity=v1` · `task_71edd013` |
| prior · po | **confirmed** · `po/requirement.md` · `task_3d3b887e` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-dbvn-*.md` · contentHash `sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` |
| taskId | `task_32913f61` |
| confirmedBy | agent autoApprove · `task_32913f61` |
| updatedAt | `2026-11-18T21:02:00.000Z` |
| thisAction | **Staff hub `/cuc/dbvn`** only · 6 sibling rows = backlog `pending_confirm` · **cấm** invent hub summary API |

**Cấm:** invent `api/v1/cuc/dbvn/*` / hub aggregate / row-count · fork DTO · app `:5001` / `:5101` · gộp sibling screens (`GAP-MOB-ACT-01/02`) · enqueue submit trên hub (`GAP-MOB-ACT-07`) · invent rootAsset · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · re-scan demo · Write MFE/native · WebView HTML · bind GET `/auth/profile` vào hub body owner (chip → sibling `web-rmms-role-gate`).

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | **không** RMMS CucHome controller · titles = LOOKUP_STATIC · HOME[] = local nav |
| API host | **N/A** — URL-MAP `/cuc/dbvn` **api: —** · CucHomePage **không** fetch |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · **không** cuc-dbvn controller · package n/a |
| App | iOS `ApiClient` · Android Retrofit sẵn sàng cho sibling · hub **không** call |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | `cuc-ke-hoach` · `cuc-tuan` · `cuc-nghiem-thu` · `cuc-thien-tai` · `cuc-atgt` · `cuc-bao-cao` · `web-rmms-role-gate` |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-dbvn` → **hub** · zones DES-MOB-CUC-DBVN / HERO / ROWS / CHIP · `#sc-cuc-dbvn` · `LAY-HUB` · `data-testid=cuc-home` |
| App prefix | `mobile-bff/api/v1` (shell) · **không** path hub |
| App paths (hub) | **none** |
| Step 4b | **N/A** — không endpoint mới · không BE align delta · **cấm** invent hub API |
| Rationale | Analy + URL-MAP static · rows = local nav · auth required on appear · API chỉ trên sibling |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| pageTitleL1/L2 | LOOKUP_STATIC app | rootLine1/2 · ≥16 · **cấm** GET invent |
| heroPhoto | decorative Image | `map:none` · **cấm** GIS bind |
| rowPlan…rowReport | HubRow local nav | 6 rows → sibling packs · **cấm** invent rootAsset |
| viewChip | optional Chip | `canPickRole` → `web-rmms-role-gate` · profile API = sibling |
| navBack | BackButton | → `cuc` |
| Auth session | Keychain / EncryptedSharedPreferences | appear gate · guest → login · **không** profile GET DoD hub |
| HTTP app | `ApiClient` iOS · `ApiService` Android | hub **không** call · **cấm** URLSession/OkHttp trong View |
| Kit | Text · Image · HubRow · Chip · BackButton · shell shared_kit | Design kit_missing **N/A** · tabs content **none** |
| Persist | no-parent-json-field | hub **không** ghi inventory JSON |
| Sibling API | cite only | ke-hoach / tuan / nghiem-thu / … **không** owner `cuc-dbvn` |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | **không** DATE filter / API | `/review-timezone-implement` | interceptor chung nếu shell đã có |
| XCO | **xco_na** | **không** GET/{id} View | `/implement-view-cross-company` | auth gate dùng session local |
| SHARE | **n/a** | **không** bảng mới | `/implement-shared-table` | static hub |
| Offline | **no queue** · hub **vẫn mở** | titles + rows static · auth fail → login next | offline-sync | **cấm** block hub · **cấm** enqueue «cuc-dbvn» |
| GPS | **n/a** | — | — | decorative hero only |
| Camera | **n/a** | — | — | — |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-18T21:02:00.000Z`.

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
| URL-MAP `/cuc/dbvn` api — | web CucHome static | **Giữ** · **cấm** invent BFF |
| Mobile.Bff cuc-dbvn | **không** | **Cấm** tạo |
| Titles + hero + 6 rows native | **DELTA UI** iOS + Android | wire DES-MOB-CUC-DBVN · LOOKUP · HubRow · dual parity |
| Appear auth | session gate | guest → login next · **không** invent auth API trên hub |
| viewChip | optional · canPickRole | → sibling `web-rmms-role-gate` · **không** bind profile GET owner |
| Sibling packs | pending_confirm | toast / nav stub · **cấm** auto start |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| Hub `#sc-cuc-dbvn` LAY-HUB | pageTitleL1/L2 · heroPhoto · rowPlan · rowPatrol · rowAccept · rowStorm · rowSafety · rowReport · viewChip · navBack | LOOKUP_STATIC + decorative + nav | **không** form entity |

### Field map (ui → dto → wire)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| pageTitleL1 | Hoạt động quản lý, | — | LOOKUP_STATIC | rootLine1 ≥16 |
| pageTitleL2 | bảo trì đường bộ | — | LOOKUP_STATIC | rootLine2 |
| heroPhoto | home hero | — | Image asset | decorative · map:none |
| rowPlan | Kế hoạch bảo trì | — | nav | → `cuc-ke-hoach` · cal |
| rowPatrol | Hoạt động Tuần đường và Tuần kiểm… | — | nav | → `cuc-tuan` · tools |
| rowAccept | Nghiệm thu, thanh toán | — | nav | → `cuc-nghiem-thu` · tasks |
| rowStorm | Phòng chống thiên tai | — | nav | → `cuc-thien-tai` · cloud |
| rowSafety | An toàn giao thông | — | nav | → `cuc-atgt` · shield |
| rowReport | Báo cáo, thống kê | — | nav | → `cuc-bao-cao` · chart |
| viewChip | Cục đường bộ Việt Nam | — | nav | optional · canPickRole → role-gate |
| navBack | Quay lại | — | nav | → `cuc` |

**FormMode↔API:** hub **N/A** (no create/edit/submit) · **API catalog: none**.

**Cấm** invent DTO hub aggregate / init-data / rootAsset row.

---

## API catalog

**none** — analy `cuc-dbvn-bff-endpoints.md` · URL-MAP `api: —` · Step 4b **N/A**.

### Sibling cite only (không row owner)

| Feature | Note |
|---------|------|
| `cuc-ke-hoach` | hub · api — · pending_confirm |
| `cuc-tuan` | hub · child lists có API riêng · pending_confirm |
| `cuc-nghiem-thu` | hub · pending_confirm |
| `cuc-thien-tai` | hub · pending_confirm |
| `cuc-atgt` | hub · pending_confirm |
| `cuc-bao-cao` | hub · pending_confirm |
| `web-rmms-role-gate` | GET `/auth/profile` URL-MAP · **không** bind hub body |
| `cuc` | parent public hub · navBack |

---

## Offline / GPS / camera / push

| Concern | Decision |
|---------|----------|
| Offline | Hub mở full static · 6 rows vẫn tap · auth gate dùng cache session nếu có · **no queue** |
| GPS | **n/a** |
| Camera | **n/a** |
| Push `targetUrl` | **n/a** |
| Privacy / store | no signup/delete · **cấm** localhost/LAN trong listing |

---

## Dev handoff notes (TL)

| Item | Value |
|------|-------|
| Surfaces | `#sc-cuc-dbvn` · DES-MOB-CUC-DBVN-HERO · DES-MOB-CUC-DBVN-ROWS · DES-MOB-CUC-DBVN-CHIP |
| APIs | **none** |
| FormMode↔API | **N/A** |
| TZ / XCO / SHARE | `tz_na` · `xco_na` · `share_na` |
| Migration | **none** |
| Step 4b | **N/A** |
| BFF vs API | BFF **none** trên slug · reuse Web N/A |
| Perm codes | staff hub · auth required appear · chip optional canPickRole |
| Device AC | offline open · auth required · dual parity · no native alert · 6 nav rows |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/ios/index.html#sc-cuc-dbvn` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-dbvn/ui/prototype/android/index.html#sc-cuc-dbvn` |
| peerStdUrl | — |
| enqueue siblings | `cuc-ke-hoach` · `cuc-tuan` · `cuc-nghiem-thu` · `cuc-thien-tai` · `cuc-atgt` · `cuc-bao-cao` = **pending_confirm** (cấm auto start) |
| next | `/agent-team-lead-mobile` |
| devSlash | `/agent-dev-ios` + `/agent-dev-android` |

---

## Handoff → team-lead

| Field | Value |
|-------|-------|
| feature / packKind | `cuc-dbvn` / `hub` |
| phase_from / phase_to | `sa` → `team_lead` |
| STATUS | **confirmed** |
| Context / Demo / DI | CTX `docs/context/features/cuc-dbvn.md` · demo N/A · DI N/A |
| controlHint / UNCLEAR | `_data-analy/cuc-dbvn-control-hint.md` · none |
| Screens / Pattern / devSlash | `#sc-cuc-dbvn` LAY-HUB · Hub · `/agent-dev-ios` + `/agent-dev-android` |
| peerStdUrl / reviewUrl | — · ios/android `#sc-cuc-dbvn` |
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
| contentHash | sha256:57fc5e9e23d10082c2020911a481e3422d31262e1c000d1428fb1449824c0b54 |
| generatedAt | 2026-11-18T21:02:00.000Z |
