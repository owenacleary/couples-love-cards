(function (root) {
  "use strict";

  var LIMIT = 2;

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[c];
    });
  }

  function validIds(categories) {
    return categories.map(function (cat) { return cat.id; });
  }

  function readSelected(key, ids) {
    try {
      var raw = localStorage.getItem(key);
      var parsed = raw ? JSON.parse(raw) : [];
      if (!Array.isArray(parsed)) return [];
      var out = [];
      parsed.forEach(function (id) {
        if (ids.indexOf(id) !== -1 && out.indexOf(id) === -1 && out.length < LIMIT) out.push(id);
      });
      return out;
    } catch (err) {
      return [];
    }
  }

  function writeSelected(key, selected) {
    try { localStorage.setItem(key, JSON.stringify(selected.slice(0, LIMIT))); } catch (err) {}
  }

  function counterText(count) {
    if (count >= LIMIT) return "2 of 2 previewed";
    return count + " of 2 selected";
  }

  function categoryById(categories, id) {
    for (var i = 0; i < categories.length; i++) {
      if (categories[i].id === id) return categories[i];
    }
    return null;
  }

  function mount(opts) {
    if (!opts || !opts.root || !opts.categories || !opts.categories.length) return null;
    var rootEl = opts.root;
    var categories = opts.categories;
    var ids = validIds(categories);
    var storageKey = opts.storageKey;
    var selected = readSelected(storageKey, ids);
    var heading = opts.heading || "Choose 2 categories to preview";
    var unlockHref = opts.unlockHref || "#checkout";
    var unlockLabel = opts.unlockLabel || "Unlock all categories & full deck — $15";
    var unlockExternal = opts.unlockExternal === true;
    var renderCard = opts.renderCard;

    rootEl.classList.add("cat-preview");
    rootEl.innerHTML =
      '<p class="cat-preview-heading">' + esc(heading) + "</p>" +
      '<p class="cat-preview-count" aria-live="polite"></p>' +
      '<div class="cat-preview-pills" role="group" aria-label="Deck categories"></div>' +
      '<div class="cat-preview-grid"></div>' +
      '<p class="cat-preview-empty">Pick a category to see one sample card.</p>' +
      '<div class="cat-preview-cta" hidden></div>';

    var countEl = rootEl.querySelector(".cat-preview-count");
    var pillsEl = rootEl.querySelector(".cat-preview-pills");
    var gridEl = rootEl.querySelector(".cat-preview-grid");
    var emptyEl = rootEl.querySelector(".cat-preview-empty");
    var ctaEl = rootEl.querySelector(".cat-preview-cta");

    function paint() {
      var locked = selected.length >= LIMIT;
      countEl.textContent = counterText(selected.length);
      pillsEl.innerHTML = "";
      categories.forEach(function (cat) {
        var on = selected.indexOf(cat.id) !== -1;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cat-preview-pill" + (on ? " is-on" : "") + (locked && !on ? " is-locked" : "");
        btn.setAttribute("data-cat", cat.id);
        btn.style.setProperty("--pill", cat.colour || "#0284C7");
        btn.setAttribute("aria-pressed", on ? "true" : "false");
        if (locked && !on) {
          btn.disabled = true;
          btn.setAttribute("aria-disabled", "true");
          btn.innerHTML = esc(cat.name) + ' <span class="cat-preview-lock" aria-hidden="true">🔒</span>';
          btn.setAttribute("aria-label", cat.name + ", locked");
        } else {
          btn.textContent = cat.name;
        }
        pillsEl.appendChild(btn);
      });

      var html = "";
      selected.forEach(function (id) {
        var cat = categoryById(categories, id);
        if (cat && typeof renderCard === "function") html += renderCard(cat);
      });
      gridEl.innerHTML = html;
      emptyEl.hidden = selected.length > 0;
      if (locked) {
        ctaEl.hidden = false;
        ctaEl.innerHTML = '<a class="btn" href="' + esc(unlockHref) + '"' +
          (unlockExternal ? ' target="_blank" rel="noopener noreferrer"' : "") +
          ">" + esc(unlockLabel) + "</a>";
      } else {
        ctaEl.hidden = true;
        ctaEl.innerHTML = "";
      }
    }

    pillsEl.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-cat]");
      if (!btn || btn.disabled) return;
      var id = btn.getAttribute("data-cat");
      if (selected.indexOf(id) !== -1) return;
      if (selected.length >= LIMIT) return;
      selected.push(id);
      writeSelected(storageKey, selected);
      paint();
    });

    paint();
    return { selected: function () { return selected.slice(); } };
  }

  root.CategoryPreview = { mount: mount, LIMIT: LIMIT };
})(typeof window !== "undefined" ? window : global);
