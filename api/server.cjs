const http = require('http');
const fs = require('fs/promises');
const path = require('path');

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'students.json');

async function ensureDataFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, '[]\n', 'utf8');
  }
}

async function readStudents() {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, 'utf8');
  const safeRaw = (raw || '[]').replace(/^\uFEFF/, '');
  const parsed = JSON.parse(safeRaw);
  return Array.isArray(parsed) ? parsed : [];
}

let writeQueue = Promise.resolve();

function writeStudents(students) {
  writeQueue = writeQueue.then(() =>
    fs.writeFile(DATA_FILE, `${JSON.stringify(students, null, 2)}\n`, 'utf8'),
  );
  return writeQueue;
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,PUT,DELETE,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.end(JSON.stringify(payload));
}

function normalizeId(value) {
  return String(value || '').trim().toLowerCase();
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';

    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 5_000_000) {
        reject(new Error('Payload too large'));
      }
    });

    req.on('end', () => {
      if (!body) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(body));
      } catch {
        reject(new Error('Invalid JSON body'));
      }
    });

    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const requestUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = requestUrl.pathname;
  const method = req.method || 'GET';

  if (method === 'OPTIONS') {
    sendJson(res, 204, {});
    return;
  }

  try {
    if (pathname === '/api/health' && method === 'GET') {
      sendJson(res, 200, { ok: true });
      return;
    }

    if (pathname === '/api/students' && method === 'GET') {
      const students = await readStudents();
      sendJson(res, 200, { students });
      return;
    }

    if (pathname === '/api/students' && method === 'POST') {
      const body = await readBody(req);
      const students = await readStudents();
      const incomingId = normalizeId(body.studentId);

      if (!incomingId) {
        sendJson(res, 400, { message: 'Student ID is required.' });
        return;
      }

      const duplicate = students.some((student) => normalizeId(student.studentId) === incomingId);
      if (duplicate) {
        sendJson(res, 409, { message: 'Student ID already exists.' });
        return;
      }

      students.push(body);
      await writeStudents(students);
      sendJson(res, 201, { message: 'Student added successfully.', student: body });
      return;
    }

    if (pathname.startsWith('/api/students/') && method === 'PUT') {
      const idFromRoute = decodeURIComponent(pathname.replace('/api/students/', ''));
      const body = await readBody(req);
      const students = await readStudents();
      const routeId = normalizeId(idFromRoute);

      const index = students.findIndex((student) => normalizeId(student.studentId) === routeId);
      if (index < 0) {
        sendJson(res, 404, { message: 'Student not found.' });
        return;
      }

      const newId = normalizeId(body.studentId);
      if (!newId) {
        sendJson(res, 400, { message: 'Student ID is required.' });
        return;
      }

      const duplicate = students.some(
        (student, idx) => idx !== index && normalizeId(student.studentId) === newId,
      );
      if (duplicate) {
        sendJson(res, 409, { message: 'Student ID already exists.' });
        return;
      }

      students[index] = body;
      await writeStudents(students);
      sendJson(res, 200, { message: 'Student updated successfully.', student: body });
      return;
    }

    if (pathname.startsWith('/api/students/') && method === 'DELETE') {
      const idFromRoute = decodeURIComponent(pathname.replace('/api/students/', ''));
      const students = await readStudents();
      const routeId = normalizeId(idFromRoute);

      const index = students.findIndex((student) => normalizeId(student.studentId) === routeId);
      if (index < 0) {
        sendJson(res, 404, { message: 'Student not found.' });
        return;
      }

      students.splice(index, 1);
      await writeStudents(students);
      sendJson(res, 200, { message: 'Student deleted successfully.' });
      return;
    }

    sendJson(res, 404, { message: 'Route not found.' });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unexpected server error.';
    sendJson(res, 500, { message });
  }
});

server.listen(PORT, () => {
  console.log(`Student data API running at http://localhost:${PORT}`);
  console.log(`Data file: ${DATA_FILE}`);
});
