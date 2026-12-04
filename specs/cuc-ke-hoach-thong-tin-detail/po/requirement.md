# PO — Requirement — cuc-ke-hoach-thong-tin-detail (mobile · sheet RO)

| Field | Value |
|-------|-------|
| feature | `cuc-ke-hoach-thong-tin-detail` |
| title | [Mobile] Chi tiết kế hoạch |
| this role | `po` · `/agent-po-mobile` |
| changeScope | `new_page` (native) · web `PlanInfoDetailPage` live |
| packKind | **`sheet`** |
| formPattern | **N/A** (sheet detail read-only · không submit) |
| stack | `native_dual` |
| thisAction | **Sheet RO work-order detail** `#sc-cuc-ke-hoach-thong-tin-detail` · GET by id · fields + empty/retry · **cấm** write / progress / gộp list |
| status | `confirmed` (autoApprove=ON) |
| requestSource | run packet `task_3434c512` · `/agent-qldb-workflow-mobile` · roleOnly=`po` |
| autoApprove | **ON** — Design/SA tự confirm **khi tới lượt** · turn này **không** chain role khác |
| e2eQa | ON queued → `/agent-qa*` · `yarn e2e-qa-mobile` · **cấm** e2e / `start:std` ở role PO |
| prior | data-analy **confirmed** · contentHash `sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034` · hash skip · **cấm** re-scan demo (**GAP-PO-DEMO-RESCAN-01**) |
| `devSlash` | `/agent-dev-ios` + `/agent-dev-android` |
| updatedAt | `2026-11-18T20:15:00.000Z` |
| taskId | `task_3434c512` |
| skillVersion | `2026.11.15.2` |

**Cấm:** invent API ngoài `GET maintenance/work-orders/{id}` · ERP.* · `mfeStdUrl` · `yarn start:std` · ship `demoItems` SSOT · FAB / edit / export / progress slider · POST/PUT/DELETE / PATCH progress trên slug · gộp list body · AC Lưu/submit · watermark · native `UIAlert`/`AlertDialog` · AC tap-cycle tín hiệu / device label «iPhone» · start twin `pending_confirm` (`GAP-MOB-ACT-06`) · re-scan DemoRoot (`GAP-PO-DEMO-RESCAN-01`).

## 1. Goal

Màn **Chi tiết kế hoạch** native dual: sheet read-only 1 work-order theo `:id` từ BFF → BE Maintenance. Entry list `cuc-ke-hoach-thong-tin` row → `planInfoDetailPath`. Guest → login `PLAN_INFO_LOGIN`. Signed-in + id đủ → GET `{id}` · hiện fields RO · empty/retry khi miss/error. Back → list `planInfoListBase`.

**1 action = 1 feature.** Slug owner = sheet RO detail only. Twin `hoat-dong-ke-hoach-thong-tin-detail` = share page · pending_confirm.

## 2. changeScope `new_page`

Native **chưa** ship `#sc-cuc-ke-hoach-thong-tin-detail`. SSOT visual/web = `PlanInfoDetailPage.tsx` `data-testid=cuc-ke-hoach-thong-tin-detail` zone `PH-10` · LOOKUP `PLAN_INFO_LOOKUP_STATIC`. Design gen dual prototype iOS/Android parity copy. **Không** bảng Current vs New (`edit_page`).

## 3. DoD (đo được)

1. Dual native cùng `#sc-cuc-ke-hoach-thong-tin-detail` · `data-testid=cuc-ke-hoach-thong-tin-detail` · zone `PH-10` · copy VN từ LOOKUP.
2. Guest: **không** GET · navigate login `PLAN_INFO_LOGIN`.
3. Missing / empty `:id`: failed · empty `detailMiss` + retry · **không** GET.
4. Signed-in appear (id đủ): GET `maintenance/work-orders/{id}` qua Mobile.Bff · **cấm** mock/`demoItems` fallback.
5. Fields RO: code · title · routeName · workType · status · dueAt (ICT ymd) · progressPercent `{n}%` · teamName · assigneeName · note (`note || description`) · empty → `—`.
6. GET null / 404: empty `detailMiss` + retry. 4xx/5xx/catch/offline: toast/error `loadError` + retry · **cấm** native alert · **cấm** hardcode detail.
7. Back → pop list `planInfoListBase` (product hoặc twin theo entry). Leave dirty **N/A**.
8. Typography: label **13** · value **≥16**. Tabs: **none**.
9. Kit: `LinmTopBar` · `LinmDetailField` · EmptyChrome · Toast · Back — **cấm** invent FAB / edit / export / progress control.
10. App chỉ `{BffBase}/mobile-bff/api/v1/…` · token Keychain/Encrypted · **cấm** ERP.*.
11. Dev (role sau): iOS + Android build PASS · BFF proxy path giữ `maintenance/work-orders/{id}`.
12. QA (role sau): Maestro slug này only · e2e-qa-mobile · **cấm** `yarn e2e-qa` web / `start:std`.
13. Grid Kind B / Report AC Lin* / form write = **N/A** — sheet RO SSOT.

## 4. CTX / DEM / DI inventory

| ID | Path | Loại |
|----|------|------|
| CTX-01 | `docs/context/features/cuc-ke-hoach-thong-tin-detail.md` | feature CTX |
| DEM-01 | **N/A** (STATUS demo N/A) · web SSOT `PlanInfoDetailPage.tsx` | hash skip · **cấm** crawl DemoRoot |
| DEM-02 | Design sẽ ghi `specs/cuc-ke-hoach-thong-tin-detail/ui/prototype/ios|android/index.html` `#sc-cuc-ke-hoach-thong-tin-detail` | dual |
| DI-01 | — | no Excel |
| DA-01 | `specs/_data-analy/cuc-ke-hoach-thong-tin-detail-control-hint.md` | controlHint |
| DA-02 | `specs/_data-analy/cuc-ke-hoach-thong-tin-detail-real-data.md` | real-data §A+§B PASS |
| DA-03 | `specs/_data-analy/cuc-ke-hoach-thong-tin-detail-bff-endpoints.md` | BFF |
| DA-04 | `specs/_data-analy/cuc-ke-hoach-thong-tin-detail-action-tree.md` | tree + share |
| HC-01 | `specs/cuc-ke-hoach-thong-tin-detail/handoff/data_analy-compact.md` | prior compact |
| IOS | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.iOS` | native |
| AND | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Android` | native |
| BFF | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Mobile.Bff` | proxy |
| BE | `/Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.WebService` · `WorkOrdersController` · DOMAIN Maintenance | **cấm ERP.*** |

## 5. controlHint (PO chốt)

Nguồn DA-01 · real-data §B. UNCLEAR = **none**.

| Field / zone | VN | controlHint | Size | Kit | Notes |
|--------------|----|-------------|------|-----|-------|
| pageTitle | Chi tiết kế hoạch | Text | ≥16 | `LinmTopBar` | LOOKUP `planInfo.detailTitle` |
| navBack | (chrome) | BackButton | 16 | shell / TopBar | → `planInfoListBase` |
| loading | Đang tải… | Progress / HintText | ≥16 | chrome | LOOKUP `planInfo.loading` |
| emptyMiss | Không tìm thấy kế hoạch. | EmptyChrome | ≥16 | empty | LOOKUP `detailMiss` · `data-field=emptyState` |
| btnRetry | Thử lại | Button | 16 | secondary | `data-field=errorRetry` · re-GET |
| errorToast | Không tải được… | Toast | — | toast | LOOKUP `loadError` |
| field.code | Mã | Text (RO) | 13 / ≥16 | `LinmDetailField` | DTO `code` · empty → `—` |
| field.title | Tiêu đề | Text (RO) | 13 / ≥16 | `LinmDetailField` | `title` trim |
| field.route | Tuyến | Text (RO) | 13 / ≥16 | `LinmDetailField` | `routeName` |
| field.workType | Loại việc | Text (RO) | 13 / ≥16 | `LinmDetailField` | LOOKUP `workType.*` |
| field.status | Trạng thái | Text (RO) | 13 / ≥16 | `LinmDetailField` | LOOKUP `status.*` · `canceled`→cancelled |
| field.dueAt | Hạn | DateText (RO) | 13 / ≥16 | `LinmDetailField` | ICT ymd |
| field.progress | Tiến độ | Text (RO) | 13 / ≥16 | `LinmDetailField` | `{n}%` · **cấm** PATCH |
| field.team | Đơn vị | Text (RO) | 13 / ≥16 | `LinmDetailField` | `teamName` |
| field.assignee | Người nhận | Text (RO) | 13 / ≥16 | `LinmDetailField` | `assigneeName` |
| field.note | Ghi chú | Text (RO) | 13 / ≥16 | `LinmDetailField` | `note \|\| description` |

## 6. BFF / API (PO chốt path — **cấm** invent)

| Action | Method | Path | In slug? |
|--------|--------|------|----------|
| Detail | GET | `maintenance/work-orders/{id}` | **yes** |
| List | GET | `maintenance/work-orders` | **no** — parent list |
| Create/Update/Delete / PATCH progress | — | — | **no** — **cấm** trên detail |

## 7. Open questions — PO chốt

| ID | Question | Decision |
|----|----------|----------|
| packKind | sheet vs form | **Confirm `sheet` RO.** formPattern **N/A**. |
| progressPercent | PATCH? | **Display-only** · mutation → `cong-viec*` / other. |
| Twin detail | enqueue | **pending_confirm** · **không** start (`GAP-MOB-ACT-06`). |
| Filter / export / FAB | invent? | **Cấm** — web không có. |
| GAP-PO-STORE-01 | signup / xóa TK | **N/A**. |
| Demo | STATUS N/A | Hash skip · cite web SSOT + control-hint · **cấm** re-scan. |

UNCLEAR = **none**.

## 8. Screens (REQUIRED)

| Surface | Demo / zone | Pattern | FormMode | Actions **this** `{feature}` | `devSlash` |
|---------|-------------|---------|----------|------------------------------|------------|
| Sheet Chi tiết kế hoạch | `#sc-cuc-ke-hoach-thong-tin-detail` · `PH-10` · `data-testid=cuc-ke-hoach-thong-tin-detail` | **Sheet RO** (fields · empty · retry) | none | Auth gate · GET by id · RO fields · empty/error/retry · back list | `/agent-dev-ios` + `/agent-dev-android` |

**Tabs:** none. **Entry:** list `cuc-ke-hoach-thong-tin` row → detail. **Twin:** `/hoat-dong/ke-hoach/thong-tin/:id` share · pending_confirm.

### Action-tree (1 action = 1 feature)

```
cuc-ke-hoach-thong-tin
└── cuc-ke-hoach-thong-tin-detail     ← owner · this pack
    ├── (auth / GET / fields / retry / back)  ← chrome · cấm enqueue
    └── hoat-dong-ke-hoach-thong-tin-detail   ← twin · pending_confirm
```

## 9. Device AC (REQUIRED)

| AC | Criterion |
|----|-----------|
| Auth | Guest → login · no GET |
| Offline / error | loadError + retry · no mock SSOT |
| Empty id / 404 | detailMiss + retry |
| Dual parity | iOS + Android cùng zones / copy / RO |
| Typography | label 13 · value ≥16 |
| No write | cấm edit FAB / progress PATCH / submit |
| Token storage | Keychain / EncryptedSharedPreferences |
| Leave dirty | N/A (RO) |

## 10. Handoff → Design

| Field | Value |
|-------|-------|
| phase_from / phase_to | `po` **confirmed** → `design` |
| Pattern | Sheet RO · `LinmDetailField` · EmptyChrome · no FAB/export |
| controlHint | §5 · DA-01 |
| zones | `#sc-cuc-ke-hoach-thong-tin-detail` · PH-10 |
| dual | prototype ios + android |
| reviewUrl | Design board (autoApprove ON khi tới lượt) |
| cấm | invent filter / Kind B grid / write controls |

## 11. Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.15.2 |
| schemaVersion | 2 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-18T20:15:00.000Z |
| contentHash | sha256:667ed182b82205c5d7aba912c95d1b0188079c5d747114ea6805bc38d51b5034 |
| webCommit | 18074c5bc11fa6749e9cb520a13c6dc37d0b850d |
| priorAnalyTask | `task_48c1ae69` |
| thisTask | `task_3434c512` |
