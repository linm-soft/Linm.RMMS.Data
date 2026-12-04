# Demo parity — ban-do

Nguồn: `ui/prototype/{ios,android}/index.html` `#sc-ban-do` · DA controlHint (hash skip) · PO §7 dual chrome  
Slash: `/review-demo-design-mobile`  
Ngày: 2026-11-18 · `task_47b74d1d` · autoApprove=ON

## Verdict

**Must đóng** — dual copy / icon / type shared zones. Dual chrome SEARCH/LAYER/CORRIDOR = **DEFER platform-OK** (PO chốt). `design_confirm` **approve**.

## Must

| Id | Check | Result |
|----|-------|--------|
| GAP-MOB-DEMO-COPY-01 | Title **Bản đồ tài sản** dual | **PASS** |
| GAP-MOB-DEMO-COPY-02 | Basemap **Tiêu chuẩn · Vệ tinh · Toàn tuyến** dual | **PASS** |
| GAP-MOB-DEMO-COPY-03 | Legend **Tất cả · Tài sản · Sự cố** dual | **PASS** |
| GAP-MOB-DEMO-COPY-04 | Entry **Xem trên bản đồ** / **Bản đồ tài sản** / **Ghim trên bản đồ** | **PASS** |
| GAP-MOB-DEMO-ICON-01 | `#i-chevron-left` back dual · `#i-scope` hub | **PASS** |
| GAP-MOB-DEMO-ICON-02 | `#i-search` trên iOS search overlay (Android N/A) | **PASS** |
| GAP-MOB-DEMO-TYPE-01 / GAP-TYP-01 | chip/legend **13** · title **17** | **PASS** |
| GAP-MOB-ALIGN-01 | Shared zones copy dual · DEFER chrome only | **PASS** |
| GAP-MOB-ACT-02 | Không draw/heatmap toolbar P1 trên map | **PASS** |
| GAP-TAB-01 | `tabs: none` trên map · shell home giữ | **PASS** |
| GAP-DES-DEMO-RESCAN-01 | Design dùng DA inventory · không re-scan | **PASS** |
| GAP-MOB-DES-PFX-01 | board prefix `ios/` · `android/` | **PASS** |

## DEFER platform-OK (PO §7)

| Token | iOS | Android |
|-------|-----|---------|
| Back | text **Tài sản** + chevron | icon-only chevron |
| Trailing | **Lớp** → toast P1 | **Danh sách** → list reuse |
| Search | overlay **Tìm tài sản, sự cố…** | **không** P1 |
| Legend Hành lang | chip isolate corridor | **không** chip P1 |
| Map engine | MapLibre / MapKit clip | MapLibre clip |
| TS/SC legend hex | `#5856D6` / `#FF3B30` | `#6750A4` / `#D32F2F` |
| Frame | 390×844 | 412×915 |

## Should (non-blocking)

| Id | Note |
|----|------|
| A11y | ids `map-bd-*` / `bd-layer-hint` · OK |
| Popup SSOT | TS-20260810-014 · SC-2401 fallback · OK |
| Zones | BD-00..08 annotated · OK |

## Gate

Must mở = **0** → `design_confirm` **approve** (autoApprove=ON).

## Version meta

| Field | Value |
|-------|-------|
| skillId | review-demo-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| workflowVersion | 2026.11.18.1 |
| generatedAt | 2026-11-18T16:45:00.000Z |
| contentHash | sha256:8f0c37d50a25a5c7d1330617ce92d413d49dcc218e20041874f561ab1eb6965a |
| taskId | `task_47b74d1d` |

---
<!-- Version meta: skillId=review-demo-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 workflowVersion=2026.11.18.1 versionGate=ok -->
