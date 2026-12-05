import { test, expect, PRODUCT, OUT_OF_STOCK_PRODUCT } from '../fixtures';

// A4-3 – Giỏ hàng (REQ-SF-01, 02, 04). Tên test bắt đầu bằng TC ID của A3-2/reviewed/T02_Test_Case.csv.
// Expected lấy theo SRS; locator theo data-test/role; không waitForTimeout, retries = 0.

test('TC-SF01-01 thêm sản phẩm còn hàng với số lượng 3 → giỏ có thêm 3 đơn vị, biểu tượng giỏ hiển thị 3', async ({ page, productPage }) => {
  await productPage.openProductByName(PRODUCT);
  await productPage.setQuantity(3);
  await productPage.addToCart();
  await expect(productPage.cartBadge).toHaveText('3');

  await page.getByTestId('nav-cart').click();
  await expect(page.getByTestId('product-title')).toHaveText(PRODUCT);
  await expect(page.getByTestId('product-quantity')).toHaveValue('3');
});

test('TC-SF02-01 sản phẩm hết hàng → nút thêm vào giỏ bị vô hiệu, giỏ không thay đổi', async ({ productPage }) => {
  await productPage.openProductByName(OUT_OF_STOCK_PRODUCT);
  await expect(productPage.outOfStock).toHaveText(/Out of stock/);
  await expect(productPage.addToCartButton).toBeDisabled();
  await expect(productPage.quantity).toBeDisabled();
  await expect(productPage.cartBadge).toHaveCount(0);     // giỏ trống: không có badge số lượng
});

test('TC-SF04-01 đổi số lượng dòng trong giỏ thành 3 → thành tiền dòng và tổng giỏ tính lại', async ({ page, cartWithProduct }) => {
  const row = cartWithProduct.cartRow(PRODUCT);
  const unit = Number((await row.getByTestId('product-price').innerText()).replace(/[^0-9.]/g, ''));
  const expected = `$${(unit * 3).toFixed(2)}`;

  await cartWithProduct.changeQuantity(PRODUCT, 3);

  await expect(row.getByTestId('line-price')).toHaveText(expected);
  await expect(cartWithProduct.cartTotal).toHaveText(expected);
  await expect(page.getByTestId('cart-quantity')).toHaveText('3');
});

test('TC-SF04-02 xóa dòng sản phẩm duy nhất → giỏ về trạng thái rỗng', async ({ page, cartWithProduct }) => {
  await cartWithProduct.removeLine(PRODUCT);

  await expect(page.getByText('The cart is empty. Nothing to display.')).toBeVisible();
  await expect(cartWithProduct.cartRow(PRODUCT)).toHaveCount(0);
  await expect(cartWithProduct.proceedToSignIn).toHaveCount(0);
  await expect(page.getByTestId('cart-quantity')).toHaveCount(0);
});
