(function (root) {
  "use strict";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  function colourKey(api) {
    var html = '<div class="qf-cover-key" aria-label="Category colour key">';
    api.CATEGORIES.forEach(function (cat) {
      html += '<span><i style="--qf:' + cat.colour + '"></i>' + esc(cat.name) + "</span>";
    });
    return html + "</div>";
  }

  function mount(container, opts) {
    if (!container || !root.QuickFireCards) return null;
    opts = opts || {};
    var api = root.QuickFireCards;
    var pack = api.packById(opts.packId || "1");
    var order = api.defaultOrder(pack.id);
    var index = 0;
    var pile = [];

    container.innerHTML =
      '<div class="qf-deck">' +
        '<div class="qf-deck-toolbar no-print">' +
          '<p class="qf-deck-kicker">' + esc(pack.name) + " · Printables &amp; swipeable mobile card deck app</p>" +
          '<p class="qf-deck-lead">A quick-answer game for couples, families with kids, and friends. Ages 14+.</p>' +
          '<div class="qf-deck-actions">' +
            '<button type="button" class="btn" data-qf="shuffle">Shuffle</button>' +
            '<button type="button" class="btn ghost" data-qf="print">Print</button>' +
          '</div>' +
          '<p class="hint print-tip">When you print, choose Fit to page. Printable sheets use pure white #FFFFFF backgrounds.</p>' +
          '<p class="qf-deck-status" role="status"></p>' +
        '</div>' +
        '<div class="qf-swipe no-print" aria-live="polite"></div>' +
        '<div class="qf-swipe-controls no-print">' +
          '<button type="button" class="btn" data-qf="next">Next card</button>' +
          '<button type="button" class="btn ghost" data-qf="bottom">Nobody got it</button>' +
        '</div>' +
        '<div class="qf-print-sheets"></div>' +
      '</div>';

    var statusEl = container.querySelector(".qf-deck-status");
    var swipeEl = container.querySelector(".qf-swipe");
    var sheetsEl = container.querySelector(".qf-print-sheets");

    function currentCard() { return order[index] || null; }

    function paintSwipe() {
      var card = currentCard();
      if (!card) {
        swipeEl.innerHTML = '<article class="qf-swipe-card qf-swipe-empty"><p>The pile is finished. Shuffle to play again, or print the full pack.</p></article>';
        statusEl.textContent = "Pack complete";
        return;
      }
      var cat = api.categoryById(card.cat);
      swipeEl.innerHTML =
        '<article class="qf-swipe-card" style="--qf:' + cat.colour + '">' +
          '<p class="qf-cat">' + esc(cat.name) + " · #" + card.n + "</p>" +
          '<h3 class="qf-swipe-prompt">' + esc(card.prompt) + "</h3>" +
          '<p class="qf-pill">' + esc(card.constraint) + "</p>" +
        "</article>";
      statusEl.textContent = cat.name + " · " + (index + 1) + " of " + order.length;
    }

    function paintPrint() {
      var html = '<section class="qf-cover-sheet" aria-label="' + esc(pack.name) + ' cover and rules">';
      html += "<h3>" + esc(pack.name) + "</h3>";
      html += "<p style=\"text-align:center\">What's Inside · 90 original cards across five categories</p>";
      html += colourKey(api);
      html += "<h4>What's Inside</h4><ul>";
      api.CATEGORIES.forEach(function (cat) {
        html += "<li>" + esc(cat.name) + " · 18 cards</li>";
      });
      html += "</ul><h4>How to Play</h4><ol>";
      html += "<li>Flip a card and read it out.</li>";
      html += "<li>The first person to shout a valid answer that fits both the category and the rule keeps the card.</li>";
      html += "<li>If nobody gets it in 10 seconds, it goes to the bottom of the pile.</li>";
      html += "<li>The person with the most cards when the pile runs out wins. 2+ players.</li>";
      html += "</ol><p>Works for couples, families with kids, and friends. Print at home or at a print shop. Always choose Fit to page.</p></section>";
      var cards = api.defaultOrder(pack.id);
      for (var i = 0; i < cards.length; i += 8) {
        html += '<section class="qf-sheet" aria-label="' + esc(pack.name) + ' printable sheet">';
        html += '<h4 class="qf-sheet-heading">' + esc(pack.name) + "</h4>";
        for (var j = 0; j < 8; j++) {
          var card = cards[i + j];
          if (!card) {
            html += '<article class="qf-print-card qf-print-empty" aria-hidden="true"></article>';
            continue;
          }
          var cat = api.categoryById(card.cat);
          html +=
            '<article class="qf-print-card" style="--qf:' + cat.colour + '">' +
              '<p class="qf-cat">' + esc(cat.name) + "</p>" +
              "<h5>" + esc(card.prompt) + "</h5>" +
              '<p class="qf-pill">' + esc(card.constraint) + "</p>" +
            "</article>";
        }
        html += "</section>";
      }
      sheetsEl.innerHTML = html;
    }

    function advance(toBottom) {
      var card = currentCard();
      if (!card) return;
      if (toBottom) pile.push(card);
      if (index < order.length - 1) index++;
      else if (pile.length) {
        order = order.concat(pile);
        pile = [];
        index++;
      } else {
        index = order.length;
      }
      paintSwipe();
    }

    container.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-qf]");
      if (!btn) return;
      var action = btn.getAttribute("data-qf");
      if (action === "next") advance(false);
      else if (action === "bottom") advance(true);
      else if (action === "shuffle") {
        order = api.shuffle(pack.id);
        index = 0;
        pile = [];
        paintSwipe();
      } else if (action === "print") {
        var section = container.closest("[data-qf-pack]");
        if (section) section.setAttribute("data-qf-unlocked", "true");
        document.documentElement.classList.add("qf-printing");
        window.print();
        setTimeout(function () {
          document.documentElement.classList.remove("qf-printing");
          if (section) section.removeAttribute("data-qf-unlocked");
        }, 500);
      }
    });

    paintPrint();
    paintSwipe();
    return { shuffle: function () { order = api.shuffle(pack.id); index = 0; paintSwipe(); } };
  }

  root.QuickFireDeck = { mount: mount, colourKey: colourKey };
})(typeof window !== "undefined" ? window : global);
