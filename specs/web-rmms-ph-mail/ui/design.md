# Design — web-rmms-ph-mail

| Field | Value |
|-------|-------|
| feature | `web-rmms-ph-mail` |
| title | Gửi phản ánh, kiến nghị |
| this role | `design` · `/agent-design` |
| status | `confirmed` (autoApprove=ON) |
| design_confirm | **approve** (`task_70ee6b09`) |
| changeScope | `edit_page` · **cấm** `new_page` · packet Asset = sai |
| packKind | **`list`** · phone List(+Detail RO) · **≠** Kind B desktop |
| lane | `web` |
| stack | `web_mfe_phone` · `Linm.Web.RMMS.Mobile` · `max-width: 430px` |
| formPattern | Mobile **List(+Detail RO)** · **N/A** ERP Modal/Slideout Kind B · **không** master write P1 |
| DES-GRID / LinErpListFilterBar | **N/A** — phone list · **cấm** multi-field ERP filter bar |
| Report AC / DES-RPT | **N/A** |
| shared_grid_example | **N/A** (phone) |
| real_view_parity | **v1** |
| peerStdUrl | `http://localhost:9301/web-rmms-ph-mail` |
| mfeStdUrl | `http://localhost:9301/web-rmms-ph-mail` |
| mfeStdRoute | `/web-rmms-ph-mail` (alias review) · product = `/cuc/kien-nghi` |
| productRoute | `/cuc/kien-nghi` |
| reviewUrl | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/ui/prototype/index.html` |
| demo | **N/A** · hash skip · **cấm** re-scan (**GAP-DES-DEMO-RESCAN-01**) |
| mfe | `D:/AI-QLBD/MFE-Source/Linm.Web.RMMS.Mobile` |
| beRepo | `D:/AI-QLBD/Linm.RMMS.WebService` · Integration `citizen` · cite Incident peer · **cấm ERP.*** |
| bff | `Linm.RMMS.Mobile.Bff` · `:5202` · `mobile-bff/api/v1` · **cấm** web-bff |
| controlHint | `specs/_data-analy/features/web-rmms-ph-mail-control-hint.md` |
| realData | `specs/_data-analy/features/web-rmms-ph-mail-real-data.md` · §A+§B PASS |
| prior | PO `confirmed` · `handoff/po-compact.md` · contentHash `sha256:0894499de4bd03ad72a40919e10ccefa7bfae1265942ef4c43f7f886701bce89` |
| sheet | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` (PH-mail visual only) |
| autoApprove | **ON** |
| e2eQa | ON queued `/agent-qa*` · **cấm** e2e / `yarn start:std` ở Design |
| `devSlash` | `/agent-dev` |
| updatedAt | `2026-11-14T05:55:00.000Z` |
| taskId | `task_70ee6b09` |
| skillId | `agent-design` |
| skillVersion | `2026.09.05.03` |
| schemaVersion | `1` |
| workflowVersion | `2026.09.19.02` |
| rulesVersion | `2026.09.25.2` |
| versionGate | `ok` |
| contentHash | `sha256:0894499de4bd03ad72a40919e10ccefa7bfae1265942ef4c43f7f886701bce89` |

**Cấm:** Dev/BE trước confirm (đã autoApprove) · ERP.* · invent PhMail* controller/DTO · ship create/POST UI P1 · mock list SSOT · hardcode VN labels · Kind B DES-GRID · `LinErpListFilterBar` · GPS P1 · wire CTA → `/phan-anh` · đụng patrol `/kien-nghi` (mobile-d) · `/hoat-dong` invent mail · wire nút placeholder khác · native `alert`/`confirm` · re-scan demo · `yarn build` / e2e / start:std · iOS/Android native · web-bff.

## 0. Context / Demo

| ID | Path | Notes |
|----|------|-------|
| CTX-01 | `docs/context/features/web-rmms-ph-mail.md` | feature CTX · hash `0894499d…` |
| SHEET-01 | `docs/img/layout/home-support.jpg` · `layout-10-11.jpg` | PH-mail · visual only |
| DEM | — | **N/A** · hash skip · **cấm** crawl |
| DA-01 / DA-02 | `_data-analy/features/web-rmms-ph-mail-{control-hint,real-data}.md` | inventory + §B |
| PO | `po/requirement.md` · `handoff/po-compact.md` | edit_page · 1 nút · Live RO · AC-L1…L6 |
| tokens | `docs/mobile-tokens.json` | primary `#0C84C0` · phone 430 |

## 0b. § Delta Current vs New (edit_page HARD)

| | Current (shipped MFE) | New (this task) |
|--|----------------------|-----------------|
| Hub CTA | `HotlinePage` `data-field="mail"` · `to` = **`/phan-anh`** | Giữ LOOKUP `mail` · **đổi** → `/cuc/kien-nghi` · **cấm** `/phan-anh` |
| wait | có thể gắn placeholder | **Không** `wait` trên hàng đã wire |
| List | chưa mount `/cuc/kien-nghi` | List(+detail RO) Live · alias `/web-rmms-ph-mail` |
| Auth | hub hotline public | list: `/dang-nhap?next=/cuc/kien-nghi` · **giữ mở** `/cuc` + hotline |
| `/hoat-dong` | không có nút mail | **no-op** · **cấm** thêm |
| Write | — | P1 **RO list** · POST **cite only** · create UI = **OUT P1** (P2) |

## 1. Pattern & shell

| | |
|--|--|
| Frame | Phone **430px** · content-only · tokens primary `#0C84C0` · label **13** · field **≥16** · control **44** |
| Shell | App topbar (back · title key) · **không** ERP `LinPageLayout` · **không** Kind B grid |
| Hub delta | Hotline `/cuc/duong-day-nong` · hàng `mail` · LOOKUP `mail` · **bỏ** `wait` · Nav → `/cuc/kien-nghi` · **cấm** `/phan-anh` |
| List | Single search box · ListRow TrackingCode/Type/Status/ReportedAt (+ Road) · pager · **cấm** ERP filter bar |
| Detail | RO full DTO fields · back → list · **không** edit · PII mask = SA |
| Leave | **N/A** dirty (RO) · errors = toast/`useAlert` · **cấm** native alert |
| GPS / Map | **không** P1 · Lat/Lng RO trên detail nếu có · create GPS = P2 cite |
| Out | `/hoat-dong` mail · create form P1 · invent PhMail* · FieldReflect `/phan-anh` · patrol `/kien-nghi` · placeholders khác |

## 2. Screens / zones

| Zone | Route (shipped) | Surface | Wire |
|------|-----------------|---------|------|
| **PH-00** | phone frame | Layout ≤430 | center desktop review |
| **PH-HUB** | `/cuc/duong-day-nong` | hub CTA `mail` | LOOKUP `mail` · **bỏ** `wait` · → `/cuc/kien-nghi` · **cấm** `/phan-anh` |
| **PH-01** | `/cuc/kien-nghi` top | topbar | back → `/cuc/duong-day-nong` · title = LOOKUP `mail` |
| **PH-02** | list search | Text/Search | query `search` · reload GET |
| **PH-03** | list body | ListRow + pager | TrackingCode · IncidentType · Status · ReportedAt · Road · `page`/`pageSize` |
| **PH-04** | empty/error | Empty + Button | empty copy LOOKUP · toast retry · **cấm** alert |
| **PH-05** | row tap | Button/Nav | → `/cuc/kien-nghi/:id` |
| **PH-10** | `/cuc/kien-nghi/:id` | Detail RO | Text RO DTO · back → list |
| **PH-AUTH** | `/dang-nhap?next=` | Navigate | `next=/cuc/kien-nghi` |
| **PH-PUBLIC** | `/cuc` · `/cuc/duong-day-nong` | keep open | **không** đổi gate |

**Out zones P1:** create form · track-by-code UI · `/hoat-dong` mail · `/phan-anh` wire.

### IA

```
PH-HUB (/cuc/duong-day-nong) mail [LOOKUP mail · no wait · cấm /phan-anh]
  → auth? PH-AUTH (/dang-nhap?next=/cuc/kien-nghi)
  → PH-01/02/03 (/cuc/kien-nghi) Live search/list RO
      → empty/error PH-04 toast retry
      → row tap PH-05 → PH-10 (/cuc/kien-nghi/:id) Detail RO
PH-PUBLIC (/cuc · /cuc/duong-day-nong) giữ mở
/hoat-dong — no mail row (NOTE-HOAT-DONG no-op)
std alias /web-rmms-ph-mail → product /cuc/kien-nghi (GAP-PH-MAIL-ROUTE-ALIAS Design chốt)
≠ FieldReflect /phan-anh · ≠ patrol /kien-nghi (mobile-d)
create UI — OUT P1 (NOTE-WRITE → P2)
```

## 3. Control inventory (A–D) · cite controlHint

> Phone list — **không** DES-GRID A–D Kind B. Zones = content inventory.

### A — Hub wire (PH-HUB)

| id | controlHint | note |
|----|-------------|------|
| hubMail | Button/Nav | LOOKUP `mail` · → `/cuc/kien-nghi` · **cấm** `wait` · **cấm** `/phan-anh` |
| hub.wait | — | **remove** on wired CTA |

### B — List (PH-01…PH-05)

| id | controlHint | note |
|----|-------------|------|
| navBack | Button/Nav | → `/cuc/duong-day-nong` |
| pageTitle | Text RO | copy `mail` |
| search | Text/Search | server `search` · single box |
| listRow | ListRow | TrackingCode · IncidentType · Status · ReportedAt · Road |
| pager | Pager | `page`/`pageSize` |
| emptyState | Empty | LOOKUP / feature catalog key |
| errorRetry | Button | reload GET · toast · **cấm** alert |
| rowTap | Button/Nav | → `/:id` |

### C — Detail (PH-10)

| id | controlHint | note |
|----|-------------|------|
| detail.* | Text RO | DTO RO (TrackingCode/Type/Status/ReportedAt/Road/…) · PII mask SA |
| detail.back | Button/Nav | → list |

### D — Auth / public (PH-AUTH · PH-PUBLIC)

| id | controlHint | note |
|----|-------------|------|
| auth.gate | Navigate | replace `/dang-nhap?next=/cuc/kien-nghi` |
| public.keep | — | `/cuc` + hotline **không** đổi |

## 4. Real-data bind (Design chốt)

| uiField | Bind | Note |
|---------|------|------|
| Labels | `useFormOptions('web-rmms-cuc-public')` / LOOKUP_STATIC | **cấm** hardcode VN mới |
| hub.mail | route `/cuc/kien-nghi` | bỏ wait · **cấm** `/phan-anh` |
| list.search / rows | `GET mobile-bff/api/v1/integration/citizen-incidents` | Live · query `search`/`status`/`road`/`page`/`pageSize` · **cấm** mock SSOT |
| detail.* | `GET …/citizen-incidents/{id}` | RO only |
| auth | session · login `next=` | Mobile.Bff |
| create.* / track | `POST public/incidents` · `POST …/citizen-incidents` · `GET public/incidents/{trackingCode}` | **cite only** · **OUT ship P1** |
| asset-types | `GET integration/asset-types` | cite optional · không ship create |
| Write | — | **OUT** P1 · **cấm** invent PhMail* |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/index.html` |
| Zones | PH-00 · PH-HUB · PH-01 · PH-02 · PH-03 · PH-04 · PH-05 · PH-10 · PH-AUTH · PH-PUBLIC |
| Grid/filter desktop | **N/A** |
| **reviewUrl** | `file:///D:/AI-QLBD/Linm.RMMS.Data/specs/web-rmms-ph-mail/ui/prototype/index.html` |
| **peerStdUrl** | `http://localhost:9301/web-rmms-ph-mail` |
| **real_view_parity** | `v1` |

### Wire (prototype)

```
PH-HUB: mail CTA · no wait · tap → list · note cấm /phan-anh
PH-01/02/03: topbar back→hotline · search · ListRow TrackingCode/Type/Status/At/Road · pager
PH-04: empty + retry toast (no alert)
PH-05/10: row → detail RO · back list
PH-AUTH: banner login next=/cuc/kien-nghi
PH-PUBLIC: note keep /cuc + hotline · /hoat-dong no mail
alias note: /web-rmms-ph-mail → /cuc/kien-nghi
```

## 6. Open → next (SA/Dev)

| id | Design chốt | Owner |
|----|-------------|-------|
| GAP-PH-MAIL-ROUTE-ALIAS | std alias `/web-rmms-ph-mail` → product `/cuc/kien-nghi` (deep-link / mount song song OK) · **≠** patrol `/kien-nghi` | Dev mount |
| GAP-PH-MAIL-DOMAIN-MAP | cite Integration `citizen` · Incident peer · **cấm** invent PhMail* | SA row |
| GAP-PH-MAIL-BFF | Mobile.Bff forward `citizen-incidents` (+ cite public) · **cấm** web-bff client | SA/Dev |
| NOTE-HOAT-DONG | no-op · **cấm** thêm mail | CLOSED |
| NOTE-SCOPE | edit_page · bác new_page+Asset | CLOSED |
| NOTE-WRITE | create UI **OUT P1** · cite POST OK · P2 nếu ship | CLOSED (Design) |

## 7. design_confirm

| | |
|--|--|
| autoApprove | ON → **approve** |
| reviewUrl | prototype path above · zones PH-* |
| handoff | SA · zone ids · control-map · real_view_parity v1 · **cấm** paste HTML |

## Version meta

`skillVersion=2026.09.05.03` · `schemaVersion=1` · `contentHash=sha256:0894499de4bd03ad72a40919e10ccefa7bfae1265942ef4c43f7f886701bce89` · `rulesVersion=2026.09.25.2` · `updatedAt=2026-11-14T05:55:00.000Z` · `changeScope=edit_page` · `design_confirm=approve`
