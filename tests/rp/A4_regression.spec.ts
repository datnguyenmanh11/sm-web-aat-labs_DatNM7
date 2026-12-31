import { test, expect, PRODUCT, ADDRESS } from '../fixtures';
import type { Page } from '@playwright/test';

// RP-1 Baseline A4 – 1 script regression "thêm vào giỏ + checkout", chạy trên v4 (Docker sprint4, R0) và bản hiện tại (sprint5, R1).
// Theo SRS: REQ-SF-01 (thêm N = 3 vào giỏ), REQ-SF-03 (số lượng 1–10), REQ-SF-10 (checkout 4 bước theo thứ tự), REQ-SF-11 (đăng nhập trước địa chỉ),
// REQ-SF-12 (đủ trường địa chỉ bắt buộc), kết thúc bằng đặt hàng thành công. (Kickoff tác vụ 4 không yêu cầu lấy từ A3; A3 bộ A là SAOMAI10 –
// Toolshop chưa có mã giảm giá này nên không tự động hóa được. Bản trước trỏ TC-28/40/43 của A3 lần 1 – đã hủy.) Mentor cho phép AI hỗ trợ A4 (trợ lý Claude) – ghi ở RP/kickoff.md mục 11.
// Tái sử dụng: ProductPage + CheckoutPage + ADDRESS của A4-3 (pages/, tests/fixtures.ts).
//
// Khác biệt v4 ↔ bản hiện tại (đọc mã nguồn công khai testsmith-io/practice-software-testing sprint4/ vs sprint5/):
//  - Giỏ v4 không có data-test trên dòng (product-title, product-quantity, line-price, cart-total) → dùng role row/cell.
//  - Bước 2 v4 chỉ có đăng nhập (không có guest) → cả 2 bản đều đăng nhập bằng tài khoản demo.
//  - Bước 3 v4: address / city / state / country (ô text) / postcode; bản hiện tại: country (select) / postal_code / house_number / street / city / state,
//    và API bản hiện tại từ chối hóa đơn nếu city/state không khớp tra mã bưu chính (422 "The city does not belong to the selected country").
//  - Bước 4 v4: phương thức nào cũng bắt buộc account_name + account_number → dùng Bank Transfer ở v4, Cash on Delivery ở bản hiện tại.
//  - Cả 2 bản: bấm Confirm lần 1 → thông báo thanh toán thành công; bấm lần 2 → #order-confirmation "Thanks for your order".
const V4 = process.env.TOOLSHOP_SPRINT === 'sprint4';

// Tài khoản DEMO công khai trong README của Toolshop, có sẵn trong DB seed của Docker trên runner CI – không phải tài khoản thật.
const DEMO_CUSTOMER = { email: 'customer2@practicesoftwaretesting.com', password: 'welcome01' };
const QTY = 3; // REQ-SF-01/03: N = 3 (trong khoảng 1–10)

const money = (s: string | null) => Number((s ?? '').replace(/[^0-9.]/g, ''));

function cartRow(page: Page) {
  return page.getByRole('row').filter({ hasText: PRODUCT });
}

test(`RP-A4 REQ-SF-01/10/12 thêm ${QTY} × ${PRODUCT} vào giỏ rồi checkout 4 bước thành công (${V4 ? 'v4' : 'bản hiện tại'})`, async ({ page, productPage }) => {
  // Bước 0 – REQ-SF-01: thêm N vào giỏ từ trang sản phẩm
  await productPage.openProductByName(PRODUCT);
  const unit = money(await productPage.unitPrice.textContent());
  expect(unit).toBeGreaterThan(0);
  await productPage.setQuantity(QTY);
  await productPage.addToCart();
  await expect(productPage.cartBadge).toHaveText(String(QTY));

  // Bước 1 – giỏ: đúng 1 dòng, số lượng N, thành tiền = đơn giá × N
  await page.getByTestId('nav-cart').click();
  const row = cartRow(page);
  await expect(row).toHaveCount(1);
  await expect(row.getByRole('spinbutton')).toHaveValue(String(QTY));
  await expect(row).toContainText((unit * QTY).toFixed(2));
  await page.getByTestId('proceed-1').click();

  // Bước 2 – đăng nhập (REQ-SF-10/11: chỉ sang bước sau khi bước hiện tại hợp lệ)
  await page.getByTestId('email').fill(DEMO_CUSTOMER.email);
  await page.getByTestId('password').fill(DEMO_CUSTOMER.password);
  await page.getByTestId('login-submit').click();
  await expect(page.getByTestId('proceed-2')).toBeEnabled();
  await page.getByTestId('proceed-2').click();

  // Bước 3 – REQ-SF-12: nhập đủ 5 trường bắt buộc → nút sang bước 4 bật
  if (V4) {
    for (const [id, v] of [['address', `${ADDRESS.houseNumber} ${ADDRESS.street}`], ['city', ADDRESS.city], ['state', ADDRESS.state], ['country', 'Viet Nam'], ['postcode', ADDRESS.postalCode]]) {
      await page.getByTestId(id).fill(v);
    }
  } else {
    // Bản hiện tại: API kiểm city/state phải khớp kết quả tra mã bưu chính (AddressMatchesCountry) → chỉ điền 3 trường tra cứu,
    // giữ city/state/street do lookup điền; trường nào lookup để trống mới điền giá trị hư cấu của ADDRESS.
    const { CheckoutPage } = await import('../../pages/CheckoutPage');
    await new CheckoutPage(page).fillBillingAddress({ country: ADDRESS.country, postalCode: ADDRESS.postalCode, houseNumber: ADDRESS.houseNumber });
    for (const [id, v] of [['street', ADDRESS.street], ['city', ADDRESS.city], ['state', ADDRESS.state]]) {
      const f = page.getByTestId(id);
      if ((await f.inputValue()).trim() === '') { await f.fill(v); await f.blur(); }
    }
  }
  await expect(page.getByTestId('proceed-3')).toBeEnabled();
  await page.getByTestId('proceed-3').click();

  // Bước 4 – thanh toán, đặt hàng
  const method = page.getByTestId('payment-method');
  await expect(method).toBeVisible();
  if (V4) {
    await method.selectOption({ label: 'Bank Transfer' });
    await page.getByTestId('account-name').fill('Test Account');
    await page.getByTestId('account-number').fill('12345678');
  } else {
    await method.selectOption('cash-on-delivery');
  }
  const finish = page.getByTestId('finish');
  await expect(finish).toBeEnabled();
  await finish.click();
  // v4: thông báo trong .alert-success (không có data-test); bản hiện tại: data-test payment-success-message
  const paid = V4 ? page.locator('.alert-success').filter({ hasText: /successful/i }) : page.getByTestId('payment-success-message');
  await expect(paid).toContainText(/successful/i);
  // Bấm Confirm lần 2 → tạo hóa đơn; kiểm tra API trả 201 (in body khi lỗi để chẩn đoán)
  const invoiceResp = page.waitForResponse(r => /\/invoices\/?$/.test(new URL(r.url()).pathname) && r.request().method() === 'POST');
  await finish.click();
  const inv = await invoiceResp;
  expect(inv.status(), `POST /invoices → ${inv.status()}: ${(await inv.text()).slice(0, 300)}`).toBe(201);
  await expect(page.locator('#order-confirmation')).toContainText(/Thanks for your order/i);
  await expect(page.locator('#order-confirmation')).toContainText(/INV-\d+/);
});
