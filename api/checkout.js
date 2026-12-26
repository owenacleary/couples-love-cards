"use strict";

var STRIPE_SESSIONS_URL = "https://api.stripe.com/v1/checkout/sessions";

var DECKS = {
  "40": { name: "Your deck", amount: 4000, cards: "Over 60 personalised cards" },
  "60": { name: "Double the love", amount: 6000, cards: "Over 120 personalised cards" }
};

var SOULMATE_PACK = {
  name: "Soulmate Pack \u2014 24 Personalised Cards",
  amount: 1500
};

var DIG_DEEPER_PACK = {
  name: "Let's Dig Deeper Pack \u2014 32 Conversation Cards",
  amount: 1500
};

var SEXY_PACK = {
  name: "Sexy Card Deck (18+)",
  amount: 1500
};

var FRIENDS_PACK = {
  name: "Friends Conversation Cards",
  amount: 1500
};

function send(res, status, body) {
  res.setHeader("Cache-Control", "no-store");
  res.status(status).json(body);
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

function asBool(value) {
  return value === true || value === "true" || value === 1 || value === "1";
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function isValidEmail(email) {
  if (!email || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function normalizeTier(value) {
  var tier = String(value == null ? "" : value).trim();
  if (tier === "60") return "60";
  if (tier === "40") return "40";
  return "";
}

function requestOrigin(req) {
  var headers = req.headers || {};
  var proto = String(headers["x-forwarded-proto"] || "").split(",")[0].trim();
  var host = String(headers["x-forwarded-host"] || headers.host || "").split(",")[0].trim();
  if (!host) return "";
  if (proto !== "http" && proto !== "https") {
    proto = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(host) ? "http" : "https";
  }
  if (!/^[A-Za-z0-9.-]+(?::\d+)?$/.test(host) && !/^localhost(?::\d+)?$/i.test(host)) return "";
  return proto + "://" + host;
}

function encodeForm(pairs) {
  return pairs.map(function (pair) {
    return encodeURIComponent(pair[0]) + "=" + encodeURIComponent(pair[1]);
  }).join("&");
}

function lineItem(index, item) {
  var prefix = "line_items[" + index + "]";
  return [
    [prefix + "[quantity]", "1"],
    [prefix + "[price_data][currency]", "aud"],
    [prefix + "[price_data][unit_amount]", String(item.amount)],
    [prefix + "[price_data][product_data][name]", item.name]
  ];
}

function orderFlags(opts) {
  return {
    tier: normalizeTier(opts && opts.tier),
    includeSoulmatePack: asBool(opts && opts.includeSoulmatePack),
    includeDigDeeperPack: asBool(opts && opts.includeDigDeeperPack),
    includeSexyPack: asBool(opts && opts.includeSexyPack),
    includeFriendsPack: asBool(opts && opts.includeFriendsPack),
    adultConfirmed: asBool(opts && opts.adultConfirmed)
  };
}

function hasAnyItem(flags) {
  return !!(flags.tier || flags.includeSoulmatePack || flags.includeDigDeeperPack ||
    flags.includeSexyPack || flags.includeFriendsPack);
}

function successQuery(flags) {
  var parts = ["paid=1", "tier=" + (flags.tier || "none")];
  if (flags.includeSoulmatePack) parts.push("soulmate=1");
  if (flags.includeDigDeeperPack) parts.push("dig=1");
  if (flags.includeSexyPack) parts.push("sexy=1");
  if (flags.includeFriendsPack) parts.push("friends=1");
  parts.push("session_id={CHECKOUT_SESSION_ID}");
  return parts.join("&");
}

function simulatedPayload(flags) {
  return {
    ok: false,
    simulated: true,
    tier: flags.tier || "none",
    includeSoulmatePack: flags.includeSoulmatePack,
    includeDigDeeperPack: flags.includeDigDeeperPack,
    includeSexyPack: flags.includeSexyPack,
    includeFriendsPack: flags.includeFriendsPack,
    soulmatePack: flags.includeSoulmatePack ? "true" : "false",
    digDeeperPack: flags.includeDigDeeperPack ? "true" : "false",
    sexyPack: flags.includeSexyPack ? "true" : "false",
    friendsPack: flags.includeFriendsPack ? "true" : "false"
  };
}

function buildSessionFields(opts) {
  var flags = orderFlags(opts);
  var deck = flags.tier ? DECKS[flags.tier] : null;
  var fields = [
    ["mode", "payment"],
    ["success_url", opts.origin + "/?" + successQuery(flags)],
    ["cancel_url", opts.origin + "/#checkout"],
    ["metadata[tier]", flags.tier || "none"],
    ["metadata[soulmatePack]", flags.includeSoulmatePack ? "true" : "false"],
    ["metadata[digDeeperPack]", flags.includeDigDeeperPack ? "true" : "false"],
    ["metadata[sexyPack]", flags.includeSexyPack ? "true" : "false"],
    ["metadata[friendsPack]", flags.includeFriendsPack ? "true" : "false"],
    ["payment_intent_data[metadata][tier]", flags.tier || "none"],
    ["payment_intent_data[metadata][soulmatePack]", flags.includeSoulmatePack ? "true" : "false"],
    ["payment_intent_data[metadata][digDeeperPack]", flags.includeDigDeeperPack ? "true" : "false"],
    ["payment_intent_data[metadata][sexyPack]", flags.includeSexyPack ? "true" : "false"],
    ["payment_intent_data[metadata][friendsPack]", flags.includeFriendsPack ? "true" : "false"]
  ];
  var items = [];
  if (deck) {
    items.push({
      name: "Couples Love Cards \u2014 " + deck.name + " (" + deck.cards + ")",
      amount: deck.amount
    });
  }
  if (flags.includeSoulmatePack) items.push(SOULMATE_PACK);
  if (flags.includeDigDeeperPack) items.push(DIG_DEEPER_PACK);
  if (flags.includeSexyPack) items.push(SEXY_PACK);
  if (flags.includeFriendsPack) items.push(FRIENDS_PACK);
  items.forEach(function (item, index) {
    fields = fields.concat(lineItem(index, item));
  });
  if (opts.email) fields.push(["customer_email", opts.email]);
  return fields;
}

async function createStripeSession(secret, fields) {
  var response = await fetch(STRIPE_SESSIONS_URL, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + secret,
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: encodeForm(fields)
  });
  var data = null;
  try { data = await response.json(); } catch (err) { data = null; }
  return { ok: response.ok, status: response.status, data: data };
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
  var flags = orderFlags(body || {});
  var email = normalizeEmail(body && body.email);
  if (email && !isValidEmail(email)) email = "";

  if (!hasAnyItem(flags)) {
    send(res, 400, { ok: false, error: "Choose at least one pack" });
    return;
  }
  if (flags.includeSexyPack && !flags.adultConfirmed) {
    send(res, 400, { ok: false, error: "Confirm you are 18 or over to order the Sexy Card Deck" });
    return;
  }

  var secret = String(process.env.STRIPE_SECRET_KEY || "").trim();
  if (!secret) {
    send(res, 200, simulatedPayload(flags));
    return;
  }

  var origin = requestOrigin(req);
  if (!origin) {
    send(res, 400, { ok: false, error: "Missing origin" });
    return;
  }

  try {
    var result = await createStripeSession(secret, buildSessionFields({
      origin: origin,
      tier: flags.tier,
      includeSoulmatePack: flags.includeSoulmatePack,
      includeDigDeeperPack: flags.includeDigDeeperPack,
      includeSexyPack: flags.includeSexyPack,
      includeFriendsPack: flags.includeFriendsPack,
      adultConfirmed: flags.adultConfirmed,
      email: email
    }));
    var url = result.data && typeof result.data.url === "string" ? result.data.url : "";
    if (!result.ok || !url) {
      send(res, 502, { ok: false, error: "Could not start checkout" });
      return;
    }
    send(res, 200, {
      ok: true,
      url: url,
      soulmatePack: flags.includeSoulmatePack ? "true" : "false",
      digDeeperPack: flags.includeDigDeeperPack ? "true" : "false",
      sexyPack: flags.includeSexyPack ? "true" : "false",
      friendsPack: flags.includeFriendsPack ? "true" : "false"
    });
  } catch (err) {
    if (res.headersSent) return;
    send(res, 502, { ok: false, error: "Could not start checkout" });
  }
}

module.exports = handler;
module.exports.buildSessionFields = buildSessionFields;
module.exports.asBool = asBool;
module.exports.normalizeTier = normalizeTier;
module.exports.orderFlags = orderFlags;
module.exports.hasAnyItem = hasAnyItem;
module.exports.DECKS = DECKS;
module.exports.SOULMATE_PACK = SOULMATE_PACK;
module.exports.DIG_DEEPER_PACK = DIG_DEEPER_PACK;
module.exports.SEXY_PACK = SEXY_PACK;
module.exports.FRIENDS_PACK = FRIENDS_PACK;
