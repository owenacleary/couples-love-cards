(function (root) {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  function mount(container, opts) {
    if (!container || !root.KnowYourselfCards) return null;
    opts = opts || {};
    var api = root.KnowYourselfCards;
    var order = api.defaultOrder();
    var index = 0;
    var later = [];
    var done = {};
    var skipped = {};

    container.innerHTML =
      '<div class="ky-deck" id="ky-deck-root">' +
        '<div class="ky-deck-toolbar no-print">' +
          '<p class="ky-deck-kicker">Know Yourself · Printables &amp; swipeable mobile card deck app</p>' +
          '<p class="ky-deck-lead">Self-reflection and inner-clarity conversation cards for solo use, as a couple, or with friends. Personalised printable card decks that you can also review on your phone as a card deck.</p>' +
          '<div class="ky-deck-actions">' +
            '<button type="button" class="btn" data-ky="shuffle">Shuffle</button>' +
            '<button type="button" class="btn ghost" data-ky="print">Print</button>' +
          '</div>' +
          '<p class="hint print-tip">When you print, choose Fit to page. Printable sheets use pure white #FFFFFF backgrounds.</p>' +
          '<p class="ky-deck-status" id="ky-deck-status" role="status"></p>' +
        '</div>' +
        '<div class="ky-swipe no-print" id="ky-swipe" aria-live="polite"></div>' +
        '<div class="ky-swipe-controls no-print">' +
          '<button type="button" class="btn" data-ky="done">Done</button>' +
          '<button type="button" class="btn ghost" data-ky="later">Later</button>' +
          '<button type="button" class="btn ghost" data-ky="skip">Skip</button>' +
        '</div>' +
        '<p class="ky-later-note no-print" id="ky-later-note"></p>' +
        '<div class="ky-print-sheets" id="ky-print-sheets"></div>' +
      '</div>';

    var statusEl = container.querySelector("#ky-deck-status");
    var swipeEl = container.querySelector("#ky-swipe");
    var laterEl = container.querySelector("#ky-later-note");
    var sheetsEl = container.querySelector("#ky-print-sheets");

    function currentCard() {
      return order[index] || null;
    }

    function remainingCount() {
      var n = 0;
      order.forEach(function (card) {
        if (!done[card.id] && !skipped[card.id]) n++;
      });
      return n;
    }

    function paintStatus() {
      var card = currentCard();
      if (statusEl) {
        statusEl.textContent = card
          ? (api.categoryById(card.cat).name + " · #" + card.n + " · " + (index + 1) + " of " + order.length)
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
        swipeEl.innerHTML = '<article class="ky-swipe-card ky-swipe-empty"><p>You have moved through this pass. Shuffle to begin again, or print the full deck.</p></article>';
        paintStatus();
        return;
      }
      var cat = api.categoryById(card.cat);
      swipeEl.innerHTML =
        '<article class="ky-swipe-card" style="--ky:' + cat.colour + '">' +
          '<p class="ky-swipe-cat">' + esc(cat.name) + '</p>' +
          '<p class="ky-swipe-num">#' + card.n + '</p>' +
          '<h3>' + esc(card.title) + '</h3>' +
          '<p class="ky-swipe-prompt">' + esc(card.prompt) + '</p>' +
          '<p class="ky-swipe-follow">' + esc(card.followUp) + '</p>' +
        '</article>';
      paintStatus();
    }

    function paintPrint() {
      if (!sheetsEl) return;
      var html = "";
      var cards = api.defaultOrder();
      for (var i = 0; i < cards.length; i += 8) {
        html += '<section class="ky-sheet" aria-label="Know Yourself printable sheet">';
        html += '<h4 class="ky-sheet-heading">Know Yourself</h4>';
        for (var j = 0; j < 8; j++) {
          var card = cards[i + j];
          if (!card) {
            html += '<article class="ky-print-card ky-print-empty" aria-hidden="true"></article>';
            continue;
          }
          var cat = api.categoryById(card.cat);
          html +=
            '<article class="ky-print-card" style="--ky:' + cat.colour + '">' +
              '<p class="ky-print-cat">' + esc(cat.name) + '</p>' +
              '<p class="ky-print-num">#' + card.n + '</p>' +
              '<h5>' + esc(card.title) + '</h5>' +
              '<p>' + esc(card.prompt) + '</p>' +
              '<p class="ky-follow">' + esc(card.followUp) + '</p>' +
            '</article>';
        }
        html += "</section>";
      }
      sheetsEl.innerHTML = html;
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
      document.documentElement.classList.add("ky-printing");
      window.print();
      setTimeout(function () {
        document.documentElement.classList.remove("ky-printing");
      }, 500);
    }

    container.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-ky]");
      if (!btn) return;
      var action = btn.getAttribute("data-ky");
      if (action === "done" || action === "later" || action === "skip") mark(action);
      else if (action === "shuffle") reshuffle();
      else if (action === "print") printDeck();
    });

    paintPrint();
    paintSwipe();
    if (opts.scroll && container.scrollIntoView) container.scrollIntoView({ behavior: "smooth", block: "start" });
    return { shuffle: reshuffle, print: printDeck };
  }

  root.KnowYourselfDeck = { mount: mount };
})(typeof window !== "undefined" ? window : global);
