# PO requirement — cuc-atgt (mobile · Hub An toàn giao thông)

| | |
|---|---|
| feature | `cuc-atgt` |
| role | `po` · `/agent-po-mobile` |
| packKind | **`hub`** |
| changeScope | `new_page` (native) · web live |
| formPattern | **N/A** (hub · no submit) |
| lane | mobile · iOS + Android |
| demo | **N/A** · web SSOT `SafetyHubPage.tsx` (hash skip · **cấm** re-scan) |
| taskId | `task_274ff69e` |
| prior | data_analy **confirmed** · `handoff/data_analy-compact.md` |
| autoApprove | ON |
| e2eQa | ON (queued `/agent-qa*` only) |
| at | `2026-11-19T06:52:00.000Z` |

**thisAction:** 1 feature = hub `/cuc/atgt` only · auth + LOOKUP title + hero safety + 2 PlaceholderRow (pending) · focus scroll.

**Cấm:** invent `api/v1/cuc/atgt/*` / Safety* · invent NavLink `to` / listDeferred `/cuc/atgt/ket-qua` · typed CRUD / Lưu · ERP.* · mfeStdUrl · gộp twin `hoat-dong-atgt` body · asset tile ATGT · re-scan DemoRoot (**GAP-PO-DEMO-RESCAN-01**).

## 1. Goal / persona

| | |
|--|--|
| Persona | Cán bộ Cục · đã đăng nhập · vào hub ATGT từ `cuc-dbvn` rowSafety / deep-link |
| Job | Xem hub an toàn giao thông (hero + 2 hàng placeholder) · biết báo cáo / kết quả xử lý chưa có màn |
| Success | Màn mở đủ chrome hub · copy LOOKUP khớp web · không GET · tap row = no-op |
| Twin | `/hoat-dong/atgt` share `SafetyHubPage` · feature `hoat-dong-atgt` = **pending_confirm** (không ship body twin trong pack này) |

## 2. changeScope HARD

| Item | Value |
|------|-------|
| Scope | `new_page` native dual · parity web `SafetyHubPage` / `HubCards` · zones `LAY-ATGT` / `PH-HUB` |
| API | URL-MAP **api: —** · BFF **none** trên slug |
| Filter / export | **không** · **cấm** invent Kind B / toolbar export |
| tabs | `none` · 1 surface hub |
| OUT | invent list slug · mount listDeferred · invent Safety* API · ERP · mfeStdUrl · asset ATGT tile · Lưu/submit |

## 3. Screens (ids)

| Screen id | Zone | Surface | Device |
|-----------|------|---------|--------|
| `sc-cuc-atgt` | `LAY-ATGT` · `PH-HUB` · `#sc-cuc-atgt` | Hub full · dual | iOS 6.9" sim · Android emulator |
| peerStdUrl | — | native · **cấm** mfeStdUrl | — |
| reviewUrl | (Design next) | prototype dual | Design |

### Screen map — `#sc-cuc-atgt`

| Zone / control | VN | controlHint | Kit | Behavior |
|----------------|----|-------------|-----|----------|
| pageTitle | An toàn giao thông | Text / NavTitle | `LinmTopBar` / ActivityScreen | LOOKUP `safetyTitle` · icon `shield` |
| navBack | Quay lại | BackButton | TopBar leading | → `cuc-dbvn` · twin base `/hoat-dong` |
| heroPhoto | (safety hero) | Image | Image full | `media/bg-safety-hq.jpg` · decorative · **≠** map |
| rowReport | Báo cáo An toàn giao thông | PlaceholderRow | `LinmListRow` + pending | LOOKUP `safetyReport` + sub · icon `chart` blue · **không** NavLink · tap no-op |
| rowResult | Kết quả xử lý | PlaceholderRow | same | LOOKUP `safetyResult` + sub · icon `bars` · tap no-op |
| pendingCopy | Chưa có màn hình. | Text | caption 13 | LOOKUP `placeholder` · dưới mỗi row không `to` |
| rowChevron | › | Chrome | chevron | visual only |
| focusScroll | `?focus=` | Scroll | chrome | `safetyReport` / `safetyResult` (+ short report/result) · scrollIntoView · **không** route mới |

## 4. Action tree (1 action = 1 feature)

```
cuc-dbvn · rowSafety / deep-link
└── cuc-atgt                            ← this pack · hub · auth · LAY-ATGT / PH-HUB
    ├── [rowReport]                     ← placeholder · same-slug · cấm enqueue
    ├── [rowResult]                     ← placeholder · same-slug · cấm enqueue
    ├── (focus scroll / alias redirect) ← chrome · cấm enqueue
    └── hoat-dong-atgt                  ← twin · pending_confirm · cấm auto start
```

| feature | action | kind | enqueue |
|---------|--------|------|---------|
| `cuc-atgt` | Safety hub | hub | **this** `task_274ff69e` |
| `hoat-dong-atgt` | Twin hub | hub | **pending_confirm** |
| `dang-nhap` | Auth gate | sheet reuse | **không** (chrome) |
| invent bao-cao / ket-qua list | — | — | **không** (listDeferred · không BY-URL) |

**GAP-MOB-ACT-06:** twin `hoat-dong-atgt` = pending_confirm · cấm auto start.  
**GAP-MOB-ACT-07:** không enqueue placeholder / focus / login submit / alias redirect.  
**GAP-PO-DEMO-RESCAN-01:** hash skip · không re-scan demo.

## 5. Real-data bind (cite analy · §A+§B)

| uiField | Source | GET |
|---------|--------|-----|
| pageTitle / row* / pendingCopy | `ACTIVITY_LOOKUP_STATIC` · `lookupStatic.ts` | **—** |
| heroPhoto | asset `bg-safety-hq.jpg` | **—** |
| rowReport / rowResult | static Hub items · **no** `to` | **—** |
| focus | `URLSearchParams.focus` · resolveFocusTitleKey | derived |
| auth | `hasAccessToken` → else login `next=/cuc/atgt` | derived |
| alias | `/web-rmms-ph-safety-*` → hub `?focus=` (web) · native deep-link tương đương | chrome |

Cite: `specs/_data-analy/cuc-atgt-control-hint.md` · `cuc-atgt-real-data.md` · contentHash `sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1`.

§D map: **none** (hero decorative). §E progress: **none**.

## 6. Device AC (DoD)

### AC-AUTH
- [ ] Guest mở hub → Navigate login với `next=` = path+search hiện tại (`/cuc/atgt…`).
- [ ] Signed-in → hiện title + hero + 2 placeholder rows · **không** gọi GET hub/list.

### AC-HUB-STATIC
- [ ] Title = LOOKUP `safetyTitle` («An toàn giao thông») · icon `shield`.
- [ ] Hero = `bg-safety-hq.jpg` · decorative · không GIS/map engine.
- [ ] Đúng 2 row: report / result · label + sub LOOKUP khớp web · icon chart(blue) / bars.
- [ ] Mỗi row thiếu `to` hiện pending «Chưa có màn hình.» · tap = no-op (không push route).

### AC-FOCUS / BACK
- [ ] `?focus=safetyReport|safetyResult` (alias report/result) → scroll row nearest · highlight; unknown → không scroll · hub vẫn đủ.
- [ ] Back → `cuc-dbvn` (path cuc) / `/hoat-dong` (twin).
- [ ] Twin path `/hoat-dong/atgt` dùng cùng page chrome · twin feature pending_confirm.

### AC-OFFLINE / TECH
- [ ] Sau auth · offline vẫn mở hub (static · không BFF).
- [ ] GPS / camera / map / biometric / push = **no** · token **required**.
- [ ] **cấm** invent list route / Safety* API / Excel / ERP.* / mfeStdUrl.

### AC-OUT (negative)
- [ ] Không mount listDeferred `/cuc/atgt/ket-qua`.
- [ ] Không gộp body twin / asset tile ATGT vào slug này.
- [ ] Không AC Lưu/submit / list load trên slug.

## 7. Handoff → Design

| Need | Detail |
|------|--------|
| Dual prototype | iOS + Android · `#sc-cuc-atgt` · zones `LAY-ATGT` / `PH-HUB` |
| Control map | khớp inventory §3 · LOOKUP keys · placeholder rows (không invent `to`) |
| Icons | reuse web: shield / chart blue / bars · **cấm** invent |
| Hero | `bg-safety-hq.jpg` · full-bleed decorative |
| reviewUrl | Design điền sau prototype |
| Twin | cùng layout · document pending_confirm only |

## 8. Handoff → SA / TL / Dev (notes)

| Role | Note |
|------|------|
| SA | **không** migration · giữ api none · BFF none · twin share page |
| TL | 1 task hub · twin riêng pending_confirm · không kid list |
| Dev iOS+Android | bind LOOKUP + pending + auth gate · **cấm** mock list · dual chrome |
| QA | Device AC §6 · e2e queued · **cấm** e2e ở role PO |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-po-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| rulesVersion | 2026.11.15.2 |
| generatedAt | `2026-11-19T06:52:00.000Z` |
| analyContentHash | sha256:d0009fa05d8ab85ee415d6e359ea321825766ae7842ae15de22472df8b42cdb1 |
| versionGate | ok |
| status | done |
| taskId | `task_274ff69e` |

---
<!-- Version meta: skillId=agent-po-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 rulesVersion=2026.11.15.2 versionGate=ok -->
