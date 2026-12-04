# UX analy — tai-san-thu-thap

**Sources:** `ui/prototype/ios/index.html` · `ui/prototype/android/index.html` · `ui/design.md` · PO · DA controlHint + real-data  
**Gate:** `/mobile-ui-ux-analy` §1–§9 · **REQUIRED** trước Dev  
**Slash:** `/mobile-ui-ux-analy` · `task_25073dec` · `2026-11-20T03:10:00.000Z`  
**Brand tokens:** Primary `#0C84C0` · deep `#086A9A` · success `#3CB448` · danger `#F03C30` · surface `#F2F2F7` · label `#1C1C1E` · muted `#8E8E93`  
**Hash skip:** DA contentHash `sha256:tstt-ch-20261119a` · **cấm** re-scan DemoRoot (`GAP-DES-DEMO-RESCAN-01`)  
**changeScope:** `new_page` · packKind **sheet** · formPattern create Pattern B

## 1. IA

```
Login → hub #sc-tai-san tile collect
  → /tai-san/thu-thap · #sc-tai-san-thu-thap DES-MOB-ASSET-COLLECT
       guest → acGuestGate · Đăng nhập → /trang-chu
       appear → GET init-data + asset-types · optional sessions prefill
       form AC-02..AC-08 · Pattern B CTA AC-09 luôn bật trừ saving
       route SearchInput · road-routes/search · no seed
       GPS RO · deny báo lúc submit · photos local ≥1 UI
       Lưu → POST asset/road-assets Source=manual
            · 200 → toast «Đã tạo {code}» · replace hub /tai-san
            · fail → toastFail · cấm fake ok
       Hủy/back dirty → leave modal · hub
  → hidden: Source=manual · media POST GAP
```

`tabs: none` · **cấm** invent segment (`GAP-TAB-01`). **Không** TabBar trên slug.

## 2. Màn

| DES / sc-* | Tên VN | iOS chrome | Android chrome | CTA |
|------------|--------|------------|----------------|-----|
| DES-MOB-ASSET-COLLECT / `#sc-tai-san-thu-thap` | Thêm tài sản thủ công | back chevron · title 17 · scroll form | TopAppBar ~20 · icon-back · scroll | Lưu · Hủy |
| acGuestGate | Đăng nhập để thêm… | empty chrome | same | Đăng nhập |
| DES-LEAVE / `#leave-modal` | Huỷ thay đổi? | leave-dirty | Material dialog | Ở lại / Thoát |
| pickers type/status/route | Select / Search | sheet/list | same | select |

## 3. Zone

### DES-MOB-ASSET-COLLECT

| Zone | Demo (user thấy) | Map row | SwiftUI | Compose |
|------|------------------|---------|---------|---------|
| Header | Quay lại · Thêm tài sản thủ công | `.nav` / `.top-bar` | `LinmTopBar` | same |
| errBanner | lỗi bắt buộc list | `#errBanner` | BannerDanger | same |
| name AC-02 | Tên tài sản | TextInput | `LinmTextField` | same |
| type AC-03 | Loại tài sản | Select | Select | same |
| route AC-04 | Tuyến đường | SearchInput | SearchInput | same |
| km AC-05 | Km từ / đến | TextInput pair | TextField | same |
| status AC-06 | Tình trạng | Select default tot | Select | same |
| gps AC-07 | Lat, Lng RO + retry | Text RO | Text+retry | same |
| photos AC-08 | thumb + add | PhotoRow | PhotoRow | same |
| btnSubmit AC-09 | Lưu | Primary | `LinmPrimaryButton` | same |
| btnCancel AC-10 | Hủy | Secondary | Secondary | same |
| Toast | Đã tạo TS-* / fail | `#toast*` | `LinmToast` | Snackbar |

**States:** default · guest (`?guest=1`) · invalid submit · gps deny (`?deny=1`) · save fail (`?fail=1`) · leave dirty (`?dirty=1`) · saving · **cấm** fake 200

### DES-LEAVE

| Zone | Demo | Map row | Native |
|------|------|---------|--------|
| Title / Body | Huỷ thay đổi? / … | modal | LeaveConfirm |
| CTA | Ở lại · Thoát | buttons | same |

## 4. Copy SSOT

Nhãn dual parity từ `ASSET_COLLECT_LOOKUP_STATIC` / control-hint — **cấm** invent / lệch iOS↔Android (trừ chrome: iOS chevron+label · Android icon-back).

**Cấm trên máy:** watermark · device label · «Có mạng» · invent Excel · loanword Offline title · map engine · gõ tay GPS.

## 5. Brand

| Token | Hex | Dùng |
|-------|-----|------|
| Primary | `#0C84C0` | tint · Lưu · links |
| Deep | `#086A9A` | accent |
| Danger | `#F03C30` | banner · leave danger |
| Surface | `#F2F2F7` | nền |
| Card | `#FFFFFF` | fields · modal |
| Label / muted | `#1C1C1E` / `#8E8E93` | title / label 13 |

**Cấm** skin đỏ Ministry / CCCD (`GAP-MOB-BRAND-01`).

## 6. Signal

N/A pill mạng · GPS = OS permission · deny on submit · **cấm** tap-cycle mạng fake.

## 7. Pictogram

| id | Motif | Native |
|----|-------|--------|
| back chevron | `M15 5l-7 7 7 7` | SF / ArrowBack |
| search | magnifier | SF / Search |
| mappin | pin | SF / Place |
| camera / add | + / camera | SF / AddAPhoto |
| retry gps | refresh | SF / Refresh |

## 8. A11y / hit

| Rule | Value |
|------|-------|
| Hit target | ≥44×44 iOS · ≥48dp Android |
| Label | 13 · field ≥16 |
| Focus order | name → type → route → km → status → gps → photos → Lưu |
| Banner | announce errors after attempt |
| GPS | RO · không editable |

## 9. Gate / parity

| Check | Result |
|-------|--------|
| Dual zone ids AC-* / `#sc-tai-san-thu-thap` | PASS |
| Pattern B CTA | PASS · always on except saving |
| real-data §A/§B | PASS · media GAP documented |
| filter/export/tabs | none · PASS |
| mfeStdUrl / ERP.* | cấm · PASS |
| demo re-scan | skipped hash · PASS |
| reviewUrl dual | set · PASS |

## Version meta

| Field | Value |
|-------|-------|
| skillId | mobile-ui-ux-analy |
| skillVersion | 2026.11.18.1 |
| generatedAt | `2026-11-20T03:10:00.000Z` |
| contentHash | sha256:tstt-ux-20261120a |
| analyHash | sha256:tstt-ch-20261119a |
| taskId | `task_25073dec` |

---
<!-- Version meta: skillId=mobile-ui-ux-analy schemaVersion=1 -->
