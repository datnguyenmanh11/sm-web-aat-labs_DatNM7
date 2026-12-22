# BUG-A5-02 – Adding a product that is already in the cart replaces its quantity instead of adding to it

| Field | Value |
|---|---|
| **Severity / Priority** | Major / P1 – the cart silently ends up with the wrong quantity (it can even go down, 3 → 1), and an error toast is shown |
| **Requirement** | REQ-SF-01 (the cart must contain N **more** units after "Add to cart") |
| **Environment** | with-bugs.practicesoftwaretesting.com (v5.0 with bugs), compared with practicesoftwaretesting.com (standard). Built-in Chromium browser, 2026-12-22 |
| **Status** | Open |
| **Reproducibility** | 3/3 (Pliers 20:21, Slip Joint Pliers 20:24, Combination Pliers 20:32) |

## Preconditions
The cart already contains **Combination Pliers** with quantity **3**. Signing in is not needed.

To set this up from an empty cart: open Combination Pliers, type `3` in the quantity box (the "+" button is broken, see BUG-A5-01) and click **Add to cart**.

## Steps to reproduce
1. Open the **Combination Pliers** product page. Leave the quantity at `1`.
2. Click **Add to cart**.
3. Open the cart (cart icon → step 1 "Cart").

## Expected result
Combination Pliers has quantity **4** (3 + 1), the cart icon goes up by 1, and the success toast "Product added to shopping cart." appears. The standard build behaves this way (E-06).

## Actual result
- Combination Pliers has quantity **1**, so the quantity went down from 3. The cart total is calculated with quantity 1 (E-04, E-05).
- A red toast "Oeps, something went wrong." appears.
- With an existing quantity of 1, the quantity simply stays at 1 (Pliers, Slip Joint Pliers).

## Evidence
- E-04 – with-bugs cart after re-adding (Combination Pliers 3 → 1)
- E-05 – `sessionStorage['cart']` before/after for 3 runs; no network request
- E-06 – standard build, quantity 1 + 3 = 4
- E-16 – "Oeps" toast shown even when a **new** product is added successfully
- E-15 – source comparison (`addItem()` → `updateQuantity()` assigns the new value)

## Notes (RCA link)
See `A5-3/RCA_Worksheet.md` § BUG-A5-02. Root cause (well-founded hypothesis): `CartService.addItem()` reuses the replace-style `updateQuantity()` for products already in the cart.

Secondary cause: `addToCart()` always shows the error toast, even after a successful add. Dev Lead to decide whether the toast should be a separate ticket.
