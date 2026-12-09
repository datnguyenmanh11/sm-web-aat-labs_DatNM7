import { test, expect } from '@playwright/test';
import { schemas, expectSchema, expectStatus, newCart, inStockProductId } from './api-helpers';

// A7-3 – API Giỏ hàng (REQ-API-01, REQ-API-03). 1 logical test case = 1 ID API-TC-xx + 1 oracle
// (status + schema + giá trị body). Data-driven: nhiều bộ dữ liệu của CÙNG oracle → vẫn tính 1 case.
// Endpoint theo Swagger Toolshop sprint5 (storage/api-docs/api-docs.json).

test('API-TC-01 [REQ-API-01] POST /carts tạo giỏ → 201, đúng schema, id không rỗng', async ({ request }) => {
  const res = await request.post('/carts');
  await expectStatus(res, 201);
  const body = await res.json();
  expectSchema(body, schemas.cartCreate);
  expect(body.id).toMatch(/^[0-9A-Z]{26}$/i);          // ULID như các id khác của Toolshop
});

test('API-TC-02 [REQ-API-01] POST /carts/{id} thêm sản phẩm còn hàng → 200, schema CartItemAddedResponse', async ({ request }) => {
  const cartId = await newCart(request);
  const res = await request.post(`/carts/${cartId}`, { data: { product_id: await inStockProductId(request), quantity: 1 } });
  await expectStatus(res, 200);
  const body = await res.json();
  expectSchema(body, schemas.cartItemAdded);
  expect(body.result).toBe('item added or updated');
});

test('API-TC-03 [REQ-API-01] GET /carts/{id} sau khi thêm SL 2 → 200, đúng schema, dòng giỏ đúng sản phẩm và số lượng', async ({ request }) => {
  const cartId = await newCart(request);
  const productId = await inStockProductId(request);
  await expectStatus(await request.post(`/carts/${cartId}`, { data: { product_id: productId, quantity: 2 } }), 200);

  const res = await request.get(`/carts/${cartId}`);
  await expectStatus(res, 200);
  const body = await res.json();
  expectSchema(body, schemas.cart);
  expect(body.id).toBe(cartId);
  expect(body.cart_items).toHaveLength(1);
  expect(body.cart_items[0]).toMatchObject({ product_id: productId, quantity: 2 });
});

test('API-TC-04 [REQ-API-01] PUT /carts/{id}/product/quantity đổi SL thành 5 → 200, GET giỏ trả quantity 5', async ({ request }) => {
  const cartId = await newCart(request);
  const productId = await inStockProductId(request);
  await expectStatus(await request.post(`/carts/${cartId}`, { data: { product_id: productId, quantity: 1 } }), 200);

  const res = await request.put(`/carts/${cartId}/product/quantity`, { data: { product_id: productId, quantity: 5 } });
  await expectStatus(res, 200);
  expectSchema(await res.json(), schemas.cartItemAdded);

  const cart = await (await request.get(`/carts/${cartId}`)).json();
  expect(cart.cart_items[0]).toMatchObject({ product_id: productId, quantity: 5 });
});

test('API-TC-05 [REQ-API-01] DELETE /carts/{cartId}/product/{productId} → 204, giỏ không còn dòng nào', async ({ request }) => {
  const cartId = await newCart(request);
  const productId = await inStockProductId(request);
  await expectStatus(await request.post(`/carts/${cartId}`, { data: { product_id: productId, quantity: 1 } }), 200);

  const res = await request.delete(`/carts/${cartId}/product/${productId}`);
  await expectStatus(res, 204);
  expect(await res.text()).toBe('');

  const cart = await (await request.get(`/carts/${cartId}`)).json();
  expectSchema(cart, schemas.cart);
  expect(cart.cart_items).toEqual([]);
});

test('API-TC-06 [REQ-API-01/03] DELETE /carts/{id} → 204; GET lại giỏ đã xóa → 404 có message, không 5xx', async ({ request }) => {
  const cartId = await newCart(request);
  await expectStatus(await request.delete(`/carts/${cartId}`), 204);

  const res = await request.get(`/carts/${cartId}`);
  await expectStatus(res, 404);
  const body = await res.json();
  expectSchema(body, schemas.message);
});

// API-TC-07 – DATA-DRIVEN: 5 bộ dữ liệu, CÙNG oracle (422 + lỗi ở trường quantity) → tính 1 logical case.
const BAD_QUANTITIES: { label: string; value: unknown }[] = [
  { label: 'chuỗi "abc"', value: 'abc' }, { label: 'âm -1', value: -1 }, { label: '0 (dưới min 1)', value: 0 },
  { label: 'null', value: null }, { label: '100 (vượt max 99)', value: 100 },
];
for (const q of BAD_QUANTITIES) {
  test(`API-TC-07 [REQ-API-03] quantity không hợp lệ – ${q.label} → 422, có lỗi trường quantity, không 5xx`, async ({ request }) => {
    const cartId = await newCart(request);
    const res = await request.post(`/carts/${cartId}`, { data: { product_id: await inStockProductId(request), quantity: q.value } });
    await expectStatus(res, 422);
    const body = await res.json();
    expectSchema(body, schemas.validationError);
    expect(Object.keys(body.errors)).toContain('quantity');
  });
}

test('API-TC-08 [REQ-API-03] thiếu product_id → 422, lỗi trường product_id', async ({ request }) => {
  const cartId = await newCart(request);
  const res = await request.post(`/carts/${cartId}`, { data: { quantity: 1 } });
  await expectStatus(res, 422);
  const body = await res.json();
  expectSchema(body, schemas.validationError);
  expect(body.errors.product_id?.length).toBeGreaterThan(0);
});

test('API-TC-09 [REQ-API-03] product_id không tồn tại → 422 (exists), không 5xx', async ({ request }) => {
  const cartId = await newCart(request);
  const res = await request.post(`/carts/${cartId}`, { data: { product_id: '01ZZZZZZZZZZZZZZZZZZZZZZZZ', quantity: 1 } });
  await expectStatus(res, 422);
  const body = await res.json();
  expectSchema(body, schemas.validationError);
  expect(Object.keys(body.errors)).toEqual(['product_id']);
});

test('API-TC-10 [REQ-API-03] thêm hàng vào giỏ không tồn tại → 404 "Cart not found", không 5xx', async ({ request }) => {
  const res = await request.post('/carts/01ZZZZZZZZZZZZZZZZZZZZZZZZ', { data: { product_id: await inStockProductId(request), quantity: 1 } });
  await expectStatus(res, 404);
  const body = await res.json();
  expectSchema(body, schemas.message);
  expect(body.message).toMatch(/cart not found/i);
});

test('API-TC-20 [REQ-API-01] GET /products (nguồn product_id cho giỏ) → 200, mỗi sản phẩm có in_stock kiểu boolean theo Swagger', async ({ request }) => {
  const res = await request.get('/products?page=1');
  await expectStatus(res, 200);
  const body = await res.json();
  expect(Array.isArray(body.data) && body.data.length).toBeTruthy();
  for (const p of body.data) {
    expect(typeof p.in_stock, `sản phẩm ${p.id} thiếu/sai kiểu in_stock`).toBe('boolean');
    expect(typeof p.id).toBe('string');
    expect(typeof p.price).toBe('number');
  }
});
