import { test, expect, schemas, expectSchema, expectStatus, auth, BILLING, newCart } from './api-helpers';

// A7-3 – API xác thực & hóa đơn (REQ-API-02, REQ-API-03, REQ-API-04, REQ-SF-30, REQ-SF-31).
// Oracle phân quyền (Lab Guide 1.6): thiếu/sai token → 401; tài nguyên của người khác → 403.
// Tài khoản A, B đăng ký lúc chạy (fixture `users`, api-helpers.ts) – không có mật khẩu/token trong repo.

test('API-TC-11 [REQ-API-02] POST /users/login sai mật khẩu → 401, body có error, không trả token', async ({ request, users }) => {
  const res = await request.post('/users/login', { data: { email: users.a.email, password: 'Sai-mat-khau-1!' } });
  await expectStatus(res, 401);
  const body = await res.json();
  expect(typeof body.error).toBe('string');
  expect(body).not.toHaveProperty('access_token');
});

test('API-TC-12 [REQ-API-02] GET /users/me không có token → 401, body message Unauthorized', async ({ request }) => {
  const res = await request.get('/users/me');
  await expectStatus(res, 401);
  const body = await res.json();
  expectSchema(body, schemas.message);
  expect(body.message).toMatch(/unauthorized/i);
});

test('API-TC-13 [REQ-API-02/04] GET /invoices không có token → 401, không lộ dữ liệu hóa đơn', async ({ request }) => {
  const res = await request.get('/invoices');
  await expectStatus(res, 401);
  const body = await res.json();
  expectSchema(body, schemas.message);
  expect(body).not.toHaveProperty('data');
});

test('API-TC-14 [REQ-API-02] GET /invoices với token sai/giả → 401', async ({ request }) => {
  const res = await request.get('/invoices', { headers: auth('eyJhbGciOiJIUzI1NiJ9.gia-mao.chu-ky-sai') });
  await expectStatus(res, 401);
  expectSchema(await res.json(), schemas.message);
});

test('API-TC-15 [REQ-API-04] GET /invoices với token A → 200, đúng schema, CHỈ có hóa đơn của A', async ({ request, users }) => {
  const res = await request.get('/invoices', { headers: auth(users.a.token) });
  await expectStatus(res, 200);
  const body = await res.json();
  expectSchema(body, schemas.invoicePage);
  const ids = body.data.map((i: any) => i.id);
  expect(ids).toContain(users.a.invoiceId);
  expect(ids).not.toContain(users.b.invoiceId);
  expect(body.data.every((i: any) => i.user_id === users.a.id)).toBe(true);
});

test('API-TC-16 [REQ-SF-30] GET /invoices/{id của A} với token A → 200, đúng schema InvoiceResponse, đúng chủ và địa chỉ', async ({ request, users }) => {
  const res = await request.get(`/invoices/${users.a.invoiceId}`, { headers: auth(users.a.token) });
  await expectStatus(res, 200);
  const body = await res.json();
  expectSchema(body, schemas.invoice);
  expect(body).toMatchObject({ id: users.a.invoiceId, user_id: users.a.id, billing_city: BILLING.billing_city });
  expect(body.total).toBeGreaterThan(0);
});

test('API-TC-17 [REQ-API-02, REQ-SF-31] GET /invoices/{id của B} với token A → 403 (không lộ hóa đơn của B)', async ({ request, users }) => {
  // Oracle theo SRS (Lab Guide 1.6) là 403. Toolshop bản chuẩn trả 404 (InvoiceService::getInvoice → findOrFail
  // trên truy vấn đã lọc theo user) → giữ oracle 403 và đánh dấu sai lệch đã biết; xem A7-3/ci_runs.md (OQ-A7-01).
  test.fail(true, 'OQ-A7-01: Toolshop trả 404 thay vì 403 khi truy cập hóa đơn của người khác (REQ-SF-31)');
  const res = await request.get(`/invoices/${users.b.invoiceId}`, { headers: auth(users.a.token) });
  expect(await res.text()).not.toContain(users.b.invoiceId);   // dù mã nào, không được lộ dữ liệu của B
  await expectStatus(res, 403);
});

test('API-TC-18 [REQ-API-03] POST /invoices thiếu billing_street, billing_city → 422, lỗi đúng các trường, không 5xx', async ({ request, users }) => {
  const cartId = await newCart(request);
  const res = await request.post('/invoices', {
    headers: auth(users.a.token),
    data: { billing_country: 'VN', cart_id: cartId, payment_method: 'cash-on-delivery', payment_details: {} },
  });
  await expectStatus(res, 422);
  const body = await res.json();
  expectSchema(body, schemas.fieldErrors);                 // dạng lỗi riêng của /invoices: {trường: [thông điệp]}
  expect(Object.keys(body)).toEqual(expect.arrayContaining(['billing_street', 'billing_city']));
  expect(body.billing_street[0]).toMatch(/required/i);
});

test('API-TC-19 [REQ-API-04, REQ-SF-31] token A đọc hóa đơn của B → không 2xx và body không có dữ liệu hóa đơn', async ({ request, users }) => {
  // Oracle bảo mật độc lập với mã lỗi cụ thể (TC-17 giữ oracle 403): bất kể 403/404, hóa đơn của B không được trả về.
  const res = await request.get(`/invoices/${users.b.invoiceId}`, { headers: auth(users.a.token) });
  expect(res.status(), 'Không được trả 2xx cho hóa đơn của người khác').toBeGreaterThanOrEqual(400);
  expect(res.status()).toBeLessThan(500);
  const body = await res.json();
  expectSchema(body, schemas.message);
  expect(body).not.toHaveProperty('invoice_number');
  expect(body).not.toHaveProperty('billing_city');
});
