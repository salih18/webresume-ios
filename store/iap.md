# In-app purchases

The ids are fixed in the site (`src/lib/apple/products.ts`); type them exactly. Prices are ours, to be
confirmed by the account holder; choose Apple's nearest price point, base storefront United States. The
app always shows Apple's localised price.

Subscription group: **WebResume Pro** (display name "WebResume Pro").

| Product id | Type | Reference name | Display name [30] | Description [45] | Duration | USD | MYR |
|---|---|---|---|---|---|---|---|
| `pro_yearly` | Auto-Renewable (level 1) | Pro yearly | Pro Yearly | All designs, PDF downloads and job tools | 1 year | 90.00 (or 89.99) | 179 |
| `pro_monthly` | Auto-Renewable (level 1) | Pro monthly | Pro Monthly | All designs, PDF downloads and job tools | 1 month | 9.99 | 24.90 |
| `week_pass` | Non-Renewing Subscription | 7-day pass | 7-Day Pass | Pro for 7 days. Does not renew | 7 days | 4.99 | 11.90 |
| `job_seeker_month` | Non-Renewing Subscription | Job seeker month | Job Seeker Month | Pro for 30 days, once. Does not renew | 30 days | 2.99 | 12.90 |

Put monthly and yearly on the same level: they give the same features, so switching is a crossgrade.

`job_seeker_month` is once per account: the server refuses a second one. Decide whether to list it at all
in v1; leaving it out needs no code change, the app shows only products Apple returns.

**Review screenshot** (one per product, required): the purchase screen with that product visible. The
draft is in `store/screenshots/` once taken; the final one must show Apple's real prices (simulator with
a StoreKit configuration, or TestFlight with a Sandbox account).

**Review note for each:** "Open the profile menu > Account. The product is listed there."

The first products are submitted **together with the first app version**.
