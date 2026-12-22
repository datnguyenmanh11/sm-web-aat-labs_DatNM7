# BUG-A5-01 – Quantity "+" button on the product detail page does not increase the quantity

| Field | Value |
|---|---|
| **Severity / Priority** | Minor / P2 – the customer can still type the quantity manually, but the main control for REQ-SF-01 does not work |
| **Requirement** | REQ-SF-01 (add to cart with a selectable quantity) |
| **Environment** | with-bugs.practicesoftwaretesting.com (v5.0 with bugs), compared with practicesoftwaretesting.com (standard). Built-in Chromium browser, 2026-12-22 |
| **Status** | Open |
| **Reproducibility** | 2/2 sessions (20:16, 20:32) |

## Preconditions
Any in-stock product. Signing in is not needed.

## Steps to reproduce
1. Open the home page and click **Combination Pliers**.
2. Check that the quantity box shows `1`.
3. Click the **+** button (`data-test="increase-quantity"`) twice.

## Expected result
The quantity box shows `3`, as on the standard build (E-02). REQ-SF-01 says the customer can choose a quantity N.

## Actual result
The quantity box still shows `1` (E-01). The button is enabled and the click lands on it. No network request is sent and no new console error appears. Typing `3` into the box works as a workaround.

## Evidence
- E-01 – with-bugs, quantity still 1 after clicking "+" twice
- E-02 – standard build, quantity 3 after clicking "+" twice
- E-03 – DOM values per run (with-bugs and standard)
- E-15 – source comparison (`plus()` is empty in the with-bugs build)

## Notes (RCA link)
See `A5-3/RCA_Worksheet.md` § BUG-A5-01. The likely root cause is that `ProductDetailComponent.plus()` has an empty body. `minus()` is empty too, so the "–" button is probably affected as well. This has not been checked by black-box test yet (open question for Dev).
