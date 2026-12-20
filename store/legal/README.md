# Privacy policy, support and account-deletion pages

Both stores need a public **privacy policy URL** and a **support URL**. Google Play
also needs a **web page where people can ask for their account to be deleted** without
the app installed.

## Where they should live (proposal)

On menudock.io, one set per restaurant, generated from the restaurant's MenuDock
record by `momiah/menudock-admin`:

- `https://menudock.io/apps/<slug>/privacy`
- `https://menudock.io/apps/<slug>/support`
- `https://menudock.io/apps/<slug>/delete-account`

Why not on each restaurant's own website:
- The pages describe how the app and MenuDock's servers handle data, which is the same
  for every restaurant.
- Generating them from config keeps "adding a restaurant is config only" true.
- The URLs stay working even if a restaurant changes its website.

Each page is branded with the restaurant's name and logo, and names the restaurant as
the business customers deal with.

The texts below are **drafts for your solicitor**. Words in `[square brackets]` need
filling in.

- `privacy-policy.md`
- `support.md`
- `delete-account.md`

## Questions for the solicitor

1. **Controller / processor.** The drafts assume the **restaurant is the data
   controller** (customers order from it and it publishes the app) and **MenuDock is
   its processor**. That needs a written data processing agreement between MenuDock
   and each restaurant (UK GDPR Art. 28). Is that the right split?
2. **ICO fee.** Does Taco Monster (and MenuDock) need to pay the ICO data protection fee?
3. **International transfers.** Firebase runs in Google's `us-central1` region (USA),
   and Stripe is a US company. What transfer mechanism should be named (e.g. UK
   Extension to the EU-US Data Privacy Framework, or the IDTA / Addendum)?
4. **Retention.** Order records are kept, without the customer's details, after an
   account is deleted. How long must they be kept for tax and accounting (the draft
   says 6 years)?
5. **Shared login.** One MenuDock login works across every MenuDock restaurant's app.
   Deleting a Taco Monster account deletes the login unless the person also uses
   another restaurant's app. Does the policy explain that clearly enough?
