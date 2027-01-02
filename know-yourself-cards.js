(function (root) {
  "use strict";

  var CATEGORIES = [
    { id: "challenges", name: "Challenges & Resilience", colour: "#EA580C" },
    { id: "values", name: "Values & Priorities", colour: "#0284C7" },
    { id: "relationships", name: "Relationships & Boundaries", colour: "#E83E8C" },
    { id: "patterns", name: "Patterns & Blind Spots", colour: "#7C3AED" },
    { id: "growth", name: "Growth & What's Next", colour: "#16A34A" }
  ];

  var CARDS = [
    { id: "c01", cat: "challenges", n: 1, theme: "last-minute-plan", opening: "When a plan", title: "First Five Minutes", prompt: "When a plan you cared about falls apart at the last minute, what happens in your head in the first five minutes?", followUp: "What's your go-to bounce-back strategy, and when did you put it into action and watch it actually work out?" },
    { id: "c02", cat: "challenges", n: 2, theme: "setback-recovery", opening: "What's a setback", title: "Quiet Strength", prompt: "What's a setback you hated going through at the time that quietly made you stronger than you realised?", followUp: "How have you used that strength in other parts of your life since?" },
    { id: "c03", cat: "challenges", n: 3, theme: "sudden-change", opening: "During a sudden", title: "Change Arrives", prompt: "During a sudden change, what do you reach for first: a plan, a person, or a pause?", followUp: "When did that first move help you steady yourself, and where else could you use it this month?" },
    { id: "c04", cat: "challenges", n: 4, theme: "broken-plan", opening: "If a plan", title: "When Plans Break", prompt: "If a plan falls apart, which part of you stays steady, and which part needs care?", followUp: "What practical step has helped you recover after a broken plan, and how could you reuse it?" },
    { id: "c05", cat: "challenges", n: 5, theme: "stretched-thin", opening: "Feeling stretched", title: "Honest Limit", prompt: "Feeling stretched thin, what is the smallest honest limit you can name out loud?", followUp: "When you last named a limit, what got easier in the rest of your week?" },
    { id: "c06", cat: "challenges", n: 6, theme: "criticism", opening: "Once criticism", title: "After the Sting", prompt: "Once criticism lands, how long do you carry it, and what would a kinder review sound like?", followUp: "What useful piece of feedback have you actually put to work, and what changed because you did?" },
    { id: "c07", cat: "challenges", n: 7, theme: "slipped-timeline", opening: "A slipped timeline", title: "Chase or Reset", prompt: "A slipped timeline often asks a question: do you chase, freeze, or reset, and what does that choice cost?", followUp: "Tell about a time you reset instead of chasing, and how that choice helped somewhere else." },
    { id: "c08", cat: "challenges", n: 8, theme: "start-again", opening: "Starting over", title: "Keep the Lesson", prompt: "Starting over is rarely empty. What lesson from the last attempt is worth keeping?", followUp: "Where have you already used that lesson in a different part of life?" },
    { id: "c09", cat: "challenges", n: 9, theme: "hard-talk", opening: "Inside a hard", title: "Courage and Cover", prompt: "Inside a hard conversation, where does your courage show up, and where does it hide?", followUp: "What sentence or pause has helped you stay steady in a hard talk, and when did it work?" },
    { id: "c10", cat: "challenges", n: 10, theme: "low-energy", opening: "Low energy", title: "Restore, Don't Push", prompt: "Low energy is information. What restores you that is not just pushing harder?", followUp: "When you last chose rest over pushing, what went better afterwards at work, home, or with people?" },
    { id: "c11", cat: "challenges", n: 11, theme: "disappointment", opening: "Disappointment often", title: "The Story You Tell", prompt: "Disappointment often writes a story. What story do you tell yourself, and is that story fair?", followUp: "What fairer story have you practised, and how did it change what you did next?" },
    { id: "c12", cat: "challenges", n: 12, theme: "unclear-step", opening: "An unclear next", title: "Small Movement", prompt: "An unclear next step can still move. What small action would still count as progress?", followUp: "Name a small action that once unlocked a bigger result, and where you could try that again." },

    { id: "v01", cat: "values", n: 1, theme: "competing-yes", opening: "Two good options", title: "What Decides Yes", prompt: "Two good options can compete. What actually decides your yes?", followUp: "When did choosing by that value lead to a result you were glad about later?" },
    { id: "v02", cat: "values", n: 2, theme: "protected-value", opening: "Which value", title: "Worth the Cost", prompt: "Which value do you protect even when it costs you comfort?", followUp: "How has protecting that value helped you in another part of life?" },
    { id: "v03", cat: "values", n: 3, theme: "calendar-truth", opening: "Your calendar", title: "Time Tells", prompt: "Your calendar can disagree with what you say matters most. Where does that show up?", followUp: "What one calendar change have you made that put a real priority back in action?" },
    { id: "v04", cat: "values", n: 4, theme: "disappoint-someone", opening: "Disappointing someone", title: "A Chosen No", prompt: "Disappointing someone is sometimes the honest choice. When is that true for you, and why?", followUp: "When did a clear no protect something important, and what good came after it?" },
    { id: "v05", cat: "values", n: 5, theme: "postponed-priority", opening: "A postponed priority", title: "Less Urgent, Still Important", prompt: "A postponed priority often hides behind urgency. Which one have you been delaying?", followUp: "What is one small action this week that would put that priority into real life?" },
    { id: "v06", cat: "values", n: 6, theme: "money-time-rest", opening: "Money, time, and rest", title: "Usual Winner", prompt: "Money, time, and rest compete in ordinary weeks. Which one usually wins?", followUp: "When you last let rest or time win on purpose, what improved somewhere else?" },
    { id: "v07", cat: "values", n: 7, theme: "refuse-trade", opening: "Even for a smoother", title: "Not for Trade", prompt: "Even for a smoother week, what would you refuse to trade?", followUp: "How has holding that line helped you stay proud of a choice later?" },
    { id: "v08", cat: "values", n: 8, theme: "approval", opening: "Whose approval", title: "Borrowed Compass", prompt: "Whose approval still shapes your choices more than you want?", followUp: "When did you choose your own standard instead, and what went right because you did?" },
    { id: "v09", cat: "values", n: 9, theme: "unwatched-day", opening: "Nobody watching", title: "A Well-Spent Day", prompt: "Nobody watching, what does a well-spent day look like for you?", followUp: "Which part of that day could you repeat this week and feel the benefit straight away?" },
    { id: "v10", cat: "values", n: 10, theme: "best-hours", opening: "This month's best", title: "Hours That Matter", prompt: "This month's best hours are limited. Which commitment deserves more of them?", followUp: "What result have you already seen when you gave a priority your best hours?" },
    { id: "v11", cat: "values", n: 11, theme: "stale-yes", opening: "Old yeses", title: "No Longer Fits", prompt: "Old yeses can linger. What do you keep agreeing to that no longer fits your values?", followUp: "What space opened up the last time you retired an old yes, and how did you use it?" },
    { id: "v12", cat: "values", n: 12, theme: "top-three", opening: "Rank today's", title: "First Place", prompt: "Rank today's top three priorities. What sits first, and why?", followUp: "How will putting that first priority into action help another part of your life?" },

    { id: "r01", cat: "relationships", n: 1, theme: "show-up", opening: "How do you", title: "Showing Up", prompt: "How do you show up with people when you are tired, not only when you are at your best?", followUp: "What small way of showing up has worked even on a tired day, and who felt it?" },
    { id: "r02", cat: "relationships", n: 2, theme: "overgive", opening: "Where do you", title: "Overgiving", prompt: "Where do you overgive, then feel resentful later?", followUp: "When you last gave from a full cup instead, what improved for you and the other person?" },
    { id: "r03", cat: "relationships", n: 3, theme: "named-boundary", opening: "What boundary", title: "Said Clearly", prompt: "What boundary have you named clearly, and what boundary still lives only in your head?", followUp: "How did a boundary you actually said out loud make daily life easier afterwards?" },
    { id: "r04", cat: "relationships", n: 4, theme: "leftover-energy", opening: "Who gets", title: "Leftover Energy", prompt: "Who gets your leftover energy, and who receives your best hours?", followUp: "What would change this week if one important person got a little more of your best energy?" },
    { id: "r05", cat: "relationships", n: 5, theme: "crossed-line", opening: "Someone crosses", title: "After the Line", prompt: "Someone crosses a line. What do you do next: name it, absorb it, or step back?", followUp: "When did naming a line calmly lead to a better outcome than staying silent?" },
    { id: "r06", cat: "relationships", n: 6, theme: "ask-space", opening: "Asking for space", title: "Room to Breathe", prompt: "Asking for space can feel awkward. How do you ask without disappearing?", followUp: "What wording has helped you take space and still stay connected?" },
    { id: "r07", cat: "relationships", n: 7, theme: "loyalty", opening: "Loyalty looks", title: "What Loyalty Means", prompt: "Loyalty looks different in different seasons. What does it mean for you right now?", followUp: "Where have you shown that kind of loyalty lately, and what did it make possible?" },
    { id: "r08", cat: "relationships", n: 8, theme: "clearer-no", opening: "Which relationship", title: "A Clearer No", prompt: "Which relationship needs a clearer no, and what would that no protect?", followUp: "How would that clearer no help your energy, time, or peace in the rest of life?" },
    { id: "r09", cat: "relationships", n: 9, theme: "repair", opening: "After tension", title: "Repair", prompt: "After tension, how do you repair: quickly, slowly, or not until the other person moves first?", followUp: "What repair move has actually worked for you, and when did you last use it?" },
    { id: "r10", cat: "relationships", n: 10, theme: "offer-support", opening: "The support you", title: "Help That Lands", prompt: "The support you offer is not always the support that lands. What do people actually need from you?", followUp: "When did you ask what someone needed and see the help land better?" },
    { id: "r11", cat: "relationships", n: 11, theme: "keep-peace", opening: "Staying quiet", title: "Peace at a Price", prompt: "Staying quiet to keep peace can cost you. Where does that happen?", followUp: "When you last spoke up kindly, what became easier afterwards?" },
    { id: "r12", cat: "relationships", n: 12, theme: "safe-honesty", opening: "Safe enough", title: "Honest Company", prompt: "Safe enough to be honest is rare. Who helps you feel that way?", followUp: "How has that honest company helped you make a better choice somewhere else?" },

    { id: "p01", cat: "patterns", n: 1, theme: "repeat-habit", opening: "Which habit", title: "The Repeat", prompt: "Which habit repeats even after you decide you are done with it?", followUp: "What interruption has actually broken that habit before, even for a day, and how could you reuse it?" },
    { id: "p02", cat: "patterns", n: 2, theme: "trigger", opening: "What trigger", title: "Early Signal", prompt: "What trigger arrives just before you lose patience or shut down?", followUp: "When you spotted that signal early, what did you do differently and what improved?" },
    { id: "p03", cat: "patterns", n: 3, theme: "others-see", opening: "Others describe", title: "Outside View", prompt: "Others describe you in ways you might not choose. What do they see that you skip?", followUp: "How could you use one of those strengths on purpose in another part of life?" },
    { id: "p04", cat: "patterns", n: 4, theme: "avoid-notice", opening: "What do you", title: "Unnoticed", prompt: "What do you avoid noticing because it would ask something of you?", followUp: "What became lighter the last time you faced one avoided thing and took a small action?" },
    { id: "p05", cat: "patterns", n: 5, theme: "defensive", opening: "When do you", title: "Defensive Shift", prompt: "When do you become defensive, and what are you usually protecting?", followUp: "What calmer response have you used instead, and when did it keep a conversation useful?" },
    { id: "p06", cat: "patterns", n: 6, theme: "outdated-story", opening: "An outdated story", title: "Old Self-Talk", prompt: "An outdated story about yourself can keep running. Which one is due for a rewrite?", followUp: "What newer evidence already contradicts that story, and where have you acted from the newer truth?" },
    { id: "p07", cat: "patterns", n: 7, theme: "stress-pattern", opening: "Under stress", title: "Familiar Loop", prompt: "Under stress, what pattern shows up that other people recognise before you do?", followUp: "What early reset has helped you step out of that loop and finish the day better?" },
    { id: "p08", cat: "patterns", n: 8, theme: "underestimate", opening: "You underestimate", title: "Impact Blind Spot", prompt: "Where do you underestimate the effect you have on other people?", followUp: "When did someone show you that effect, and how did you use that knowledge later?" },
    { id: "p09", cat: "patterns", n: 9, theme: "dismiss-compliment", opening: "A compliment", title: "Hard to Receive", prompt: "A compliment can bounce off. Which kind do you dismiss, and why?", followUp: "What happened the last time you let a true compliment land and used it as fuel?" },
    { id: "p10", cat: "patterns", n: 10, theme: "surprise-reaction", opening: "Close people", title: "Surprise Reaction", prompt: "Close people sometimes see a reaction that surprises them. Which one is yours?", followUp: "What have you learned from that reaction, and how have you put the lesson into practice?" },
    { id: "p11", cat: "patterns", n: 11, theme: "assumed-thoughts", opening: "You assume", title: "Mind Reading", prompt: "You assume others think something about you. What is that assumption, and is it tested?", followUp: "When you checked an assumption instead of guessing, what went better?" },
    { id: "p12", cat: "patterns", n: 12, theme: "old-loop", opening: "How do you know", title: "Same Loop", prompt: "How do you know you are repeating an old loop instead of choosing a new response?", followUp: "What new response have you practised, and where has it already helped?" },

    { id: "g01", cat: "growth", n: 1, theme: "becoming", opening: "Who are you", title: "Becoming", prompt: "Who are you becoming, and which part of that change feels most true?", followUp: "Where have you already acted like that future self, and what did it make easier?" },
    { id: "g02", cat: "growth", n: 2, theme: "want-more", opening: "What do you want", title: "More Of", prompt: "What do you want more of in ordinary days, not only in big moments?", followUp: "What is one way you could add a little more of that this week and notice the benefit?" },
    { id: "g03", cat: "growth", n: 3, theme: "ready-skill", opening: "Which skill", title: "Ready for Practice", prompt: "Which skill is ready for practice, even if you still feel unfinished?", followUp: "When did practising an unfinished skill pay off later in a different situation?" },
    { id: "g04", cat: "growth", n: 4, theme: "braver-chapter", opening: "A braver next", title: "Next Chapter", prompt: "A braver next chapter would include what, specifically?", followUp: "What brave step have you already taken that proves you can take the next one?" },
    { id: "g05", cat: "growth", n: 5, theme: "quiet-growth", opening: "Already growing", title: "Quiet Progress", prompt: "Already growing without noticing is common. Where is that happening for you?", followUp: "How could you use that quiet progress on purpose in another area of life?" },
    { id: "g06", cat: "growth", n: 6, theme: "six-month-habit", opening: "One habit", title: "Six Months Ahead", prompt: "One habit could change the next six months. Which habit is it?", followUp: "What is the smallest version of that habit you can start this week?" },
    { id: "g07", cat: "growth", n: 7, theme: "first-step", opening: "A waiting dream", title: "First Small Step", prompt: "A waiting dream needs a first small step. What is that step this week?", followUp: "When did a first small step once lead further than you expected?" },
    { id: "g08", cat: "growth", n: 8, theme: "leave-behind", opening: "Ready to leave", title: "What Stays Behind", prompt: "Ready to leave something behind is different from wishing it away. What are you ready to release?", followUp: "What became possible the last time you released something that no longer served you?" },
    { id: "g09", cat: "growth", n: 9, theme: "year-feel", opening: "A year from now", title: "How You Want to Feel", prompt: "A year from now, how do you want to feel on an ordinary Tuesday?", followUp: "What choice this week would move you one step closer to that feeling?" },
    { id: "g10", cat: "growth", n: 10, theme: "growth-support", opening: "Growth gets easier", title: "Needed Support", prompt: "Growth gets easier with the right support. What support would actually help?", followUp: "When did asking for support help you follow through, and who could you ask now?" },
    { id: "g11", cat: "growth", n: 11, theme: "unfinished-goal", opening: "An unfinished goal", title: "Still Matters", prompt: "An unfinished goal can still matter. Which one deserves another honest try?", followUp: "What did you learn from the last try that you can use on the next one?" },
    { id: "g12", cat: "growth", n: 12, theme: "progress-over-perfect", opening: "If progress counted", title: "Try Anyway", prompt: "If progress counted more than perfection, what would you try?", followUp: "Where has trying before you felt ready already paid off in real life?" }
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

  function repair(list) {
    var next = list.slice();
    for (var i = 1; i < next.length; i++) {
      if (!collides(next[i - 1], next[i])) continue;
      var swapped = false;
      for (var j = i + 1; j < next.length; j++) {
        var prevOk = !collides(next[i - 1], next[j]);
        var nextOk = i + 1 >= next.length || !collides(next[j], next[i + 1]);
        var backOk = j === 0 || !collides(next[j - 1], next[i]);
        var afterOk = j + 1 >= next.length || !collides(next[i], next[j + 1]);
        if (prevOk && nextOk && backOk && afterOk) {
          var tmp = next[i];
          next[i] = next[j];
          next[j] = tmp;
          swapped = true;
          break;
        }
      }
      if (!swapped) return defaultOrder();
    }
    return next;
  }

  function sampleCardForCategory(catId) {
    for (var i = 0; i < CARDS.length; i++) {
      if (CARDS[i].cat === catId && CARDS[i].n === 1) return CARDS[i];
    }
    return null;
  }

  function sampleCards() {
    var samples = [];
    CATEGORIES.forEach(function (cat) {
      var card = sampleCardForCategory(cat.id);
      if (card) samples.push(card);
    });
    return samples;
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

  root.KnowYourselfCards = {
    CATEGORIES: CATEGORIES,
    CARDS: CARDS,
    categoryById: categoryById,
    cardById: cardById,
    collides: collides,
    sequenceOk: sequenceOk,
    defaultOrder: defaultOrder,
    shuffle: shuffle,
    sampleCards: sampleCards,
    sampleCardForCategory: sampleCardForCategory,
    findCollisions: findCollisions
  };
})(typeof window !== "undefined" ? window : global);
