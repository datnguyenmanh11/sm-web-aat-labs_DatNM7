import { test as base, expect, APIRequestContext, APIResponse } from '@playwright/test';
import Ajv from 'ajv';
import cartCreate from '../../schemas/cart_create.schema.json';
import cartItemAdded from '../../schemas/cart_item_added.schema.json';
import cart from '../../schemas/cart.schema.json';
import validationError from '../../schemas/validation_error.schema.json';
import message from '../../schemas/message.schema.json';
import token from '../../schemas/token.schema.json';
import invoice from '../../schemas/invoice.schema.json';
import invoicePage from '../../schemas/invoice_page.schema.json';
import fieldErrors from '../../schemas/field_errors.schema.json';

// Helper dùng chung cho API suite A7-3. Không có token/mật khẩu trong code:
// tài khoản test được ĐĂNG KÝ lúc chạy (email @example.com, mật khẩu sinh ngẫu nhiên, chỉ nằm trong bộ nhớ của lần chạy).

const ajv = new Ajv({ allErrors: true });
export const schemas = {
  cartCreate: ajv.compile(cartCreate), cartItemAdded: ajv.compile(cartItemAdded), cart: ajv.compile(cart),
  validationError: ajv.compile(validationError), message: ajv.compile(message), token: ajv.compile(token),
  invoice: ajv.compile(invoice), invoicePage: ajv.compile(invoicePage), fieldErrors: ajv.compile(fieldErrors),
};

/** Oracle schema: body phải khớp JSON schema (lấy từ Swagger Toolshop). */
export function expectSchema(body: unknown, validate: ReturnType<typeof ajv.compile>) {
  expect(validate(body), `Sai schema: ${ajv.errorsText(validate.errors)} | body=${JSON.stringify(body).slice(0, 300)}`).toBe(true);
}

/** Oracle status kèm phần đầu body để dễ đọc khi fail. */
export async function expectStatus(res: APIResponse, status: number) {
  expect(res.status(), `${res.url()} → ${res.status()} ${(await res.text()).slice(0, 300)}`).toBe(status);
}

export async function newCart(request: APIRequestContext): Promise<string> {
  const res = await request.post('/carts');
  await expectStatus(res, 201);
  return (await res.json()).id;
}

/** Sản phẩm còn hàng, không phải Thor Hammer (quy tắc riêng: tối đa 1) – lấy từ GET /products. */
export async function inStockProductId(request: APIRequestContext): Promise<string> {
  const res = await request.get('/products?page=1');
  await expectStatus(res, 200);
  const p = (await res.json()).data.find((x: any) => x.in_stock === true && x.name !== 'Thor Hammer' && !x.is_rental);
  expect(p, 'Không có sản phẩm in_stock=true (kiểm tra contract trường in_stock)').toBeTruthy();
  return p.id;
}

export interface TestUser { email: string; token: string; id: string; invoiceId?: string; }

const rand = () => Math.random().toString(36).slice(2, 10);

export async function registerAndLogin(request: APIRequestContext, label: string): Promise<TestUser> {
  const email = `api.${label}.${Date.now()}${rand()}@example.com`;
  const password = `Aa1!${rand()}${rand()}`;                 // sinh lúc chạy, không lưu ở đâu
  const reg = await request.post('/users/register', {
    data: { first_name: 'Api', last_name: `Tester${label}`, email, password, dob: '1990-01-01', phone: '0123456789',
            address: { street: 'Duong Thu Nghiem', city: 'Thanh pho Thu Nghiem', state: 'Tinh Thu Nghiem', country: 'VN' } },
  });
  await expectStatus(reg, 201);
  const login = await request.post('/users/login', { data: { email, password } });
  await expectStatus(login, 200);
  const { access_token } = await login.json();
  const me = await request.get('/users/me', { headers: auth(access_token) });
  await expectStatus(me, 200);
  return { email, token: access_token, id: (await me.json()).id };
}

export const auth = (t: string) => ({ Authorization: `Bearer ${t}` });

export const BILLING = { billing_street: 'Duong Thu Nghiem', billing_city: 'Thanh pho Thu Nghiem', billing_state: 'Tinh Thu Nghiem', billing_country: 'VN' };

/** Tạo hóa đơn cho user: giỏ mới + 1 sản phẩm + POST /invoices (Cash on Delivery). */
export async function createInvoice(request: APIRequestContext, user: TestUser): Promise<any> {
  const cartId = await newCart(request);
  const add = await request.post(`/carts/${cartId}`, { data: { product_id: await inStockProductId(request), quantity: 1 } });
  await expectStatus(add, 200);
  const res = await request.post('/invoices', {
    headers: auth(user.token),
    data: { ...BILLING, cart_id: cartId, payment_method: 'cash-on-delivery', payment_details: {} },
  });
  await expectStatus(res, 201);
  return res.json();
}

/** Fixture phạm vi worker: 2 khách A, B, mỗi người có 1 hóa đơn – dùng cho case xác thực/phân quyền. */
export const test = base.extend<{}, { users: { a: TestUser; b: TestUser } }>({
  users: [async ({ playwright }, use, workerInfo) => {
    const request = await playwright.request.newContext({
      baseURL: workerInfo.project.use.baseURL, extraHTTPHeaders: { Accept: 'application/json' },
    });
    const a = await registerAndLogin(request, 'a');
    const b = await registerAndLogin(request, 'b');
    a.invoiceId = (await createInvoice(request, a)).id;
    b.invoiceId = (await createInvoice(request, b)).id;
    await use({ a, b });
    await request.dispose();
  }, { scope: 'worker' }],
});

export { expect };
