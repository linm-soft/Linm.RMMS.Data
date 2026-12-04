# SA — Solution — cuc-nghiem-thu (mobile hub · Cục nghiệm thu)

| Field | Value |
|-------|-------|
| feature | `cuc-nghiem-thu` |
| title | [Mobile] Nghiệm thu, thanh toán (hub) |
| this role | `sa` · `/agent-sa-mobile` |
| status | `confirmed` |
| solution_confirm | **approve** (`autoApprove=ON` · `task_45419e8c`) |
| changeScope | `new_page` |
| packKind | **`hub`** (PO + Design confirm) |
| stack | `native_dual` |
| Feature Kind | **hub static** `#sc-cuc-nghiem-thu` · 2 tiles · **cấm** typed CRUD / invent API |
| formPattern | N/A (hub · no submit · FormMode none) |
| domain | **N/A trên slug** · URL-MAP `/cuc/nghiem-thu` → AcceptHubPage · **api: —** |
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **cấm ERP.*** · **không gọi BE** turn này |
| ios | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` |
| android | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` |
| bff | `Linm.RMMS.Mobile.Bff` · **BFF none** trên hub · **cấm** invent hub controller |
| prior · design | **confirmed** · `ui/design.md` · dual `#sc-cuc-nghiem-thu` · `handoff/design-compact.md` · `task_57698ec6` · contentHash `sha256:a7c3e91f2b84d6e0…` |
| prior · po | **confirmed** · `po/requirement.md` · `handoff/po-compact.md` · `task_3dc8614c` |
| prior · data_analy | **confirmed** · `_data-analy/cuc-nghiem-thu-*.md` · analyHash `sha256:cf58eec69e5db1be…` |
| autoApprove | **ON** |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · **cấm** `yarn start:std` / `mfeStdUrl` / build ở SA |
| versionGate | `ok` |
| taskId | `task_45419e8c` |
| confirmedBy | agent autoApprove · `task_45419e8c` |
| updatedAt | `2026-11-19T05:06:22.000Z` |
| thisAction | **Hub static** `#sc-cuc-nghiem-thu` · LAY-NT · PH-HUB · title LOOKUP · tileAccept → `cuc-nghiem-thu-danh-sach` · tilePay placeholder no nav · guest gate · offline OK sau auth · **cấm** invent hub API / to pay / PhPay |

**Cấm:** invent hub API · invent `to` pay / PhPay · ERP.* · `mfeStdUrl` / `yarn start:std` · app `:5101` trực tiếp · DbContext trên BFF · `demoItems` SSOT · Step 4b / migration / e2e / build ở SA · Write MFE/native · gộp list/detail vào hub.

Standards: sa-implement-gates · offline-sync (hub = static LOOKUP sau auth · **cấm** fake API) · ios networking N/A · android api-client N/A · company-field N/A trên hub.

---

## Architecture (repo SSOT)

| Layer | Choice |
|-------|--------|
| BackendRoot | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · **không gọi** trên hub slug |
| Domain | N/A · AcceptHubPage web SSOT · **api: —** |
| API downstream | **none** |
| BFF mobile | **none** · **cấm** invent `CucNghiemThuHubController` / proxy path cho hub |
| App | iOS/Android · pure nav + LOOKUP static · **không** HTTP trên màn hub |
| Persist BE | **không** bảng mới · **không** `/database-migration` · **không** `/new-endpoint` |
| Out of pack | invent pay route · PhPay · list/detail API trên hub · twin invent |

### Route decision

| | Choice |
|--|--------|
| Slug | `cuc-nghiem-thu` **owns** `/cuc/nghiem-thu` · hub static · 1 màn `#sc-cuc-nghiem-thu` |
| Peer web | `AcceptHubPage` · same chrome · mobile = native dual · **cấm** mfeStdUrl |
| App paths P1 | **không** API path |
| CTA live | tileAccept → sibling `cuc-nghiem-thu-danh-sach` (done) |
| CTA placeholder | tilePay · `data-placeholder=1` · **no to** · show LOOKUP pending |
| Twin | `hoat-dong-nghiem-thu` = **pending_confirm** · **cấm** invent route / fork |
| Step 4b | **N/A** — hub api — · **cấm** `/new-endpoint` |
| Rationale | Live hub = static tiles + LOOKUP · list đã có slug riêng · pay chưa có màn |

---

## SSOT / anti-duplicate

| Concern | Package / rule | Note |
|---------|----------------|------|
| BFF HTTP | — | **cấm** invent hub BFF endpoint |
| BE HTTP | — | URL-MAP api — |
| Labels | LOOKUP acceptTitle / acceptListSub / acceptPaySub / placeholder | **cấm** invent catalog keys |
| HTTP app | none on hub | **cấm** URLSession/OkHttp trên View hub |
| Token | Keychain / EncryptedSharedPreferences | guest → login · auth gate local |
| Demo fallback | **không** re-scan demo · hashSkip Design | **cấm** `demoItems` |
| Kit chrome | TopBar · Back · HubTile ×2 · Text sub | Design dual LAY-NT · PH-HUB |

---

## BFF / API contract (cite data_analy · hub)

| Action / zone | App path | BFF | Downstream | P1 |
|---------------|----------|-----|------------|-----|
| Auth gate | — | — | local `hasAccessToken` | **không** API |
| Title / tile labels | — | — | LOOKUP static | **PASS** |
| tileAccept tap | — | — | nav → `cuc-nghiem-thu-danh-sach` | **PASS** · no HTTP |
| tilePay tap | — | — | no-op / stay · placeholder | **PASS** · **cấm** invent `to` |
| Nav back | — | — | → `cuc-dbvn` / activity base | **không** API |
| Any GET/POST hub | — | — | — | **OUT** |

### FormMode ↔ API

| FormMode | API |
|----------|-----|
| N/A (hub) | **none** |

### Permissions

| Permission | Scope | Pack này |
|------------|-------|----------|
| Auth session | gate guest | **reuse** local |
| Hub tiles | static | **không** permission API |
| NT list read | sibling list | **không** gọi trên hub |

### Offline / GPS

| Concern | Decision |
|---------|----------|
| Offline | **OK sau auth** · static LOOKUP + local nav · **cấm** invent offline sync queue / fake 200 API |
| GPS | **n/a** (hub) |
| TZ / XCO / SHARE | `tz_na` · `xco_na` · `share_na` |

---

## Screen / zone map (Design SSOT)

| Zone / id | Control | SA note |
|-----------|---------|---------|
| `#sc-cuc-nghiem-thu` · `DES-MOB-CUC-NGHIEM-THU` | Screen | data-testid=`cuc-nghiem-thu` |
| `LAY-NT` · `PH-HUB` · `DES-MOB-CUC-NGHIEM-THU-HUB` | Layout | dual iOS≡Android |
| pageTitle | Text | LOOKUP acceptTitle |
| navBack | BackButton | → cuc-dbvn / twin base |
| tileAccept | HubTile/NavLink | → `cuc-nghiem-thu-danh-sach` |
| tileAcceptSub | Text | LOOKUP acceptListSub |
| tilePay | HubTile placeholder | no to · `data-placeholder=1` |
| tilePaySub | Text | LOOKUP acceptPaySub |
| tilePayPending | Text | LOOKUP placeholder |
| states | guest · `?focus=acceptPay\|pay` | Design AC |

**AC bind:** AC-HUB-01..08 · AC-OUT-01 (no invent API/to pay/ERP/mfeStdUrl).

---

## Tasks for Team Lead (ids)

| id | Scope | Notes |
|----|-------|-------|
| T-HUB-UI | Dual chrome LAY-NT · PH-HUB · LOOKUP · guest gate | Design zones only |
| T-IOS-CUC-NGHIEM-THU | iOS hub screen | `/agent-dev-ios` after TL |
| T-AND-CUC-NGHIEM-THU | Android hub screen | `/agent-dev-android` after TL |
| T-BE | N/A | hub api — · Step 4b N/A |
| T-HUB-QA | e2e dual | chỉ `/agent-qa*` · queued |

---

## Gaps / OUT

| Item | Status |
|------|--------|
| invent hub API | **OUT** |
| invent `to` pay / PhPay | **OUT** · placeholder intentional |
| ERP.* / mfeStdUrl | **OUT** |
| gộp list/detail vào hub | **OUT** |
| twin `hoat-dong-nghiem-thu` route invent | **OUT** · pending_confirm |
| Step 4b / migration / e2e / build @ SA | **OUT** |

## UNCLEAR

- none

## Handoff next

| Role | Do |
|------|----|
| TL | T-HUB-UI · T-IOS/AND-CUC-NGHIEM-THU · dual hub · cấm invent API/to pay |
| Dev | `/agent-dev-ios` + `/agent-dev-android` after TL · **cấm** Write ở SA |
| QA | After Dev · e2e queued — chỉ `/agent-qa*` |

## Confirm gate

`solution_confirm=approve` · `autoApprove=ON` · `task_45419e8c` · Design `design_confirm=approve` · analyHash match · versionGate=ok.
