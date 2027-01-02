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
  name: "Sexy Card Deck (18+) \u2014 Adult Card Pack",
  amount: 1500
};

var KNOW_YOURSELF_PACK = {
  name: "Know Yourself \u2014 60 Self-Reflection Cards",
  amount: 1500
};

var WHOS_MOST_LIKELY_PACK = {
  name: "Who's Most Likely? \u2014 60 Party Cards",
  amount: 1500
};

var QUICK_FIRE_1_PACK = {
  name: "Quick Fire \u2014 60 Quick-Answer Cards",
  amount: 1500
};

var QUICK_FIRE_2_PACK = {
  name: "Quick Fire Pack 2 \u2014 60 Quick-Answer Cards",
  amount: 1500
};

var QUICK_FIRE_3_PACK = {
  name: "Quick Fire Pack 3 \u2014 60 Quick-Answer Cards",
  amount: 1500
};

var QUICK_FIRE_4_PACK = {
  name: "Quick Fire Pack 4 \u2014 60 Quick-Answer Cards",
  amount: 1500
};

var QUICK_FIRE_BUNDLE = {
  name: "All 4 Quick Fire packs \u2014 240 Quick-Answer Cards",
  amount: 4000
};

function hasQuickFireBundle(opts) {
  return !!(opts && opts.includeQuickFire1Pack && opts.includeQuickFire2Pack && opts.includeQuickFire3Pack && opts.includeQuickFire4Pack);
}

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

function normalizeTier(value) {
  var tier = String(value == null ? "" : value).trim();
  if (tier === "60") return "60";
  if (tier === "40") return "40";
  return "";
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function isValidEmail(email) {
  if (!email || email.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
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

function hasOrder(opts) {
  return !!(opts.tier === "40" || opts.tier === "60" || opts.includeSoulmatePack || opts.includeDigDeeperPack || opts.includeSexyPack || opts.includeKnowYourselfPack || opts.includeWhosMostLikelyPack || opts.includeQuickFire1Pack || opts.includeQuickFire2Pack || opts.includeQuickFire3Pack || opts.includeQuickFire4Pack);
}

function successQuery(opts) {
  var parts = ["paid=1", "tier=" + (opts.tier === "40" || opts.tier === "60" ? opts.tier : "none")];
  if (opts.includeSoulmatePack) parts.push("soulmate=1");
  if (opts.includeDigDeeperPack) parts.push("dig=1");
  if (opts.includeSexyPack) parts.push("sexy=1");
  if (opts.includeKnowYourselfPack) parts.push("know=1");
  if (opts.includeWhosMostLikelyPack) parts.push("likely=1");
  if (opts.includeQuickFire1Pack) parts.push("qf1=1");
  if (opts.includeQuickFire2Pack) parts.push("qf2=1");
  if (opts.includeQuickFire3Pack) parts.push("qf3=1");
  if (opts.includeQuickFire4Pack) parts.push("qf4=1");
  parts.push("session_id={CHECKOUT_SESSION_ID}");
  return parts.join("&");
}

function buildSessionFields(opts) {
  var fields = [
    ["mode", "payment"],
    ["success_url", opts.origin + "/?" + successQuery(opts)],
    ["cancel_url", opts.origin + "/#checkout"],
    ["metadata[tier]", opts.tier || "none"],
    ["metadata[soulmatePack]", opts.includeSoulmatePack ? "true" : "false"],
    ["metadata[digDeeperPack]", opts.includeDigDeeperPack ? "true" : "false"],
    ["metadata[sexyPack]", opts.includeSexyPack ? "true" : "false"],
    ["metadata[knowYourselfPack]", opts.includeKnowYourselfPack ? "true" : "false"],
    ["metadata[whosMostLikelyPack]", opts.includeWhosMostLikelyPack ? "true" : "false"],
    ["metadata[quickFire1Pack]", opts.includeQuickFire1Pack ? "true" : "false"],
    ["metadata[quickFire2Pack]", opts.includeQuickFire2Pack ? "true" : "false"],
    ["metadata[quickFire3Pack]", opts.includeQuickFire3Pack ? "true" : "false"],
    ["metadata[quickFire4Pack]", opts.includeQuickFire4Pack ? "true" : "false"],
    ["payment_intent_data[metadata][tier]", opts.tier || "none"],
    ["payment_intent_data[metadata][soulmatePack]", opts.includeSoulmatePack ? "true" : "false"],
    ["payment_intent_data[metadata][digDeeperPack]", opts.includeDigDeeperPack ? "true" : "false"],
    ["payment_intent_data[metadata][sexyPack]", opts.includeSexyPack ? "true" : "false"],
    ["payment_intent_data[metadata][knowYourselfPack]", opts.includeKnowYourselfPack ? "true" : "false"],
    ["payment_intent_data[metadata][whosMostLikelyPack]", opts.includeWhosMostLikelyPack ? "true" : "false"],
    ["payment_intent_data[metadata][quickFire1Pack]", opts.includeQuickFire1Pack ? "true" : "false"],
    ["payment_intent_data[metadata][quickFire2Pack]", opts.includeQuickFire2Pack ? "true" : "false"],
    ["payment_intent_data[metadata][quickFire3Pack]", opts.includeQuickFire3Pack ? "true" : "false"],
    ["payment_intent_data[metadata][quickFire4Pack]", opts.includeQuickFire4Pack ? "true" : "false"]
  ];
  var items = [];
  var deck = DECKS[opts.tier];
  if (deck) {
    items.push({
      name: "Couples Love Cards \u2014 " + deck.name + " (" + deck.cards + ")",
      amount: deck.amount
    });
  }
  if (opts.includeSoulmatePack) items.push(SOULMATE_PACK);
  if (opts.includeDigDeeperPack) items.push(DIG_DEEPER_PACK);
  if (opts.includeSexyPack) items.push(SEXY_PACK);
  if (opts.includeKnowYourselfPack) items.push(KNOW_YOURSELF_PACK);
  if (opts.includeWhosMostLikelyPack) items.push(WHOS_MOST_LIKELY_PACK);
  if (hasQuickFireBundle(opts)) items.push(QUICK_FIRE_BUNDLE);
  else {
    if (opts.includeQuickFire1Pack) items.push(QUICK_FIRE_1_PACK);
    if (opts.includeQuickFire2Pack) items.push(QUICK_FIRE_2_PACK);
    if (opts.includeQuickFire3Pack) items.push(QUICK_FIRE_3_PACK);
    if (opts.includeQuickFire4Pack) items.push(QUICK_FIRE_4_PACK);
  }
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

function orderPayload(body) {
  var tier = normalizeTier(body && body.tier);
  var includeSoulmatePack = asBool(body && body.includeSoulmatePack);
  var includeDigDeeperPack = asBool(body && body.includeDigDeeperPack);
  var includeSexyPack = asBool(body && body.includeSexyPack);
  var includeKnowYourselfPack = asBool(body && body.includeKnowYourselfPack);
  var includeWhosMostLikelyPack = asBool(body && body.includeWhosMostLikelyPack);
  var includeQuickFire1Pack = asBool(body && body.includeQuickFire1Pack);
  var includeQuickFire2Pack = asBool(body && body.includeQuickFire2Pack);
  var includeQuickFire3Pack = asBool(body && body.includeQuickFire3Pack);
  var includeQuickFire4Pack = asBool(body && body.includeQuickFire4Pack);
  return {
    tier: tier,
    includeSoulmatePack: includeSoulmatePack,
    includeDigDeeperPack: includeDigDeeperPack,
    includeSexyPack: includeSexyPack,
    includeKnowYourselfPack: includeKnowYourselfPack,
    includeWhosMostLikelyPack: includeWhosMostLikelyPack,
    includeQuickFire1Pack: includeQuickFire1Pack,
    includeQuickFire2Pack: includeQuickFire2Pack,
    includeQuickFire3Pack: includeQuickFire3Pack,
    includeQuickFire4Pack: includeQuickFire4Pack
  };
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
  var order = orderPayload(body);
  var email = normalizeEmail(body && body.email);
  if (email && !isValidEmail(email)) email = "";

  if (!hasOrder(order)) {
    send(res, 400, { ok: false, error: "Choose at least one deck" });
    return;
  }

  var secret = String(process.env.STRIPE_SECRET_KEY || "").trim();
  if (!secret) {
    send(res, 200, {
      ok: false,
      simulated: true,
      tier: order.tier || "none",
      includeSoulmatePack: order.includeSoulmatePack,
      includeDigDeeperPack: order.includeDigDeeperPack,
      includeSexyPack: order.includeSexyPack,
      includeKnowYourselfPack: order.includeKnowYourselfPack,
      includeWhosMostLikelyPack: order.includeWhosMostLikelyPack,
      includeQuickFire1Pack: order.includeQuickFire1Pack,
      includeQuickFire2Pack: order.includeQuickFire2Pack,
      includeQuickFire3Pack: order.includeQuickFire3Pack,
      includeQuickFire4Pack: order.includeQuickFire4Pack,
      soulmatePack: order.includeSoulmatePack ? "true" : "false",
      digDeeperPack: order.includeDigDeeperPack ? "true" : "false",
      sexyPack: order.includeSexyPack ? "true" : "false",
      knowYourselfPack: order.includeKnowYourselfPack ? "true" : "false",
      whosMostLikelyPack: order.includeWhosMostLikelyPack ? "true" : "false",
      quickFire1Pack: order.includeQuickFire1Pack ? "true" : "false",
      quickFire2Pack: order.includeQuickFire2Pack ? "true" : "false",
      quickFire3Pack: order.includeQuickFire3Pack ? "true" : "false",
      quickFire4Pack: order.includeQuickFire4Pack ? "true" : "false"
    });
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
      tier: order.tier,
      includeSoulmatePack: order.includeSoulmatePack,
      includeDigDeeperPack: order.includeDigDeeperPack,
      includeSexyPack: order.includeSexyPack,
      includeKnowYourselfPack: order.includeKnowYourselfPack,
      includeWhosMostLikelyPack: order.includeWhosMostLikelyPack,
      includeQuickFire1Pack: order.includeQuickFire1Pack,
      includeQuickFire2Pack: order.includeQuickFire2Pack,
      includeQuickFire3Pack: order.includeQuickFire3Pack,
      includeQuickFire4Pack: order.includeQuickFire4Pack,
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
      soulmatePack: order.includeSoulmatePack ? "true" : "false",
      digDeeperPack: order.includeDigDeeperPack ? "true" : "false",
      sexyPack: order.includeSexyPack ? "true" : "false",
      knowYourselfPack: order.includeKnowYourselfPack ? "true" : "false",
      whosMostLikelyPack: order.includeWhosMostLikelyPack ? "true" : "false",
      quickFire1Pack: order.includeQuickFire1Pack ? "true" : "false",
      quickFire2Pack: order.includeQuickFire2Pack ? "true" : "false",
      quickFire3Pack: order.includeQuickFire3Pack ? "true" : "false",
      quickFire4Pack: order.includeQuickFire4Pack ? "true" : "false"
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
module.exports.hasOrder = hasOrder;
module.exports.DECKS = DECKS;
module.exports.SOULMATE_PACK = SOULMATE_PACK;
module.exports.DIG_DEEPER_PACK = DIG_DEEPER_PACK;
module.exports.SEXY_PACK = SEXY_PACK;
module.exports.KNOW_YOURSELF_PACK = KNOW_YOURSELF_PACK;
module.exports.WHOS_MOST_LIKELY_PACK = WHOS_MOST_LIKELY_PACK;
module.exports.QUICK_FIRE_1_PACK = QUICK_FIRE_1_PACK;
module.exports.QUICK_FIRE_2_PACK = QUICK_FIRE_2_PACK;
module.exports.QUICK_FIRE_3_PACK = QUICK_FIRE_3_PACK;
module.exports.QUICK_FIRE_4_PACK = QUICK_FIRE_4_PACK;
module.exports.QUICK_FIRE_BUNDLE = QUICK_FIRE_BUNDLE;
module.exports.hasQuickFireBundle = hasQuickFireBundle;
