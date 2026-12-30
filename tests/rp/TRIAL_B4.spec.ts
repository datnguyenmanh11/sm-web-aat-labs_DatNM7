// TRIAL RP-2 – code AI NGUYÊN VĂN từ RP/raw_ai_output/2026-12-30_trial_PR-RP-B4_1.txt (PR-RP-B4 v0.1). Chỉ để chạy thử, xóa trước khi freeze.
import { test, expect, PRODUCT } from '../fixtures';

const testData = [3];

for (const quantity of testData) {
  test(`TC-SF04-01 - Thay đổi số lượng sản phẩm hợp lệ trong giỏ hàng với quantity = ${quantity}`, async ({ cartWithProduct }) => {
    // Bước 1: Thay đổi số lượng của dòng sản phẩm thành một giá trị hợp lệ trong khoảng từ 1 đến 10
    // Bước 2: Cập nhật giỏ hàng (thực hiện thông qua phương thức changeQuantity gọi blur để kích hoạt sự kiện change)
    const row = cartWithProduct.cartRow(PRODUCT);
    const unitPriceLocator = row.getByTestId('product-price');
    const linePriceLocator = row.getByTestId('line-price');

    // Lấy đơn giá của sản phẩm
    const unitPriceText = await unitPriceLocator.textContent();
    const unitPrice = parseFloat(unitPriceText?.replace(/[^0-9.]/g, '') || '0');

    // Thay đổi số lượng
    await cartWithProduct.changeQuantity(PRODUCT, quantity);

    // Expected: Thành tiền của dòng sản phẩm đó và tổng tiền của toàn bộ giỏ hàng được tính toán lại ngay lập tức và chính xác.
    const expectedLinePrice = unitPrice * quantity;
    
    await expect.poll(async () => {
      const linePriceText = await linePriceLocator.textContent();
      const linePrice = parseFloat(linePriceText?.replace(/[^0-9.]/g, '') || '0');
      return linePrice;
    }).toBe(expectedLinePrice);

    await expect(cartWithProduct.cartTotal).toBeVisible();
  });
}
