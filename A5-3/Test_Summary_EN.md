# Test Summary Report – Cart & Checkout (SM-WEB) – 22 Dec 2026 (T04)

**Prepared by:** DatNM7 (AI-Augmented Tester)
**Audience:** SaoMai Tools – Product Owner / project management

## 1. Scope & objectives
- **Feature:** Cart & Checkout, UI flow: product detail → cart → sign-in → billing address → payment. Requirements in scope: REQ-SF-01, 02, 03, 04, 10, 11, 12, 13, 14.
- **Build / environment:**
  - Build under test: Toolshop "v5.0 with bugs" (https://with-bugs.practicesoftwaretesting.com).
  - Reference build: the standard Toolshop build (https://practicesoftwaretesting.com).
  - Browser: Chromium-based built-in browser, desktop.
  - Test account: the trainee's own test account. All address and payment data was fictional.
- **Test type:** exploratory and requirement-based manual checks, with side-by-side comparison against the standard build. Five defects were then analysed in depth (root-cause analysis).
- **Objective:** find, reproduce and analyse defects in Cart & Checkout, and give a quality status for the release decision.

## 2. Test execution

| Planned | Executed | Passed | Failed | Blocked |
|---|---|---|---|---|
| 13 | 12 | 5 | 7 | 1 |

| # | Check | Requirement | Result |
|---|---|---|---|
| 1 | "+" button increases quantity on product page | REQ-SF-01 | Failed – BUG-A5-01 |
| 2 | Add a new product to the cart (correct line + success message) | REQ-SF-01 | Failed – BUG-A5-02 (item is added, but an error toast is shown) |
| 3 | Add the same product again → quantities are summed | REQ-SF-01 | Failed – BUG-A5-02 |
| 4 | Out-of-stock product cannot be added | REQ-SF-02 | Passed |
| 5 | Change quantity in cart → line total and cart total recalculated | REQ-SF-04 | Failed – cart total is correct, line total always shows "$00.00" (OBS-01, not yet logged) |
| 6 | Remove a cart line → line removed, total recalculated | REQ-SF-04 | Failed – BUG-A5-03 |
| 7 | Checkout order: cart → sign-in → address → payment; cannot skip an invalid step | REQ-SF-10 | Passed |
| 8 | Not signed in → sign-in/register form at step 2 | REQ-SF-11 | Passed |
| 9 | Empty postcode → cannot continue, field error shown | REQ-SF-12 | Passed |
| 10 | Empty state → cannot continue, field error shown | REQ-SF-12 | Passed |
| 11 | Exactly 5 payment methods offered | REQ-SF-13 | Failed – BUG-A5-04 |
| 12 | Each payment method shows its own fields | REQ-SF-13 | Failed – BUG-A5-05 |
| 13 | Successful payment creates an invoice with a unique number | REQ-SF-14 | **Blocked** – order not submitted on purpose (payment step is defective, and the shared test account should not create orders). Retest on a disposable test account after BUG-A5-05 is fixed. |

**Check:**
- Executed 12 = 5 passed + 7 failed.
- Planned 13 = 12 executed + 1 blocked.
- The automated UI/API suites from earlier labs (A4-3, A7-3) were **not** run against this build in this session. This is listed as a residual risk.

## 3. Coverage
- **Requirements covered:** 7 / 9 in-scope requirements (**77.8 %**). A requirement counts as covered if at least one check above was executed for it.
- **Not covered:**
  - REQ-SF-03 (quantity limit 1–10). Toolshop is known to allow up to 99, which is an open question carried over from earlier labs, so it was not re-tested here.
  - REQ-SF-14 (invoice), blocked (see section 2).
- Benchmark coverage is not applicable to this lab.

## 4. Defects

| Severity | Open | Fixed | Total |
|---|---|---|---|
| Critical | 0 | 0 | 0 |
| Major | 3 | 0 | 3 |
| Minor | 2 | 0 | 2 |
| **Total** | **5** | **0** | **5** |

| ID | Title | Severity / Priority | Business impact |
|---|---|---|---|
| BUG-A5-02 | Re-adding a product replaces its quantity (3 → 1) instead of adding to it | Major / P1 | Customers can silently order fewer items than intended, and they see an error message even when the add succeeds |
| BUG-A5-03 | Remove (X) button does not remove the cart line | Major / P1 | Customers cannot correct their cart before paying, which risks abandoned or wrong orders |
| BUG-A5-05 | Payment fields do not change with the selected method | Major / P1 | Card payers cannot enter card details, and Cash on Delivery customers are asked for bank account data |
| BUG-A5-01 | Quantity "+" button does nothing | Minor / P2 | Users must type the quantity; this is a usability issue with a workaround |
| BUG-A5-04 | Extra payment option "Errror 304 - Missing Payment Gateway" | Minor / P2 | Looks unprofessional; the effect of submitting it is unknown |

**Top risks:** the cart can hold the wrong quantities (BUG-A5-02, BUG-A5-03), and the payment step cannot collect the right data for 4 of the 5 methods (BUG-A5-05).

**Other observations, not yet logged as defects:**
- OBS-01: line total shows "$00.00" (REQ-SF-04).
- OBS-02: the delete column header reads "Total".
- OBS-03: the address-step button has no label.
- OBS-04: spelling errors ("Blliling Adress", "Contakt", "Reltded products").
- OBS-05: the "Home" menu link opens the Contact page.
- OBS-06: "Add to favourites" overlaps "Add to cart" on the product page.

These should be triaged with the Dev Lead.

## 5. AI usage
- **What AI was used for:** Gemini (`gemini-3.5-flash-lite`, free tier, via Google Colab) proposed root-cause hypotheses for the 5 defects (prompt PR-A5-01 v1.0, temperature 0.2).
- **What AI received:** only black-box observations (UI, DOM, browser storage, comparison with the standard build). No personal data, credentials or source code were sent.
- **Hypothesis results:**
  - 15 hypotheses proposed.
  - 5 kept after verification (**acceptance rate 33 %**).
  - 1 merged as a duplicate.
  - 9 rejected with evidence.
- **Issues found in the AI output:**
  - In 2 cases the AI rated a hypothesis "High" without supporting evidence, for example a backend-API cause when no network request had been observed.
  - The AI could not separate "ignored" from "overwritten" for BUG-A5-02. A discriminating test (3 → 1) settled it.
- **Verification:** every root cause in the RCA worksheet was verified against screenshots, browser data, the standard build and the public source code of both builds. A Claude assistant helped with browser operation and with drafting; all facts and figures were checked against the evidence files.

## 6. Residual risks & recommendation
**Residual risks:**
- Invoice creation (REQ-SF-14) is untested, and so is the backend behaviour for the invalid payment option.
- The "–" quantity button is probably affected by the same cause as BUG-A5-01, but this has not been verified.
- The automated A4-3/A7-3 suites have not been run on this build.
- Six observations are still untriaged.

**Recommendation:** we recommend **No-Go** for Cart & Checkout on this build until the three Major defects (BUG-A5-02, BUG-A5-03, BUG-A5-05) are fixed and retested. After that, run a focused regression of:
- cart add, update and remove;
- all five payment methods, including invoice creation on a disposable test account.

The two Minor defects can be scheduled with PO agreement.

**The final release decision belongs to the Product Owner.**
