import { test, expect } from '@playwright/test';

// Kiểm tra MÔI TRƯỜNG cho RP (không phải sản phẩm tác vụ A4/B4): Toolshop Docker của từng bản đã lên,
// trang chủ hiển thị danh sách sản phẩm. Dùng để xác nhận workflow rp-two-versions chạy được TRƯỚC khi đo Baseline.
test('RP-ENV-01 trang chủ hiển thị danh sách sản phẩm', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('product-name').first()).toBeVisible();
  test.info().annotations.push({ type: 'toolshop', description: `${process.env.TOOLSHOP_SPRINT ?? 'local'} – ${await page.title()}` });
});
