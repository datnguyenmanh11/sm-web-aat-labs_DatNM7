import { test, expect, ADDRESS } from '../fixtures';
import { CheckoutPage } from '../../pages/CheckoutPage';
import type { Page } from '@playwright/test';

// G3 nhiệm vụ 4 – tự động hóa TC-REG-001 và TC-REG-002 (G3/test_cases.csv).
// Dữ liệu giả: email @example.com riêng mỗi test, địa chỉ hư cấu (ADDRESS của fixture A4-3), mật khẩu ngẫu nhiên.
// Locator theo data-test của trang Register Toolshop; web-first assertion, không waitForTimeout, retries = 0.

/** Ngày sinh ISO (YYYY-MM-DD) = hôm nay − n năm, tính động theo ngày chạy. */
function dobYearsAgo(years: number): string {
  const d = new Date();
  d.setFullYear(d.getFullYear() - years);
  return d.toISOString().slice(0, 10);
}

const VALID_PASSWORD = 'Qv7#mZt2x';

/** Mở trang Register và điền đủ trường bắt buộc (REQ-REG-01) với dữ liệu giả; mật khẩu truyền vào. */
async function fillRegisterForm(page: Page, email: string, password: string) {
  await page.goto('/auth/register');
  await page.getByTestId('first-name').fill('G3');
  await page.getByTestId('last-name').fill('Tester');
  await page.getByTestId('dob').fill(dobYearsAgo(30));
  // Địa chỉ: điền country/postal/house trước, chờ postcode lookup xong rồi mới điền street/city/state (bài học A4-3)
  await new CheckoutPage(page).fillBillingAddress(ADDRESS);
  await page.getByTestId('phone').fill('0612345678');
  await page.getByTestId('email').fill(email);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('password').blur(); // form validate on blur
}

test('TC-REG-001 đăng ký thành công với dữ liệu hợp lệ đầy đủ', async ({ page }, testInfo) => {
  const email = `g3.${Date.now()}${testInfo.workerIndex}@example.com`;
  await fillRegisterForm(page, email, VALID_PASSWORD);
  await page.getByTestId('register-submit').click();
  // Thành công: không có lỗi mật khẩu, UAT chuyển về trang đăng nhập
  await expect(page).toHaveURL(/\/auth\/login/);
  await expect(page.getByTestId('password-error')).toHaveCount(0);
});

// TC-REG-002: data-driven 4 bộ – mỗi bộ thiếu đúng 1 nhóm ký tự (COND-REG02-02..05)
const MISSING_CLASS = [
  { id: 'a', cond: 'COND-REG02-02', missing: 'chữ hoa', password: 'qv7#mzt2x', rule: 'uppercase and lowercase' },
  { id: 'b', cond: 'COND-REG02-03', missing: 'chữ thường', password: 'QV7#MZT2X', rule: 'uppercase and lowercase' },
  { id: 'c', cond: 'COND-REG02-04', missing: 'chữ số', password: 'Qvx#mZtqx', rule: 'at least one number' },
  { id: 'd', cond: 'COND-REG02-05', missing: 'ký tự đặc biệt', password: 'Qv7xmZt2x', rule: 'special symbol' },
];

for (const c of MISSING_CLASS) {
  test(`TC-REG-002 (${c.id}) mật khẩu thiếu ${c.missing} bị từ chối – ${c.cond}`, async ({ page }, testInfo) => {
    const email = `g3.${Date.now()}${testInfo.workerIndex}${c.id}@example.com`;
    await fillRegisterForm(page, email, c.password);
    await page.getByTestId('register-submit').click();
    // Không cho đăng ký: vẫn ở trang Register, có thông báo lỗi mật khẩu
    await expect(page.getByTestId('password-error')).toBeVisible();
    await expect(page).toHaveURL(/\/auth\/register/);
    // Hiển thị quy tắc (REQ-SF-32): đúng quy tắc bị vi phạm chưa được đánh dấu đạt (text-success)
    const ruleItem = page.locator('#passwordHelp li', { hasText: c.rule });
    await expect(ruleItem).toBeVisible();
    await expect(ruleItem).not.toHaveClass(/text-success/);
  });
}
