# Dev — Implement iOS — chup-hien-truong

| Field | Value |
|-------|-------|
| feature | `chup-hien-truong` |
| platform | iOS |
| this role | `dev` · `/agent-dev-ios` · `/dev-ios-swiftui` · `/dev-ui-review` |
| status | **confirmed** |
| changeScope | `new_page` (BY-URL owner · reuse `#sc-vis-capture`) |
| packKind | **`sheet`** → screen ship |
| taskId | `task_f3cb703b` |
| updatedAt | `2026-11-20T02:50:00.000Z` |
| autoApprove | ON |
| contentHash | sha256:chup-hien-truong-control-hint-20261120 |
| Step 4b | **SKIP** (DTO live · SA/TL) |

## Shipped (T-IOS-CHT · T-CHT-01…06)

| Area | Path / note |
|------|-------------|
| Surface | Reuse `Presentation/Features/VisCapture/*` · `#sc-vis-capture` · `DES-MOB-VIS-CAPTURE` · **≠** delete peer `vis-capture` |
| BY-URL | Owner slug `/chup-hien-truong` · peer alias `/vis-capture` · `FeatureDeepLink.isChupHienTruong` · `AppRouter.openChupHienTruong` |
| Entry | `incident-list` banner `#i-camera` → push · deep link / loginNext → tab `.incident` + push · AI hub chip = shared_action same route |
| PhotoRow | still PhotoGeo / camera · `#i-camera` · zone `photos` · **cấm** continuous finder |
| Rows | Loc / Acc / Class / Sev · GPS Acc≤30 gate · live `patrol/sessions` stamp |
| CTAs | **Gắn sự cố** Primary · **Bỏ qua** Secondary · pop list |
| validationBanner | Pattern B `LinmBanner` · Acc>30 / detect fail / offline queue / attach fail |
| gpsDeny | `GpsDenyModal` · zone `gpsDeny` · DES-MOB-GPS-DENY |
| API | App→Bff only · `POST ai-vision/detect` · optional uploads · `GET patrol/sessions` · `POST incident/incidents` · offline `.incident` |
| Privacy | Info.plist camera/location copy nhận diện mặt đường / chụp hiện trường |

## Build gate

| Check | Result |
|-------|--------|
| `xcodegen generate` | **PASS** |
| `xcodebuild` dest iPhone 17 Pro | **PASS** |
| Invent `chup-hien-truong*` API | **none** |
| Step 4b / ERP.* / mfeStdUrl | **none** |
| BFF | catch-all · `dotnet build` PASS |

## Version meta

| Field | Value |
|-------|-------|
| skillId | agent-dev-ios |
| skillVersion | 2026.11.18.1 |
| schemaVersion | 1 |
| generatedAt | `2026-11-20T02:50:00.000Z` |

---
<!-- Version meta: skillId=agent-dev-ios skillVersion=2026.11.18.1 schemaVersion=1 -->
