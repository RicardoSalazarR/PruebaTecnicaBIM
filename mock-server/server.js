const http = require('node:http');

const PORT = Number(process.env.MOCK_PORT ?? 3001);
const DELAY_MS = Number(process.env.MOCK_DELAY ?? 400);
const FAIL_STATUS = Number(process.env.MOCK_FAIL ?? 0);
const IS_EMPTY = process.env.MOCK_EMPTY === '1';

const ACCOUNTS = [
  {
    id: 1,
    number: '1234567890',
    type: 'Cuenta Débito',
    balance: 24580.3,
  },
  {
    id: 2,
    number: '9988776655',
    type: 'Cuenta Ahorro',
    balance: 1200.5,
  },
  {
    id: 3,
    number: '5544332211',
    type: 'Cuenta Monetaria',
    balance: 156_930.75,
  },
];

function sendJson(res, status, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Content-Length': Buffer.byteLength(body),
  });
  res.end(body);
}

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, `http://${req.headers.host}`);

  console.log(`${req.method} ${pathname}`);

  if (req.method !== 'GET' || pathname !== '/api/accounts') {
    sendJson(res, 404, { message: 'Not Found' });
    return;
  }

  setTimeout(() => {
    if (FAIL_STATUS) {
      sendJson(res, FAIL_STATUS, { message: 'Simulated failure' });
      return;
    }

    sendJson(res, 200, IS_EMPTY ? [] : ACCOUNTS);
  }, DELAY_MS);
});

server.listen(PORT, () => {
  console.log(`Mock API en http://localhost:${PORT}/api/accounts`);
  console.log(
    `delay=${DELAY_MS}ms fail=${FAIL_STATUS || 'no'} empty=${IS_EMPTY}`,
  );
});
