'use strict';
const express = require('express');
const { validateInternship } = require('./validate');
const { toRow, COLUMNS } = require('./db');

const PAGE_SIZE_DEFAULT = 10;
const PAGE_SIZE_MAX = 50;

/** Every success looks like { status: "ok", data, ...extra }. */
function ok(res, data, extra = {}, code = 200) {
  return res.status(code).json({ status: 'ok', data, ...extra });
}

/** Every failure looks like { status: "error", error: { code, message, details? } }. */
function fail(res, code, errorCode, message, details) {
  const error = { code: errorCode, message };
  if (details) error.details = details;
  return res.status(code).json({ status: 'error', error });
}

/** Database row -> API object (skills back to an array, 0/1 back to true/false). */
function toApi(row) {
  return { ...row, skills: JSON.parse(row.skills), applications_open: row.applications_open === 1 };
}

function createApp(db) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '20kb' }));

  app.get('/api/health', (req, res) => ok(res, { uptime_s: Math.round(process.uptime()) }));

  // GET /api/internships?q=&domain=&mode=&page=1&pageSize=10
  app.get('/api/internships', (req, res) => {
    // TODO 1: page and pageSize must be whole numbers, page >= 1 and 1 <= pageSize <= PAGE_SIZE_MAX.
    //         Otherwise: fail(res, 400, 'VALIDATION_ERROR', '...', [{ field: 'pageSize', message: '...' }])
    // TODO 2: build WHERE parts with ? placeholders:
    //         q      -> (title LIKE ? OR skills LIKE ?) with `%${q}%`
    //         domain -> domain = ?      mode -> mode = ?
    //         Never paste request values into the SQL text.
    // TODO 3: total = SELECT COUNT(*) AS n ...; rows = SELECT * ... ORDER BY id LIMIT ? OFFSET ?
    // TODO 4: ok(res, rows.map(toApi), { pagination: { page, pageSize, total, totalPages } })
    //         totalPages = Math.ceil(total / pageSize)
    return fail(res, 501, 'NOT_IMPLEMENTED', 'The list endpoint is not built yet');
  });

  app.get('/api/internships/:id', (req, res) => {
    // TODO: SELECT * FROM internships WHERE id = ?  -> ok(res, toApi(row))  or  404 NOT_FOUND
    return fail(res, 501, 'NOT_IMPLEMENTED', 'Not built yet');
  });

  app.post('/api/internships', (req, res) => {
    // TODO: errors = validateInternship(req.body); if any -> 400 VALIDATION_ERROR with details = errors
    // TODO: if the id already exists -> 409 CONFLICT
    // TODO: INSERT using toRow(req.body) and COLUMNS (see db.js seed() for the pattern)
    // TODO: res.location(`/api/internships/${id}`) and ok(res, toApi(newRow), {}, 201)
    return fail(res, 501, 'NOT_IMPLEMENTED', 'Not built yet');
  });

  app.patch('/api/internships/:id', (req, res) => {
    // TODO: 404 if missing; validateInternship(req.body, { partial: true }); 400 on errors
    // TODO: merge the old record with the changes, then UPDATE ... SET col = ?, ... WHERE id = ?
    return fail(res, 501, 'NOT_IMPLEMENTED', 'Not built yet');
  });

  app.delete('/api/internships/:id', (req, res) => {
    // TODO: DELETE ... WHERE id = ?; result.changes === 0 -> 404; otherwise res.status(204).end()
    return fail(res, 501, 'NOT_IMPLEMENTED', 'Not built yet');
  });

  // Unknown routes and unexpected errors keep the same JSON shape.
  app.use((req, res) => fail(res, 404, 'NOT_FOUND', 'No such route'));
  app.use((err, req, res, next) => { // eslint-disable-line no-unused-vars
    if (err.type === 'entity.parse.failed') return fail(res, 400, 'BAD_JSON', 'The request body is not valid JSON');
    if (err.type === 'entity.too.large') return fail(res, 413, 'TOO_LARGE', 'The request body is too large');
    console.error('Unexpected error:', err.message);
    return fail(res, 500, 'SERVER_ERROR', 'Something went wrong');
  });
  return app;
}

module.exports = { createApp, ok, fail, toApi, PAGE_SIZE_DEFAULT, PAGE_SIZE_MAX, COLUMNS, toRow };
