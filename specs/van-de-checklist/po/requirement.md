# PO — Requirement — van-de-checklist

| | |
|--|--|
| Feature | `van-de-checklist` |
| Title | [Mobile] Mẫu kiểm tra theo loại tài sản |
| packKind | `sheet` |
| changeScope | `new_page` (native BY-URL owner `/van-de/checklist` · web `IncidentChecklistConfigPage` SSOT · **≠** overwrite create ticks trên `van-de-moi` / list `van-de`) |
| lane | `mobile` · iOS + Android · Mobile.Bff · **cấm** mfeStdUrl / ERP.* |
| Role | `po` · `/agent-po-mobile` |
| Status | **confirmed** |
| Prior | data_analy **confirmed** · hash skip · **cấm** re-scan demo |
| taskId | `task_f7f1aacb` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| writtenAt | `2026-11-20T09:30:00.000Z` |

## 1. Goal (1 action = 1 feature)

Admin mở sheet **Mẫu kiểm tra theo loại tài sản** từ `van-de` toolbar `btnChecklist` → tìm/chọn loại tài sản → tải tabs/lines → CRUD (thêm tab/hạng mục · hiện · sửa · lên/xuống · xóa Admin) → confirm Lưu/Hủy · reload GET.

**Không** gộp list `van-de` / form ticks `van-de-moi` / detail / trao-doi · **không** invent typed Kind A–G / Excel export.

## 2. Screens / zones

| Zone id | Label / role | controlHint | Notes |
|---------|--------------|-------------|-------|
| `INC-CFG` / `DES-MOB-INC-CFG` | Sheet owner | LargeTitle / layout | phone ≤430 · dual Design · owns chrome «Mẫu kiểm tra theo loại tài sản» |
| sheetTitle | Mẫu kiểm tra theo loại tài sản | SheetTitle / LargeTitle | `incident.cfg.title` |
| btnBack | (back) | BackButton | → `van-de` |
| assetLabel | Tìm loại tài sản | SectionLabel | `incident.cfg.asset` |
| assetSearch | Tìm loại tài sản | Text search | clear asset → query · fold VN · GET asset-types |
| assetPickRow | {asset.name} | ListRow press | tap → setAsset · load checklist |
| pickHint | Chọn loại tài sản. | Caption | khi chưa chọn |
| loading | Đang tải mẫu… | Caption / indicator | `incident.cfg.loading` |
| errorBanner | (server msg / Không lưu được.) | Banner | Pattern B · **cấm** fake 200 |
| tabs | {tab.name} | Segment / TabBar | chỉ khi tabs.length > 1 |
| emptyTabs | Chưa có tab. Thêm tab để bắt đầu. | Empty | |
| tabShow | Hiện | Checkbox | PATCH tab `showOnTemplate` · `#chk-tab-show` |
| tabName | {tab.name} | Text | |
| btnRenameTab | Sửa | RowAction | draft rename-tab |
| btnDeleteTab | Xóa | RowAction danger | Admin only · draft delete-tab |
| checklist | lines · `data-field=checklist` | EditRow | show · name · up/down · sửa · xóa |
| lineShow | Hiện | Checkbox | PATCH line `showOnTemplate` |
| lineName | {line.name} | Text | |
| btnUp / btnDown | Lên / Xuống | RowAction | swap sortOrder · disabled edges |
| btnRenameLine | Sửa | RowAction | draft rename-line |
| btnDeleteLine | Xóa | RowAction danger | Admin only |
| btnAddTab | Thêm tab | SecondaryButton | draft kind=tab |
| btnAddLine | Thêm hạng mục | PrimaryButton | cần tab · draft kind=line |
| `checklist-confirm` | Confirm draft | Confirm block | add/rename/delete |
| confirmTitle | Lưu hạng mục này? / Xóa hạng mục này? | SectionLabel | |
| confirmName | (input / RO name) | TextField / Text | required khi add/rename |
| btnSave | Lưu | PrimaryButton | commit · busy lock |
| btnCancel | Hủy | SecondaryButton | clear draft |

**filter / export / toolbar / shell tabs:** none (pack sheet · title + back · asset search ≠ filter bar · checklist template tabs ≠ shell).

**Entry (parent):** `van-de` toolbar `btnChecklist` («Mẫu kiểm tra» · `inc.list.checklist`) · back → `van-de` · replace iOS toast stub.

## 3. Action tree (owner)

```
van-de
└── van-de-checklist (sheet · BY-URL owner · this feature)
    ├── pick asset (search · fold VN · top match)
    ├── catalog tabs/lines (show · rename · reorder · add)
    ├── checklist-confirm (Lưu / Hủy · delete Admin)
    └── reload GET sau write
```

| feature | share | enqueue |
|---------|-------|---------|
| `van-de-checklist` | unique owner BY-URL | **this turn** |
| `van-de` | parent entry/back | **không** enqueue |
| `van-de-moi` | peer consumer GET checklist | **không** gộp admin UI |
| `van-de-detail` / `van-de-trao-doi` | siblings OUT | **không** |
| `web-rmms-incident` | peer cite SSOT | **không** overwrite |

## 4. UX copy (VN · Design SSOT)

| id | Copy |
|----|------|
| sheetTitle | Mẫu kiểm tra theo loại tài sản |
| assetLabel / assetSearch | Tìm loại tài sản |
| pickHint | Chọn loại tài sản. |
| loading | Đang tải mẫu… |
| emptyTabs | Chưa có tab. Thêm tab để bắt đầu. |
| tabShow / lineShow | Hiện |
| btnRenameTab / btnRenameLine | Sửa |
| btnDeleteTab / btnDeleteLine | Xóa |
| btnUp / btnDown | Lên / Xuống |
| btnAddTab | Thêm tab |
| btnAddLine | Thêm hạng mục |
| confirmTitle (save) | Lưu hạng mục này? |
| confirmTitle (delete) | Xóa hạng mục này? |
| btnSave | Lưu |
| btnCancel | Hủy |
| errorBanner fail | Không lưu được. |
| btnChecklist (parent) | Mẫu kiểm tra |

**Cấm** invent icon · watermark · Excel/export toolbar · ship mock tabs/lines.

## 5. Device AC (HARD)

| Factor | AC |
|--------|-----|
| GPS | n/a · config sheet · **không** geo |
| Camera | n/a |
| Offline | soft · write fail → banner «Không lưu được.» · **cấm** fake 200 / mock catalog |
| Map | none |
| Biometric | n/a |
| Push | n/a |
| JWT | Mọi BFF · delete = Admin / ADMIN-RMMS / platform id · non-admin hide delete · DELETE 403 → banner · **cấm** ERP.* |
| Dual | iOS + Android cùng flow · Design dual proto + reviewUrl trước Approve |

## 6. Bind / API (same Mobile.Bff · **cấm invent**)

| uiField | Source | Write |
|---------|--------|-------|
| assetSearch / assetPickRow | GET `integration/asset-types` | pick `assetTypeCode` · local fold VN |
| tabs / lines catalog | GET `incident/checklist?assetTypeCode=` | reload sau write |
| tabShow | PATCH `incident/checklist/tabs/{id}` | `showOnTemplate` |
| tab rename | PATCH `…/tabs/{id}` | `name` |
| btnDeleteTab | DELETE `…/tabs/{id}` | Admin only |
| btnAddTab | POST `incident/checklist/tabs` | `{ assetTypeCode, name }` |
| lineShow | PATCH `incident/checklist/lines/{id}` | `showOnTemplate` |
| line rename / sort | PATCH `…/lines/{id}` | `name` / `sortOrder` swap |
| btnDeleteLine | DELETE `…/lines/{id}` | Admin only |
| btnAddLine | POST `incident/checklist/lines` | `{ tabId, name }` |
| confirmName | local draft → write | `name` |
| delete gate | JWT profile packageCode / platform | hide / 403 banner |

**OUT path invent:** `api/v1/van-de*` · ERP.* · Domains/Master · Excel/export · typed Kind A–G · `van-de` list / `van-de-moi` ticks UI · mock catalog ship.

## 7. Acceptance criteria (DoD)

1. Entry `van-de` `btnChecklist` → slug owner `/van-de/checklist` · title chrome «Mẫu kiểm tra theo loại tài sản» · iOS toast stub replaced · peers không bị overwrite.
2. Asset search live GET asset-types · fold VN · pick → load checklist · empty pick + hint · **cấm** fake types.
3. Catalog đủ inventory: tabs (>1 segment) · show · rename · reorder · add tab/line · emptyTabs copy.
4. Confirm draft add/rename/delete · Lưu/Hủy · busy lock · reload GET sau write.
5. Admin delete gate · non-admin hide · DELETE 403 → banner · **cấm** fake 200.
6. Write fail / mất sóng → banner «Không lưu được.» · catalog null on GET fail.
7. filter/export/toolbar = none · **cấm** gộp `van-de` list / `van-de-moi` ticks / Excel / invent Kind A–G.
8. Dual iOS/Android · Design prototype + reviewUrl · QA Maestro queued.
9. GAP-MOB-VDC-DUAL-01 / DEL-01 → Design/Dev · **không** block PO DoR.

## 8. Out of scope

- Overwrite `van-de-moi` ticks · gộp `van-de` list / detail / trao-doi · peer `web-rmms-incident` overwrite
- Excel/export · typed Kind A–G · invent `van-de*` / ERP.* API
- Step 4b / MIG / e2e / start:std / yarn build ở role này
- Re-scan demo / crawl CTX (hash skip analy)

## 9. Open questions

| ID | Owner | Note |
|----|-------|------|
| GAP-MOB-VDC-DUAL-01 | Design | Dual iOS/Android proto + reviewUrl |
| GAP-MOB-VDC-DEL-01 | Dev | Admin delete gate mirror web packageCode |
| GAP-MOB-VDC-NAV-01 | Dev | Replace iOS toast stub · wire owner slug |
| GAP-MOB-VDC-WIRE-01 | Dev | ApiClient same BFF prefix |
| GAP-MOB-VDC-PICK-01 | Design/Dev | Search fold VN · top match |
| GAP-MOB-VDC-CAT-01 | Design/Dev | Tabs/lines edit inventory |

## 10. Handoff → Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` |
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios/index.html` · `prototype/android/index.html` |
| zones | INC-CFG · DES-MOB-INC-CFG · assetSearch · tabs · checklist · checklist-confirm |
| kit | DES-MOB-INC-CFG · Pattern B banner |
| demo | N/A · Design dual SSOT only |
| reviewUrl | Design next (dual) |
| autoApprove | ON |
| compact | `handoff/po-compact.md` |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T09:30:00.000Z` |
| priorHash | sha256:van-de-checklist-ch-20261120 |
| contentHash | sha256:van-de-checklist-po-requirement-20261120 |
| ctxHash | sha256:van-de-checklist-ctx-20261120 |
| demoHash | n/a |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
