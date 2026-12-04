# PO — Requirement — cuc-ha-tang

| | |
|---|---|
| feature | `cuc-ha-tang` |
| title | [Mobile] Hạ tầng (chi tiết topic) |
| role | `po` · `/agent-po-mobile` |
| packKind | **sheet** |
| changeScope | `new_page` (native) · web `InfraDetailPage` live RO · **cấm** typed CRUD |
| lane | mobile · iOS + Android |
| demo | **N/A** (hash skip · **cấm** re-scan) |
| status | **confirmed** |
| taskId | `task_0b089956` |
| autoApprove | `ON` |
| e2eQa | `ON` (queued `/agent-qa*` — **không** chạy e2e ở role này) |
| prior | data_analy **confirmed** · hash skip · contentHash `sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d` |
| at | `2026-11-19T06:20:00.000Z` |

**Cấm:** invent path ngoài `cuc/zones/{code}/infrastructure/{topic}` · typed CRUD · ERP.* · mfeStdUrl · WebView · gộp overview KPI (`cuc-khu`) · gộp `/gis/ha-tang` · toolbar/export · hardcode series khi BFF OK · re-scan demo · start sibling `pending_confirm`.

## 1. Goal / DoD

**Goal:** Native dual (iOS + Android) ship sheet `/cuc/:khuKey/ha-tang/:topic` (+ opt `?id=`) parity web `InfraDetailPage` — GET thật → ChartHost (`donut`\|`bars`) + rows RO · dual empty/error/retry.

**DoD (PASS khi):**
1. Signed-in · REG-II zone: mở `/cuc/{khu}/ha-tang/{topic}` = NavTitle (`detail.title` / «Hạ tầng») + chart + rows từ `GET cuc/zones/{code}/infrastructure/{topic}` (+ `id?`).
2. `chart=donut` → Donut (+ center = sum `series.km`, blank → `—`) · `chart=bars` → BarList · **cùng kit dual** iOS≡Android.
3. Rows bind `rows[]` {title, meta, value} · meta empty → hide.
4. No token / missing / null / 404 → EmptyChrome «Chưa có sổ hạ tầng.» · **không** fake success.
5. Catch/network → «Không tải được số liệu.» + «Thử lại» → re-GET cùng params.
6. Back → pop `cuc-khu` · **không** bind overview GET trên slug này.
7. Zone `Available=false` / non REG-II → placeholder empty OK (parity seed).
8. Dual zones `#sc-cuc-ha-tang` · `data-testid=cuc-infra-detail` · topics SSOT allowlist.
9. **OUT** PASS: không invent API/CRUD/ERP/mfeStdUrl/GIS/map/toolbar/export.

## 2. changeScope & pack

| Field | Value |
|-------|-------|
| changeScope | `new_page` |
| packKind | `sheet` |
| formPattern | N/A (chart+rows · no submit) |
| mfe / be | web `/cuc/:khuKey/ha-tang/:topic` · BFF/BE `GET cuc/zones/{code}/infrastructure/{topic}` · qs `id?` · MobileApiProxy → CucBoardController · **cấm ERP.*** |
| peerStdUrl | — (native · **cấm** mfeStdUrl) |
| zones | `#sc-cuc-ha-tang` · `data-testid=cuc-infra-detail` |
| thisAction | **Sheet topic detail only** · entry `cuc-khu` InfraDashboard tile → `cucPaths.infra` |
| topics | `tuyen` · `van-phong` · `cau` · `ham` · `nut-giao` · `tdn` · `tmc` · `don-vi` · `quoc-lo` · `cao-toc` · `mat-cat` |

## 3. Screens (1 surface)

| Screen | Route / id | Zones | Notes |
|--------|------------|-------|-------|
| Infra topic detail | `/cuc/:khuKey/ha-tang/:topic` · opt `?id=` · `#sc-cuc-ha-tang` | sheet RO | `tabs: none` · entry `cuc-khu` tile topic |

### Inventory (copy analy · controlHint)

| id | label | controlHint | Required | Source |
|----|-------|-------------|----------|--------|
| navBack | (chrome) | BackButton | * | pop `cuc-khu` |
| title | (detail.title) | NavTitle | * | GET `title` · fallback LOOKUP `infra.title` / «Hạ tầng» |
| chartHost | Biểu đồ | ChartHost | * | GET `chart` + `series[]` · Donut **\|** BarList |
| chartCenter | (sum km) | Text | * | derived sum `series.km` · blank → `—` |
| rowTitle | (row.title) | Text | * | `rows[].title` |
| rowMeta | (row.meta) | Text | | `rows[].meta` · hide nếu empty |
| rowValue | (row.value) | Text | * | `rows[].value` · bold trailing |
| emptyMiss | Chưa có sổ hạ tầng. | EmptyChrome | * | no token / missing / null |
| errLoad | Không tải được số liệu. | Text | * | ErrorBand |
| btnRetry | Thử lại | Button | * | Secondary · re-GET |
| busy | (loading) | Progress | * | aria-busy |

**Filter / toolbar / export:** không · **cấm** invent.

**Entry (parent — không control riêng):** `khuInfraTile` HubTile trên `cuc-khu` · overview owner **`cuc-khu`**.

## 4. Action tree (1 action = 1 feature)

```
cuc
└── cuc-khu                         ← hub · InfraDashboard overview
    └── cuc-ha-tang                 ← tile topic (+ opt id) · owner · this feature
        ├── (chart + rows)          ← same-slug · GET detail · KHÔNG enqueue
        ├── (retry / empty)         ← same-slug chrome · KHÔNG enqueue
        └── (back)                  ← pop cuc-khu · reuse
```

| feature | action | enqueue |
|---------|--------|---------|
| `cuc-ha-tang` | Open infra topic sheet | **this turn** PO |
| `cuc-khu` | hub + overview | reuse / **pending_confirm** · cấm auto start |
| `cuc-van-hanh` | ops sibling | **pending_confirm** · cấm auto start |
| chart / rows / retry / empty / back | same-slug chrome | **không** enqueue (GAP-MOB-ACT-07) |
| `/gis/ha-tang` | GIS draw | **OUT** · ≠ sheet này |

## 5. real-data bind (§A+§B)

| uiField | catalogKind | GET / write | note |
|---------|-------------|-------------|------|
| title | — | GET `title` | NavTitle |
| chartHost | — | GET `chart` + `series[]` | `donut`\|`bars` |
| chartCenter | derived | sum `series.km` | blank → `—` |
| rowTitle / rowMeta / rowValue | — | GET `rows[]` | RO list |
| emptyMiss | LOOKUP `infra.empty` | local | no token / missing |
| errLoad / btnRetry | LOOKUP | re-GET | catch only → placeholderDetail |
| navBack | — | local | pop parent |

DTO `CucInfraDetailDto`: `topic` · `title` · `chart` · `series[]`{id,label,km,count,color} · `rows[]`{id,title,meta,value}.

map: **none** · progress: **none** · **cấm** mock/demoItems/hardcode series khi BFF OK · **cấm** bind overview trên slug này.

## 6. Tech factors (Device)

| Factor | P1 | AC |
|--------|----|----|
| token | Keychain / Encrypted | No token → empty «Chưa có sổ hạ tầng.» |
| offline | yes | fail → error band + Retry · **cấm** fake 200 |
| Map / GPS / camera / biometric / push | n/a | **cấm** MapLibre trên slug |

## 7. Device AC (iOS · Android)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-SHT-01 | Signed-in · REG-II · topic hợp lệ | Appear sheet | Title + ChartHost + rows từ GET thật |
| AC-SHT-02 | GET `chart=donut` | Appear | Donut + center sum km (blank → `—`) |
| AC-SHT-03 | GET `chart=bars` | Appear | BarList từ `series[]` |
| AC-SHT-04 | GET rows có meta empty | Render row | Ẩn rowMeta |
| AC-SHT-05 | No token / 404 / null | Appear | Empty «Chưa có sổ hạ tầng.» |
| AC-SHT-06 | Network/catch | Fail GET | «Không tải được số liệu.» + Tap Thử lại → re-GET |
| AC-SHT-07 | On sheet | Back | Pop → `cuc-khu` |
| AC-SHT-08 | `?id=` slice | Appear | GET kèm id · 404 → empty |
| AC-SHT-09 | Topic/id lạ | Appear | 404 / missing UI |
| AC-SHT-10 | Dual | Same LOOKUP + zones | iOS ≡ Android `#sc-cuc-ha-tang` |
| AC-OUT-01 | Any | — | Không invent API/CRUD/ERP/mfeStdUrl/GIS/toolbar/export/overview bind |

## 8. Tasks (PO → TL)

| id | page | role | deps | notes |
|----|------|------|------|-------|
| T-SHT-UI | cuc-ha-tang | design | po | dual prototype · ChartHost Donut\|Bar · empty/error |
| T-SHT-SA | cuc-ha-tang | sa | po | giữ GET path · **cấm** invent write/migration |
| T-SHT-TL | cuc-ha-tang | team_lead | design+sa | task breakdown native |
| T-SHT-DEV-IOS | cuc-ha-tang | dev | tl | iOS sheet + ChartHost |
| T-SHT-DEV-AND | cuc-ha-tang | dev | tl | Android sheet + ChartHost |
| T-SHT-QA | cuc-ha-tang | qa | dev | e2e-qa-mobile · AC-SHT-* |

## 9. Open questions

**none** — chart kit: Design chọn native kit dual hỗ trợ `donut`\|`bars` từ field `chart` · **cấm** bịa API/type thứ 3. Siblings `cuc-khu` / `cuc-van-hanh` = pending_confirm. Hash skip analy.

## 10. Handoff Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` |
| inputs | control-hint · real-data §B · this requirement · zones `#sc-cuc-ha-tang` |
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios|android/index.html` |
| constraints | sheet RO · ChartHost dual · empty/error/retry · **cấm** invent toolbar/export/map/CRUD |
| reviewUrl | (Design next) |
| autoApprove | ON — Design tự confirm khi tới lượt · **cấm** chain role khác trong task này (**GAP-PKT-ROLE-01**) |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T06:20:00.000Z` |
| contentHash | sha256:fff7499e63cad5b9b8b6e710536496dfdd98d0349b15f053e933ab03deb0925d |
| versionGate | ok |
| status | confirmed |
| taskId | `task_0b089956` |
| sources | data_analy-compact · cuc-ha-tang-control-hint · cuc-ha-tang-real-data · cuc-ha-tang-action-tree · InfraDetailPage |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
