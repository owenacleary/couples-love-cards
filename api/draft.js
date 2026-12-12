"use strict";

var crypto = require("crypto");

var MAX_DRAFT_BYTES = 64 * 1024;
var SEED_EMAIL = "ada.craig@test.coupleslovecards.com.au";

function adaCraigDraft() {
  return {
    yourName: "Ada",
    partnerName: "Craig",
    yourEmail: SEED_EMAIL,
    tier: "60",
    unlocked: true,
    currentStep: 5,
    step: 5,
    mode: "bg",
    pronounYou: "she",
    pronoun: "he",
    pronounPartner: "he",
    ranks: {
      loveYou: { 0: 2, 1: 1, 2: 3, 3: 4, 4: 5 },
      lovePartner: { 0: 4, 1: 1, 2: 2, 3: 3, 4: 5 },
      dateYou: { 0: 2, 1: 4, 2: 5, 3: 3, 4: 1 },
      datePartner: { 0: 1, 1: 3, 2: 5, 3: 4, 4: 2 }
    },
    likes: {
      you: { home: "Homebody", plan: "Planner", bird: "Early bird", talk: "Listener" },
      partner: { home: "Adventurer", plan: "Spontaneous", bird: "Night owl", talk: "Talker" }
    },
    rpCharacters: ["Firefighter", "Chef", "Detective", "Pilot"],
    rpDisguises: ["Wearing a wig", "In disguise"],
    rpCharactersYou: ["School teacher", "Librarian", "Spy"],
    rpCharactersPartner: ["Detective", "Cowboy", "Pilot"],
    rpPersonalityYou: ["Playful", "Romantic", "Cheeky"],
    rpPersonalityPartner: ["Mysterious", "Bold", "Charming"],
    rpOutfitYou: ["Glasses", "Sexy dress", "Heels"],
    rpOutfitPartner: ["Business suit", "Leather jacket", "Hat"],
    rpDisguisesYou: ["Wearing a wig"],
    rpDisguisesPartner: ["In disguise"],
    rpMetBefore: ["A stranger to you", "From your past", "10 years"],
    rpSelectedScenarios: ["rp19", "rp24", "rp1", "rp45", "rp35", "rp10"],
    fields: {
      email: SEED_EMAIL,
      you: "Ada",
      partner: "Craig",
      bdayYou: "1992-03-14",
      bdayPartner: "1990-11-02",
      meet: "We met at a friend's barbecue in Brunswick on a hot January afternoon. Craig was looking after the esky, and he passed me a cold lemonade before anyone had introduced us.",
      together: "A few weeks later, after a film at the Nova, we walked up Lygon Street and both admitted we wanted to keep seeing each other. It was a Tuesday, and neither of us was in a hurry.",
      noticed: "His calm. The backyard was loud, and he was actually listening. Then he laughed with his whole face.",
      memories: "A rainy weekend in Lorne when the power flickered and we played cards by the window. And the morning we drove the Great Ocean Road with the thermos between the seats.",
      joke: "We still say lemonade duty when one of us is quietly looking after the other.",
      storyTell: "We missed the last tram in St Kilda and walked home in good shoes, arguing about the best potato cake in Melbourne, then sharing one from a shop that was still open.",
      describeYou: "Curious, steady, a bit stubborn, and soft around the edges. I show it by remembering the small things, like how he takes his coffee.",
      describePartner: "Warm, dry-humoured, brave, and gentle. He shows it when he texts from a night shift just to say the sky looked good.",
      hobbiesYou: "Sketching gardens, long swims, and slow Saturday markets.",
      hobbiesPartner: "Ocean swims, fixing things properly, and a Sunday roast with too many potatoes.",
      togetherFun: "A late breakfast, a walk along the Merri Creek, then cooking something messy with the radio on.",
      feelLoved: "He leaves the porch light on when I am coming home late, and he asks about the drawing before he talks about his day.",
      foodYou: "A flat white, a ripe mango, and a proper chicken schnitzel.",
      foodPartner: "A long black, a sausage roll from our local, and grilled barramundi with lemon.",
      dateYou: "A small table at a wine bar in Carlton, then a walk past the Exhibition Building with nowhere else we have to be.",
      datePartner: "He would book somewhere quiet by the water in Williamstown and leave enough time to talk, rather than rushing us to a show.",
      travelYou: "Tasmania in autumn, for the light, the walks, and a cabin where we can cook.",
      travelPartner: "He would pick the Whitsundays, just to be on a boat with nowhere to be the next morning.",
      goal: "A little house with a garden we plant ourselves, and a spare room for friends who miss the last train.",
      at80: "On a verandah somewhere on the coast, still arguing gently about who makes the better tea, with a pack of cards on the table.",
      tradition: "On the first warm Friday in spring we buy fish and chips and eat them on the same bench at Elwood, even if the wind is up.",
      before80: "A long train trip across the Nullarbor, with a notebook and no reason to hurry.",
      learn: "How to make pasta properly, on Sunday afternoons, with flour on the bench and the radio low.",
      adventure: "A week on a boat in the Whitsundays, with someone else at the helm so we can just watch the water change colour.",
      moreOf: "Unhurried mornings, and more nights where the phones stay in the other room.",
      friends: "They would say he is the steady one who turns up, makes people laugh, and never makes a fuss about it.",
      rpCustomCharacter: "a late-night radio host",
      rpCareerYou: "landscape architect in Fitzroy",
      rpCareerPartner: "paramedic",
      rpPartnerMoney: "night shifts with Ambulance Victoria",
      rpFakeNameYou: "Billie",
      rpFakeNamePartner: "Tom",
      rp1: "I would be Billie, just in from a late shift, and he would be Tom, who says he is only passing through. We would talk for an hour before either of us told the truth.",
      rp2: "Ten years on, I would still know his walk before I knew his face. We would have a lot to catch up on, and nowhere else to be.",
      rp3: "Not a loud beach. A quieter stretch down the coast, towels on the sand, and no plan to leave before the light goes.",
      rp9: "I would use Nell for the afternoon, and he would be Harry. One cake, two forks, and the story that we had only just met.",
      rp10: "Lobby names: I would be June and he would be Walter, both supposedly stuck by the rain, both enjoying the story a bit too much.",
      rp18: "Our first date was the Nova and a long walk. I would want the same session time, the same street, and a better umbrella.",
      rp30: "Garlic, a cold drink, and that playlist he pretends not to like. We would cook late and eat standing up at the bench.",
      rp35: "Tonight's names could be Frankie and Lou. We would have to answer to them until the song ended.",
      rp39: "Gala names: Estelle and Arthur. Good shoes required, and nobody gets our real names until we are home.",
      rp50: "He would turn up in a wig and a jacket I have never seen, and I would have to keep a straight face until he said the code word."
      ,
      q1: "A long shower together after a cold swim, with the door locked and nowhere we have to be afterwards.",
      q2: "He pulls me in by the waist when he gets home and kisses me before he says hello.",
      q3: "The way he looks across a crowded room, like he has already decided we are leaving early.",
      q4: "When I wear the green dress and take my time getting ready, he goes quiet in the best way.",
      q5: "His hands, and the low way he says my name when the house is finally dark.",
      r4: "A hotel room with the curtains half drawn and the city far below, just us and a late checkout.",
      r7: "A dare to leave a party early, then a slow dance in the kitchen in whatever we are still wearing.",
      p1: "A quiet beach after dark, a towel, the sound of the water, and his mouth on my neck where nobody can see.",
      p3: "He would book a room I do not know about, send me a time, and tell me to wear the green dress and nothing I have to think about."
    }
  };
}

function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

function isValidEmail(email) {
  if (!email || email.length > 254) return false;
  return /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?)+$/.test(email);
}

function isSeedEmail(email) {
  return email === SEED_EMAIL;
}

function draftKey(email) {
  return "clc:draft:" + crypto.createHash("sha256").update(email).digest("hex");
}

function blobPath(email) {
  return "drafts/" + crypto.createHash("sha256").update(email).digest("hex") + ".json";
}

function byteLength(text) {
  return Buffer.byteLength(String(text), "utf8");
}

function redisConfig() {
  var pairs = [
    [process.env.UPSTASH_REDIS_REST_URL, process.env.UPSTASH_REDIS_REST_TOKEN],
    [process.env.KV_REST_API_URL, process.env.KV_REST_API_TOKEN]
  ];
  var i;
  for (i = 0; i < pairs.length; i++) {
    var url = String(pairs[i][0] || "").trim().replace(/\/+$/, "");
    var token = String(pairs[i][1] || "").trim();
    if (url && token) return { url: url, token: token };
  }
  return null;
}

function blobToken() {
  return String(process.env.BLOB_READ_WRITE_TOKEN || process.env.VERCEL_BLOB_READ_WRITE_TOKEN || "").trim();
}

function storeMode() {
  if (redisConfig()) return "redis";
  if (blobToken()) return "blob";
  return "";
}

function blobStoreId(token) {
  var parts = String(token || "").split("_");
  if (parts.length >= 5 && parts[0] === "vercel" && parts[1] === "blob") return parts[3];
  return "";
}

function privateBlobUrl(token, pathname) {
  var storeId = blobStoreId(token);
  if (!storeId) return "";
  return "https://" + storeId + ".private.blob.vercel-storage.com/" + pathname;
}

function send(res, status, body) {
  res.setHeader("Cache-Control", "no-store");
  res.status(status).json(body);
}

function unconfigured(res) {
  send(res, 200, { ok: false, configured: false });
}

function queryEmail(req) {
  if (req.query && typeof req.query.email === "string") return req.query.email;
  if (req.query && Array.isArray(req.query.email)) return req.query.email[0] || "";
  try {
    var url = new URL(req.url || "/", "http://localhost");
    return url.searchParams.get("email") || "";
  } catch (err) {
    return "";
  }
}

function readBody(req) {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === "string") {
    if (byteLength(req.body) > MAX_DRAFT_BYTES + 4096) return Promise.resolve({ __tooBig: true });
    try { return Promise.resolve(JSON.parse(req.body)); } catch (err) { return Promise.resolve(null); }
  }
  return new Promise(function (resolve) {
    var chunks = [];
    var size = 0;
    var tooBig = false;
    req.on("data", function (chunk) {
      if (tooBig) return;
      size += chunk.length;
      if (size > MAX_DRAFT_BYTES + 4096) {
        tooBig = true;
        resolve({ __tooBig: true });
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", function () {
      if (tooBig) return;
      if (!chunks.length) return resolve(req.body || null);
      try { resolve(JSON.parse(Buffer.concat(chunks).toString("utf8"))); }
      catch (err) { resolve(null); }
    });
    req.on("error", function () { resolve(null); });
  });
}

function cleanDraft(draft) {
  if (!draft || typeof draft !== "object" || Array.isArray(draft)) return null;
  try {
    var encoded = JSON.stringify(draft);
    if (byteLength(encoded) > MAX_DRAFT_BYTES) return { __tooBig: true };
    return JSON.parse(encoded);
  } catch (err) {
    return null;
  }
}

function usableDraft(draft) {
  if (!draft || draft.__tooBig) return null;
  return draft;
}

async function redisCommand(cfg, args) {
  var response = await fetch(cfg.url, {
    method: "POST",
    headers: {
      Authorization: "Bearer " + cfg.token,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(args)
  });
  if (!response.ok) {
    var error = new Error("redis");
    error.store = true;
    throw error;
  }
  var data = await response.json();
  return data ? data.result : null;
}

async function redisGet(email) {
  var cfg = redisConfig();
  var raw = await redisCommand(cfg, ["GET", draftKey(email)]);
  if (raw == null || raw === "") return null;
  if (typeof raw !== "string") return usableDraft(cleanDraft(raw));
  try { return usableDraft(cleanDraft(JSON.parse(raw))); } catch (err) { return null; }
}

async function redisSet(email, draft) {
  var cfg = redisConfig();
  await redisCommand(cfg, ["SET", draftKey(email), JSON.stringify(draft)]);
}

async function redisDel(email) {
  var cfg = redisConfig();
  await redisCommand(cfg, ["DEL", draftKey(email)]);
}

async function blobGet(email) {
  var token = blobToken();
  var url = privateBlobUrl(token, blobPath(email));
  if (!url) {
    var error = new Error("blob-url");
    error.store = true;
    throw error;
  }
  var response = await fetch(url, {
    headers: { Authorization: "Bearer " + token },
    cache: "no-store"
  });
  if (response.status === 404) return null;
  if (!response.ok) {
    var error = new Error("blob-get");
    error.store = true;
    throw error;
  }
  var text = await response.text();
  try { return usableDraft(cleanDraft(JSON.parse(text))); } catch (err) { return null; }
}

async function blobPut(email, draft) {
  var token = blobToken();
  var pathname = blobPath(email);
  var response = await fetch("https://vercel.com/api/blob/?pathname=" + encodeURIComponent(pathname), {
    method: "PUT",
    headers: {
      Authorization: "Bearer " + token,
      "x-api-version": "12",
      "x-content-type": "application/json",
      "x-vercel-blob-access": "private",
      "x-add-random-suffix": "0",
      "x-allow-overwrite": "1"
    },
    body: JSON.stringify(draft)
  });
  if (!response.ok) {
    var error = new Error("blob-put");
    error.store = true;
    throw error;
  }
}

async function blobDel(email) {
  var token = blobToken();
  var url = privateBlobUrl(token, blobPath(email));
  if (!url) return;
  var response = await fetch("https://vercel.com/api/blob/delete", {
    method: "POST",
    headers: {
      Authorization: "Bearer " + token,
      "x-api-version": "12",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ urls: [url] })
  });
  if (!response.ok && response.status !== 404) {
    var error = new Error("blob-del");
    error.store = true;
    throw error;
  }
}

async function readStored(email) {
  if (storeMode() === "redis") return redisGet(email);
  if (storeMode() === "blob") return blobGet(email);
  return null;
}

async function writeStored(email, draft) {
  if (storeMode() === "redis") return redisSet(email, draft);
  if (storeMode() === "blob") return blobPut(email, draft);
}

async function deleteStored(email) {
  if (storeMode() === "redis") return redisDel(email);
  if (storeMode() === "blob") return blobDel(email);
}

function seedResponse(res) {
  send(res, 200, { ok: true, found: true, draft: adaCraigDraft() });
}

async function handleGet(req, res) {
  var email = normalizeEmail(queryEmail(req));
  if (!isValidEmail(email)) {
    send(res, 200, { ok: false, error: "invalid_email" });
    return;
  }
  if (isSeedEmail(email)) {
    seedResponse(res);
    return;
  }
  if (!storeMode()) {
    if (isSeedEmail(email)) seedResponse(res);
    else unconfigured(res);
    return;
  }
  try {
    var draft = await readStored(email);
    if (draft) {
      send(res, 200, { ok: true, found: true, draft: draft });
      return;
    }
  } catch (err) {
    if (isSeedEmail(email)) {
      seedResponse(res);
      return;
    }
    send(res, 200, { ok: false, configured: true });
    return;
  }
  if (isSeedEmail(email)) {
    seedResponse(res);
    return;
  }
  send(res, 200, { ok: true, found: false });
}

async function handlePost(req, res) {
  var body = await readBody(req);
  if (body && body.__tooBig) {
    send(res, 200, { ok: false, error: "too_large" });
    return;
  }
  var email = normalizeEmail(body && body.email);
  if (!isValidEmail(email)) {
    send(res, 200, { ok: false, error: "invalid_email" });
    return;
  }
  var draft = cleanDraft(body && body.draft);
  if (draft && draft.__tooBig) {
    send(res, 200, { ok: false, error: "too_large" });
    return;
  }
  if (!draft) {
    send(res, 200, { ok: false, error: "invalid_draft" });
    return;
  }
  if (!storeMode()) {
    unconfigured(res);
    return;
  }
  try {
    await writeStored(email, draft);
    send(res, 200, { ok: true, configured: true });
  } catch (err) {
    send(res, 200, { ok: false, configured: true });
  }
}

async function handleDelete(req, res) {
  var email = normalizeEmail(queryEmail(req));
  if (!isValidEmail(email)) {
    send(res, 200, { ok: false, error: "invalid_email" });
    return;
  }
  if (!storeMode()) {
    unconfigured(res);
    return;
  }
  try {
    await deleteStored(email);
    send(res, 200, { ok: true, configured: true });
  } catch (err) {
    send(res, 200, { ok: false, configured: true });
  }
}

async function handler(req, res) {
  try {
    var method = String(req.method || "GET").toUpperCase();
    if (method === "GET") return await handleGet(req, res);
    if (method === "POST") return await handlePost(req, res);
    if (method === "DELETE") return await handleDelete(req, res);
    send(res, 200, { ok: false, error: "method" });
  } catch (err) {
    if (res.headersSent) return;
    var email = "";
    try { email = normalizeEmail(queryEmail(req)); } catch (ignore) {}
    if (String(req.method || "").toUpperCase() === "GET" && isSeedEmail(email)) {
      seedResponse(res);
      return;
    }
    if (!storeMode()) unconfigured(res);
    else send(res, 200, { ok: false, configured: true });
  }
}

module.exports = handler;
module.exports.SEED_EMAIL = SEED_EMAIL;
module.exports.adaCraigDraft = adaCraigDraft;
module.exports.normalizeEmail = normalizeEmail;
module.exports.isValidEmail = isValidEmail;
