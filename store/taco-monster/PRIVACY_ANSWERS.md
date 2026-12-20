# Taco Monster: Google Play Data safety and Apple privacy labels (draft)

Based on what the app and MenuDock's servers actually handle, as of this commit:

| Data | Where it's stored | Why |
| --- | --- | --- |
| Name, email | Firebase Auth + `restaurants/taco-monster/customers/{uid}` | Account, loyalty |
| Phone number | On each order (`orders/{id}.contactNumber`), entered at checkout | So the restaurant can call about the order |
| Order history (items, totals, status) | `orders/{id}` | Making and tracking orders, points |
| Loyalty points and history | `customers/{uid}` + `pointsHistory` | Loyalty |
| Firebase user id | Firebase Auth | Account |
| Card details | **Stripe only**, entered on Stripe's own checkout page in the browser. The app and MenuDock never see them | Payment |

The app has **no** analytics, advertising, crash reporting, location, contacts,
photos, or device/advertising IDs. It doesn't show ads and doesn't track users across
apps. **If any of that changes (e.g. adding Crashlytics or push notifications), these
answers must change too.**

## Google Play → App content → Data safety

**Overview questions**
- Does your app collect or share any of the required user data types? **Yes**
- Is all of the user data collected by your app encrypted in transit? **Yes** (HTTPS only)
- Do you provide a way for users to request that their data is deleted? **Yes**:
  in the app (My Account → Delete account) and at the account deletion URL.
- Account creation: **My app allows users to create an account** (email and password).
  Delete account URL: `https://menudock.io/apps/taco-monster/delete-account`

**Data types: Collected = Yes, Shared = No for all**

| Category → type | Collected | Shared | Processed ephemerally? | Required or optional | Purposes |
| --- | --- | --- | --- | --- | --- |
| Personal info → Name | Yes | No | No | Required | App functionality, Account management |
| Personal info → Email address | Yes | No | No | Required | App functionality, Account management |
| Personal info → Phone number | Yes | No | No | Required (to order) | App functionality |
| Personal info → User IDs | Yes | No | No | Required | App functionality, Account management |
| Financial info → Purchase history | Yes | No | No | Required (to order) | App functionality |
| App activity → Other actions (loyalty points) | Yes | No | No | Required | App functionality |

Why "Shared: No":
- Google doesn't count data sent to a **service provider** that processes it on the
  developer's behalf as "sharing". Firebase (Google Cloud) and MenuDock, if Taco
  Monster is the publisher, are service providers.
- **Card details aren't declared:** Google's guidance says an app that sends people to
  a payment service, where they enter details under that service's own terms and the
  app never sees them, needn't declare that service's collection. That's how Stripe
  Checkout works here.
- **To confirm with your solicitor:** Stripe also gets the customer's name and email
  for the receipt. Treating that as a service-provider transfer is my reading, not a
  legal opinion.

## Apple → App Store Connect → App Privacy

- Do you or your third-party partners collect data from this app? **Yes**
- Tracking: **No**. Nothing is used to track people across other companies' apps or
  websites, and there's no advertising.

**Data Linked to You** (all used for **App Functionality**, none for tracking):

| Apple category | Data type |
| --- | --- |
| Contact Info | Name, Email Address, Phone Number |
| Purchases | Purchase History |
| Identifiers | User ID |
| Other Data | Other Data Types (loyalty points balance and history) |

**Card details:** not listed. They're entered on Stripe's checkout page, opened in
the system browser sheet, and the app never receives them. If App Review asks, the
answer is that Stripe is the merchant of record for the card details. **Solicitor /
second check:** some developers declare Financial Info → Payment Info anyway, to be
cautious. It's harmless to add if you'd rather.

Sources: Google Play Console Help, "Provide information for Google Play's Data
safety section" (answer 10787469); Apple App Store Connect Help, App privacy details.
