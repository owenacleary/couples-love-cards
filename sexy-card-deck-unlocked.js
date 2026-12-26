(function () {
  "use strict";

  var WORDS = {
    playful: ["kiss", "tease", "whisper", "cuddle", "slow dance"],
    steamy: ["desire", "lingerie", "massage", "after dark"],
    bold: ["fuck", "blowjob", "hand job", "pussy"]
  };

  var CATS = [
    {
      name: "Conversations",
      colour: "#E83E8C",
      cards: [
        "What would help you both feel safe enough to say what you want tonight?",
        "Which level feels right for the two of you: Playful, Steamy, or Bold?"
      ]
    },
    {
      name: "Role Plays",
      colour: "#DB2777",
      cards: [
        "Choose a simple scene, such as meeting again as strangers, and take turns setting the first line.",
        "Pick outfits or a setting you both like, then pause if either of you wants to change the scene."
      ]
    },
    {
      name: "Foreplay Ideas",
      colour: "#D61F26",
      cards: [
        "Start slowly, with kissing and a short massage, and ask what feels good before you go further.",
        "Set a ten-minute timer where you only tease, whisper, and check in with each other."
      ]
    },
    {
      name: "Touching & Acts",
      colour: "#9D174D",
      cards: [
        "Take turns naming one kind of touch you would welcome, and one you would rather skip tonight.",
        "If you opted into stronger words, you can use them here. If not, keep the card to the words you chose."
      ]
    },
    {
      name: "Requests",
      colour: "#7C3AED",
      cards: [
        "Ask for one thing you would like, in a full sentence, and let your partner answer yes, later, or not tonight.",
        "Swap requests, then agree on one idea you both want to try."
      ]
    },
    {
      name: "Too Shy to Ask",
      colour: "#0284C7",
      cards: [
        "Write the request you usually keep to yourself, then decide together whether to try it, save it, or leave it.",
        "If speaking feels hard, point to a chosen word or a blank card instead."
      ]
    },
    {
      name: "IOU Credits",
      colour: "#EA580C",
      cards: [
        "Offer one IOU your partner can redeem later, such as a chosen massage, a planned night in, or a request they write themselves.",
        "Keep IOUs kind and specific, and agree when they can be used."
      ]
    }
  ];

  function selectedWords(root) {
    var picked = [];
    var boxes = root.querySelectorAll("input[data-word]");
    for (var i = 0; i < boxes.length; i++) {
      if (boxes[i].checked) picked.push(boxes[i].getAttribute("data-word"));
    }
    return picked;
  }

  function paintPreview(root) {
    var box = root.querySelector("#chosen-words");
    if (!box) return;
    var picked = selectedWords(root);
    box.textContent = picked.length
      ? "Opted-in words: " + picked.join(", ") + "."
      : "No stronger words are selected. Cards stay with the milder wording until you opt in.";
  }

  function wordGroup(title, list) {
    var html = '<div class="word-group"><h3>' + title + "</h3><div class=\"word-grid\">";
    for (var i = 0; i < list.length; i++) {
      var word = list[i];
      html += '<label class="word-tile"><input type="checkbox" data-word="' + word.replace(/"/g, "") + '"> <span>' + word + "</span></label>";
    }
    html += "</div></div>";
    return html;
  }

  function mount(root) {
    if (!root) return;
    var html = "";
    html += '<div class="word-groups">';
    html += wordGroup("Playful words", WORDS.playful);
    html += wordGroup("Steamy words", WORDS.steamy);
    html += wordGroup("Bold words", WORDS.bold);
    html += "</div>";
    html += '<p id="chosen-words" class="note" role="status"></p>';
    html += '<div class="cat-grid">';
    for (var i = 0; i < CATS.length; i++) {
      var cat = CATS[i];
      html += '<article class="pcard" style="--c1:' + cat.colour + ';background:#FFFFFF">';
      html += '<div class="ptop"><span class="pcat">' + cat.name + '</span><span class="pnum">#' + (i + 1) + "</span></div>";
      html += '<h3 class="pttl">' + cat.name + "</h3>";
      html += '<p class="pbody">' + cat.cards[0] + "</p>";
      html += '<p class="pbody" style="margin-top:10px">' + cat.cards[1] + "</p>";
      html += "</article>";
    }
    html += "</div>";
    html += "<h3 style=\"text-align:center;margin:28px 0 8px\">5 blank write-in cards</h3>";
    html += '<p class="note">Use these when you want your own wording. Nothing is pre-filled.</p>';
    html += '<div class="blank-grid">';
    for (var b = 1; b <= 5; b++) {
      html += '<article class="pcard" style="--c1:#9D174D;background:#FFFFFF">';
      html += '<div class="ptop"><span class="pcat">Write-in</span><span class="pnum">Blank ' + b + " of 5</span></div>";
      html += '<div class="write-on" aria-label="Blank write-in card ' + b + '"></div>';
      html += "</article>";
    }
    html += "</div>";
    root.innerHTML = html;
    root.addEventListener("change", function () { paintPreview(root); });
    paintPreview(root);
  }

  function cards() {
    var list = [];
    for (var i = 0; i < CATS.length; i++) {
      var cat = CATS[i];
      list.push({ cat: cat.name, title: cat.name, text: cat.cards[0], colour: cat.colour });
      list.push({ cat: cat.name, title: cat.name, text: cat.cards[1], colour: cat.colour });
    }
    for (var b = 1; b <= 5; b++) {
      list.push({
        cat: "Write-in",
        title: "Blank " + b + " of 5",
        text: "Write your own wording here. Nothing is pre-filled.",
        colour: "#9D174D",
        writeOn: true
      });
    }
    return list;
  }

  window.CLCSexyDeck = { mount: mount, cards: cards };
})();
