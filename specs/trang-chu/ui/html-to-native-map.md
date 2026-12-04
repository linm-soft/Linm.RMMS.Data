# HTML → native map — trang-chu

Cite SSOT `docs/html-to-native-map.md`. Feature deltas (web `HomePage` zones `HM-*` / `LAY-SUP` · **≠** peer pack `home`):

| Demo / zone | Kit dual | Notes |
|-------------|----------|-------|
| `HM-00` `.pill` org+signal | `LinmStatusCapsule` · `LinmNetSignalMark` | companyId JWT · 4 hạng · **cấm** «Có mạng» · **cấm** tap-cycle |
| `HM-00` `.heroName` | `LinmLargeTitle` | guest «Khách» · staff GET `auth/profile` |
| `HM-01` `.heroView` | chrome chip | → `web-rmms-role-gate` · toast **Chọn vai trò** |
| `HM-02` quick | `LinmQuickActions` · `LinmQuickItem` | Điểm tuần · Ghi sự cố |
| `LAY-SUP` SuperviseHomeCard | card / `LinmHomeTile` | GS tuần đường · GS tuần kiểm |
| `HM-03` `.sectionLabel` | `LinmSectionLabel` | Nghiệp vụ thường dùng |
| `HM-04` `.grid` / `.tile` | `LinmHomeGrid` · `LinmHomeTile` | roleCaps · `#i-camera` `#0C84C0` · `#i-cube` `#086A9A` · **cấm** raw LazyVGrid |
| `HM-05` `.wallet` | `LinmWalletCard` | live routes/search + asset-types · fail «—» |
| `HM-06` GuestHome FAQ | overlay `#sc-faq` | pills + `#f-faq-search` + `LinmSearchGlyph` · **cấm** M3 TextField |
| `HM-06` privacy | overlay `#sc-privacy` | static body · **cấm** invent HTTPS |
| `HM-06` `#btn-home-login` | `LinmPrimaryButton` | toast **Đăng nhập** · guest dock |
| `.foot` watermark | — | **skip** · **cấm** ship |
| `.tabbar` | `LinmTabBar` | `shell-tabs` · **ẩn guest** · `tabLabel` **13** · `#i-mappin` outline |
| toast loadError / sibling | `LinmToast` | copy PO · **cấm** alert |

**Verify dual kit:** `Linm.Mobile.Kit.iOS` + `Linm.Mobile.Kit.Android` — `kit_missing_confirm` **N/A**.

**Peer:** pack `home` / `#sc-home` — **không** overwrite map này.

## Version meta

skillId=html-to-native-design · skillVersion=2026.11.18.1 · status=done · versionGate=ok
