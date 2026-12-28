(function (root) {
  "use strict";

  var STORE_KEY = "clc_wml_names_v1";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  function readPrefs() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return {
        mode: parsed.mode === "names" ? "names" : "standard",
        names: typeof parsed.names === "string" ? parsed.names : ""
      };
    } catch (err) {
      return { mode: "standard", names: "" };
    }
  }

  function writePrefs(prefs) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(prefs)); } catch (err) {}
  }

  function coverTitle(api, prefs) {
    var names = api.formatNames(prefs.names);
    if (prefs.mode === "names" && names) return names;
    return "Who's Most Likely?";
  }

  function mount(container, opts) {
    if (!container || !root.WhosMostLikelyCards) return null;
    opts = opts || {};
    var api = root.WhosMostLikelyCards;
    var order = api.defaultOrder();
    var index = 0;
    var later = [];
    var done = {};
    var skipped = {};
    var prefs = readPrefs();

    container.innerHTML =
      '<div class="wml-deck" id="wml-deck-root">' +
        '<div class="wml-deck-toolbar no-print">' +
          '<p class="wml-deck-kicker">Who\'s Most Likely? · Printables &amp; swipeable mobile card deck app</p>' +
          '<p class="wml-deck-lead" id="wml-deck-lead"></p>' +
          '<div class="wml-mode-row" role="group" aria-label="Deck style">' +
            '<button type="button" data-wml="mode-standard" aria-pressed="true">Standard</button>' +
            '<button type="button" data-wml="mode-names" aria-pressed="false">Personalise with Names</button>' +
          '</div>' +
          '<div class="wml-name-panel" id="wml-name-panel" hidden>' +
            '<label for="wml-names-input">Names for the cover and header</label>' +
            '<input id="wml-names-input" type="text" maxlength="80" placeholder="Ada &amp; Craig or Ada, Craig, Sam &amp; Jess">' +
          '</div>' +
          '<div class="wml-cover-preview" id="wml-cover-preview" aria-live="polite"></div>' +
          '<div class="wml-deck-actions">' +
            '<button type="button" class="btn" data-wml="shuffle">Shuffle</button>' +
            '<button type="button" class="btn ghost" data-wml="print">Print</button>' +
          '</div>' +
          '<p class="hint print-tip">When you print, choose Fit to page. Printable sheets use pure white #FFFFFF backgrounds.</p>' +
          '<p class="wml-deck-status" id="wml-deck-status" role="status"></p>' +
        '</div>' +
        '<div class="wml-swipe no-print" id="wml-swipe" aria-live="polite"></div>' +
        '<div class="wml-swipe-controls no-print">' +
          '<button type="button" class="btn" data-wml="done">Done</button>' +
          '<button type="button" class="btn ghost" data-wml="later">Later</button>' +
          '<button type="button" class="btn ghost" data-wml="skip">Skip</button>' +
        '</div>' +
        '<p class="wml-later-note no-print" id="wml-later-note"></p>' +
        '<div class="wml-print-sheets" id="wml-print-sheets"></div>' +
      '</div>';

    var statusEl = container.querySelector("#wml-deck-status");
    var swipeEl = container.querySelector("#wml-swipe");
    var laterEl = container.querySelector("#wml-later-note");
    var sheetsEl = container.querySelector("#wml-print-sheets");
    var leadEl = container.querySelector("#wml-deck-lead");
    var coverEl = container.querySelector("#wml-cover-preview");
    var panelEl = container.querySelector("#wml-name-panel");
    var inputEl = container.querySelector("#wml-names-input");
    var standardBtn = container.querySelector('[data-wml="mode-standard"]');
    var namesBtn = container.querySelector('[data-wml="mode-names"]');

    function currentCard() {
      return order[index] || null;
    }

    function paintPrefs() {
      var title = coverTitle(api, prefs);
      if (inputEl && inputEl.value !== prefs.names) inputEl.value = prefs.names;
      if (panelEl) panelEl.hidden = prefs.mode !== "names";
      if (standardBtn) standardBtn.setAttribute("aria-pressed", prefs.mode === "standard" ? "true" : "false");
      if (namesBtn) namesBtn.setAttribute("aria-pressed", prefs.mode === "names" ? "true" : "false");
      if (leadEl) {
        leadEl.textContent = prefs.mode === "names"
          ? "Personalise with Names. Enter names to update the live cover, header preview, and printable A4 cover sheet."
          : "Standard deck, ready straight away for couples, double dates, friends, or family game nights.";
      }
      if (coverEl) {
        coverEl.innerHTML = "<h3>" + esc(title) + "</h3><p>Who's Most Likely? · 60 original cards</p>";
      }
    }

    function paintStatus() {
      var card = currentCard();
      if (statusEl) {
        statusEl.textContent = card
          ? (coverTitle(api, prefs) + " · " + api.categoryById(card.cat).name + " · #" + card.n + " · " + (index + 1) + " of " + order.length)
          : "Deck complete";
      }
      if (laterEl) {
        laterEl.textContent = later.length
          ? ("Later queue: " + later.length + " card" + (later.length === 1 ? "" : "s") + ". They return after the current pass.")
          : "Later queue is empty.";
      }
    }

    function paintSwipe() {
      var card = currentCard();
      if (!swipeEl) return;
      if (!card) {
        swipeEl.innerHTML = '<article class="wml-swipe-card wml-swipe-empty"><p>You have moved through this pass. Shuffle to begin again, or print the full deck.</p></article>';
        paintStatus();
        return;
      }
      var cat = api.categoryById(card.cat);
      swipeEl.innerHTML =
        '<article class="wml-swipe-card" style="--wml:' + cat.colour + '">' +
          '<p class="wml-swipe-cat">' + esc(coverTitle(api, prefs)) + " · " + esc(cat.name) + '</p>' +
          '<p class="wml-swipe-num">#' + card.n + '</p>' +
          '<h3>' + esc(card.title) + '</h3>' +
          '<p class="wml-swipe-prompt">' + esc(card.prompt) + '</p>' +
        '</article>';
      paintStatus();
    }

    function paintPrint() {
      if (!sheetsEl) return;
      var title = coverTitle(api, prefs);
      var html = '<section class="wml-cover-sheet" aria-label="Who\'s Most Likely cover and rules">';
      html += "<h3>" + esc(title) + "</h3>";
      html += "<p style=\"text-align:center\">What's Inside · 60 original cards across five categories</p>";
      html += "<h4>What's Inside</h4><ul>";
      api.CATEGORIES.forEach(function (cat) {
        html += "<li>" + esc(cat.name) + " · 12 cards</li>";
      });
      html += "</ul><h4>How to Play</h4><ol>";
      html += "<li>Read the prompt aloud.</li>";
      html += "<li>Count to three.</li>";
      html += "<li>Everyone points at once. Most votes keeps the card as 1 point. Ties award 1 point to each tied player.</li>";
      html += "</ol><p>Print at home or at a print shop. Always choose Fit to page.</p></section>";
      var cards = api.defaultOrder();
      for (var i = 0; i < cards.length; i += 8) {
        html += '<section class="wml-sheet" aria-label="Who\'s Most Likely printable sheet">';
        html += '<h4 class="wml-sheet-heading">' + esc(title) + "</h4>";
        for (var j = 0; j < 8; j++) {
          var card = cards[i + j];
          if (!card) {
            html += '<article class="wml-print-card wml-print-empty" aria-hidden="true"></article>';
            continue;
          }
          var cat = api.categoryById(card.cat);
          html +=
            '<article class="wml-print-card" style="--wml:' + cat.colour + '">' +
              '<p class="wml-cat">' + esc(cat.name) + '</p>' +
              '<p class="wml-num">#' + card.n + '</p>' +
              '<h5>' + esc(card.title) + '</h5>' +
              '<p>' + esc(card.prompt) + '</p>' +
            '</article>';
        }
        html += "</section>";
      }
      sheetsEl.innerHTML = html;
    }

    function paintAll() {
      paintPrefs();
      paintPrint();
      paintSwipe();
    }

    function advance() {
      if (index < order.length - 1) index++;
      else if (later.length) {
        order = order.concat(later);
        later = [];
        index++;
      } else {
        index = order.length;
      }
      paintSwipe();
    }

    function mark(kind) {
      var card = currentCard();
      if (!card) return;
      if (kind === "done") done[card.id] = true;
      if (kind === "skip") skipped[card.id] = true;
      if (kind === "later") later.push(card);
      advance();
    }

    function reshuffle() {
      order = api.shuffle(api.CARDS);
      index = 0;
      later = [];
      done = {};
      skipped = {};
      paintSwipe();
    }

    function printDeck() {
      document.documentElement.classList.add("wml-printing");
      window.print();
      setTimeout(function () {
        document.documentElement.classList.remove("wml-printing");
      }, 500);
    }

    container.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-wml]");
      if (!btn) return;
      var action = btn.getAttribute("data-wml");
      if (action === "done" || action === "later" || action === "skip") mark(action);
      else if (action === "shuffle") reshuffle();
      else if (action === "print") printDeck();
      else if (action === "mode-standard" || action === "mode-names") {
        prefs.mode = action === "mode-names" ? "names" : "standard";
        writePrefs(prefs);
        paintAll();
      }
    });

    if (inputEl) {
      inputEl.addEventListener("input", function () {
        prefs.names = inputEl.value;
        prefs.mode = "names";
        writePrefs(prefs);
        paintAll();
      });
    }

    paintAll();
    if (opts.scroll && container.scrollIntoView) container.scrollIntoView({ behavior: "smooth", block: "start" });
    return { shuffle: reshuffle, print: printDeck };
  }

  root.WhosMostLikelyDeck = { mount: mount, readPrefs: readPrefs, writePrefs: writePrefs, coverTitle: coverTitle };
})(typeof window !== "undefined" ? window : global);
