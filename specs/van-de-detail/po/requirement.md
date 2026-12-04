# PO requirement — van-de-detail

| | |
|---|---|
| feature | `van-de-detail` |
| title | [Mobile] Chi tiết sự cố |
| packKind | `sheet` |
| changeScope | `new_page` |
| lane | `mobile` · native iOS + Android |
| demo | **N/A** · zone `INC-D` · `DES-MOB-INC-DETAIL` |
| parent | `van-de` (card/icon) · entry after `van-de-moi` · back → `van-de` |
| peer | `incident-detail` · `web-rmms-incident` — **không** overwrite |
| web SSOT | `/van-de/:id` · `IncidentDetailPage` |
| thisAction | **Chi tiết sự cố** only (1 action = 1 feature) |
| status | **confirmed** |
| taskId | `task_15461d83` |
| priorAnaly | `task_6ce155ad` · confirmed · contentHash skip |
| autoApprove | ON |
| e2eQa | queued `/agent-qa*` — **cấm** e2e ở PO |
| writtenAt | `2026-11-20T11:15:08.000Z` |

**Cấm:** invent `api/v1/van-de*` · ERP.* · Domains/Master · mfeStdUrl · fake lat/lng · Excel/export · PUT/DELETE · gộp list/create/checklist/chat · overwrite peer · Step 4b / MIG · re-scan demo.

## 1. Goal / DoD

Native sheet→screen **Chi tiết sự cố** owner slug `van-de-detail`:

1. Open by id → GET `incident/incidents/{id}` live bind hero + rows + photos.
2. Peer CTAs nav-only: Trao đổi · Ước lượng · Giao việc (roleCaps).
3. Đóng sự cố: optional note + POST `…/{id}/close` (roleCaps · open only).
4. GPS read-only → parent map focus; thiếu coords → chip «Chưa có định vị» (**cấm** fake).
5. Dual Design proto iOS/Android + reviewUrl trước Approve (GAP-MOB-VDD-DUAL-01).
6. Fail GET → banner + Retry · **cấm** ship mock SSOT; close fail → toast · **cấm** fake 200.

## 2. Screens / zones

| Screen | Zone ids | Owns chrome | Notes |
|--------|----------|-------------|-------|
| INC-D · DES-MOB-INC-DETAIL | `hero` · `rows.*` · `detail.photos` · `entry.chatIcon` · `peer.estimate` · `assignCta` · `close.note` · `detail.close` | Yes — «Chi tiết sự cố» | phone ≤430 · filter/tabs/toolbar/export = **none** |

### Inventory (bind · copy control-hint)

| id | Label VN | controlHint | AC |
|----|----------|-------------|-----|
| pageTitle | Chi tiết sự cố | LargeTitle | owns chrome |
| back | (back) | BackButton | → `van-de` |
| loading | Đang tải… | Loading | open / retry |
| loadError | Không tải chi tiết… | Banner + Retry | GET fail |
| code | (mã) | Text hero | `Code` \|\| id short |
| statusBadge | (TT) | Badge | status label |
| rowType | Loại | ListRow | Title · IncidentType |
| rowRoute | Tuyến | ListRow | shownRouteName |
| rowKm | Km | ListRow | chainage |
| rowSeverity | Mức | ListRow | severity label |
| rowGps | Định vị | ListRow + chip | HasGps · lat/lng · map focus |
| rowDiscoverer | Người phát hiện sự cố | ListRow | discoverer/reporter |
| rowPhone | Số điện thoại | Tel link | call |
| rowWhen | Thời gian | Datetime | ICT requestedAt\|\|createdAt |
| rowChecks | Hạng mục kiểm tra… | Multiline | nếu có |
| rowDesc | Mô tả | Multiline | nếu có |
| rowResult | Kết quả | Multiline | nếu resolvedOnSite |
| photos | Ảnh | Gallery RO | mediaIds · pins |
| btnChat | Trao đổi | PeerButton | → `van-de-trao-doi?id=` |
| btnEstimate | Ước lượng | PeerButton | → `uoc-luong?incidentId=` |
| btnAssign | Giao việc xử lý | PeerButton | roleCaps → `cong-viec?…&mode=assign` |
| closeNote | Ghi chú đóng (tuỳ chọn) | Textarea | roleCaps · open |
| btnClose | Đóng sự cố | PrimaryButton | POST close · busy «Đang đóng…» |
| toastCloseOk | Đã đóng sự cố | Toast | 200 → refresh · disable closed |
| toastCloseFail | Không đóng được. Thử lại. | Toast | |
| empty404 | (không tìm thấy) | Empty | back list |

**OUT:** export · PUT/DELETE · assign POST trên detail · fake GPS · list/create/checklist/chat forms.

## 3. Action tree (1 action = 1 feature)

```
van-de / van-de-moi
└── van-de-detail          ← owner · this feature only
    ├── GET by id          ← same-slug · không enqueue
    ├── Đóng sự cố         ← POST close · không enqueue
    ├── van-de-trao-doi    ← CTA nav · không enqueue
    ├── uoc-luong          ← CTA nav · không enqueue
    ├── cong-viec          ← CTA nav · không enqueue
    └── map focus          ← GPS → van-de?view=map&focus= · không enqueue
```

| feature | action | enqueue |
|---------|--------|---------|
| `van-de-detail` | Chi tiết sự cố | **this** |
| siblings / peers | nav / keep | **không** |

## 4. API / real-data (reuse analy · hash skip)

| Method | Path | UI |
|--------|------|-----|
| GET | `incident/incidents/{id}` | bind §B |
| POST | `incident/incidents/{id}/close` | Note opt · CloseIncidentRequest |
| GET | `files/{id}/object` | optional photos |

Prefix: `mobile-bff/api/v1` · Incident domain · **cấm** invent van-de path.  
§A/B: PASS · §D map=none · §E load/close/peer-nav.  
Display: severity/status từ lookup static · **cấm** invent catalog API.

## 5. Device acceptance (iOS + Android)

| ID | Criterion | iOS | Android |
|----|-----------|-----|---------|
| AC-01 | Open id → hero code + status + rows bind live | ✓ | ✓ |
| AC-02 | Photos RO gallery khi có mediaIds | ✓ | ✓ |
| AC-03 | Trao đổi / Ước lượng nav đúng sibling | ✓ | ✓ |
| AC-04 | Giao việc visible chỉ khi roleCaps · nav cong-viec assign | ✓ | ✓ |
| AC-05 | Đóng: note opt · POST · toast ok · refresh · hide/disable nếu closed | ✓ | ✓ |
| AC-06 | GET fail → banner+retry · **không** mock SSOT | ✓ | ✓ |
| AC-07 | GPS thiếu → «Chưa có định vị» · có → map focus · **không** fake | ✓ | ✓ |
| AC-08 | Back → van-de · title «Chi tiết sự cố» | ✓ | ✓ |
| AC-09 | Phone ≤430 · LargeTitle/TopBar kit · **không** export toolbar | ✓ | ✓ |
| AC-10 | Dual proto + reviewUrl trước Design Approve | Design | Design |

## 6. Tech factors (PO → Design/Dev)

| Factor | Rule |
|--------|------|
| GPS | RO display · map focus · **cấm** fake / sửa |
| Camera | no write · photos RO |
| Offline | GET fail banner · close **online only** |
| Map | no embed trên detail |
| JWT | mọi BFF · close/assign gated roleCaps |
| Peer | keep `incident-detail` pack |

## 7. Open questions / GAPs

| GAP | Owner | Note |
|-----|-------|------|
| GAP-MOB-VDD-DUAL-01 | Design | dual proto iOS/Android + reviewUrl |
| GAP-MOB-VDD-ROLE-01 | Dev | close/assign roleCaps |
| GAP-MOB-VDD-GPS-01 | Dev | no fake coords |
| UNCLEAR | — | **none** (analy) |

## 8. Handoff → Design

| Field | Value |
|-------|-------|
| next | `/agent-design-mobile` |
| write | `ui/design.md` · `ui/ux-analy.md` · `prototype/ios/index.html` · `prototype/android/index.html` |
| zones | INC-D · DES-MOB-INC-DETAIL · inventory §2 |
| demo rows | SC-2401 · Đang mở · Nứt mặt đường · QL.1 · Km 1556+080 (**Design SSOT only**) |
| icons | reuse kit chat / calc / briefcase / phone · **cấm** invent icon |
| compact | `handoff/po-compact.md` |
| autoApprove | ON |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.18.1 |
| generatedAt | 2026-11-20T11:15:08.000Z |
| versionGate | first-write · analy hash skip |
| contentHash | sha256:van-de-detail-po-requirement-20261120 |
| analyContentHash | sha256:van-de-detail-control-hint-20261120 |
| ctxHash | sha256:van-de-detail-ctx-20261120 |
| demoHash | sha256:van-de-detail-demo-NA |
| taskId | `task_15461d83` |
| status | confirmed |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
