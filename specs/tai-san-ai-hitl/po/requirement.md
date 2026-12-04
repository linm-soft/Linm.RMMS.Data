# PO — Requirement — tai-san-ai-hitl (mobile · HITL sheet)

| Field | Value |
|-------|-------|
| feature | `tai-san-ai-hitl` |
| title | [Mobile] Xác nhận nhận diện |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` |
| packKind | **`sheet`** (PO confirm · data-analy · BY-URL `/tai-san/ai/hitl/:id`) |
| formPattern | **HITL sheet** · GET Draft · RO class/route/km/score · pin local drag · POST confirm\|dismiss · busy gate · leave-guard dirty pin |
| stack | `native_dual` |
| thisAction | **Sheet HITL** `#sc-tai-san-ai-hitl` · zones `AA-10`…`AA-14` · load Draft · RO AA-11 · pin AA-12 · confirm/dismiss · toast → hub · **cấm** detect/upload/collect trên slug · **cấm** invent hitl controller · Excel · ERP.* · mfeStdUrl |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_f10b90a6` · `/agent-qldb-workflow-mobile` · roleOnly=`po` · `/agent-po-mobile` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain role khác |
| e2eQa | ON khi QA · `yarn e2e-qa-mobile` · sim 6.9" + emulator + Maestro · PNG `qa/screens` + `qa/store/tai-san-ai-hitl` · **cấm** `yarn e2e-qa` / `yarn start:std` / `mfeStdUrl` ở role PO |
| prior | data-analy **confirmed** · `specs/_data-analy/tai-san-ai-hitl-control-hint.md` · `tai-san-ai-hitl-bff-endpoints.md` · `tai-san-ai-hitl-action-tree.md` · `tai-san-ai-hitl-real-data.md` · handoff `data_analy-compact.md` · contentHash `sha256:tai-san-ai-hitl-control-hint-20261120` + `sha256:tai-san-ai-hitl-real-data-20261120` · **hash skip** — **cấm** re-scan demo HTML / crawl CTX (`GAP-PO-DEMO-RESCAN-01`) · SSOT = `_data-analy/tai-san-ai-hitl-*` (**không** `specs/tai-san-ai-hitl/_data-analy/`) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-20T07:25:00.000Z` |
| taskId | `task_f10b90a6` |

**Cấm:** invent `api/v1/tai-san-ai-hitl` / `api/v1/asset-ai` · Finance `api/v1/assets` create ngoài confirm · ERP.* · Domains/Master · `mfeStdUrl` · Excel/export · gộp detect/upload/cam-patrol/collect · fake Draft / fake 200 · auto-confirm không CTA · system alert · ship demo rows khi BFF OK · typed CRUD Kind A–G · re-scan demo (`GAP-PO-DEMO-RESCAN-01`) · overwrite peer `tai-san-ai` / `asset-ai` / `web-rmms-asset-ai`.

## 1. Goal

Màn **Xác nhận nhận diện** native dual (iOS SwiftUI + Android Compose): sheet HITL — GET Draft theo `:id` · RO class/route/km/score · map pin kéo local · CTA **Xác nhận vào sổ** hoặc **Bỏ qua nhận diện sai** → toast → replace hub `tai-san`. Persona: tuần đường · hiện trường. App **chỉ** `{BffBase}/mobile-bff/api/v1/…`. **Cấm** ERP.* · invent controller · WebView HTML · `mfeStdUrl`.

**1 action = 1 feature.** Slug `tai-san-ai-hitl` = `#sc-tai-san-ai-hitl` sheet HITL only. Load RO / pin drag / confirm / dismiss / leave = **cùng slug** — **không** enqueue (`GAP-MOB-ACT-07`). Detect/upload = **parent** `tai-san-ai` — **không** gộp (`GAP-MOB-ACT-02`). Success/cancel back = **reuse** hub `tai-san` — **không** start (`GAP-MOB-ACT-06`). Web `AssetAiHitlPage` = cite chrome/API only · **không** overwrite.

Entry: parent `tai-san-ai` sau detect → push `#sc-tai-san-ai-hitl` + `:id`. Route web SSOT `/tai-san/ai/hitl/:id` · alias `/asset/ai/hitl/:id`.

## 2. changeScope `new_page`

Pack **sheet mới** theo data-analy (`changeScope=new_page` · BY-URL `/tai-san/ai/hitl/:id` · web `AssetAiHitlPage`). Native greenfield khớp SSOT. Demo HTML pack = **N/A** (STATUS) — Design tạo dual prototype từ zones `AA-10`…`AA-14` + LOOKUP peer · **không** re-scan demo crawl (`GAP-PO-DEMO-RESCAN-01`).

**Delta vs parent `tai-san-ai` (cite · không overwrite):** slug HITL riêng · GET Draft + confirm/dismiss · **không** camera/GPS gate/route search · pin local Note · SCORE SHOW RO không gate CTA.

## 3. DoD (đo được)

1. Dual native push `#sc-tai-san-ai-hitl`: TopBar title **Xác nhận nhận diện** · back `AA-10` leave-guard dirty → hub `tai-san` · zones `AA-10`…`AA-14` · guest/loading/missing/toast/leave · Frame proto iOS 390×844 · Android 412×915 · copy VN LOOKUP parity · **cấm** lệch field bind (`GAP-MOB-ALIGN-01`).
2. Guest: EmptyChrome «Đăng nhập…» + CTA **Đăng nhập** → login · **không** GET Draft.
3. Appear signed-in + `:id`: GET `ai-vision/asset-candidates/{id}` · loading indicator · missing → Empty + retry · fail → toast · **cấm** fake Draft (`GAP-MOB-TSAIH-LOAD-01`).
4. RO `AA-11`: Loại đề xuất / Tuyến / Km(SectionId) / Độ tin cậy(Score)% — ListRow RO · bind GET · typography label **13** · value **≥16** (`GAP-MOB-TSAIH-FLD-01`).
5. Score SHOW RO · **không** disable CTA theo threshold — Design chốt chrome pill/row (`GAP-MOB-TSAIH-SCORE-01`).
6. Pin `AA-12`: map clip + draggable pin seed Lat/Lng · drag → dirty · Note `pinLocal=lat,lng` trên confirm/dismiss body · **cấm** invent map write API · **cấm** device GPS gate P1 (`GAP-MOB-TSAIH-PIN-01`).
7. Confirm `AA-13` Primary: POST `…/confirm` · body `AssetTypeCode`=AssetClass · Note pinLocal optional · busy disable **cả** AA-13+AA-14 · 200 → toast «Đã xác nhận vào sổ» · replace hub · fail → toast · giữ sheet · **cấm** fake ok (`GAP-MOB-TSAIH-CFM-01`). AssetClass empty → block confirm + toast.
8. Dismiss `AA-14` Danger: POST `…/dismiss` · Note optional · busy same · 200 → toast «Đã bỏ qua ứng viên» · replace hub · fail → toast · giữ sheet (`GAP-MOB-TSAIH-DIS-01`).
9. Leave: dirty pin + Back → in-app Modal «Huỷ thay đổi?» · **cấm** system alert · confirm leave → hub.
10. Detect/upload/collect/adjust/Excel **OUT** slug — parent/sibling (`GAP-MOB-ACT-02` / `GAP-MOB-TSAIH-TOOL-01`).
11. Kit reuse: `LinmTopBar` · `LinmListRow` · map kit + pin · `LinmPrimaryButton` · danger secondary · `LinmToast` · in-app Modal · EmptyChrome. Thiếu kit → `kit_missing_confirm` — **cấm** `kit_skip` (`GAP-MOB-ACT-05`). Map kit dual = Design chốt.
12. App chỉ `{BffPrefix}` · Bearer Keychain / Encrypted · **cấm** biết RMMS `:5101`.
13. Dev (role sau): iOS `xcodegen` + `xcodebuild` dest **iPhone 17 Pro** PASS · Android `assembleDebug` PASS · Mobile.Bff `dotnet build` PASS — **cấm** `yarn start:std`.
14. QA (role sau): Maestro slug `tai-san-ai-hitl` · login → parent detect → HITL load → pin · confirm|dismiss · store PNG `qa/store/tai-san-ai-hitl` · **cấm** `yarn e2e-qa` web.
15. BE align: **không** endpoint mới — reuse AiVision GetById + Confirm + Dismiss. Step 4b **N/A** · **cấm** PO migration. **Cấm** invent controller · Excel.
16. CTX `docs/context/features/tai-san-ai-hitl.md` created from peer (`GAP-MOB-TSAIH-CTX-01` closed).

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/tai-san-ai-hitl.md` | sheet HITL · peer cite `tai-san-ai.md` · `web-rmms-asset-ai.md` · `asset-ai.md` (**không** overwrite) |
| CTX-02 | `docs/context/features/tai-san-ai.md` | parent detect entry |
| CTX-03 | `docs/context/features/tai-san.md` | hub after ok / leave |
| DEM | **N/A** (STATUS) · web zones `AA-10`…`AA-14` SSOT `AssetAiHitlPage.tsx` | Design tạo dual pack proto |
| DEM-pack | `specs/tai-san-ai-hitl/ui/prototype/{ios,android}/index.html` | Design next · `#sc-tai-san-ai-hitl` |
| DI-01 | — | **no Excel** |
| DA-01 | `specs/_data-analy/tai-san-ai-hitl-control-hint.md` | controlHint · hash skip |
| DA-02 | `specs/_data-analy/tai-san-ai-hitl-bff-endpoints.md` | BFF GetById + confirm + dismiss |
| DA-03 | `specs/_data-analy/tai-san-ai-hitl-action-tree.md` | HITL sheet · parent detect |
| DA-04 | `specs/_data-analy/tai-san-ai-hitl-real-data.md` | §A+§B bind · map pin local · lifecycle |
| HC-01 | `specs/tai-san-ai-hitl/handoff/data_analy-compact.md` | prior compact |
| WEB | `MFE-Source/Linm.Web.RMMS.Mobile/src/pages/WebRmmsAssetAi/AssetAiHitlPage.tsx` | web SSOT zones |
| BY-URL | `specs/_web-mobile-to-native/BY-URL.md` · `/tai-san/ai/hitl/:id` | SSOT URL |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | AiVision proxy |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` | DOMAIN-MAP AiVision · **cấm ERP.*** |
| KIT | `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` | TopBar / ListRow / Primary / Toast / Modal |

**Cấm** cite `mfeStdUrl`. **Cấm** re-scan demo — inventory từ DA-* + compact (hash skip).

## 5. controlHint (PO chốt — Design map kit · SA map API)

Nguồn DA-01 + real-data §A+§B (**cấm** re-scan HTML). UNCLEAR = **none**.

| Field / zone | VN | controlHint | Required | Kit | Notes |
|--------------|----|-------------|----------|-----|-------|
| pageTitle | Xác nhận nhận diện | Text | * | `LinmTopBar` | LOOKUP `title.hitl` |
| navBack `AA-10` | Quay lại | BackButton | * | `LinmTopBar` | leave-guard dirty → hub `tai-san` |
| loading | Đang tải… | Loading | | indicator | GET by id |
| guest | Đăng nhập… | EmptyChrome | * | empty | → login · **không** GET |
| missing | Không tải bản nháp… | Empty + retry | | empty | reload GET |
| class `AA-11` | Loại đề xuất | ListRow RO | * | `LinmListRow` | GET AssetClass → confirm AssetTypeCode |
| route `AA-11` | Tuyến | ListRow RO | | `LinmListRow` | RouteLabel \| RouteId |
| km `AA-11` | Km | ListRow RO | | `LinmListRow` | SectionId |
| score `AA-11` | Độ tin cậy | ListRow/pill RO | | list/pill | SHOW % · **không** gate · Design chrome |
| pinMap `AA-12` | Ghim vị trí vật thể | Map + pin | | map kit | drag local · dirty |
| pinHint | lat · lng · hint | Caption | | caption | size **13** |
| btnConfirm `AA-13` | Xác nhận vào sổ | PrimaryButton | * | `LinmPrimaryButton` | POST confirm · disable `busy` |
| btnDismiss `AA-14` | Bỏ qua nhận diện sai | DangerButton | * | danger secondary | POST dismiss · disable `busy` |
| toastOkConfirm | Đã xác nhận vào sổ | Toast | * | `LinmToast` | → hub replace |
| toastOkDismiss | Đã bỏ qua ứng viên | Toast | * | `LinmToast` | → hub replace |
| toastErr | (lỗi) | Toast | * | `LinmToast` | **cấm** fake ok |
| leaveModal | Huỷ thay đổi? | Modal | | in-app | dirty pin · **cấm** system alert |
| imageUrl | (ảnh) | Image optional | | image | Design optional RO |

**tabs:** none · **filter:** none · **toolbar/export:** none (`GAP-MOB-TSAIH-TOOL-01`).

## 6. BFF (PO chốt path — **cấm** invent)

App `ApiClient.base` = `{BffBase}/mobile-bff/api/v1`. Path **không** lặp prefix. Khớp DA-02 + real-data §B.

| Action / zone | Method | Path | In slug? |
|---------------|--------|------|----------|
| Load Draft | GET | `ai-vision/asset-candidates/{id}` | **yes** — appear |
| Confirm | POST | `ai-vision/asset-candidates/{id}/confirm` | **yes** — `AA-13` · AssetTypeCode · Note? |
| Dismiss | POST | `ai-vision/asset-candidates/{id}/dismiss` | **yes** — `AA-14` · Note? |
| Detect | POST | `ai-vision/detect-assets` | **OUT** — parent |
| Uploads | POST/PUT | `ai-vision/uploads/*` | **OUT** — parent |
| road-assets | POST | (thu-thap) | **OUT** — sibling |
| invent hitl | — | — | **cấm** |

## 7. Screens + action-tree (1 action = 1 feature)

| Screen | Zone ids | Primary action | Enqueue? |
|--------|----------|----------------|----------|
| HITL sheet `#sc-tai-san-ai-hitl` | AA-10…AA-14 | Xác nhận TS AI (confirm \| dismiss) | **this feature** |
| Parent detect `#sc-tai-san-ai` | AA-01…09 | Camera AI detect | **không** — parent done |
| Hub `tai-san` | — | Back / after ok | **reuse** · **không** start |

Same-slug (không enqueue): GET Draft · RO · pin drag · confirm · dismiss · toast · leave modal · Back.

## 8. Device AC (native dual)

| AC | iOS | Android | Notes |
|----|-----|---------|-------|
| AC-NAV | push hitl + `:id` · back leave-guard | same | → hub `tai-san` |
| AC-LOAD | GET Draft · guest Empty · missing retry | same | **cấm** fake |
| AC-RO | AA-11 bind class/route/km/score | same | SCORE SHOW no gate |
| AC-PIN | map drag dirty · Note pinLocal | same | **cấm** invent map API |
| AC-CFM | POST confirm · busy · toast · hub | same | AssetClass empty block |
| AC-DIS | POST dismiss · busy · toast · hub | same | |
| AC-LEAVE | Modal dirty pin | same | **cấm** system alert |
| AC-OUT | no detect/upload/Excel/ERP | same | |
| AC-KIT | TopBar/ListRow/Primary/Toast/Modal | same | map kit = Design |
| AC-E2E | Maestro slug (QA) | Maestro | **cấm** e2e ở PO |

## 9. Gaps → Design / SA / Dev

| ID | Owner next | Note |
|----|------------|------|
| GAP-MOB-TSAIH-SCR-01 | Design | dual proto + reviewUrl |
| GAP-MOB-TSAIH-SCORE-01 | Design | chrome pill/row SHOW |
| GAP-MOB-TSAIH-PIN-01 | Design + Dev | map kit dual · local Note |
| GAP-MOB-TSAIH-NAV/LOAD/FLD/CFM/DIS | Dev | bind §B |
| GAP-MOB-TSAIH-TOOL-01 | — | N/A closed |
| GAP-MOB-TSAIH-CTX-01 | PO | **closed** — CTX created |
| Step 4b / ERP.* | — | **N/A** · **cấm** |

## 10. Handoff → Design

| Field | Value |
|-------|-------|
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios/index.html` · `prototype/android/index.html` |
| zones | AA-10…AA-14 · `#sc-tai-san-ai-hitl` |
| open | SCORE SHOW chrome · map kit dual · reviewUrl |
| compact | `handoff/po-compact.md` |
| **cấm** | start SA/Dev/QA trong task PO · e2e · start:std · re-scan demo |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | `2026-11-20T07:25:00.000Z` |
| versionGate | rechecked |
| contentHash | sha256:tai-san-ai-hitl-po-requirement-20261120 |
| taskId | `task_f10b90a6` |
| priorHash | sha256:tai-san-ai-hitl-control-hint-20261120 · sha256:tai-san-ai-hitl-real-data-20261120 |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 versionGate=rechecked -->
