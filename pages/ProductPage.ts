import { Page, Locator, expect } from '@playwright/test';

// Trang chi tiết sản phẩm Toolshop. data-test đã xác nhận trên Toolshop v5.0 (05/12/2026):
// product-name, unit-price, quantity, increase-quantity, decrease-quantity, add-to-cart, out-of-stock, cart-quantity.
export class ProductPage {
  readonly quantity: Locator;
  readonly addToCartButton: Locator;
  readonly unitPrice: Locator;
  readonly outOfStock: Locator;
  readonly cartBadge: Locator;

  constructor(private page: Page) {
    this.quantity = page.getByTestId('quantity');
    this.addToCartButton = page.getByTestId('add-to-cart');
    this.unitPrice = page.getByTestId('unit-price');
    this.outOfStock = page.getByTestId('out-of-stock');
    this.cartBadge = page.getByTestId('cart-quantity');
  }

  /** Mở trang chủ, bấm vào sản phẩm theo tên chính xác, chờ trang chi tiết hiển thị đúng sản phẩm. */
  async openProductByName(name: string) {
    await this.page.goto('/');
    await this.page.getByTestId('product-name').filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) }).first().click();
    await expect(this.page.getByTestId('product-name')).toHaveText(name);
    await expect(this.addToCartButton).toBeVisible();
  }

  /** Giữ tên hàm của starter để tương thích. */
  async openFirstProductByName(name: string) {
    await this.openProductByName(name);
  }

  async setQuantity(n: number) {
    await this.quantity.fill(String(n));
  }

  async addToCart() {
    await this.addToCartButton.click();
    await expect(this.page.getByText('Product added to shopping cart.')).toBeVisible();
  }

  /** Mở sản phẩm, đặt số lượng, thêm vào giỏ – dùng cho fixture và các test cần giỏ có sẵn hàng. */
  async addProductToCart(name: string, qty = 1) {
    await this.openProductByName(name);
    if (qty !== 1) await this.setQuantity(qty);
    await this.addToCart();
    await expect(this.cartBadge).toHaveText(String(qty));
  }
}
