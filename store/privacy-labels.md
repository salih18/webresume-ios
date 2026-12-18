# App Privacy ("nutrition label") answers

From what the site's code and privacy policy do (https://webresume.live/privacy).

**Do you collect data? Yes. Tracking: No.** The Google tag is not loaded in the app, there is no ad SDK
and no data broker, so there is no App Tracking Transparency prompt.

Every row below: **linked to the user's identity**, **not used for tracking**.

| Apple category | Data type | Purpose | What it is |
|---|---|---|---|
| Contact Info | Name | App Functionality | account, résumé |
| Contact Info | Email Address | App Functionality | account, receipts, notices |
| Contact Info | Phone Number | App Functionality | if written into a résumé |
| Contact Info | Physical Address | App Functionality | if written into a résumé |
| User Content | Emails or Text Messages | App Functionality | messages received from the public page; a reported one is kept for review |
| User Content | Photos or Videos | App Functionality | résumé photo |
| User Content | Other User Content | App Functionality | résumés, cover letters, tracked jobs, notes, AI chats, interview practice |
| Identifiers | User ID | App Functionality | account id |
| Purchases | Purchase History | App Functionality | which plan was bought, and where |
| Usage Data | Product Interaction | Analytics, App Functionality | sign-up and activation steps, AI usage counts |
| Other Data | Other Data Types | App Functionality | country declared at sign-up (decides AI data processing) |

**Not collected:** precise or coarse location (the country derived from the IP address is used for the
request and not stored), health, financial info (Apple takes the payment), contacts, browsing history,
search history (job searches are not saved to the account), sensitive info, audio, crash or performance
data (no crash SDK).

The AI text features send résumé content to Google (Gemini), with OpenAI as backup, to provide the
feature. That is a processor working for us, declared above under User Content; the app and the privacy
policy also have to say so (guideline 5.1.2(i)): sign-up asks for consent to AI processing.

SDKs in the app: Capacitor plugins only. None collects data.

Re-check this table if any of these is added: push notifications (Device ID token), a crash reporter,
voice recording (Audio Data, and `NSMicrophoneUsageDescription` in Info.plist).
