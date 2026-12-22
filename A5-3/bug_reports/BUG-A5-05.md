# BUG-A5-05 – Payment step shows the same "Account name / Account number" fields for every payment method

| Field | Value |
|---|---|
| **Severity / Priority** | Major / P1 – customers paying by Credit Card cannot enter card number, expiry date or CVV, and Cash on Delivery customers are forced to enter bank account data. The payment data collected does not match the chosen method |
| **Requirement** | REQ-SF-13 (each method shows its own fields – SRS section 3.3) |
| **Environment** | with-bugs.practicesoftwaretesting.com (v5.0 with bugs), compared with practicesoftwaretesting.com (standard, guest checkout). Built-in Chromium browser, 2026-12-22 |
| **Status** | Open |
| **Reproducibility** | 3/3 method selections (Credit Card, Cash on Delivery, invalid option; 20:30–20:31) |

## Preconditions
Same as BUG-A5-04: signed in, cart not empty, valid fictional billing address, at step 4 "Payment".

## Steps to reproduce
1. At step 4 "Payment", select **Credit Card** and look at the input fields.
2. Select **Cash on Delivery** and look at the input fields again.

## Expected result
- **Credit Card** shows Credit Card Number, Expiration Date, CVV and Card Holder Name.
- **Cash on Delivery** needs no extra fields.

The standard build behaves this way (E-13, E-14).

## Actual result
Both methods show only **"Your Account name \*"** and **"Your Account number \*"**, and both are required (E-11, E-12). The fields never change when another method is selected.

## Evidence
- E-11 – with-bugs, Credit Card selected
- E-12 – with-bugs, Cash on Delivery selected
- E-13 – standard build, Credit Card fields
- E-14 – field lists per method on both builds
- E-15 – source comparison (with-bugs template has fixed fields; the standard build uses `@if` blocks per method)

## Notes (RCA link)
See `A5-3/RCA_Worksheet.md` § BUG-A5-05. Root cause (well-founded hypothesis): the with-bugs Payment template has no conditional rendering by `payment_method`.

"Older sprint / environment difference" was considered and not accepted as a reason to downgrade, because the behaviour violates REQ-SF-13. No order was submitted.
