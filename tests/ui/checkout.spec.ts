import { test, expect, ADDRESS } from '../fixtures';

// A4-3 – Checkout (REQ-SF-12, 13, 22). Tên test bắt đầu bằng TC ID của A3-2/reviewed/T02_Test_Case.csv.
// Dùng guest checkout của Toolshop (email riêng @example.com mỗi test) để không cần mật khẩu trong repo.

test('TC-SF12-01 bỏ trống Street (địa chỉ) → không sang bước Payment, trường Street báo không hợp lệ', async ({ atBillingStep }) => {
  await atBillingStep.fillBillingAddress(ADDRESS);
  await expect(atBillingStep.proceedToPayment).toBeEnabled();       // đủ trường → được sang bước Payment
  await atBillingStep.clearField('street');                         // xóa SAU CÙNG: postcode lookup có thể tự điền lại Street

  await expect(atBillingStep.field('street')).toHaveValue('');
  await expect(atBillingStep.proceedToPayment).toBeDisabled();
  await expect(atBillingStep.field('street')).toHaveClass(/ng-invalid/);
  await expect(atBillingStep.field('city')).toHaveClass(/ng-valid/);
});

test('TC-SF12-02 bỏ trống City (thành phố) → không sang bước Payment, trường City báo không hợp lệ', async ({ atBillingStep }) => {
  await atBillingStep.fillBillingAddress(ADDRESS);
  await expect(atBillingStep.proceedToPayment).toBeEnabled();
  await atBillingStep.clearField('city');

  await expect(atBillingStep.field('city')).toHaveValue('');
  await expect(atBillingStep.proceedToPayment).toBeDisabled();
  await expect(atBillingStep.field('city')).toHaveClass(/ng-invalid/);
  await expect(atBillingStep.field('street')).toHaveClass(/ng-valid/);
});

test('TC-SF13-01 chọn Bank Transfer → hiển thị đúng 3 trường: tên ngân hàng, tên chủ tài khoản, số tài khoản', async ({ page, atPaymentStep }) => {
  await atPaymentStep.expectPaymentOptions();
  await atPaymentStep.choosePayment('bank-transfer');

  for (const id of ['bank_name', 'account_name', 'account_number']) {
    await expect(page.getByTestId(id)).toBeVisible();
  }
  await expect(page.getByTestId('credit_card_number')).toBeHidden();
  await expect(page.getByTestId('gift_card_number')).toBeHidden();
});

test('TC-SF13-02 chọn Cash on Delivery → không yêu cầu thêm trường dữ liệu nào', async ({ page, atPaymentStep }) => {
  await atPaymentStep.choosePayment('cash-on-delivery');

  for (const id of ['bank_name', 'account_number', 'credit_card_number', 'cvv', 'monthly_installments', 'gift_card_number']) {
    await expect(page.getByTestId(id)).toBeHidden();
  }
  await expect(atPaymentStep.finish).toBeEnabled();
});

const VALID = { number: '4532-0000-0000-0000', expiry: '12/2028', holder: 'John Smith' };   // số thẻ giả (TD-05)

test('TC-SF22-01 CVV 2 chữ số → báo lỗi độ dài CVV 3–4 chữ số, không cho xác nhận thanh toán', async ({ page, atPaymentStep }) => {
  await atPaymentStep.choosePayment('credit-card');
  await atPaymentStep.fillPaymentField('credit_card_number', VALID.number);
  await atPaymentStep.fillPaymentField('expiration_date', VALID.expiry);
  await atPaymentStep.fillPaymentField('cvv', '12');
  await atPaymentStep.fillPaymentField('card_holder_name', VALID.holder);

  await expect(page.getByText('CVV must be 3 or 4 digits.')).toBeVisible();
  await expect(atPaymentStep.finish).toBeDisabled();
});

test('TC-SF22-02 số thẻ sai định dạng 0000-0000-0000-0000 → báo lỗi định dạng số thẻ, không cho xác nhận', async ({ page, atPaymentStep }) => {
  await atPaymentStep.choosePayment('credit-card');
  await atPaymentStep.fillPaymentField('credit_card_number', '1234567890123456');
  await atPaymentStep.fillPaymentField('expiration_date', VALID.expiry);
  await atPaymentStep.fillPaymentField('cvv', '123');
  await atPaymentStep.fillPaymentField('card_holder_name', VALID.holder);

  await expect(page.getByText('Invalid card number format.')).toBeVisible();
  await expect(atPaymentStep.finish).toBeDisabled();
});
