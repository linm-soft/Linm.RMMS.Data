# Demo parity — cuc-phien (iOS ↔ Android)

| Field | Value |
|-------|-------|
| feature | `cuc-phien` |
| gate | `/review-demo-design-mobile` |
| status | **PASS** · Must **closed** |
| packKind | list · `mobile_list_readonly` |
| hashSkip | yes · `GAP-DES-DEMO-RESCAN-01` |
| reviewedAt | `2026-11-18T15:50:44.000Z` |
| taskId | `task_6d56c8c9` |

## Must checklist

| Must | iOS | Android | Verdict |
|------|-----|---------|---------|
| Screen id `#sc-cuc-phien` · `DES-MOB-CUC-PHIEN` | yes | yes | PASS |
| Title copy **Tuần kiểm** | yes | yes | PASS |
| Back → cuc-van-hanh · `#i-chevron-left` same `d=` | yes | yes | PASS |
| Query strip Khu · Từ · Đến (read-only) | yes | yes | PASS |
| 3 sample rows · same code/route/plannedDate | yes | yes | PASS |
| Typography label/meta 13 · title ≥16 | yes | yes | PASS |
| Empty / error / retry · `?empty=1` · `?fail=1` | yes | yes | PASS |
| **No** FAB / Kind B toolbar / export / status chip / segment | yes | yes | PASS |
| **No** watermark Gói / device label / «Có mạng» | yes | yes | PASS |
| Board prefix `ios/` · `android/` | yes | yes | PASS |

## Diff (chrome only — OK)

| Area | iOS | Android |
|------|-----|---------|
| Frame | 390×844 · HIG nav | 412×915 · Material top bar |
| Surface | `#F2F2F7` | `#FFFBFE` |
| List card radius | 12 | 12 (M3 surface) |

## Open Must

**none**

## Version meta

| skillId | skillVersion | schemaVersion |
|---------|--------------|---------------|
| review-demo-design-mobile | 2026.11.15.2 | 1 |
