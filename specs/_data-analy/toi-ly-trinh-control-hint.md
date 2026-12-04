# Control hint — toi-ly-trinh (sheet · `/toi/ly-trinh`)

| | |
|---|---|
| feature | `toi-ly-trinh` |
| kind | `sheet` |
| packKind đề xuất | `sheet` (RO segments + history · CTA sibling · **cấm** Lin* typed CRUD / Kind A–G / erp-form-context) |
| changeScope | `new_page` (native greenfield · web `MyChainagePage` SSOT) |
| demo | **N/A** · zone web `ME-CHAINAGE` |
| ctx | `docs/context/features/toi-ly-trinh.md` |
| webPage | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsMe/MyChainagePage.tsx` |
| byUrl | `specs/_web-mobile-to-native/BY-URL.md` · `/toi/ly-trinh` |
| urlMap | `specs/_web-mobile-to-native/URL-MAP.md` · `MyChainagePage` · `GET /auth/profile` |
| map | `docs/html-to-native-map.md` |
| agent | `agent-data-analy-mobile` |
| at | `2026-11-19T07:43:00.000Z` |
| thisAction | **Sheet RO lý trình** only · CTA → `xac-nhan-tuyen` · **không** POST |
| taskId | `task_062afa92` |
| parent | `toi` `#meChainage` — **không** gộp shell |

## Skill packet (`/agent-data-analy-mobile`) — 4 file

| File | Skill step |
|------|------------|
| **file này** | 4–5 controlHint + tech factors |
| [`toi-ly-trinh-bff-endpoints.md`](toi-ly-trinh-bff-endpoints.md) | 6 BFF · **cấm invent** |
| [`toi-ly-trinh-real-data.md`](toi-ly-trinh-real-data.md) | 6b bind §A–§F |
| [`toi-ly-trinh-action-tree.md`](toi-ly-trinh-action-tree.md) | 7 tree + share/reuse |

## § Tab / filter index

| Order | Surface | id | Note |
|-------|---------|----|------|
| 1 | Sheet page | `ME-CHAINAGE` | 1 surface scroll · 2 cards + CTA |
| — | In-page tabs | `tabs: none` | — |
| — | Filter bar | `filter: none` | web **không** filter/search |
| — | Toolbar export | `export: none` | **cấm** invent export (pack sheet · toolbar theo web = none) |

## UI control — như thế nào

Màn `ME-CHAINAGE` = card lý trình hiện tại + card lịch sử + primary CTA. Design kit dual · Dev **cấm** raw alert.

| Field / row | controlHint | Kit (iOS + Android cùng turn) | Native |
|-------------|----------------|-------------------------------|--------|
| pageTitle | LargeTitle | `LinmLargeTitle` / nav title | «Lý trình của tôi» |
| currentTitle | Section title | section header | «Lý trình hiện tại» |
| segment.line | Text display | body / `LinmListRow` subtitle | `spanLine` format |
| noSpan | Text empty | empty caption | «Chưa có tuyến và lý trình.» |
| historyTitle | Section title | section header | «Lịch sử xác nhận» |
| confirmation.when | Text datetime | secondary | `vi-VN` · `confirmedAt` |
| confirmation.meta | Text display | caption | span **hoặc** manager copy |
| noHistory | Text empty | empty caption | «Chưa có lần xác nhận.» |
| updateChainage | Button primary | `LinmPrimaryButton` | → sibling `xac-nhan-tuyen?cap-nhat=1` |
| back | Nav back | system / LargeTitle back | → parent `toi` |

## Fields (`ME-CHAINAGE` — dual copy VN)

| Field | VN | controlHint | Required | Source | Notes |
|-------|----|-------------|----------|--------|-------|
| pageTitle | Lý trình của tôi | LargeTitle | * | shell title | — |
| currentTitle | Lý trình hiện tại | SectionTitle | * | static | — |
| segment.routeCode | (trong line) | Text | * | GET profile.segments | key + `routeDisplayName` |
| segment.kmFrom / kmTo | (trong line) | Text | * | GET | format `Km {cột} + {mét}m` · range ` – ` |
| noSpan | Chưa có tuyến và lý trình. | Text empty | * | derived empty | **GAP-F-TLT-03** |
| historyTitle | Lịch sử xác nhận | SectionTitle | * | static | — |
| confirmation.confirmedAt | (datetime) | Text datetime | * | GET confirmations | invalid → raw iso / `—` |
| confirmation.span | (span / manager) | Text | * | GET | **GAP-F-TLT-04** |
| noHistory | Chưa có lần xác nhận. | Text empty | * | derived empty | — |
| updateChainage | Cập nhật lý trình | Button primary | * | nav sibling | **GAP-F-TLT-02** · **không** POST |
| fromKm / toKm edit | — | **OUT** | | — | chỉ label lookup; **cấm** form edit trên slug |
| map / GPS | — | **OUT** | | — | **cấm** |

## Không có trên slug `toi-ly-trinh` (cấm gộp)

| Surface | Lý do |
|---------|--------|
| Shell `#meRoot` / profile / logout | parent `toi` / `login-logout` |
| `/xac-nhan-tuyen` form + POST route-confirm | sibling sheet |
| `/toi/thiet-bi` · `/toi/gop-y` · `/toi/doi-mat-khau` · `/toi/cap-nhat` | sibling |
| Filter / search / export / typed CRUD | web **không** |
| Invent `GET ly-trinh` / GIS chainage | **cấm** |

## Kit map (Design → Dev)

Nguồn `docs/html-to-native-map.md`.

| Web chrome | Map | Kit dual |
|------------|---------|----------|
| `.root` section | sheet page | LargeTitle + scroll |
| `.card` + `.title` | section | section header + card / group |
| `.line` | body text | Text / ListRow |
| `.meta` | caption | secondary text |
| `.btn` `data-field=chainage.update` | primary CTA | `LinmPrimaryButton` |
| empty `.line` | empty | empty caption |

## Tech factors

| Factor | Sheet `toi-ly-trinh` | Note |
|--------|----------------------|------|
| GPS | no | — |
| camera | no | — |
| offline | fail → empty/error + toast | **không** fake segments |
| map | no | — |
| biometric | no | — |
| push | no | — |
| token | Keychain / Encrypted | Bearer GET profile |
| format | shared chainage util | mirror web `spanLine` (**GAP-F-TLT-01**) |

## Hành vi (không `alert`)

| Case | UI |
|------|----|
| Load OK + segments | Render span lines |
| Load OK empty segments | noSpan copy |
| Load OK + history | datetime + meta per row |
| Load OK empty history | noHistory copy |
| Load fail | Toast / error · giữ back · **không** mock |
| Tap Cập nhật lý trình | Nav `xac-nhan-tuyen` + query `cap-nhat=1` |
| Appear / resume | Refresh GET profile (sau sibling confirm) |

## § Delta Current vs New (`new_page` · BY-URL sheet)

| ID | Current | New | Surface |
|----|---------|-----|---------|
| GAP-MOB-TLT-NAV-01 | slug specs draft | Native `/toi/ly-trinh` · zone `ME-CHAINAGE` | screen |
| GAP-MOB-TLT-DATA-01 | — | GET `auth/profile` · bind segments/confirmations | BFF |
| GAP-MOB-TLT-CTA-01 | web nav sibling | same · **cấm** POST trên slug | nav |
| GAP-MOB-TLT-CRUD-01 | — | **cấm** typed CRUD new_page (sheet RO) | pack |

## UNCLEAR

**none** — URL-MAP + `MyChainagePage` + enrich middleware khớp.

## Cấm

- Mock / `demoItems` khi BFF OK  
- Invent ly-trinh API · ERP.* · mfeStdUrl · WebView  
- POST route-confirm trên slug · filter/export toolbar  
- Gộp `xac-nhan-tuyen` / shell `toi`  

## Handoff → PO

| Field | Value |
|-------|-------|
| DoD | `/toi/ly-trinh` mở = segments + history thật · CTA sibling · dual chrome |
| Gaps | FORMAT/CTA/EMPTY/MANAGER · CTX written |
| OUT | invent path · CRUD · ERP · mfeStdUrl · export |

## Version meta (REQUIRED)

| Field | Value |
|-------|-------|
| skillId | agent-data-analy-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-19T07:43:00.000Z |
| versionGate | ok |
| contentHash | sha256:tlt-ctrl-20261119a |
| status | done |
| taskId | task_062afa92 |

---
<!-- Version meta: skillId=agent-data-analy-mobile skillVersion=2026.11.18.1 schemaVersion=2 workflowVersion=2026.11.18.1 rulesVersion=2026.11.18.1 versionGate=ok -->
