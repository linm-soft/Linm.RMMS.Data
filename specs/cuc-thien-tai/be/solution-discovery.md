# SA — Solution — cuc-thien-tai (mobile hub · PCTT static)

| Field | Value |
|-------|-------|
| feature | `cuc-thien-tai` |
| title | [Mobile] Phòng chống thiên tai |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_bebca8cb`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| formPattern | **N/A** (hub · no submit · Leave dirty N/A) |
| stack | `native_dual` |
| Feature Kind | **hub** · BY-URL `/cuc/thien-tai` · web `StormHubPage.tsx` SSOT · **cấm** Kind A–G list · **cấm** invent StormHub / CucThienTaiController |
| domain | **none** trên slug · static LOOKUP + auth gate + hero + 4 PlaceholderRow · **không** domain storm / forecast API |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` · prefix `mobile-bff/api/v1` · **none** trên slug |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-cuc-thien-tai` · `real_view_parity=v1` · `task_755e2468` · design_confirm=approve |
| prior · po | **confirmed** · `po/requirement.md` · `task_1b63f217` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-thien-tai-*.md` · contentHash `sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` |
| versionGate | `ok` |
| taskId | `task_bebca8cb` |
| confirmedBy | agent autoApprove · `task_bebca8cb` |
| updatedAt | `2026-11-19T05:48:00.000Z` |
| thisAction | **Staff hub `/cuc/thien-tai`** only · 4 PlaceholderRow **no `to`** · twin `hoat-dong-thien-tai` = `pending_confirm` · **cấm** invent hub / listDeferred API |

**Cấm:** invent `api/v1/cuc/thien-tai/*` · Forecast* · typed CRUD · listDeferred mount · bind `reports/disasters` (`rpt-thien-tai`) · invent row `to` · fork DTO · app `:5001` / `:5101` · gộp twin (`GAP-MOB-ACT-01/02`) · enqueue submit trên hub (`GAP-MOB-ACT-07`) · parent JSON · ERP.* · `mfeStdUrl` / `yarn start:std` · `localhost` trong store listing (`GAP-SA-STORE-01`) · claim iPad family `1` · re-scan demo · Write MFE/native · WebView HTML · Step 4b / migration.

Standards: api-endpoint · bff-api-structure · company-field · no-parent-json-field · ssot-no-duplicate · sa-implement-gates · ios networking · android api-client · offline-sync (hub = **no queue**).

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `be_repo_confirm` |
| Domain | **không** RMMS StormHub controller · titles = LOOKUP_STATIC · rows = PlaceholderRow local |
| API host | **N/A** — URL-MAP `/cuc/thien-tai` **api: —** · `StormHubPage` **không** fetch |
| BFF mobile | `Linm.RMMS.Mobile.Bff` · **không** cuc-thien-tai controller · package n/a · `_data-analy/cuc-thien-tai-bff-endpoints.md` |
| App | iOS `ApiClient` · Android Retrofit sẵn sàng shell · hub **không** call |
| Persist | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | `hoat-dong-thien-tai` (twin) · listDeferred `van-ban`/`du-bao`/`ung-pho`/`ket-qua` · `rpt-thien-tai` · chrome alias `/web-rmms-ph-storm-*` |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-thien-tai` → **hub** · zones DES-MOB-CUC-THIEN-TAI / HUB · `#sc-cuc-thien-tai` · `LAY-STORM` · `PH-HUB` · `data-testid=cuc-thien-tai` |
| App prefix | `mobile-bff/api/v1` (shell) · **không** path hub |
| App paths (hub) | **none** |
| Step 4b | **N/A** — không endpoint mới · không BE align delta · **cấm** invent hub API |
| Rationale | Analy + URL-MAP static · 4 rows placeholder pending · auth required on appear · twin/listDeferred OUT |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| pageTitle | LOOKUP_STATIC app | `stormTitle` · cloud · **cấm** GET invent |
| heroPhoto | decorative Image | `bg-storm-hq.jpg` · **cấm** GIS/map bind |
| rowDoc / Forecast / Work / Result | PlaceholderRow | **no `to`** · pendingCopy LOOKUP · **cấm** invent route |
| pendingCopy | LOOKUP_STATIC | «Chưa có màn hình.» |
| navBack | BackButton | → `cuc-dbvn` |
| Auth session | Keychain / EncryptedSharedPreferences | appear gate · guest → login · **không** invent auth API trên hub |
| focus scroll | query `focus=stormDoc\|stormForecast\|stormWork\|stormResult` | local only · **không** API |
| HTTP app | `ApiClient` iOS · `ApiService` Android | hub **không** call · **cấm** URLSession/OkHttp trong View |
| Kit | Text · Image · PlaceholderRow · BackButton · shell shared_kit | Design kit_missing **N/A** · tabs content **none** |
| Persist | no-parent-json-field | hub **không** ghi inventory JSON |
| Twin / deferred | cite only | `hoat-dong-thien-tai` · listDeferred · `rpt-thien-tai` **không** owner |

---

## Implement gates (confirm)

| Gate | Decision | Endpoints / surfaces | Skill | Note |
|------|----------|----------------------|-------|------|
| TZ | **tz_na** | **không** DATE filter / API | `/review-timezone-implement` | interceptor chung nếu shell đã có |
| XCO | **xco_na** | **không** GET/{id} View | `/implement-view-cross-company` | auth gate dùng session local |
| SHARE | **n/a** | **không** bảng mới | `/implement-shared-table` | static hub |
| Offline | **no queue** · hub **vẫn mở** | titles + rows + hero static · auth fail → login next | offline-sync | **cấm** block hub · **cấm** enqueue «cuc-thien-tai» |
| GPS | **n/a** | — | — | decorative hero ≠ map |
| Camera | **n/a** | — | — | — |
| Push | **n/a** | — | — | — |
| Store | **N/A** signup | no account create/delete trên hub | GAP-SA-STORE-01 | **cấm** `localhost` / LAN IP · family `1` **cấm** iPad claim |

AskQuestion (autoApprove=ON · không chờ board): `sa_tz_gate=tz_na` · `sa_xco_gate=xco_na` · `sa_shared_table=share_na` · `solution_confirm=approve` · `2026-11-19T05:48:00.000Z`.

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
| URL-MAP `/cuc/thien-tai` api — | web StormHub static | **Giữ** · **cấm** invent BFF |
| Mobile.Bff cuc-thien-tai | **không** | **Cấm** tạo |
| Title + hero + 4 PlaceholderRow native | **DELTA UI** iOS + Android | wire DES-MOB-CUC-THIEN-TAI · LOOKUP · dual parity |
| Appear auth | session gate | guest → login next · **không** invent auth API trên hub |
| focus scroll | query local | `#guest` · `?focus=` · **không** API |
| Twin `hoat-dong-thien-tai` | pending_confirm | **cấm** auto start · **cấm** gộp |
| listDeferred / Forecast* / rpt | OUT | **cấm** invent / mount / bind |

---

## Form data analysis (REQUIRED)

| Screen / FormMode | Fields (UI) | Source type | Entity |
|-------------------|-------------|-------------|--------|
| Hub `#sc-cuc-thien-tai` LAY-STORM PH-HUB | pageTitle · heroPhoto · rowDoc · rowForecast · rowWork · rowResult · pendingCopy · navBack | LOOKUP_STATIC + decorative + PlaceholderRow | **không** form entity |

### Field map (ui → dto → wire)

| uiField | Label VN | dtoField | Wire | Notes |
|---------|----------|----------|------|-------|
| pageTitle | Phòng chống thiên tai | — | LOOKUP_STATIC | stormTitle · cloud |
| heroPhoto | (storm) | — | Image asset | `bg-storm-hq.jpg` · decorative · map:none |
| rowDoc | Văn bản chỉ đạo | — | PlaceholderRow | **no `to`** · pending |
| rowForecast | Dự báo | — | PlaceholderRow | **no `to`** · pending |
| rowWork | Hoạt động | — | PlaceholderRow | **no `to`** · pending |
| rowResult | Kết quả | — | PlaceholderRow | **no `to`** · pending |
| pendingCopy | Chưa có màn hình. | — | LOOKUP_STATIC | placeholder |
| navBack | Quay lại | — | nav | → `cuc-dbvn` |

**FormMode↔API:** hub **N/A** (no create/edit/submit) · **API catalog: none**.

**Cấm** invent DTO hub aggregate / Forecast* / row `to` / listDeferred mount.

---

## API catalog

**none** — analy `cuc-thien-tai-bff-endpoints.md` · URL-MAP `api: —` · Step 4b **N/A**.

### Sibling cite only (không row owner)

| Feature | Note |
|---------|------|
| `cuc-dbvn` | parent hub · navBack |
| `hoat-dong-thien-tai` | twin hub · same StormHubPage · **pending_confirm** · **cấm** auto start |
| listDeferred | `/cuc/thien-tai/{van-ban,du-bao,ung-pho,ket-qua}` · **do not mount** |
| chrome alias | `/web-rmms-ph-storm-*` → hub `?focus=` · **không** enqueue |
| `rpt-thien-tai` | GET reports/disasters · leaf khác · **không** bind hub |

---

## Offline / GPS / camera / push

| Concern | Decision |
|---------|----------|
| Offline | Hub mở full static · 4 PlaceholderRow vẫn hiện · auth gate dùng cache session nếu có · **no queue** |
| GPS | **n/a** (hero decorative ≠ map) |
| Camera | **n/a** |
| Push `targetUrl` | **n/a** |
| Privacy / store | no signup/delete · **cấm** localhost/LAN trong listing |

---

## Dev handoff notes (TL)

| Task id | Owner | Scope |
|---------|-------|-------|
| T-HUB-UI | Dev iOS + Android | Screen `#sc-cuc-thien-tai` · TopBar back → `cuc-dbvn` · hero asset · 4 PlaceholderRow + pendingCopy · focus scroll · guest gate |
| T-HUB-SA | (done) | solution confirmed · BFF/API none · gates tz_na/xco_na/share_na |
| T-HUB-TL | Team-lead | `task/cuc-thien-tai.md` · split iOS/Android · **cấm** BFF/BE tasks |
| T-DEV-IOS | Dev iOS | `implement/ios.md` · native only |
| T-DEV-AND | Dev Android | `implement/android.md` · native only |
| T-QA | QA | `qa/scenarios.md` · AC-HUB-01..07 · AC-OUT-01 · e2e-qa-mobile |
| T-BE-API / T-BE-MIG | **n/a** | Step 4b **N/A** |

**AC surface (cite):** AC-HUB-01..07 · AC-OUT-01 · **cấm** invent row navigation / listDeferred / Forecast* / ERP / mfeStdUrl.

**Prototype review (cite only):**
- iOS: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/prototype/ios/index.html#sc-cuc-thien-tai`
- Android: `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/cuc-thien-tai/ui/prototype/android/index.html#sc-cuc-thien-tai`

**next:** `/agent-team-lead-mobile` · then `/agent-dev-ios` + `/agent-dev-android` · QA queued `/agent-qa*`.

---

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-sa-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T05:48:00.000Z |
| contentHash | sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba |
| analyHash | sha256:8d876a1b1a49140bce0d06f82ea474c256337d350a3c98babeb122a4ca49abba |
| versionGate | ok |
| status | confirmed |
| solution_confirm | approve |
| taskId | `task_bebca8cb` |

---
<!-- Version meta: skillId=agent-sa-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
