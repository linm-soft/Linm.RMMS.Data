# UX analy — van-de-moi · `/mobile-ui-ux-analy`

| Field | Value |
|-------|-------|
| feature | `van-de-moi` |
| packKind | `sheet` → full screen `#INC-N` |
| changeScope | `new_page` |
| status | **PASS** |
| dual | ios + android |
| updatedAt | `2026-11-20T07:55:00.000Z` |

## §1 Goal / job

1 action: **Ghi sự cố** — pick TS → form → INC-CAP → **Tạo vấn đề** (POST incidents). PhotoRow → `#INC-CAP` / peer `anh-vi-tri`.

## §2 Information architecture

| Zone | Role | Notes |
|------|------|-------|
| `#INC-N` / `DES-MOB-INC-FORM` | Owner | owns chrome «Ghi sự cố» |
| `#sc-pick` | Gate | known/unknown · AssetTypeGrid · title Chọn loại tài sản |
| `#sc-form` | Capture | kind · chk · photos · chainage · session · GPS · sev · desc · CTA |
| `#INC-CAP` | Capture sheet | Chụp + pin · Hủy/Lưu |
| `#gpsDeny` · `#leaveConfirm` | Modal | block Create / dirty leave |
| filter / tabs / export | **none** | |

## §3 Hierarchy

1. Title chrome (pick / form)  
2. Pick (asset) hoặc assetCard + Đổi  
3. Kind pills → checklist → photos  
4. Chainage · session · assignee · GPS  
5. Severity · description · resolvedOnSite  
6. Primary CTA sticky/scroll end  

## §4 Interaction

| Action | Result |
|--------|--------|
| Tap asset card | → form · bind AssetLabel |
| Chưa xác định + Tiếp tục | UNIDENTIFIED · form · mô tả * |
| Thêm ảnh | open `#INC-CAP` / `anh-vi-tri` · MediaIds |
| GPS deny | modal · disable Create |
| Sessions empty/fail | stamp `—` + toast · draft OK |
| Create fail offline | queue toast nháp · **cấm** fake 200 |
| Back dirty | leaveConfirm · back → van-de |

## §5 Pattern B (validation)

| Rule | UI |
|------|-----|
| No asset (known path) | banner · stay pick |
| No photo | banner · chặn Create |
| GPS deny / missing HasGps | modal + disable |
| Checklist empty + no desc | banner · mô tả * |
| Acc > 30 m | warn Acc · Create still OK (warn only) |

## §6 Empty / error / loading

| State | Copy / UI |
|-------|-----------|
| types empty | Không có loại tài sản |
| types error | banner + Retry |
| sessions empty | Không có ca đang tuần |
| sessions fail | Không tải được ca tuần |
| create OK | Đã tạo vấn đề |
| photo return | Đã gắn ảnh |

## §7 Accessibility / dual

- Tap ≥44 · label 13 / value ≥16 · Primary 16  
- iOS chevron+label **Vấn đề** · Android icon-only back — parity OK  
- Icon `#i-*` motif SSOT · **cấm** lệch path dual  

## §8 Device

GPS · Camera · Offline queue · Sessions live-only · JWT BFF · Dual — PASS Design AC.

## §9 Gaps → SA/Dev

| ID | Owner |
|----|-------|
| GAP-MOB-VDM-SESS-01 | Dev · live sessions |
| GAP-MOB-VDM-CHK-01 | Dev/SA · checklist GET |
| GAP-MOB-VDM-GIS-01 | Dev · street search soft-fail |
| GAP-MOB-VDM-CAP-01 | Dev · INC-CAP / anh-vi-tri MediaIds |
| GAP-MOB-VDM-CREATE-01 | Dev · POST + offline queue |
| GAP-MOB-VDM-DUAL-01 | Design **closed** (dual reviewUrl) |
| GAP-MOB-VDM-WIRE-01 | SA · same BFF · **cấm** invent |

## Verdict

**PASS** · design_confirm=approve · autoApprove=ON · hash skip · **cấm** re-scan demo.

## Version meta

| skillId | skillVersion | schemaVersion |
|---------|--------------|---------------|
| agent-design-mobile | 2026.11.18.1 | 1 |
