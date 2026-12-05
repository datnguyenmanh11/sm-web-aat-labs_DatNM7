import { Page, Locator, expect } from '@playwright/test';

// Các bước checkout của Toolshop: giỏ hàng → đăng nhập/khách → địa chỉ → thanh toán.
// data-test đã xác nhận trên Toolshop v5.0 (05/12/2026):
//  bước 1 (giỏ): product-title, product-quantity, product-price, line-price, cart-total, proceed-1
//  bước 2: email, password, login-submit; tab role=tab "Continue as Guest"; guest-email, guest-first-name,
//          guest-last-name, guest-submit, proceed-2-guest
//  bước 3: country (select), postal_code, house_number, street, city, state, proceed-3
//  bước 4: payment-method (select), bank_name, account_name, account_number, credit_card_number,
//          expiration_date, cvv, card_holder_name, monthly_installments, gift_card_number, validation_code,
//          finish, payment-success-message
// Ngoại lệ: nút xóa dòng giỏ hàng (<a class="btn btn-danger"> không có data-test/role/aria) → dùng CSS trong
// phạm vi dòng của sản phẩm; ghi nhận trong A4-3/flaky_notes.md.
export type PaymentMethod = 'bank-transfer' | 'cash-on-delivery' | 'credit-card' | 'buy-now-pay-later' | 'gift-card';

export interface BillingAddress {
  country: string;      // mã ISO trong select, vd 'VN'
  postalCode: string;
  houseNumber: string;
  street: string;
  city: string;
  state: string;
}

export class CheckoutPage {
  readonly cartTotal: Locator;
  readonly proceedToSignIn: Locator;
  readonly proceedToPayment: Locator;
  readonly paymentMethod: Locator;
  readonly finish: Locator;

  constructor(private page: Page) {
    this.cartTotal = page.getByTestId('cart-total');
    this.proceedToSignIn = page.getByTestId('proceed-1');
    this.proceedToPayment = page.getByTestId('proceed-3');
    this.paymentMethod = page.getByTestId('payment-method');
    this.finish = page.getByTestId('finish');
  }

  async open() {
    await this.page.goto('/checkout');
  }

  // ---------- Bước 1: giỏ hàng ----------
  cartRow(productName: string): Locator {
    return this.page.locator('tbody tr').filter({ has: this.page.getByTestId('product-title').filter({ hasText: productName }) });
  }

  async changeQuantity(productName: string, qty: number) {
    const input = this.cartRow(productName).getByTestId('product-quantity');
    await input.fill(String(qty));
    await input.blur();                                    // Toolshop cập nhật khi input mất focus (change)
    await expect(this.page.getByText('Product quantity updated.')).toBeVisible();
  }

  async removeLine(productName: string) {
    await this.cartRow(productName).locator('a.btn-danger').click();
    await expect(this.page.getByText('Product deleted.')).toBeVisible();
  }

  // ---------- Bước 2: đăng nhập / khách ----------
  async login(email: string, password: string) {
    await this.page.getByTestId('email').fill(email);
    await this.page.getByTestId('password').fill(password);
    await this.page.getByTestId('login-submit').click();
  }

  async continueAsGuest(email: string, firstName: string, lastName: string) {
    await this.page.getByRole('tab', { name: 'Continue as Guest' }).click();
    await this.page.getByTestId('guest-email').fill(email);
    await this.page.getByTestId('guest-first-name').fill(firstName);
    await this.page.getByTestId('guest-last-name').fill(lastName);
    await this.page.getByTestId('guest-submit').click();
    await this.page.getByTestId('proceed-2-guest').click();
    await expect(this.page.getByTestId('street')).toBeVisible();
  }

  // ---------- Bước 3: địa chỉ thanh toán ----------
  field(testId: string): Locator {
    return this.page.getByTestId(testId);
  }

  /** Xóa một trường địa chỉ và rời focus để form đánh giá lại hợp lệ. */
  async clearField(testId: string) {
    const input = this.field(testId);
    await input.clear();
    await input.blur();
  }

  async fillBillingAddress(a: Partial<BillingAddress>) {
    if (a.country !== undefined) await this.field('country').selectOption(a.country);
    const map: [keyof BillingAddress, string][] = [
      ['postalCode', 'postal_code'], ['houseNumber', 'house_number'], ['street', 'street'], ['city', 'city'], ['state', 'state'],
    ];
    for (const [key, testId] of map) {
      const v = a[key];
      if (v === undefined) continue;
      const input = this.field(testId);
      await input.fill(v);
      await input.blur();                                  // đánh dấu touched để form hiện trạng thái lỗi
    }
  }

  // ---------- Bước 4: thanh toán ----------
  async choosePayment(value: PaymentMethod) {
    await this.paymentMethod.selectOption(value);
  }

  async fillPaymentField(testId: string, value: string) {
    const input = this.page.getByTestId(testId);
    await input.fill(value);
    await input.blur();
  }

  async expectPaymentOptions() {
    const opts = await this.paymentMethod.locator('option').allTextContents();
    expect(opts).toEqual(expect.arrayContaining(['Bank Transfer', 'Cash on Delivery', 'Credit Card', 'Buy Now Pay Later', 'Gift Card']));
  }
}
