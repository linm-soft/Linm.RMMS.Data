# PO — Requirement — cuc-nghiem-thu-danh-sach

| | |
|--|--|
| feature | `cuc-nghiem-thu-danh-sach` |
| title | Nghiệm thu (Cục · danh sách RO) |
| role | `po` · `/agent-po-mobile` |
| packKind | **list** |
| changeScope | `new_page` (native dual) · web `AcceptListPage` live |
| lane | mobile · **cấm** mfeStdUrl / ERP.* |
| demo | **N/A** · hash skip · **cấm** re-scan DemoRoot |
| taskId | `task_55b3d3ce` |
| prior | data_analy `confirmed` · contentHash `sha256:5a79ecf10d966ec2…` |
| autoApprove | ON |
| e2eQa | ON — queued `/agent-qa*` · **cấm** e2e ở PO |
| status | **done** |
| writtenAt | `2026-11-19T03:45:25.000Z` |

## 1. Goal / DoD

Native **iOS + Android** ship màn list RO nghiệm thu Cục parity web `AcceptListPage` / route `/cuc/nghiem-thu/danh-sach`:

1. Auth gate → hub `cuc-nghiem-thu` → list `#sc-cuc-nghiem-thu-danh-sach` (`data-testid=cuc-nghiem-thu-danh-sach`).
2. Search (PH-02) + `GET patrol/nghiem-thu?search&page&pageSize=20` → cards (code · route · status · resultCode · KM).
3. Empty / error + retry (PH-04) · pager prev/next size **20** (PH-05).
4. Row tap → navigate detail sibling (AC nav only — **không** implement detail body trên slug này).
5. Back → hub. **Không** FAB Tạo · Kind B filter · export · typed CRUD · `demoItems` · invent path.

**DoD PASS khi:** Device AC dưới đây PASS trên cả iOS sim 6.9" + Android emulator · Design dual prototype zones PH-01..05 · SA reuse live BFF catch-all · **không** Step 4b ở PO.

## 2. changeScope HARD

| | |
|--|--|
| IN | new_page list RO · dual native · same BFF `mobile-bff/api/v1/patrol/nghiem-thu` |
| OUT | invent API ≠ `GET /patrol/nghiem-thu` · ERP.* · mfeStdUrl · watermark · typed CRUD · POST/PUT/DELETE · FAB Tạo · Kind B filter/export · bind GET `{id}` trên list · gộp field create `nghiem-thu` · ship từ `demoItems` |
| Sibling | `cuc-nghiem-thu-danh-sach-detail` · twin `hoat-dong-nghiem-thu-danh-sach` → **pending_confirm** · **cấm** auto-start (GAP-MOB-ACT-06) |

## 3. Screens / zones

| Id | Surface | Control | Copy / bind |
|----|---------|---------|-------------|
| `#sc-cuc-nghiem-thu-danh-sach` / PH-01 | root list | section | web SSOT zones |
| pageTitle | TopBar | Text ≥16 | LOOKUP `accept.title` = **Nghiệm thu** |
| navBack | chrome | BackButton | → hub `cuc-nghiem-thu` |
| PH-02 search | toolbar | SearchText + submit | PH `Tìm mã / tuyến / kết quả` · trim · reset page=1 · **không** LinErpListFilterBar Kind B |
| PH-03 list | body | List cards | GET items |
| row.code | card | Text ≥16 | `code` |
| row.route | card title | Text ≥16 | `route \|\| code \|\| —` |
| row.status | chip | Chip 13 | `status` · ẩn nếu empty |
| row.result | chip | Chip 13 | `resultCode` · ẩn nếu empty |
| row.km | meta | Text 13 | `KM: {chainage…}` · ẩn nếu thiếu |
| PH-04 empty | empty | EmptyChrome ≥16 | `Không có hồ sơ nghiệm thu phù hợp.` + retry |
| PH-04 error | error | Text + Toast | `Không tải được danh sách nghiệm thu.` + retry · **cấm** fake NT-* |
| btnRetry | | Button 16 | re-GET |
| loading | | Progress | `Đang tải…` |
| PH-05 pager | footer | Pagination 13 | `Trang {page}/{total}` · pageSize **20** |

**tabs:** none · 1 surface. **reviewUrl:** Design next · peerStdUrl= — (native).

## 4. Action tree (1 action = 1 feature)

```
cuc-nghiem-thu
└── cuc-nghiem-thu-danh-sach                 ← THIS · list RO owner
    ├── (search / GET / pager / empty/retry) ← same-slug · không enqueue
    ├── cuc-nghiem-thu-danh-sach-detail      ← row tap · pending_confirm
    └── hoat-dong-nghiem-thu-danh-sach       ← twin · pending_confirm
```

| feature | action | enqueue |
|---------|--------|---------|
| `cuc-nghiem-thu-danh-sach` | Hub acceptList → list | **this** |
| `cuc-nghiem-thu-danh-sach-detail` | Row → `/:id` | pending_confirm |
| `hoat-dong-nghiem-thu-danh-sach` | Twin list share page | pending_confirm |

**Cấm enqueue:** FAB Tạo · CRUD submit · Kind B · field create · auto-start sibling.

## 5. Inventory + controlHint (copy analy)

Cite: `specs/_data-analy/cuc-nghiem-thu-danh-sach-control-hint.md` · compact inventory slim.

| id | label | controlHint | notes |
|----|-------|-------------|-------|
| pageTitle | Nghiệm thu | Text | LOOKUP accept.title |
| navBack | (hub) | BackButton | → cuc-nghiem-thu |
| search | Tìm mã / tuyến / kết quả | SearchText | PH-02 · GET search |
| list | danh sách NT | List | GET patrol/nghiem-thu |
| row.code / route / status / result / km | … | Text/Chip | DTO · ẩn empty |
| empty/error/retry | … | EmptyChrome/Text/Button | PH-04 |
| pager | Trang {page}/{total} | Pagination | PH-05 · size 20 |

## 6. Real-data §A + §B (copy analy)

Cite: `specs/_data-analy/cuc-nghiem-thu-danh-sach-real-data.md`

**§A:** sourceKind=`api` · `NghiemThuController` / URL-MAP · empty=EmptyChrome · error=Toast · **cấm** demo-json / WO / ERP / invent path.

**§B bind (P1):**

| uiField | GET | controlHint |
|---------|-----|-------------|
| items | `GET patrol/nghiem-thu` | List |
| row.code / route / status / resultCode | DTO fields | Text / Chip |
| row.km | kmFrom/kmTo + route | Text |
| search | `?search=` | SearchText |
| pager | `?page=&pageSize=20` | Pagination |
| rowTap | nav detail + id | ListRow |
| navBack | nav hub | BackButton |

init-data / files / GET `{id}` / map = **OUT** list P1.

## 7. Device AC (iOS · Android)

| ID | Given | When | Then |
|----|-------|------|------|
| AC-01 | Authed Cục user | Mở hub → «Nghiệm thu» | Vào list `#sc-cuc-nghiem-thu-danh-sach` · title Nghiệm thu |
| AC-02 | List live | Pull / enter | GET BFF `…/patrol/nghiem-thu?page=1&pageSize=20` · cards bind §B · **không** demoItems |
| AC-03 | Có data | Gõ search + Tìm | GET `?search=` · page reset 1 · filter RO |
| AC-04 | 0 items OK | Load xong | EmptyChrome + copy LOOKUP · giữ shell |
| AC-05 | GET fail | Lỗi mạng/4xx | Toast loadError + empty + Thử lại → re-GET · **không** fake NT-* |
| AC-06 | totalPages>1 | Prev/Next | page đổi · label `Trang {page}/{total}` · size 20 |
| AC-07 | Row có id | Tap row | Navigate detail route sibling · **không** expand CRUD trên list |
| AC-08 | List | Back | Pop hub `cuc-nghiem-thu` |
| AC-09 | List chrome | Quét UI | **Không** FAB Tạo · Kind B · export · typed form |
| AC-10 | Dual | Same flows | iOS + Android parity zones PH-01..05 · same copy VN |

## 8. Tech / NFR (PO)

| Factor | P1 |
|--------|----|
| Offline | fail GET → toast + empty · cấm fake |
| GPS / Camera / Map / Biometric / Push | n/a list RO |
| Auth | gate trước list · redirect login chrome |
| BFF | catch-all same resource · **cấm** invent mobile NT controller (SA) |

## 9. Handoff → Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` · dual prototype iOS+Android |
| zones | PH-01..05 · `#sc-cuc-nghiem-thu-danh-sach` |
| grid | list pack · search form PH-02 · **cấm** invent Kind B bar |
| copy | ACCEPT_LOOKUP_STATIC parity |
| OUT | detail body · FAB · export · CRUD chrome |
| sa note | reuse live · SKIP Step 4b |
| e2e | queued QA only |

## 10. Open questions

**none** — live `GET patrol/nghiem-thu` · AcceptListPage SSOT · hash skip.

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | 2026-11-19T03:45:25.000Z |
| versionGate | ok |
| analyContentHash | sha256:5a79ecf10d966ec2e4c8e45f055d2148d0806e7409e7c62fbd74c8a7f5f4f6e3 |
| webCommit | c534c6d54c9cb47ac503542bb6d2afd819be692e |
| taskId | `task_55b3d3ce` |
| status | done |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
