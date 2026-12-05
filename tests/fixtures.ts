import { test as base, expect } from '@playwright/test';
import { ProductPage } from '../pages/ProductPage';
import { CheckoutPage, BillingAddress } from '../pages/CheckoutPage';

// Dữ liệu giả (A3-2/test_data/test_data.csv): email @example.com, địa chỉ hư cấu – không PII thật.
export const PRODUCT = 'Combination Pliers';          // còn hàng
export const OUT_OF_STOCK_PRODUCT = 'Long Nose Pliers'; // hiển thị "Out of stock" trên Toolshop bản chuẩn
export const ADDRESS: BillingAddress = {
  country: 'VN', postalCode: '100000', houseNumber: '12', street: 'Duong Thu Nghiem', city: 'Thanh pho Thu Nghiem', state: 'Tinh Thu Nghiem',
};

type Fixtures = {
  productPage: ProductPage;
  checkoutPage: CheckoutPage;
  guestEmail: string;
  /** Giỏ có 1 × PRODUCT, đã mở trang giỏ (bước 1). Mỗi test chạy trong browser context mới → giỏ riêng (sessionStorage). */
  cartWithProduct: CheckoutPage;
  /** Đi tới bước 3 (địa chỉ) bằng guest checkout với email riêng của test. */
  atBillingStep: CheckoutPage;
  /** Đi tới bước 4 (thanh toán) với địa chỉ hợp lệ. */
  atPaymentStep: CheckoutPage;
};

export const test = base.extend<Fixtures>({
  productPage: async ({ page }, use) => { await use(new ProductPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
  guestEmail: async ({}, use, testInfo) => {
    await use(`guest.${Date.now()}${testInfo.workerIndex}@example.com`);
  },
  cartWithProduct: async ({ page, productPage, checkoutPage }, use) => {
    await productPage.addProductToCart(PRODUCT, 1);
    await page.getByTestId('nav-cart').click();
    await expect(checkoutPage.cartRow(PRODUCT)).toBeVisible();
    await use(checkoutPage);
  },
  atBillingStep: async ({ cartWithProduct, guestEmail }, use) => {
    await cartWithProduct.proceedToSignIn.click();
    await cartWithProduct.continueAsGuest(guestEmail, 'Guest', 'Tester');
    await use(cartWithProduct);
  },
  atPaymentStep: async ({ atBillingStep }, use) => {
    await atBillingStep.fillBillingAddress(ADDRESS);
    await expect(atBillingStep.proceedToPayment).toBeEnabled();
    await atBillingStep.proceedToPayment.click();
    await expect(atBillingStep.paymentMethod).toBeVisible();
    await use(atBillingStep);
  },
});

export { expect };
