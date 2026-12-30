import { test, expect } from '@playwright/test';

// G3-ENV-01: kiểm tra MÔI TRƯỜNG trước giờ thi (không phải TC nộp bài): Toolshop đã lên, trang chủ có sản phẩm.
test('G3-ENV-01 trang chủ hiển thị danh sách sản phẩm', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('product-name').first()).toBeVisible();
});
