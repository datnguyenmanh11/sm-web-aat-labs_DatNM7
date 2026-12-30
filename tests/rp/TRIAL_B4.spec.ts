// TRIAL RP-2 – code AI NGUYÊN VĂN từ RP/raw_ai_output/2026-12-30_trial_PR-RP-B4_4.txt (PR-RP-B4 v0.2). Chỉ để chạy thử, xóa trước khi freeze.
import { test, expect } from '../fixtures';

const testData = [3];

for (const quantity of testData) {
  test(`TC-SF04-01 - Thay đổi số lượng sản phẩm hợp lệ trong giỏ hàng (Quantity: ${quantity})`, async ({ cartWithProduct }) => {
    const row = cartWithProduct.cartRow('Combination Pliers');
    
    // Lấy đơn giá của sản phẩm để tính toán giá trị kỳ vọng
    const unitPriceText = await row.getByTestId('product-price').textContent();
    const unitPrice = parseFloat((unitPriceText || '0').replace(/[^0-9.-]+/g, ''));

    // Thay đổi số lượng sản phẩm trong giỏ hàng
    await cartWithProduct.changeQuantity('Combination Pliers', quantity);

    // Kỳ vọng: Thành tiền của dòng sản phẩm được tính toán lại chính xác
    const expectedLinePrice = unitPrice * quantity;
    const linePriceLocator = row.getByTestId('line-price');
    await expect.poll(async () => {
      const text = await linePriceLocator.textContent();
      return parseFloat((text || '0').replace(/[^0-9.-]+/g, ''));
    }).toBe(Math.round(expectedLinePrice * 100) / 100);

    // Kỳ vọng: Tổng tiền của toàn bộ giỏ hàng được tính toán lại chính xác
    const cartTotalLocator = cartWithProduct.cartTotal;
    await expect.poll(async () => {
      const text = await cartTotalLocator.textContent();
      return parseFloat((text || '0').replace(/[^0-9.-]+/g, ''));
    }).toBe(Math.round(expectedLinePrice * 100) / 100);
  });
}
