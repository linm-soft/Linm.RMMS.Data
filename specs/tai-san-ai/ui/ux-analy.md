# UX analy — tai-san-ai (mobile · Camera AI sheet)

| | |
|--|--|
| feature | `tai-san-ai` |
| role | `/agent-design-mobile` · `/mobile-ui-ux-analy` |
| packKind | sheet |
| status | **done** |
| taskId | `task_cadff34c` |
| prior | control-hint + real-data hash skip · po confirmed |
| updatedAt | `2026-11-20T05:25:00.000Z` |

## §1 Goal / persona

Tuần đường hiện trường: chụp TS/thiết bị → GPS + tuyến → gửi nhận diện AI → Draft → HITL. Một tay · ngoài trời · mạng kém.

## §2 Jobs / flows

1. Hub `tai-san` → tile Camera AI → `#sc-tai-san-ai`
2. Capture → upload ImageUrl → chọn tuyến → (opt ca/nearby) → Gửi
3. 200 → toast Code → push `tai-san-ai-hitl`
4. Fail / validate → banner · giữ form · **cấm** fake ok
5. Guest → login gate · **cấm** detect

## §3 IA / zones

`AA-01`…`AA-09` · guestGate · errBanner · toast · leave-modal · shell Tab home. **tabs/filter/export: none.** SCORE % **ẩn** detect · HITL bind.

## §4 Pattern B (validate)

- CTA **luôn bật** trừ `detecting`
- First submit → `validationAttempted` → BannerDanger `string[]` + inline
- GPS Acc>30 / deny / thiếu ảnh / thiếu RouteId → báo **lúc submit**
- **Cấm** khóa CTA trước vì thiếu field

## §5 Device / a11y

| Factor | Rule |
|--------|------|
| GPS | RO · Acc≤30 on submit · retry · **cấm** gõ tay / fake |
| Camera | `openCapture('tai-san-ai')` · PhotoRow |
| Offline | toast/banner · **cấm** fake 200 |
| Type | label/section **13** · value **≥16** |
| Alert | in-app modal/toast · **cấm** system alert |
| Contrast | danger banner · soft nearby |

## §6 Risks / OUT

| Risk | Mitigation |
|------|------------|
| Hardcode Score% | SCORE-01 ẩn detect · HITL only |
| Confirm trên slug | sibling enqueue |
| mock:// / invent path | cấm · BFF AiVision only |
| Re-scan demo | GAP-DES-DEMO-RESCAN-01 hash skip |
| Excel / ERP / mfeStdUrl | OUT |

## §7 Dual parity

iOS 390×844 · Android 412×915 · copy VN đồng bộ · back iOS text / Android icon · cùng zone ids · cùng `#i-*` motif.

## §8 States matrix

guest · default · gpspoor · validating · detecting · success→HITL · fail · dirty leave

## §9 Handoff

→ SA `be/solution-discovery.md` · reuse AiVision · Step 4b N/A · **cấm** ERP.*

## Version meta

skillId=agent-design-mobile · skillVersion=2026.11.18.1 · generatedAt=2026-11-20T05:25:00.000Z · taskId=task_cadff34c
