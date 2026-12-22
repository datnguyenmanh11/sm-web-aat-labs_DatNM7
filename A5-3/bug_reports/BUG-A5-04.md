# BUG-A5-04 – Payment method list contains an invalid option "Errror 304 - Missing Payment Gateway"

| Field | Value |
|---|---|
| **Severity / Priority** | Minor / P2 – an extra, misspelled option that looks like an error is offered as a payment method. What happens if it is submitted is unknown (not tested, see Notes) |
| **Requirement** | REQ-SF-13 (exactly 5 payment methods: Bank Transfer, Cash on Delivery, Credit Card, Buy Now Pay Later, Gift Card) |
| **Environment** | with-bugs.practicesoftwaretesting.com (v5.0 with bugs), compared with practicesoftwaretesting.com (standard, guest checkout). Built-in Chromium browser, 2026-12-22 |
| **Status** | Open |
| **Reproducibility** | 2/2 (20:30, 20:31) |

## Preconditions
Signed in with a test account. The cart has at least 1 in-stock product. The billing address is valid; fictional data was used (12 Test Street, Testville, Test State, Vietnam, 99999).

## Steps to reproduce
1. Go to the cart and click **Proceed to checkout**.
2. At step 2 (signed in), click **Proceed to checkout**.
3. At step 3, keep the valid address and click the proceed button.
4. At step 4 "Payment", open the **payment method** dropdown.

## Expected result
Only the 5 methods from REQ-SF-13 are listed, as on the standard build (E-10).

## Actual result
A 6th option, **"Errror 304 - Missing Payment Gateway"** (`value="error"`), is listed and can be selected like a normal method (E-09, E-10).

## Evidence
- E-09 – with-bugs Payment step with the invalid option selected
- E-10 – option lists of with-bugs and the standard build
- E-15 – source comparison (option hard-coded in the template, outside the `PaymentMethods` loop)

## Notes (RCA link)
See `A5-3/RCA_Worksheet.md` § BUG-A5-04. **Confirm** was not clicked, to avoid creating an order. The backend behaviour for `payment_method = "error"` is an open question for Dev and should be retested on a disposable test account.
