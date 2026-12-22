# BUG-A5-03 – Remove (X) button in the cart does not remove the line

| Field | Value |
|---|---|
| **Severity / Priority** | Major / P1 – the customer cannot remove an item, so the cart total cannot be corrected before checkout |
| **Requirement** | REQ-SF-04 (change quantity or remove a line; totals recalculate immediately) |
| **Environment** | with-bugs.practicesoftwaretesting.com (v5.0 with bugs), compared with practicesoftwaretesting.com (standard). Built-in Chromium browser, 2026-12-22 |
| **Status** | Open |
| **Reproducibility** | 2/2 sessions (20:22 – 4 clicks on 2 lines; 20:32 – Slip Joint Pliers line) |

## Preconditions
The cart has at least 2 lines, for example Combination Pliers, Pliers, Bolt Cutters and Slip Joint Pliers, each with quantity 1.

## Steps to reproduce
1. Open the cart (cart icon → step 1 "Cart").
2. Note the number of lines and the cart total ($83.74 in the example above).
3. Click the red **X** button on the **Slip Joint Pliers** line.

## Expected result
The line disappears and the total is recalculated ($74.57). The standard build shows "Product deleted." and removes the line (E-08).

## Actual result
The line is still shown and the total is unchanged ($83.74). `sessionStorage['cart']` does not change, no network request is sent and no console error appears. The button only changes colour while pressed (E-07).

## Evidence
- E-07 – with-bugs cart after clicking X (line still present)
- E-08 – with-bugs observations per click + standard build before deletion (toast "Product deleted.")
- E-15 – source comparison (`<a class="btn btn-danger">` has no `(click)` binding in the with-bugs build)

## Notes (RCA link)
See `A5-3/RCA_Worksheet.md` § BUG-A5-03. Root cause (well-founded hypothesis): the cart template lost the `(click)` binding on the remove button. `delete()` and `CartService.deleteItem()` exist but are never called.
