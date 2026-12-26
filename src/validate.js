'use strict';
// Input rules for internships. Returns a list of { field, message }; an empty list means valid.
const DOMAINS = ["Cloud Computing", "Content Writing", "Cyber Security", "Data Analytics", "Digital Marketing", "Full Stack Development", "Python Development", "UI/UX"];
const MODES = ['Remote', 'Hybrid', 'On-site'];
const FIELDS = ['id', 'title', 'domain', 'mode', 'location', 'skills', 'openings', 'duration_weeks', 'apply_by',
  'applications_open', 'summary', 'team', 'organisation'];
const REQUIRED = ['id', 'title', 'domain', 'mode', 'location', 'skills', 'openings', 'duration_weeks', 'apply_by'];

function isRealDate(text) {
  if (typeof text !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(text)) return false;
  const d = new Date(`${text}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === text;
}

/** partial = true for PATCH: only check fields that are present, and id may not change. */
function validateInternship(body, { partial = false } = {}) {
  if (body === null || typeof body !== 'object' || Array.isArray(body)) {
    return [{ field: 'body', message: 'Send a JSON object' }];
  }
  const errors = [];
  const has = (f) => Object.prototype.hasOwnProperty.call(body, f);

  // Done for you: unknown fields are rejected, so clients cannot set columns you did not plan for.
  for (const key of Object.keys(body)) {
    if (!FIELDS.includes(key)) errors.push({ field: key, message: 'Unknown field' });
  }
  if (!partial) {
    for (const f of REQUIRED) if (!has(f)) errors.push({ field: f, message: 'Required' });
  }

  // TODO: id (create only; in partial mode any id is an error): "INT-" and at least 3 digits
  // TODO: title: string, 3-80 characters after trimming
  // TODO: domain: one of DOMAINS        mode: one of MODES
  // TODO: location: string, 2-60 characters
  // TODO: skills: array of 1-8 strings, each 1-30 characters
  // TODO: openings: whole number 1-50   duration_weeks: whole number 1-26
  // TODO: apply_by: isRealDate(...)     applications_open: true or false
  // TODO: summary, team, organisation: strings up to 300 characters (optional)
  // Only push an error for a field that is present (the Required loop above covers missing ones).

  return errors;
}

module.exports = { validateInternship, isRealDate, DOMAINS, MODES, FIELDS };
