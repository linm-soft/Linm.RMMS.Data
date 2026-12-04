# UX analy — tuan-kiem (mobile hub)

| | |
|--|--|
| feature | `tuan-kiem` |
| role | `/mobile-ui-ux-analy` · design hub |
| packKind | `hub` |
| peer | `tuan-duong` cite · **cấm** overwrite |
| taskId | `task_a10f0837` |
| status | done |
| updatedAt | `2026-11-20T05:55:00.000Z` |

## §1 Goal

Hub tuần kiểm: xem ca đang kiểm / idle, mở hoặc thêm ca (sibling), chọn tuyến giao, vào việc tuần kiểm, xem đợt active/ended — **không** CRUD trên hub.

## §2 Users / jobs

| Actor | Job |
|-------|-----|
| Field inspector | Mở ca · vào nhóm việc · nhật ký · tạm dừng |
| Staff | Xem ended audience=staff |
| Ordinary | Ẩn staff-only nếu roleCaps |

## §3 IA / zones

```
#sc-tuan-kiem (TK-00)
├── pageTitle Tuần kiểm
├── inspect-hero (idle | live | multi | loading)
├── btn-open-inspect (Mở ca | Thêm ca)
├── inspect-assigned-routes
├── inspect-work (×6 tiles)
├── inspect-active
└── inspect-ended
```

**Không** segment tuần đường/chấm công · **không** KPI check-in.

## §4 Flows

| Flow | Steps |
|------|-------|
| Idle → mở ca | Appear GET · hero idle · tap Mở ca → `tuan-kiem-mo-dot` |
| Active → việc | Chosen session · tap tile nhóm → `tuan-kiem-nhom` |
| Multi pick | N active · tap card · rồi work |
| needSession | Work không chosen → toast «Mở ca trước…» |
| pickSession | N active chưa pick → toast «Chọn một đợt…» |
| Tan suất | Tile → `/tan-suat` (không cần session) |
| Ended | Tap row → detail |
| Load fail | Toast · error block · hub mở |

## §5 Feedback

| Event | UI | Cấm |
|-------|-----|-----|
| loadFail | `LinmToast` + error | alert / fake rows |
| needSession | toast + banner | silent fail |
| pickSession | toast | auto-pick silent |
| empty | `—` / empty copy | sample data |

## §6 Accessibility / device

| | |
|--|--|
| iOS | sim 6.9" · LargeTitle · 44pt CTA |
| Android | emulator · Material list · 48dp |
| Dual | cùng zone ids · cùng VN copy |
| Empty | `—` · không placeholder mẫu |

## §7 Risks

| Risk | Mitigation |
|------|------------|
| Copy segment từ tuan-duong | Hub inspect standalone |
| Show checkInCount | GAP-TK-CTX-05 ẩn native |
| POST begin trên hub | Owner `tuan-kiem-mo-dot` |
| Gộp Activity | ≠ cuc/hoat-dong |

## §8 Gaps design PASS

| GAP | Design |
|-----|--------|
| GAP-MOB-TK-HUB-01 | Native route + `#sc-tuan-kiem` |
| GAP-MOB-TK-HUB-02 | GET only · CTA → mo-dot |
| GAP-MOB-TK-HUB-03 | Work tiles → siblings |
| GAP-MOB-TK-HUB-04 | Không FilterBar/CRUD |
| GAP-MOB-TK-HUB-05 | Ẩn check-in KPI · live DTO |

## §9 Handoff

- Prototypes dual · `html-to-native-map.md` · SA giữ Patrol proxy  
- e2e = QA only · Step 4b N/A  

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-design-mobile |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | 2026-11-20T05:55:00.000Z |
| versionGate | ok |
| contentHash | sha256:a7c3e91f2b84d056e1f90c4a8b6d2e7f3c1a9b0d5e8f4a2c7b1d6e0f9a3c5d8 |

---
<!-- Version meta: skillId=agent-design-mobile skillVersion=2026.11.18.1 schemaVersion=1 -->
