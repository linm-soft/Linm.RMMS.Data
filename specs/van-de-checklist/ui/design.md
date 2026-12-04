# Design — van-de-checklist (mobile sheet)

> Status: **confirmed** · autoApprove=ON · `design_confirm=approve` · task `task_7a656242`  
> `/agent-design-mobile` · packKind=`sheet` · changeScope=`new_page` · **cấm** mfeStdUrl · **cấm** ERP.*  
> Hash skip analy · **cấm** re-scan demo (**GAP-DES-DEMO-RESCAN-01**)

| | |
|--|--|
| Feature | `van-de-checklist` |
| Title | [Mobile] Mẫu kiểm tra theo loại tài sản |
| Role | `design` |
| thisAction | Admin mẫu checklist theo loại TS · pick asset → tabs/lines CRUD → confirm → reload |
| parent | `van-de` toolbar `btnChecklist` · back → `van-de` |
| peer | `van-de-moi` (GET checklist consumer) · `web-rmms-incident` — **cấm** overwrite |
| kit_missing_confirm | **implement_kit** · `LinmLargeTitle`/`LinmTopBar` · search · list row · segment · edit row · checkbox · primary/secondary · confirm · banner dual |
| reviewUrlIos | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/prototype/ios/index.html` |
| reviewUrlAndroid | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/prototype/android/index.html` |
| peerStdUrl | — (**cấm** mfeStdUrl) |
| real_view_parity | `v1` · web `IncidentChecklistConfigPage` zone `INC-CFG` |
| formPattern | IncidentChecklistConfig admin · owns chrome «Mẫu kiểm tra theo loại tài sản» |
| analyHash | `sha256:van-de-checklist-ch-20261120` · rd `sha256:van-de-checklist-rd-20261120` |
| updatedAt | `2026-11-20T09:45:00.000Z` |
| taskId | `task_7a656242` |

## 0. Context & Demo

| ID | Path |
|----|------|
| CTX | `docs/context/features/van-de-checklist.md` |
| DEM | **N/A** · zone web `INC-CFG` · `data-field=checklist` · `checklist-confirm` (hash skip) |
| CH | `_data-analy/van-de-checklist-control-hint.md` |
| RD | `_data-analy/van-de-checklist-real-data.md` §A+§B PASS |
| PO | `po/requirement.md` |
| MAP | `ui/html-to-native-map.md` |
| UX | `ui/ux-analy.md` §1–§9 |

## 1. Pattern

| Surface | Full-screen push từ `van-de` · scroll sheet · **tabs: catalog only** (khi >1) · **filter: none** · **export: none** · **toolbar: none** |
| Frame | iOS 390×844 · Android 412×915 |
| Chrome | LargeTitle / TopAppBar «Mẫu kiểm tra theo loại tài sản» + back → `van-de` · **không** TabBar trên slug |
| Action this slug | Search asset-types → pick → GET checklist · add/rename/reorder/show · Admin delete · confirm Lưu/Hủy |
| Carry | assetTypeCode local · draft kind ∈ {tab,line,rename-tab,rename-line,delete-tab,delete-line} |

## 2. Screens / DES-MOB-*

| DES / id | Tên VN | CTA |
|----------|--------|-----|
| `DES-MOB-INC-CFG` `INC-CFG` `#incCfgPage` | Mẫu kiểm tra theo loại tài sản | pick ↔ catalog ↔ confirm |
| `#assetSearch` | Tìm loại tài sản | fold VN · top 8 |
| `#assetPickList` / `#assetPickRow` | {name} | tap → setAsset · load |
| `#pickHint` | Chọn loại tài sản. | khi chưa chọn |
| `#loading` | Đang tải mẫu… | GET busy |
| `#errorBanner` | Không lưu được. / server | Pattern B |
| `#tabs` | {tab.name} | Segment chỉ khi tabs.length > 1 |
| `#emptyTabs` | Chưa có tab. Thêm tab để bắt đầu. | empty |
| `#checklist` | lines · show · up/down · sửa · xóa | EditRow `data-field=checklist` |
| `#btnAddTab` / `#btnAddLine` | Thêm tab / Thêm hạng mục | Secondary / Primary |
| `#checklist-confirm` | Lưu / Xóa? | name + Lưu / Hủy |
| `#btnBack` | (back) | → `van-de` |

### IA lock

```
van-de btnChecklist → /van-de/checklist · INC-CFG (DES-MOB-INC-CFG)
  mount → assetSearch empty · pickHint
  search → GET integration/asset-types · fold VN · top 8
  pick row → setAsset · GET incident/checklist?assetTypeCode=
  tabs>1 → Segment · else hide tabs chrome
  empty tabs → emptyTabs + btnAddTab
  line/tab: show toggle · rename · up/down · Admin xóa → draft → checklist-confirm
  Thêm tab/line → draft → confirm name required → POST · reload
  Lưu fail / offline → errorBanner «Không lưu được.» · cấm fake 200 / mock catalog
  Quay lại → van-de
```

**Cấm** invent Excel/export · typed Kind A–G · gộp `van-de` list / `van-de-moi` ticks · mfeStdUrl · ERP.* · ship mock tabs/lines khi BFF OK.

## 3. Field inventory (controlHint cite)

| id | VN | Kit dual | Notes |
|----|----|----------|-------|
| sheetTitle | Mẫu kiểm tra theo loại tài sản | `LinmLargeTitle` / `LinmTopBar` | INC-CFG owns chrome |
| btnBack | (back) | BackButton | → `van-de` |
| assetLabel | Tìm loại tài sản | SectionLabel | |
| assetSearch | Tìm loại tài sản | Text search | clear → re-query · fold VN |
| assetPickRow | {asset.name} | ListRow press | → setAsset · load |
| pickHint | Chọn loại tài sản. | Caption | chưa chọn |
| loading | Đang tải mẫu… | indicator | |
| errorBanner | Không lưu được. | Banner | Pattern B |
| tabs | {tab.name} | Segment | chỉ >1 tab |
| emptyTabs | Chưa có tab… | Empty | |
| tabShow / lineShow | Hiện | Checkbox | PATCH showOnTemplate |
| tabName / lineName | {name} | Text | |
| btnRenameTab / Line | Sửa | RowAction | draft rename-* |
| btnDeleteTab / Line | Xóa | RowAction danger | Admin only · hide non-admin |
| btnUp / btnDown | Lên / Xuống | RowAction | swap sortOrder · disabled edges |
| btnAddTab | Thêm tab | SecondaryButton | draft kind=tab |
| btnAddLine | Thêm hạng mục | PrimaryButton | cần tab · draft kind=line |
| confirmTitle | Lưu…? / Xóa…? | SectionLabel | `checklist-confirm` |
| confirmName | (input / RO) | TextField / Text | required add/rename |
| btnSave / btnCancel | Lưu / Hủy | Primary / Secondary | commit · clear draft |
| export / typed CRUD | — | **OUT** | **cấm** invent |

## 4. States

| State | UI |
|-------|-----|
| idle-pick | pickHint · search · no catalog |
| searching | asset pick list |
| loading | loading caption |
| catalog | tabs? · checklist rows · add CTAs |
| empty-tabs | emptyTabs · btnAddTab |
| draft-confirm | checklist-confirm visible · busy lock on save |
| saving | btnSave busy · fields disabled |
| save-ok | clear draft · reload GET |
| save-fail / offline | errorBanner · **cấm** fake 200 |
| non-admin | hide delete · DELETE 403 → banner |
| ?empty=1 | emptyTabs after pick |
| ?fail=1 | errorBanner on save |
| ?admin=0 | hide Xóa |

## 5. Prototype (REQUIRED)

| | |
|--|--|
| Artifact | `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` |
| Form zones | `INC-CFG` · `#incCfgPage` · `DES-MOB-INC-CFG` · `#assetSearch` · `#tabs` · `#checklist` · `#checklist-confirm` |
| SSOT | control-hint · IncidentChecklistConfigPage · `design-prototype-review` mobile dual |
| **reviewUrlIos** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/prototype/ios/index.html` |
| **reviewUrlAndroid** | `file:///Users/mac/LINM-ORG/AI-QLBD/Linm.RMMS.Data/specs/van-de-checklist/ui/prototype/android/index.html` |
| Board | `ios/index.html` · `android/index.html` |
| Interactivity | search/pick · tabs · show/rename/reorder/delete · add · confirm · query `?empty=1` `?fail=1` `?admin=0` |

## 6. Kit & bind

| Web chrome | Kit dual | Bind |
|------------|----------|------|
| INC-CFG root | sheet page | LargeTitle + scroll |
| asset search/pick | search + list | GET `integration/asset-types` |
| tabs | Segment | local tabId · GET checklist |
| checklist rows | EditRow | show · name · up/down · sửa · xóa |
| checklist-confirm | confirm block | name → POST/PATCH/DELETE |
| error banner | Banner | failText · **cấm** fake ok |

**API:** `GET integration/asset-types` · `GET/POST/PATCH/DELETE incident/checklist` tabs·lines · DOMAIN Incident + Integration · **cấm** ERP.* · **cấm** invent `api/v1/van-de*`.

## 7. OUT / cấm

- Excel/export toolbar · filter chip bar · typed Kind A–G  
- mfeStdUrl · WebView HTML-as-app · ERP.* / Domains/Master  
- Mock catalog khi BFF OK · fake 200 · gộp `van-de` / `van-de-moi` ticks  
- re-scan demo HTML (**GAP-DES-DEMO-RESCAN-01**)

## 8. design_confirm

| | |
|--|--|
| autoApprove | ON |
| design_confirm | **approve** |
| real_view_parity | v1 |
| GAP-MOB-VDC-DUAL-01 | **closed** (dual proto + reviewUrl) |
| next | `/agent-sa-mobile` · then TL · Dev iOS+Android · QA queued e2e |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 2 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T09:45:00.000Z |
| versionGate | ok |
| contentHash | sha256:van-de-checklist-des-20261120 |
| taskId | `task_7a656242` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=2 -->
