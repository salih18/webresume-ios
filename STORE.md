# App Store Connect prep (WebResume for iPhone)

Prepared 2026-12-17 from the code as it is (webresume `dev` + PRs #646, #653). Re-check every item
against App Store Connect on the day of submission: Apple changes forms and sizes.

## 1. App record

| Field | Proposal |
|---|---|
| Name (30) | WebResume: Resume Builder |
| Subtitle (30) | CV maker, PDF and job tracker |
| Bundle id / SKU | `live.webresume.app` / `webresume-ios` |
| Seller | the owner's own name (individual account) |
| Category | Business (secondary: Productivity) |
| Price | Free, with in-app purchases (Pro monthly, yearly, passes; webresume `docs/apple-billing.md`) |
| Devices | iPhone only (`TARGETED_DEVICE_FAMILY = 1`): no iPad screenshots needed |
| Privacy policy URL | https://webresume.live/privacy |
| Support URL | https://webresume.live/help |
| Export compliance | HTTPS only → exempt; `ITSAppUsesNonExemptEncryption = false` is in Info.plist |
| Age rating | Answer the questionnaire honestly: user-generated content (published résumés) and messages from strangers (contact form), no unrestricted web (other sites open in Safari). Expect 12+ or 13+ (Apple's 2025 age bands); the owner confirms. |

## 2. Screenshots

- **Required: 6.9-inch iPhone, 1320 × 2868 portrait** (iPhone 16 Pro Max / 17 Pro Max simulator).
  Apple scales it for smaller iPhones. 1 to 10 images; plan 6.
- Optional: 6.5-inch (1284 × 2778 or 1242 × 2688) only if App Store Connect asks for it.
- Plan (real app, simulator, TEST site with the demo account, no invented UI):
  1. A finished résumé in the editor
  2. Design picker (150+ designs)
  3. Download PDF → iOS share sheet (Files, Mail, AirDrop): the native part
  4. Copilot / AI edit of a section
  5. Jobs tracker with a saved job and its letter
  6. Offline: résumés readable without internet
- Text on the frames in English only for v1; localised sets later (the site has ms, id, zh).
- App preview video: optional, skip for v1.

## 3. App Privacy ("nutrition labels")

From what the code and the privacy policy (webresume `docs/legal/privacy-policy-2026-08.md`) actually do.
**Tracking: No.** The Google tag is never loaded in the app (webresume #646), there is no ads SDK and
no data broker, so no App Tracking Transparency prompt.

Data **linked to the user**, purpose **App Functionality** unless noted:

| Apple category | Type | Why |
|---|---|---|
| Contact Info | Name, Email Address | account (Keycloak), receipts, notices |
| User Content | Photos or Videos | the résumé photo (and an optional résumé video link) |
| User Content | Other User Content | résumés, cover letters, tracked jobs, notes, inbox messages; sent to the AI provider (Google Gemini, OpenAI as backup) on our behalf |
| Identifiers | User ID | the account id |
| Purchases | Purchase History | Pro bought through the App Store, Stripe or Google Play (from the IAP launch) |
| Usage Data | Product Interaction | purpose **Analytics**: activation funnel steps (`funnel_events`), AI token counts |
| Other Data | Other Data Types | the country declared at sign-up (decides which AI provider processes the data) |

Not collected by the app: location (the IP-derived country is used per request and not stored),
contacts, health, financial info (Apple and Stripe take the payment), browsing history,
diagnostics/crash data (no crash SDK; add a row if one is ever added), sensitive info (not asked for).
Visitors to published résumés use the website, not the app: outside the app's label.

Third-party SDKs in the app: Capacitor plugins only (Filesystem, Share, Haptics, App, SplashScreen,
PushNotifications, NativePurchases); none collects data. `PrivacyInfo.xcprivacy` declares no tracking,
file timestamps (C617.1) and UserDefaults (CA92.1).

## 4. Review notes (draft for the "Notes" field)

> WebResume is a résumé builder. Sign in with the demo account below; it has one sample résumé.
>
> Native features: Download PDF opens the iOS share sheet (save to Files, print, AirDrop, Mail); the
> résumé photo uses the system photo picker and camera; the last 10 opened résumés can be read offline
> (turn on Airplane Mode and relaunch); haptic feedback on save; swipe from the left edge to go back.
>
> Purchases: Pro is sold only through In-App Purchase (Account → Subscription). The free plan works
> without paying. Restore Purchases is on the same screen.
>
> Sign-in: email and password. There is no third-party sign-in in the iPhone app.
>
> Account deletion: Account → Danger Zone → Delete my account (asks for the password).
>
> User-generated content: published résumés can be reported from the public page; résumé owners can
> report and block a message sender from their inbox.

The purchase sheet and the inbox report/block **do not exist yet**: see §6.

## 5. Demo account

- Not `reviewer@webresume.live` (that one belongs to the OpenAI app review).
- Plan: the owner signs up normally on **production** shortly before submission (ordinary sign-up, no
  Keycloak admin change) with an address the owner can read, e.g. `appreview@` on an owned domain. The
  password is kept in our secret store, never in chat or a repo.
- Keep it on the **free plan**, so the reviewer sees the purchase sheet and can buy in Apple's Sandbox
  (no money; the server accepts Sandbox, `docs/apple-billing.md` §5).
- Pre-create one sample résumé and one tracked job; no real person's data.
- After approval: keep it (Apple reviews every update), reset its résumé before each submission.

## 6. Must exist before the first submission

1. **Purchase sheet in the app** (webresume, next PR): Apple prices, period, auto-renew text, cancel
   instructions, Terms + Privacy links, Restore Purchases (guideline 3.1.2).
2. **Report and block a message sender** in the inbox (guideline 1.2: apps with user-generated content
   need a way to report content and block abusive users). Public résumés already have "Report this
   résumé"; inbox messages have neither.
3. **Sign in with Apple** only if a third-party sign-in comes back into the app (4.8). Today the app
   offers email only, so it is not required.
4. A compiled build: a Mac, or the simulator workflow after the cost check, then TestFlight on a real iPhone.
