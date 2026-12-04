# Demo parity — cuc (hub · Public Cục)

Nguồn: `specs/cuc/ui/prototype/ios/index.html` · `android/index.html` `#sc-cuc`  
Slash: `/review-demo-design-mobile` · gate `ios-android-demo-parity.md`  
Ngày: 2026-11-18 · task `task_39fa3e60`  
Hash skip: analy contentHash `sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc` · **cấm** re-scan DemoRoot

## Verdict

**Must đóng** — dual HTML cùng LOOKUP copy · brand · 3 doors · auth/public · shell chrome.  
`design_confirm` **approve** (autoApprove=ON).

## Must — verified

| Id | Check |
|----|-------|
| GAP-MOB-DEMO-COPY-01 | brandOrg **Cục Đường bộ Việt Nam** dual same |
| GAP-MOB-DEMO-COPY-02 | brandOrgEn **Vietnam Road Administration** dual |
| GAP-MOB-DEMO-COPY-03 | brandMark **AI-RMMS** dual |
| GAP-MOB-DEMO-COPY-04 | doorInfo **Thông tin về hệ thống đường bộ** dual |
| GAP-MOB-DEMO-COPY-05 | doorWork **Hoạt động quản lý, bảo trì đường bộ** dual |
| GAP-MOB-DEMO-COPY-06 | doorWorkSub **Dành cho cán bộ được cấp quyền** + Lock dual |
| GAP-MOB-DEMO-COPY-07 | doorHot **Đường dây nóng** dual |
| GAP-MOB-DEMO-COPY-08 | routes `cuc-thong-tin` · `cuc-dbvn` · `cuc-duong-day-nong` · **cấm** `window.alert` |
| GAP-MOB-DEMO-TYPE-01 | brandOrg/door ≥16 · orgEn/workSub/tab **13** |
| GAP-MOB-ALIGN-01 | Dual lệch Must **closed** (copy) |
| GAP-MOB-DES-PFX-01 | Board `ios/` · `android/` |
| GAP-TAB-01 | tabs content **none** · shell tabs chrome only |
| GAP-DES-DEMO-RESCAN-01 | hash skip · không re-scan demo |

## Should — OK

| Item | Note |
|------|------|
| Door chrome | iOS 16px radius · Android 20px M3 — chrome OK · copy same |
| Surface underlay | same sky gradient · Android card `#FFFBFE` OK |

## DEFER (platform-OK)

| Token | iOS | Android | Note |
|-------|-----|---------|------|
| Frame | 390×844 | 412×915 | Device chrome |
| Font | SF Pro | Roboto | platform |
| Tab bar | blur HIG | M3 surface | chrome only |

## A11y ids (Maestro)

| Id | Element |
|----|---------|
| `sc-cuc` / `cuc-public-home` | screen root |
| `brand-org` · `brand-mark` | brand |
| `door-info` · `door-work` · `door-hot` | doors |
| `door-work-sub` | Lock caption |

## Version meta

skillId=review-demo-design-mobile · generatedAt=2026-11-18T14:57:34.000Z · taskId=task_39fa3e60 · contentHash=sha256:de99c5b606524fff7722a615572ccf49d5791aae93a20a994a8c17535bfac6bc
