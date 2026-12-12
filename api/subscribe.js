"use strict";

var BREVO_CONTACTS_URL = "https://api.brevo.com/v3/contacts";

function send(res, status, body) {
  res.setHeader("Cache-Control", "no-store");
  res.status(status).json(body);
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function isValidEmail(email) {
  if (!email || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function readBody(req) {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === "string") {
    try { return Promise.resolve(JSON.parse(req.body)); }
    catch (err) { return Promise.resolve(null); }
  }
  if (Buffer.isBuffer(req.body)) {
    try { return Promise.resolve(JSON.parse(req.body.toString("utf8"))); }
    catch (err) { return Promise.resolve(null); }
  }
  if (!req.on) return Promise.resolve(null);
  return new Promise(function (resolve) {
    var chunks = [];
    req.on("data", function (chunk) { chunks.push(chunk); });
    req.on("end", function () {
      if (!chunks.length) return resolve(null);
      try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8"))); }
      catch (err) { resolve(null); }
    });
    req.on("error", function () { resolve(null); });
  });
}

function brevoListId() {
  var raw = process.env.BREVO_LIST_ID;
  if (raw == null || String(raw).trim() === "") return 3;
  var n = Number(String(raw).trim());
  if (!isFinite(n)) return 3;
  return n;
}

function cleanName(value) {
  if (typeof value !== "string") return "";
  return value.trim();
}

function contactPayload(email, partner1, includeAttributes) {
  var body = {
    email: email,
    listIds: [Number(brevoListId())],
    updateEnabled: true
  };
  if (includeAttributes && partner1) {
    body.attributes = { FIRSTNAME: partner1 };
  }
  return body;
}

function responseTextMentions(text, pattern) {
  return pattern.test(String(text || ""));
}

async function postContact(apiKey, payload) {
  var response = await fetch(BREVO_CONTACTS_URL, {
    method: "POST",
    headers: {
      "api-key": apiKey,
      "Content-Type": "application/json",
      Accept: "application/json"
    },
    body: JSON.stringify(payload)
  });
  var text = "";
  try { text = await response.text(); } catch (err) { text = ""; }
  return { status: response.status, text: text };
}

function isCreatedOrUpdated(result) {
  return result.status === 201 || result.status === 204;
}

function isDuplicateWithUpdate(result) {
  return result.status === 400 && responseTextMentions(result.text, /duplicate_parameter/i);
}

async function handler(req, res) {
  var method = String(req.method || "GET").toUpperCase();
  if (method === "OPTIONS") {
    res.setHeader("Allow", "POST, OPTIONS");
    res.status(204).end();
    return;
  }
  if (method !== "POST") {
    res.setHeader("Allow", "POST, OPTIONS");
    send(res, 405, { ok: false, error: "Method not allowed" });
    return;
  }

  var body = await readBody(req);
  var email = normalizeEmail(body && body.email);
  if (!isValidEmail(email)) {
    send(res, 400, { ok: false, error: "Invalid email" });
    return;
  }

  var apiKey = String(process.env.BREVO_API_KEY || "").trim();
  if (!apiKey) {
    send(res, 500, { ok: false, error: "Brevo not configured" });
    return;
  }

  var partner1 = cleanName(body && body.partner1);
  var includeAttributes = !!partner1;

  try {
    var payload = contactPayload(email, partner1, includeAttributes);
    var result = await postContact(apiKey, payload);
    if (includeAttributes && result.status === 400 && responseTextMentions(result.text, /attribute/i)) {
      payload = contactPayload(email, partner1, false);
      result = await postContact(apiKey, payload);
    }
    if (isCreatedOrUpdated(result) || (payload.updateEnabled === true && isDuplicateWithUpdate(result))) {
      send(res, 200, { ok: true });
      return;
    }
    send(res, 502, { ok: false, error: "Could not add contact" });
  } catch (err) {
    if (res.headersSent) return;
    send(res, 502, { ok: false, error: "Could not add contact" });
  }
}

module.exports = handler;
module.exports.normalizeEmail = normalizeEmail;
module.exports.isValidEmail = isValidEmail;
