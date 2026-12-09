// Mutant proxy cho lab A7-3 (SM-WEB): đứng trước Toolshop API bản chuẩn và cài LỖI CÓ KIỂM SOÁT, tái lập được.
// Chạy: node mutant_proxy.mjs   (Node >= 20, không cần thư viện ngoài)
// Biến môi trường:
//   UPSTREAM  (mặc định https://api.practicesoftwaretesting.com) – có thể trỏ bản local Docker http://localhost:8091
//   PORT      (mặc định 8099)
//   MUTANTS   danh sách mutant bật, vd "M1,M3" hoặc "ALL" (mặc định: không bật = proxy trong suốt)
// Mutant (key chấm ở 09_Trainer_Keys/KEY_A7_API_mutants.md – CHỈ TRAINER):
//   M1  POST /carts/{id} với quantity không phải số nguyên dương  -> trả 500 thay vì 4xx          (REQ-API-03)
//   M2  GET /invoices* không có header Authorization              -> trả 200 {data:[]} thay vì 401 (REQ-API-02)
//   M3  POST /carts                                               -> bỏ trường "id" khỏi body (sai schema) (REQ-API-01)
//   M4  GET /invoices/{id} mà upstream trả 401/403/404 (có token)  -> trả 200 + hóa đơn giả (BOLA)  (REQ-API-04, SF-31)
//   M5  GET /products*                                            -> đổi tên trường in_stock -> stock (contract drift)
// Trainer chạy thử với suite mẫu trước khóa.
import http from 'node:http';

const UPSTREAM = (process.env.UPSTREAM ?? 'https://api.practicesoftwaretesting.com').replace(/\/$/, '');
const PORT = Number(process.env.PORT ?? 8099);
const raw = (process.env.MUTANTS ?? '').toUpperCase();
const ON = new Set(raw === 'ALL' ? ['M1', 'M2', 'M3', 'M4', 'M5'] : raw.split(',').map(s => s.trim()).filter(Boolean));

function send(res, status, obj, headers = {}) {
  const body = typeof obj === 'string' ? obj : JSON.stringify(obj);
  res.writeHead(status, { 'content-type': 'application/json', 'x-mutant-proxy': [...ON].join(',') || 'none', ...headers });
  res.end(body);
}

function readBody(req) {
  return new Promise(resolve => { const c = []; req.on('data', d => c.push(d)); req.on('end', () => resolve(Buffer.concat(c))); });
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://x');
    const p = url.pathname;
    const body = await readBody(req);
    const auth = req.headers['authorization'];

    // M2: thiếu token vẫn 200
    if (ON.has('M2') && req.method === 'GET' && p.startsWith('/invoices') && !auth) {
      return send(res, 200, { current_page: 1, data: [], total: 0 });
    }
    // M1: quantity không hợp lệ -> 500
    if (ON.has('M1') && req.method === 'POST' && /^\/carts\/[^/]+$/.test(p)) {
      try {
        const q = JSON.parse(body.toString() || '{}').quantity;
        if (!(Number.isInteger(q) && q > 0)) return send(res, 500, { message: 'Server Error' });
      } catch { return send(res, 500, { message: 'Server Error' }); }
    }

    const headers = { ...req.headers };
    delete headers.host; delete headers['content-length']; delete headers['accept-encoding'];
    const up = await fetch(UPSTREAM + req.url, {
      method: req.method, headers,
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : body,
    });
    let text = await up.text();
    let status = up.status;

    // M3: bỏ id khỏi response tạo giỏ
    if (ON.has('M3') && req.method === 'POST' && p === '/carts' && status < 300) {
      try { const j = JSON.parse(text); delete j.id; text = JSON.stringify(j); } catch {}
    }
    // M4: BOLA – hóa đơn không thuộc user vẫn trả 200
    if (ON.has('M4') && req.method === 'GET' && /^\/invoices\/[^/]+$/.test(p) && auth && [401, 403, 404].includes(status)) {
      status = 200;
      text = JSON.stringify({ id: p.split('/')[2], invoice_number: 'INV-MUTANT-0001', billing_city: 'Fake City', total: 99.99 });
    }
    // M5: contract drift in_stock -> stock
    if (ON.has('M5') && req.method === 'GET' && p.startsWith('/products')) {
      text = text.replace(/"in_stock":/g, '"stock":');
    }
    return send(res, status, text, { 'content-type': up.headers.get('content-type') ?? 'application/json' });
  } catch (e) {
    return send(res, 502, { message: 'mutant proxy upstream error', detail: String(e) });
  }
});

server.listen(PORT, () => console.log(`Mutant proxy :${PORT} -> ${UPSTREAM} | mutants: ${[...ON].join(',') || 'none'}`));
