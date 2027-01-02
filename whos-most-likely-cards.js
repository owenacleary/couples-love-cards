(function (root) {
  "use strict";

  var CATEGORIES = [
    { id: "habits", name: "Everyday Habits", colour: "#EA580C" },
    { id: "out", name: "Out & About", colour: "#0284C7" },
    { id: "chaos", name: "Chaos & Drama", colour: "#E83E8C" },
    { id: "softie", name: "Secret Softie", colour: "#16A34A" },
    { id: "bold", name: "Bold & Unfiltered", colour: "#7C3AED" }
  ];

  var CARDS = [
    { id: "h01", cat: "habits", n: 1, theme: "half-drunk-coffees", opening: "leave three half-drunk", title: "Fresh Coffee, Again", prompt: "Who's most likely to leave three half-drunk coffees around the house and still ask who wants a fresh one?" },
    { id: "h02", cat: "habits", n: 2, theme: "snooze-kettle", opening: "hit snooze until", title: "Cold Kettle Club", prompt: "Who's most likely to hit snooze until the kettle has gone cold twice and still call it a slow morning?" },
    { id: "h03", cat: "habits", n: 3, theme: "sock-mystery", opening: "lose one sock", title: "The Missing Sock", prompt: "Who's most likely to lose one sock in a one-bedroom flat and launch a full household investigation?" },
    { id: "h04", cat: "habits", n: 4, theme: "fridge-stare", opening: "stare into the fridge", title: "Fridge Theatre", prompt: "Who's most likely to stare into the fridge for five minutes hoping a meal will introduce itself?" },
    { id: "h05", cat: "habits", n: 5, theme: "charger-borrow", opening: "borrow every charger", title: "Charger Magpie", prompt: "Who's most likely to borrow every charger in the house and then ask why their phone is still on 4%?" },
    { id: "h06", cat: "habits", n: 6, theme: "keys-hand", opening: "ask where the keys", title: "Keys In Hand", prompt: "Who's most likely to ask where the keys are while holding them and looking mildly offended?" },
    { id: "h07", cat: "habits", n: 7, theme: "laundry-chair", opening: "keep a laundry chair", title: "The Chair Wardrobe", prompt: "Who's most likely to keep a laundry chair that has quietly become a second wardrobe?" },
    { id: "h08", cat: "habits", n: 8, theme: "playlist-repeat", opening: "replay the same song", title: "One Song Morning", prompt: "Who's most likely to replay the same song eleven times before anyone else has finished breakfast?" },
    { id: "h09", cat: "habits", n: 9, theme: "bin-almost", opening: "leave the bin bag", title: "Bin Bag Limbo", prompt: "Who's most likely to leave the bin bag by the door for two days and still say they were just about to take it out?" },
    { id: "h10", cat: "habits", n: 10, theme: "remote-cushion", opening: "lose the remote", title: "Remote Underfoot", prompt: "Who's most likely to lose the remote, search the whole lounge, and find it under the cushion they were sitting on?" },
    { id: "h11", cat: "habits", n: 11, theme: "alarm-army", opening: "set six alarms", title: "Alarm Orchestra", prompt: "Who's most likely to set six alarms, sleep through five, and still be surprised the sixth one worked?" },
    { id: "h12", cat: "habits", n: 12, theme: "snack-dinner", opening: "call a handful of chips", title: "Snack Logic", prompt: "Who's most likely to call a handful of chips a light snack and then wonder where the evening went?" },

    { id: "o01", cat: "out", n: 1, theme: "weekend-packing", opening: "pack for a weekend", title: "Six Month Weekend", prompt: "Who's most likely to pack for a weekend away like they're moving overseas for six months?" },
    { id: "o02", cat: "out", n: 2, theme: "wrong-platform", opening: "wait on the wrong platform", title: "Scenic Detour", prompt: "Who's most likely to wait on the wrong platform and still insist the train is just being fashionably late?" },
    { id: "o03", cat: "out", n: 3, theme: "menu-photo", opening: "photograph every dish", title: "Menu Photographer", prompt: "Who's most likely to photograph every dish before anyone is allowed to take a first bite?" },
    { id: "o04", cat: "out", n: 4, theme: "shortcut-tour", opening: "take a shortcut", title: "Unexpected Tour", prompt: "Who's most likely to take a shortcut and turn a ten-minute walk into an accidental neighbourhood tour?" },
    { id: "o05", cat: "out", n: 5, theme: "sunscreen-forget", opening: "forget sunscreen", title: "Afterthought SPF", prompt: "Who's most likely to forget sunscreen until the group is already glowing and then produce a tiny travel bottle?" },
    { id: "o06", cat: "out", n: 6, theme: "queue-story", opening: "make friends in a queue", title: "Queue Correspondent", prompt: "Who's most likely to make friends in a queue and come back with a full life story and a snack recommendation?" },
    { id: "o07", cat: "out", n: 7, theme: "map-upside", opening: "hold the map upside down", title: "Confident Navigator", prompt: "Who's most likely to hold the map upside down and still sound completely sure of the next turn?" },
    { id: "o08", cat: "out", n: 8, theme: "souvenir-magnet", opening: "buy a souvenir magnet", title: "Magnet Diplomat", prompt: "Who's most likely to buy a souvenir magnet from a town they only visited for petrol?" },
    { id: "o09", cat: "out", n: 9, theme: "weather-outfit", opening: "dress for the wrong weather", title: "Forecast Optimist", prompt: "Who's most likely to dress for the wrong weather and then narrate the sky like a disappointed sports commentator?" },
    { id: "o10", cat: "out", n: 10, theme: "group-photo", opening: "direct a group photo", title: "Photo Director", prompt: "Who's most likely to direct a group photo for twelve takes and still be the only one blinking?" },
    { id: "o11", cat: "out", n: 11, theme: "late-ready", opening: "say they are ready", title: "Ready In A Minute", prompt: "Who's most likely to say they are ready while still looking for shoes, keys, and a jacket that was on the chair?" },
    { id: "o12", cat: "out", n: 12, theme: "local-guide", opening: "become the unofficial guide", title: "Pop-Up Local", prompt: "Who's most likely to become the unofficial guide after reading one sign and a very confident guess?" },

    { id: "c01", cat: "chaos", n: 1, theme: "quick-drink", opening: "turn a quick one drink", title: "Unrepeatable Night", prompt: "Who's most likely to turn a 'quick one drink' catch-up into a 2 AM story nobody can repeat at work?" },
    { id: "c02", cat: "chaos", n: 2, theme: "group-chat", opening: "send a voice note", title: "Voice Note Epic", prompt: "Who's most likely to send a voice note so long the group chat needs a snack break halfway through?" },
    { id: "c03", cat: "chaos", n: 3, theme: "wrong-name", opening: "call someone by the wrong name", title: "Name Mix-Up", prompt: "Who's most likely to call someone by the wrong name and then commit to the bit for the rest of the night?" },
    { id: "c04", cat: "chaos", n: 4, theme: "spill-story", opening: "spill a drink", title: "Graceful Disaster", prompt: "Who's most likely to spill a drink and somehow make the clean-up funnier than the spill?" },
    { id: "c05", cat: "chaos", n: 5, theme: "plan-collapse", opening: "change the plan", title: "Plan Optional", prompt: "Who's most likely to change the plan three times and still arrive acting like everyone else is late?" },
    { id: "c06", cat: "chaos", n: 6, theme: "karaoke-courage", opening: "volunteer for karaoke", title: "Unasked Encore", prompt: "Who's most likely to volunteer for karaoke and then forget every lyric except the chorus?" },
    { id: "c07", cat: "chaos", n: 7, theme: "secret-spoil", opening: "spoil a surprise", title: "Almost A Secret", prompt: "Who's most likely to spoil a surprise by grinning too hard and saying they cannot say anything?" },
    { id: "c08", cat: "chaos", n: 8, theme: "lost-jacket", opening: "leave a jacket behind", title: "Jacket Hostage", prompt: "Who's most likely to leave a jacket behind and text the group like it has been kidnapped?" },
    { id: "c09", cat: "chaos", n: 9, theme: "game-rules", opening: "invent a new rule", title: "House Rule Chaos", prompt: "Who's most likely to invent a new rule halfway through a game and swear it was always there?" },
    { id: "c10", cat: "chaos", n: 10, theme: "overshare-taxi", opening: "overshare in a rideshare", title: "Back Seat Memoir", prompt: "Who's most likely to overshare in a rideshare and leave the driver knowing the whole week's plot?" },
    { id: "c11", cat: "chaos", n: 11, theme: "dance-floor", opening: "start a dance floor", title: "Kitchen Disco", prompt: "Who's most likely to start a dance floor in a kitchen and treat the fridge light like a spotlight?" },
    { id: "c12", cat: "chaos", n: 12, theme: "morning-debrief", opening: "host a morning debrief", title: "Aftermath Minutes", prompt: "Who's most likely to host a morning debrief and remember details everyone else has politely forgotten?" },

    { id: "s01", cat: "softie", n: 1, theme: "dog-food-ad", opening: "tear up at a dog food", title: "Something In My Eye", prompt: "Who's most likely to tear up at a dog food ad and swear something just flew into their eye?" },
    { id: "s02", cat: "softie", n: 2, theme: "rescue-spider", opening: "rescue a spider", title: "Gentle Eviction", prompt: "Who's most likely to rescue a spider with a cup and a speech about everyone deserving a second chance?" },
    { id: "s03", cat: "softie", n: 3, theme: "birthday-card", opening: "keep every birthday card", title: "Card Archive", prompt: "Who's most likely to keep every birthday card and reread them when nobody is watching?" },
    { id: "s04", cat: "softie", n: 4, theme: "stray-compliment", opening: "compliment a stranger", title: "Kind Detour", prompt: "Who's most likely to compliment a stranger's jumper and make their whole afternoon?" },
    { id: "s05", cat: "softie", n: 5, theme: "movie-cry", opening: "cry at the happy ending", title: "Happy Tears", prompt: "Who's most likely to cry at the happy ending and then pretend they were only yawning?" },
    { id: "s06", cat: "softie", n: 6, theme: "plant-name", opening: "name a houseplant", title: "Plant Parent", prompt: "Who's most likely to name a houseplant and apologise to it after forgetting to water it?" },
    { id: "s07", cat: "softie", n: 7, theme: "leftover-share", opening: "save the last slice", title: "Last Slice Hero", prompt: "Who's most likely to save the last slice for someone else and act like it was no big deal?" },
    { id: "s08", cat: "softie", n: 8, theme: "old-playlist", opening: "keep an old playlist", title: "Memory Mix", prompt: "Who's most likely to keep an old playlist because one song still feels like a particular summer?" },
    { id: "s09", cat: "softie", n: 9, theme: "check-in-text", opening: "send a just checking in", title: "Soft Check-In", prompt: "Who's most likely to send a just checking in text at exactly the moment someone needed it?" },
    { id: "s10", cat: "softie", n: 10, theme: "lost-kid-help", opening: "help a lost kid", title: "Calm Helper", prompt: "Who's most likely to help a lost kid find their grown-up and stay calm until the reunion hug?" },
    { id: "s11", cat: "softie", n: 11, theme: "thank-you-note", opening: "write a thank-you note", title: "Paper Gratitude", prompt: "Who's most likely to write a thank-you note for something small and make it feel enormous?" },
    { id: "s12", cat: "softie", n: 12, theme: "animal-voice", opening: "do a voice for the dog", title: "Pet Translator", prompt: "Who's most likely to do a voice for the dog and insist the dog agrees with every word?" },

    { id: "b01", cat: "bold", n: 1, theme: "blunt-truth", opening: "say out loud the exact blunt", title: "The Quiet Part", prompt: "Who's most likely to say out loud the exact blunt thing everyone else in the room is only thinking?" },
    { id: "b02", cat: "bold", n: 2, theme: "honest-review", opening: "give an honest review", title: "No Sugar Coat", prompt: "Who's most likely to give an honest review of a haircut before anyone has asked for feedback?" },
    { id: "b03", cat: "bold", n: 3, theme: "skip-smalltalk", opening: "skip small talk", title: "Straight To It", prompt: "Who's most likely to skip small talk and ask the real question within the first two minutes?" },
    { id: "b04", cat: "bold", n: 4, theme: "correct-menu", opening: "correct the menu order", title: "Order Auditor", prompt: "Who's most likely to correct the order out loud and somehow make the table cheer?" },
    { id: "b05", cat: "bold", n: 5, theme: "dare-first", opening: "take the dare first", title: "First Volunteer", prompt: "Who's most likely to take the dare first and then raise the stakes for everyone else?" },
    { id: "b06", cat: "bold", n: 6, theme: "unpopular-opinion", opening: "share an unpopular opinion", title: "Hot Take", prompt: "Who's most likely to share an unpopular opinion and defend it with cheerful confidence?" },
    { id: "b07", cat: "bold", n: 7, theme: "ask-for-raise-story", opening: "tell the story of asking", title: "Brave Ask", prompt: "Who's most likely to tell the story of asking for what they wanted and make it sound easy?" },
    { id: "b08", cat: "bold", n: 8, theme: "call-out-queue", opening: "call out a queue jumper", title: "Queue Justice", prompt: "Who's most likely to call out a queue jumper with a smile and a perfectly timed sentence?" },
    { id: "b09", cat: "bold", n: 9, theme: "wear-bold-outfit", opening: "wear the bold outfit", title: "Main Character Coat", prompt: "Who's most likely to wear the bold outfit and make everyone else wish they had packed it too?" },
    { id: "b10", cat: "bold", n: 10, theme: "start-toast", opening: "start an unexpected toast", title: "Sudden Toast", prompt: "Who's most likely to start an unexpected toast and leave the table laughing and a little teary?" },
    { id: "b11", cat: "bold", n: 11, theme: "admit-mistake", opening: "admit a mistake first", title: "Own It Fast", prompt: "Who's most likely to admit a mistake first and somehow make the whole group relax?" },
    { id: "b12", cat: "bold", n: 12, theme: "ask-encore", opening: "ask for an encore", title: "One More Round", prompt: "Who's most likely to ask for an encore of the game when everyone else is already packing up?" }
  ];

  function categoryById(id) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === id) return CATEGORIES[i];
    }
    return CATEGORIES[0];
  }

  function cardById(id) {
    for (var i = 0; i < CARDS.length; i++) {
      if (CARDS[i].id === id) return CARDS[i];
    }
    return null;
  }

  function collides(a, b) {
    if (!a || !b) return false;
    return a.cat === b.cat || a.theme === b.theme || a.opening === b.opening;
  }

  function sequenceOk(list) {
    for (var i = 1; i < list.length; i++) {
      if (collides(list[i - 1], list[i])) return false;
    }
    return true;
  }

  function defaultOrder() {
    var buckets = {};
    CATEGORIES.forEach(function (cat) { buckets[cat.id] = []; });
    CARDS.forEach(function (card) { buckets[card.cat].push(card); });
    var order = [];
    var guard = 0;
    while (order.length < CARDS.length && guard < 500) {
      guard++;
      var placed = false;
      for (var c = 0; c < CATEGORIES.length; c++) {
        var bucket = buckets[CATEGORIES[c].id];
        for (var i = 0; i < bucket.length; i++) {
          var candidate = bucket[i];
          var prev = order[order.length - 1];
          if (!prev || !collides(prev, candidate)) {
            order.push(candidate);
            bucket.splice(i, 1);
            placed = true;
            break;
          }
        }
      }
      if (!placed) break;
    }
    return order;
  }

  function shuffle(list) {
    var source = (list || CARDS).slice();
    var attempt;
    for (attempt = 0; attempt < 40; attempt++) {
      var remaining = source.slice();
      var i;
      for (i = remaining.length - 1; i > 0; i--) {
        var j = Math.floor(Math.random() * (i + 1));
        var tmp = remaining[i];
        remaining[i] = remaining[j];
        remaining[j] = tmp;
      }
      var order = [];
      var stuck = false;
      while (remaining.length) {
        var prev = order[order.length - 1];
        var choices = [];
        for (i = 0; i < remaining.length; i++) {
          if (!prev || !collides(prev, remaining[i])) choices.push(i);
        }
        if (!choices.length) {
          stuck = true;
          break;
        }
        var pick = choices[Math.floor(Math.random() * choices.length)];
        order.push(remaining[pick]);
        remaining.splice(pick, 1);
      }
      if (!stuck && order.length === source.length && sequenceOk(order)) return order;
    }
    return defaultOrder();
  }

  function sampleCardForCategory(catId) {
    for (var i = 0; i < CARDS.length; i++) {
      if (CARDS[i].cat === catId && CARDS[i].n === 1) return CARDS[i];
    }
    return null;
  }

  function formatNames(raw) {
    var text = String(raw == null ? "" : raw).replace(/\s+/g, " ").trim();
    if (!text) return "";
    var parts = text.split(/\s*(?:,|&| and )\s*/i).map(function (part) {
      return part.trim();
    }).filter(Boolean);
    if (!parts.length) return "";
    if (parts.length === 1) return parts[0];
    if (parts.length === 2) return parts[0] + " & " + parts[1];
    return parts.slice(0, -1).join(", ") + " & " + parts[parts.length - 1];
  }

  function findCollisions(list) {
    var hits = [];
    for (var i = 1; i < list.length; i++) {
      if (collides(list[i - 1], list[i])) {
        hits.push({ index: i, a: list[i - 1].id, b: list[i].id });
      }
    }
    return hits;
  }

  root.WhosMostLikelyCards = {
    CATEGORIES: CATEGORIES,
    CARDS: CARDS,
    categoryById: categoryById,
    cardById: cardById,
    collides: collides,
    sequenceOk: sequenceOk,
    defaultOrder: defaultOrder,
    shuffle: shuffle,
    sampleCardForCategory: sampleCardForCategory,
    formatNames: formatNames,
    findCollisions: findCollisions
  };
})(typeof window !== "undefined" ? window : global);
