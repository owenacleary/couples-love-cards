(function (root) {
  "use strict";

  var CATEGORIES = [
    {
      "id": "food",
      "name": "Food & Drink",
      "colour": "#EA580C"
    },
    {
      "id": "animals",
      "name": "Animals & Nature",
      "colour": "#16A34A"
    },
    {
      "id": "places",
      "name": "Places & Travel",
      "colour": "#0284C7"
    },
    {
      "id": "fun",
      "name": "Pop Culture & Fun",
      "colour": "#E83E8C"
    },
    {
      "id": "everyday",
      "name": "Everyday Stuff",
      "colour": "#7C3AED"
    }
  ];

  var PACKS = [
    { id: "1", name: "Quick Fire Pack 1", level: "Warm-up", select: "qf1" },
    { id: "2", name: "Quick Fire Pack 2", level: "Trickier", select: "qf2" },
    { id: "3", name: "Quick Fire Pack 3", level: "Hardest", select: "qf3" }
  ];

  var CARDS = [
    { id: "qf1f01", pack: "1", cat: "food", n: 1, prompt: "Something sweet", constraint: "Exactly 3 letters", rule: "letters" },
    { id: "qf1f02", pack: "1", cat: "food", n: 2, prompt: "A breakfast food", constraint: "Starts with T", rule: "starts" },
    { id: "qf1f03", pack: "1", cat: "food", n: 3, prompt: "A fruit", constraint: "Exactly 5 letters", rule: "letters" },
    { id: "qf1f04", pack: "1", cat: "food", n: 4, prompt: "A hot drink", constraint: "Two words", rule: "twowords" },
    { id: "qf1f05", pack: "1", cat: "food", n: 5, prompt: "Something crunchy", constraint: "Ends with S", rule: "ends" },
    { id: "qf1f06", pack: "1", cat: "food", n: 6, prompt: "A pizza topping", constraint: "No letter E", rule: "noe" },
    { id: "qf1f07", pack: "1", cat: "food", n: 7, prompt: "A dessert", constraint: "Rhymes with cake", rule: "rhymes" },
    { id: "qf1f08", pack: "1", cat: "food", n: 8, prompt: "A cold drink", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf1f09", pack: "1", cat: "food", n: 9, prompt: "A sandwich filling", constraint: "Exactly 4 letters", rule: "letters" },
    { id: "qf1f10", pack: "1", cat: "food", n: 10, prompt: "A herb", constraint: "Found in a kitchen", rule: "place" },
    { id: "qf1f11", pack: "1", cat: "food", n: 11, prompt: "Something spicy", constraint: "Starts with C", rule: "starts" },
    { id: "qf1f12", pack: "1", cat: "food", n: 12, prompt: "A citrus fruit", constraint: "Ends with E", rule: "ends" },
    { id: "qf1f13", pack: "1", cat: "food", n: 13, prompt: "Something baked", constraint: "Found in a kitchen", rule: "place" },
    { id: "qf1f14", pack: "1", cat: "food", n: 14, prompt: "A soup ingredient", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf1f15", pack: "1", cat: "food", n: 15, prompt: "A snack", constraint: "Exactly 1 syllable", rule: "syllables" },
    { id: "qf1f16", pack: "1", cat: "food", n: 16, prompt: "A frozen treat", constraint: "Two words", rule: "twowords" },
    { id: "qf1f17", pack: "1", cat: "food", n: 17, prompt: "A cheese", constraint: "Ends with R", rule: "ends" },
    { id: "qf1f18", pack: "1", cat: "food", n: 18, prompt: "Something you spread on toast", constraint: "Starts with B", rule: "starts" },
    { id: "qf1a01", pack: "1", cat: "animals", n: 1, prompt: "A farm animal", constraint: "Starts with C", rule: "starts" },
    { id: "qf1a02", pack: "1", cat: "animals", n: 2, prompt: "A pet", constraint: "Exactly 3 letters", rule: "letters" },
    { id: "qf1a03", pack: "1", cat: "animals", n: 3, prompt: "A bird", constraint: "Ends with L", rule: "ends" },
    { id: "qf1a04", pack: "1", cat: "animals", n: 4, prompt: "Something in the ocean", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf1a05", pack: "1", cat: "animals", n: 5, prompt: "A jungle animal", constraint: "Starts with M", rule: "starts" },
    { id: "qf1a06", pack: "1", cat: "animals", n: 6, prompt: "An insect", constraint: "Exactly 3 letters", rule: "letters" },
    { id: "qf1a07", pack: "1", cat: "animals", n: 7, prompt: "A flower", constraint: "No letter E", rule: "noe" },
    { id: "qf1a08", pack: "1", cat: "animals", n: 8, prompt: "A tree", constraint: "Ends with K", rule: "ends" },
    { id: "qf1a09", pack: "1", cat: "animals", n: 9, prompt: "Something that hops", constraint: "Rhymes with bog", rule: "rhymes" },
    { id: "qf1a10", pack: "1", cat: "animals", n: 10, prompt: "A zoo animal", constraint: "Exactly 4 letters", rule: "letters" },
    { id: "qf1a11", pack: "1", cat: "animals", n: 11, prompt: "A sea creature", constraint: "Two words", rule: "twowords" },
    { id: "qf1a12", pack: "1", cat: "animals", n: 12, prompt: "Something with wings", constraint: "Starts with B", rule: "starts" },
    { id: "qf1a13", pack: "1", cat: "animals", n: 13, prompt: "A baby animal", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf1a14", pack: "1", cat: "animals", n: 14, prompt: "A wild cat", constraint: "Starts with T", rule: "starts" },
    { id: "qf1a15", pack: "1", cat: "animals", n: 15, prompt: "Something green in a garden", constraint: "Starts with G", rule: "starts" },
    { id: "qf1a16", pack: "1", cat: "animals", n: 16, prompt: "An animal that hibernates", constraint: "No letter E", rule: "noe" },
    { id: "qf1a17", pack: "1", cat: "animals", n: 17, prompt: "A creature with a shell", constraint: "Ends with E", rule: "ends" },
    { id: "qf1a18", pack: "1", cat: "animals", n: 18, prompt: "Something you might see at the beach", constraint: "Found at the beach", rule: "place" },
    { id: "qf1p01", pack: "1", cat: "places", n: 1, prompt: "A country", constraint: "Starts with F", rule: "starts" },
    { id: "qf1p02", pack: "1", cat: "places", n: 2, prompt: "An Australian city", constraint: "Exactly 6 letters", rule: "letters" },
    { id: "qf1p03", pack: "1", cat: "places", n: 3, prompt: "A place to swim", constraint: "Starts with B", rule: "starts" },
    { id: "qf1p04", pack: "1", cat: "places", n: 4, prompt: "Something at an airport", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf1p05", pack: "1", cat: "places", n: 5, prompt: "A holiday item", constraint: "Found in a car", rule: "place" },
    { id: "qf1p06", pack: "1", cat: "places", n: 6, prompt: "A capital city", constraint: "Ends with N", rule: "ends" },
    { id: "qf1p07", pack: "1", cat: "places", n: 7, prompt: "A type of transport", constraint: "Starts with T", rule: "starts" },
    { id: "qf1p08", pack: "1", cat: "places", n: 8, prompt: "A place with lots of books", constraint: "No letter E", rule: "noe" },
    { id: "qf1p09", pack: "1", cat: "places", n: 9, prompt: "Something you pack for a trip", constraint: "Two words", rule: "twowords" },
    { id: "qf1p10", pack: "1", cat: "places", n: 10, prompt: "A landmark", constraint: "Two words", rule: "twowords" },
    { id: "qf1p11", pack: "1", cat: "places", n: 11, prompt: "A place to stay overnight", constraint: "Ends with L", rule: "ends" },
    { id: "qf1p12", pack: "1", cat: "places", n: 12, prompt: "An island nation", constraint: "Starts with N", rule: "starts" },
    { id: "qf1p13", pack: "1", cat: "places", n: 13, prompt: "Something you see on a road", constraint: "Exactly 4 letters", rule: "letters" },
    { id: "qf1p14", pack: "1", cat: "places", n: 14, prompt: "A continent", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf1p15", pack: "1", cat: "places", n: 15, prompt: "A place to watch a film", constraint: "Starts with C", rule: "starts" },
    { id: "qf1p16", pack: "1", cat: "places", n: 16, prompt: "Something in a suitcase", constraint: "Found in a car", rule: "place" },
    { id: "qf1p17", pack: "1", cat: "places", n: 17, prompt: "A body of water", constraint: "Starts with R", rule: "starts" },
    { id: "qf1p18", pack: "1", cat: "places", n: 18, prompt: "A place to buy bread", constraint: "Starts with B", rule: "starts" },
    { id: "qf1u01", pack: "1", cat: "fun", n: 1, prompt: "A board game", constraint: "Starts with C", rule: "starts" },
    { id: "qf1u02", pack: "1", cat: "fun", n: 2, prompt: "A musical instrument", constraint: "Exactly 4 letters", rule: "letters" },
    { id: "qf1u03", pack: "1", cat: "fun", n: 3, prompt: "A superhero colour", constraint: "Starts with R", rule: "starts" },
    { id: "qf1u04", pack: "1", cat: "fun", n: 4, prompt: "Something at a party", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf1u05", pack: "1", cat: "fun", n: 5, prompt: "A sport", constraint: "Ends with L", rule: "ends" },
    { id: "qf1u06", pack: "1", cat: "fun", n: 6, prompt: "A cartoon animal", constraint: "Starts with M", rule: "starts" },
    { id: "qf1u07", pack: "1", cat: "fun", n: 7, prompt: "Something you sing", constraint: "No letter E", rule: "noe" },
    { id: "qf1u08", pack: "1", cat: "fun", n: 8, prompt: "A playground item", constraint: "Ends with G", rule: "ends" },
    { id: "qf1u09", pack: "1", cat: "fun", n: 9, prompt: "A magic word", constraint: "Rhymes with brick", rule: "rhymes" },
    { id: "qf1u10", pack: "1", cat: "fun", n: 10, prompt: "A dance", constraint: "Two words", rule: "twowords" },
    { id: "qf1u11", pack: "1", cat: "fun", n: 11, prompt: "Something in a toy box", constraint: "Exactly 4 letters", rule: "letters" },
    { id: "qf1u12", pack: "1", cat: "fun", n: 12, prompt: "A film snack", constraint: "Starts with P", rule: "starts" },
    { id: "qf1u13", pack: "1", cat: "fun", n: 13, prompt: "A team sport", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf1u14", pack: "1", cat: "fun", n: 14, prompt: "Something funny", constraint: "Starts with J", rule: "starts" },
    { id: "qf1u15", pack: "1", cat: "fun", n: 15, prompt: "A music genre", constraint: "No letter E", rule: "noe" },
    { id: "qf1u16", pack: "1", cat: "fun", n: 16, prompt: "A party decoration", constraint: "Two words", rule: "twowords" },
    { id: "qf1u17", pack: "1", cat: "fun", n: 17, prompt: "Something you do at karaoke", constraint: "Starts with S", rule: "starts" },
    { id: "qf1u18", pack: "1", cat: "fun", n: 18, prompt: "A prize", constraint: "Ends with Y", rule: "ends" },
    { id: "qf1e01", pack: "1", cat: "everyday", n: 1, prompt: "Something in a kitchen", constraint: "Found in a kitchen", rule: "place" },
    { id: "qf1e02", pack: "1", cat: "everyday", n: 2, prompt: "Something in a car", constraint: "Found in a car", rule: "place" },
    { id: "qf1e03", pack: "1", cat: "everyday", n: 3, prompt: "A school item", constraint: "Starts with P", rule: "starts" },
    { id: "qf1e04", pack: "1", cat: "everyday", n: 4, prompt: "Something you wear", constraint: "Exactly 3 letters", rule: "letters" },
    { id: "qf1e05", pack: "1", cat: "everyday", n: 5, prompt: "A bathroom item", constraint: "Ends with P", rule: "ends" },
    { id: "qf1e06", pack: "1", cat: "everyday", n: 6, prompt: "Something with buttons", constraint: "No letter E", rule: "noe" },
    { id: "qf1e07", pack: "1", cat: "everyday", n: 7, prompt: "A colour", constraint: "Exactly 3 letters", rule: "letters" },
    { id: "qf1e08", pack: "1", cat: "everyday", n: 8, prompt: "Something that tells the time", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf1e09", pack: "1", cat: "everyday", n: 9, prompt: "A piece of furniture", constraint: "Starts with C", rule: "starts" },
    { id: "qf1e10", pack: "1", cat: "everyday", n: 10, prompt: "Something you write with", constraint: "Rhymes with hen", rule: "rhymes" },
    { id: "qf1e11", pack: "1", cat: "everyday", n: 11, prompt: "A cleaning item", constraint: "Starts with M", rule: "starts" },
    { id: "qf1e12", pack: "1", cat: "everyday", n: 12, prompt: "Something in a pocket", constraint: "Exactly 4 letters", rule: "letters" },
    { id: "qf1e13", pack: "1", cat: "everyday", n: 13, prompt: "A weather word", constraint: "Starts with R", rule: "starts" },
    { id: "qf1e14", pack: "1", cat: "everyday", n: 14, prompt: "Something round", constraint: "Ends with L", rule: "ends" },
    { id: "qf1e15", pack: "1", cat: "everyday", n: 15, prompt: "A job", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf1e16", pack: "1", cat: "everyday", n: 16, prompt: "Something that opens a door", constraint: "No letter E", rule: "noe" },
    { id: "qf1e17", pack: "1", cat: "everyday", n: 17, prompt: "A bedroom item", constraint: "Two words", rule: "twowords" },
    { id: "qf1e18", pack: "1", cat: "everyday", n: 18, prompt: "Something you plug in", constraint: "Starts with L", rule: "starts" },
    { id: "qf2f01", pack: "2", cat: "food", n: 1, prompt: "A breakfast cereal", constraint: "Starts with W", rule: "starts" },
    { id: "qf2f02", pack: "2", cat: "food", n: 2, prompt: "Something sour", constraint: "Exactly 5 letters", rule: "letters" },
    { id: "qf2f03", pack: "2", cat: "food", n: 3, prompt: "A cooking herb", constraint: "No letter E", rule: "noe" },
    { id: "qf2f04", pack: "2", cat: "food", n: 4, prompt: "A hot drink", constraint: "Exactly 3 syllables", rule: "syllables" },
    { id: "qf2f05", pack: "2", cat: "food", n: 5, prompt: "Something you bake", constraint: "Ends with E", rule: "ends" },
    { id: "qf2f06", pack: "2", cat: "food", n: 6, prompt: "A fruit", constraint: "Two words", rule: "twowords" },
    { id: "qf2f07", pack: "2", cat: "food", n: 7, prompt: "A cheese", constraint: "Starts with B", rule: "starts" },
    { id: "qf2f08", pack: "2", cat: "food", n: 8, prompt: "Something crunchy", constraint: "Ends with P", rule: "ends" },
    { id: "qf2f09", pack: "2", cat: "food", n: 9, prompt: "A dessert", constraint: "Rhymes with pie", rule: "rhymes" },
    { id: "qf2f10", pack: "2", cat: "food", n: 10, prompt: "A vegetable", constraint: "Exactly 6 letters", rule: "letters" },
    { id: "qf2f11", pack: "2", cat: "food", n: 11, prompt: "Something spicy", constraint: "Starts with P", rule: "starts" },
    { id: "qf2f12", pack: "2", cat: "food", n: 12, prompt: "A drink", constraint: "No letter E", rule: "noe" },
    { id: "qf2f13", pack: "2", cat: "food", n: 13, prompt: "A pasta dish", constraint: "Two words", rule: "twowords" },
    { id: "qf2f14", pack: "2", cat: "food", n: 14, prompt: "Something sweet", constraint: "Ends with Y", rule: "ends" },
    { id: "qf2f15", pack: "2", cat: "food", n: 15, prompt: "A breakfast spread", constraint: "Starts with M", rule: "starts" },
    { id: "qf2f16", pack: "2", cat: "food", n: 16, prompt: "A nut", constraint: "Exactly 6 letters", rule: "letters" },
    { id: "qf2f17", pack: "2", cat: "food", n: 17, prompt: "Something you squeeze", constraint: "Starts with L", rule: "starts" },
    { id: "qf2f18", pack: "2", cat: "food", n: 18, prompt: "A picnic food", constraint: "Found in a car", rule: "place" },
    { id: "qf2a01", pack: "2", cat: "animals", n: 1, prompt: "A bird", constraint: "Exactly 5 letters", rule: "letters" },
    { id: "qf2a02", pack: "2", cat: "animals", n: 2, prompt: "A sea animal", constraint: "Ends with E", rule: "ends" },
    { id: "qf2a03", pack: "2", cat: "animals", n: 3, prompt: "Something that slithers", constraint: "Starts with S", rule: "starts" },
    { id: "qf2a04", pack: "2", cat: "animals", n: 4, prompt: "A flower", constraint: "Exactly 4 letters", rule: "letters" },
    { id: "qf2a05", pack: "2", cat: "animals", n: 5, prompt: "An animal with stripes", constraint: "Starts with Z", rule: "starts" },
    { id: "qf2a06", pack: "2", cat: "animals", n: 6, prompt: "Something in a pond", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf2a07", pack: "2", cat: "animals", n: 7, prompt: "A tree", constraint: "No letter E", rule: "noe" },
    { id: "qf2a08", pack: "2", cat: "animals", n: 8, prompt: "A pet", constraint: "Ends with T", rule: "ends" },
    { id: "qf2a09", pack: "2", cat: "animals", n: 9, prompt: "An insect", constraint: "Two words", rule: "twowords" },
    { id: "qf2a10", pack: "2", cat: "animals", n: 10, prompt: "A wild animal", constraint: "Exactly 3 syllables", rule: "syllables" },
    { id: "qf2a11", pack: "2", cat: "animals", n: 11, prompt: "Something that lives in a shell", constraint: "Found at the beach", rule: "place" },
    { id: "qf2a12", pack: "2", cat: "animals", n: 12, prompt: "A farm animal", constraint: "Ends with T", rule: "ends" },
    { id: "qf2a13", pack: "2", cat: "animals", n: 13, prompt: "A nocturnal animal", constraint: "Starts with O", rule: "starts" },
    { id: "qf2a14", pack: "2", cat: "animals", n: 14, prompt: "Something that flies", constraint: "No letter E", rule: "noe" },
    { id: "qf2a15", pack: "2", cat: "animals", n: 15, prompt: "A baby animal name", constraint: "Rhymes with hub", rule: "rhymes" },
    { id: "qf2a16", pack: "2", cat: "animals", n: 16, prompt: "A creature with horns", constraint: "Starts with G", rule: "starts" },
    { id: "qf2a17", pack: "2", cat: "animals", n: 17, prompt: "Something found in a nest", constraint: "Exactly 3 letters", rule: "letters" },
    { id: "qf2a18", pack: "2", cat: "animals", n: 18, prompt: "An animal at the beach", constraint: "Found at the beach", rule: "place" },
    { id: "qf2p01", pack: "2", cat: "places", n: 1, prompt: "A country", constraint: "Exactly 5 letters", rule: "letters" },
    { id: "qf2p02", pack: "2", cat: "places", n: 2, prompt: "A city", constraint: "Ends with N", rule: "ends" },
    { id: "qf2p03", pack: "2", cat: "places", n: 3, prompt: "Something at the beach", constraint: "Starts with T", rule: "starts" },
    { id: "qf2p04", pack: "2", cat: "places", n: 4, prompt: "A type of transport", constraint: "Exactly 3 syllables", rule: "syllables" },
    { id: "qf2p05", pack: "2", cat: "places", n: 5, prompt: "A place to learn", constraint: "Starts with U", rule: "starts" },
    { id: "qf2p06", pack: "2", cat: "places", n: 6, prompt: "Something in a hotel room", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf2p07", pack: "2", cat: "places", n: 7, prompt: "A landmark", constraint: "No letter E", rule: "noe" },
    { id: "qf2p08", pack: "2", cat: "places", n: 8, prompt: "A holiday item", constraint: "Starts with M", rule: "starts" },
    { id: "qf2p09", pack: "2", cat: "places", n: 9, prompt: "A capital city", constraint: "Two words", rule: "twowords" },
    { id: "qf2p10", pack: "2", cat: "places", n: 10, prompt: "Something you show at a border", constraint: "Starts with P", rule: "starts" },
    { id: "qf2p11", pack: "2", cat: "places", n: 11, prompt: "A place to catch a train", constraint: "Ends with N", rule: "ends" },
    { id: "qf2p12", pack: "2", cat: "places", n: 12, prompt: "An Australian state", constraint: "Starts with Q", rule: "starts" },
    { id: "qf2p13", pack: "2", cat: "places", n: 13, prompt: "Something on a map", constraint: "Ends with D", rule: "ends" },
    { id: "qf2p14", pack: "2", cat: "places", n: 14, prompt: "A place to see animals", constraint: "Starts with Z", rule: "starts" },
    { id: "qf2p15", pack: "2", cat: "places", n: 15, prompt: "A body of water", constraint: "Exactly 5 letters", rule: "letters" },
    { id: "qf2p16", pack: "2", cat: "places", n: 16, prompt: "Something you take on a plane", constraint: "Two words", rule: "twowords" },
    { id: "qf2p17", pack: "2", cat: "places", n: 17, prompt: "A cold place", constraint: "Rhymes with bold", rule: "rhymes" },
    { id: "qf2p18", pack: "2", cat: "places", n: 18, prompt: "A place to buy medicine", constraint: "Exactly 3 syllables", rule: "syllables" },
    { id: "qf2u01", pack: "2", cat: "fun", n: 1, prompt: "A board game", constraint: "Exactly 8 letters", rule: "letters" },
    { id: "qf2u02", pack: "2", cat: "fun", n: 2, prompt: "A sport", constraint: "Ends with Y", rule: "ends" },
    { id: "qf2u03", pack: "2", cat: "fun", n: 3, prompt: "A musical instrument", constraint: "Exactly 3 syllables", rule: "syllables" },
    { id: "qf2u04", pack: "2", cat: "fun", n: 4, prompt: "Something at the movies", constraint: "Found in a car", rule: "place" },
    { id: "qf2u05", pack: "2", cat: "fun", n: 5, prompt: "A superhero", constraint: "Two words", rule: "twowords" },
    { id: "qf2u06", pack: "2", cat: "fun", n: 6, prompt: "A song type", constraint: "Ends with D", rule: "ends" },
    { id: "qf2u07", pack: "2", cat: "fun", n: 7, prompt: "Something you play outside", constraint: "Starts with F", rule: "starts" },
    { id: "qf2u08", pack: "2", cat: "fun", n: 8, prompt: "A party game", constraint: "No letter E", rule: "noe" },
    { id: "qf2u09", pack: "2", cat: "fun", n: 9, prompt: "A cartoon", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf2u10", pack: "2", cat: "fun", n: 10, prompt: "Something funny", constraint: "Rhymes with joke", rule: "rhymes" },
    { id: "qf2u11", pack: "2", cat: "fun", n: 11, prompt: "A dance", constraint: "Starts with B", rule: "starts" },
    { id: "qf2u12", pack: "2", cat: "fun", n: 12, prompt: "A prize", constraint: "Exactly 5 letters", rule: "letters" },
    { id: "qf2u13", pack: "2", cat: "fun", n: 13, prompt: "Something in a magic show", constraint: "Starts with H", rule: "starts" },
    { id: "qf2u14", pack: "2", cat: "fun", n: 14, prompt: "A team", constraint: "Ends with S", rule: "ends" },
    { id: "qf2u15", pack: "2", cat: "fun", n: 15, prompt: "A toy", constraint: "Two words", rule: "twowords" },
    { id: "qf2u16", pack: "2", cat: "fun", n: 16, prompt: "Something you watch", constraint: "No letter E", rule: "noe" },
    { id: "qf2u17", pack: "2", cat: "fun", n: 17, prompt: "A music award", constraint: "Starts with G", rule: "starts" },
    { id: "qf2u18", pack: "2", cat: "fun", n: 18, prompt: "A playground game", constraint: "Rhymes with rag", rule: "rhymes" },
    { id: "qf2e01", pack: "2", cat: "everyday", n: 1, prompt: "Something in a kitchen", constraint: "Ends with R", rule: "ends" },
    { id: "qf2e02", pack: "2", cat: "everyday", n: 2, prompt: "Something in a car", constraint: "Exactly 5 letters", rule: "letters" },
    { id: "qf2e03", pack: "2", cat: "everyday", n: 3, prompt: "A school item", constraint: "No letter E", rule: "noe" },
    { id: "qf2e04", pack: "2", cat: "everyday", n: 4, prompt: "Something you wear on your feet", constraint: "Starts with S", rule: "starts" },
    { id: "qf2e05", pack: "2", cat: "everyday", n: 5, prompt: "A bathroom item", constraint: "Two words", rule: "twowords" },
    { id: "qf2e06", pack: "2", cat: "everyday", n: 6, prompt: "Something with a screen", constraint: "Found in a car", rule: "place" },
    { id: "qf2e07", pack: "2", cat: "everyday", n: 7, prompt: "A colour", constraint: "Exactly 6 letters", rule: "letters" },
    { id: "qf2e08", pack: "2", cat: "everyday", n: 8, prompt: "Something that measures", constraint: "Exactly 2 syllables", rule: "syllables" },
    { id: "qf2e09", pack: "2", cat: "everyday", n: 9, prompt: "A piece of furniture", constraint: "Ends with E", rule: "ends" },
    { id: "qf2e10", pack: "2", cat: "everyday", n: 10, prompt: "Something you write with", constraint: "Exactly 3 letters", rule: "letters" },
    { id: "qf2e11", pack: "2", cat: "everyday", n: 11, prompt: "A cleaning item", constraint: "Starts with V", rule: "starts" },
    { id: "qf2e12", pack: "2", cat: "everyday", n: 12, prompt: "Something in a bag", constraint: "No letter E", rule: "noe" },
    { id: "qf2e13", pack: "2", cat: "everyday", n: 13, prompt: "A weather word", constraint: "Exactly 4 letters", rule: "letters" },
    { id: "qf2e14", pack: "2", cat: "everyday", n: 14, prompt: "Something that locks", constraint: "Rhymes with dock", rule: "rhymes" },
    { id: "qf2e15", pack: "2", cat: "everyday", n: 15, prompt: "A job", constraint: "Ends with R", rule: "ends" },
    { id: "qf2e16", pack: "2", cat: "everyday", n: 16, prompt: "Something in a drawer", constraint: "Starts with S", rule: "starts" },
    { id: "qf2e17", pack: "2", cat: "everyday", n: 17, prompt: "A bedroom item", constraint: "Starts with B", rule: "starts" },
    { id: "qf2e18", pack: "2", cat: "everyday", n: 18, prompt: "Something that makes light", constraint: "Starts with L", rule: "starts" },
    { id: "qf3f01", pack: "3", cat: "food", n: 1, prompt: "A fruit", constraint: "Exactly 6 letters and starts with B", rule: "letters" },
    { id: "qf3f02", pack: "3", cat: "food", n: 2, prompt: "Something sweet", constraint: "No letter E", rule: "noe" },
    { id: "qf3f03", pack: "3", cat: "food", n: 3, prompt: "A breakfast food", constraint: "Exactly 3 syllables", rule: "syllables" },
    { id: "qf3f04", pack: "3", cat: "food", n: 4, prompt: "A baked treat", constraint: "Ends with T", rule: "ends" },
    { id: "qf3f05", pack: "3", cat: "food", n: 5, prompt: "Something you drink", constraint: "Two words and starts with I", rule: "twowords" },
    { id: "qf3f06", pack: "3", cat: "food", n: 6, prompt: "A vegetable", constraint: "No letter E and starts with C", rule: "noe" },
    { id: "qf3f07", pack: "3", cat: "food", n: 7, prompt: "A dessert", constraint: "Rhymes with treat", rule: "rhymes" },
    { id: "qf3f08", pack: "3", cat: "food", n: 8, prompt: "A herb", constraint: "Exactly 5 letters", rule: "letters" },
    { id: "qf3f09", pack: "3", cat: "food", n: 9, prompt: "Something crunchy", constraint: "Starts with P and ends with L", rule: "starts" },
    { id: "qf3f10", pack: "3", cat: "food", n: 10, prompt: "A spice", constraint: "No letter E", rule: "noe" },
    { id: "qf3f11", pack: "3", cat: "food", n: 11, prompt: "A hot drink", constraint: "Starts with C and has 2 syllables", rule: "syllables" },
    { id: "qf3f12", pack: "3", cat: "food", n: 12, prompt: "Something baked", constraint: "Ends with T", rule: "ends" },
    { id: "qf3f13", pack: "3", cat: "food", n: 13, prompt: "A citrus fruit", constraint: "Exactly 5 letters", rule: "letters" },
    { id: "qf3f14", pack: "3", cat: "food", n: 14, prompt: "A snack", constraint: "Rhymes with chip", rule: "rhymes" },
    { id: "qf3f15", pack: "3", cat: "food", n: 15, prompt: "Something sour", constraint: "Starts with L", rule: "starts" },
    { id: "qf3f16", pack: "3", cat: "food", n: 16, prompt: "A nut", constraint: "No letter E", rule: "noe" },
    { id: "qf3f17", pack: "3", cat: "food", n: 17, prompt: "A condiment", constraint: "Two words", rule: "twowords" },
    { id: "qf3f18", pack: "3", cat: "food", n: 18, prompt: "Something frozen", constraint: "Starts with S and ends with T", rule: "ends" },
    { id: "qf3a01", pack: "3", cat: "animals", n: 1, prompt: "A bird", constraint: "Exactly 7 letters", rule: "letters" },
    { id: "qf3a02", pack: "3", cat: "animals", n: 2, prompt: "A sea creature", constraint: "No letter E", rule: "noe" },
    { id: "qf3a03", pack: "3", cat: "animals", n: 3, prompt: "An animal", constraint: "Starts with H and ends with O", rule: "ends" },
    { id: "qf3a04", pack: "3", cat: "animals", n: 4, prompt: "A flower", constraint: "Exactly 4 syllables", rule: "syllables" },
    { id: "qf3a05", pack: "3", cat: "animals", n: 5, prompt: "Something that hops", constraint: "No letter E", rule: "noe" },
    { id: "qf3a06", pack: "3", cat: "animals", n: 6, prompt: "A wild animal", constraint: "Starts with J", rule: "starts" },
    { id: "qf3a07", pack: "3", cat: "animals", n: 7, prompt: "An insect", constraint: "Exactly 9 letters", rule: "letters" },
    { id: "qf3a08", pack: "3", cat: "animals", n: 8, prompt: "A tree", constraint: "Ends with E", rule: "ends" },
    { id: "qf3a09", pack: "3", cat: "animals", n: 9, prompt: "A pet", constraint: "Rhymes with fog", rule: "rhymes" },
    { id: "qf3a10", pack: "3", cat: "animals", n: 10, prompt: "A sea animal", constraint: "Two words and starts with S", rule: "twowords" },
    { id: "qf3a11", pack: "3", cat: "animals", n: 11, prompt: "Something with a shell", constraint: "No letter E", rule: "noe" },
    { id: "qf3a12", pack: "3", cat: "animals", n: 12, prompt: "A farm animal", constraint: "Exactly 5 letters and starts with S", rule: "letters" },
    { id: "qf3a13", pack: "3", cat: "animals", n: 13, prompt: "A nocturnal animal", constraint: "Starts with B and ends with T", rule: "ends" },
    { id: "qf3a14", pack: "3", cat: "animals", n: 14, prompt: "Something that flies", constraint: "Exactly 3 syllables", rule: "syllables" },
    { id: "qf3a15", pack: "3", cat: "animals", n: 15, prompt: "A creature with spots", constraint: "Starts with L", rule: "starts" },
    { id: "qf3a16", pack: "3", cat: "animals", n: 16, prompt: "An animal with a pouch", constraint: "Starts with W", rule: "starts" },
    { id: "qf3a17", pack: "3", cat: "animals", n: 17, prompt: "Something in a rock pool", constraint: "Starts with A", rule: "starts" },
    { id: "qf3a18", pack: "3", cat: "animals", n: 18, prompt: "A garden creature", constraint: "No letter E and starts with S", rule: "noe" },
    { id: "qf3p01", pack: "3", cat: "places", n: 1, prompt: "A country", constraint: "Exactly 6 letters and starts with B", rule: "letters" },
    { id: "qf3p02", pack: "3", cat: "places", n: 2, prompt: "A city", constraint: "No letter E", rule: "noe" },
    { id: "qf3p03", pack: "3", cat: "places", n: 3, prompt: "Something at an airport", constraint: "Exactly 3 syllables", rule: "syllables" },
    { id: "qf3p04", pack: "3", cat: "places", n: 4, prompt: "A type of transport", constraint: "Ends with E and starts with B", rule: "ends" },
    { id: "qf3p05", pack: "3", cat: "places", n: 5, prompt: "A landmark", constraint: "Two words and starts with S", rule: "twowords" },
    { id: "qf3p06", pack: "3", cat: "places", n: 6, prompt: "A travel item", constraint: "No letter E", rule: "noe" },
    { id: "qf3p07", pack: "3", cat: "places", n: 7, prompt: "A capital city", constraint: "Starts with C and ends with A", rule: "ends" },
    { id: "qf3p08", pack: "3", cat: "places", n: 8, prompt: "Something you need to travel", constraint: "Starts with V", rule: "starts" },
    { id: "qf3p09", pack: "3", cat: "places", n: 9, prompt: "A place to stay", constraint: "Exactly 5 letters", rule: "letters" },
    { id: "qf3p10", pack: "3", cat: "places", n: 10, prompt: "An Australian place", constraint: "Starts with T and has 3 syllables", rule: "syllables" },
    { id: "qf3p11", pack: "3", cat: "places", n: 11, prompt: "A body of water", constraint: "No letter E", rule: "noe" },
    { id: "qf3p12", pack: "3", cat: "places", n: 12, prompt: "Something on a road trip", constraint: "Rhymes with cap", rule: "rhymes" },
    { id: "qf3p13", pack: "3", cat: "places", n: 13, prompt: "A continent", constraint: "Exactly 4 letters", rule: "letters" },
    { id: "qf3p14", pack: "3", cat: "places", n: 14, prompt: "A place with sand", constraint: "Starts with D", rule: "starts" },
    { id: "qf3p15", pack: "3", cat: "places", n: 15, prompt: "Something in a passport queue", constraint: "Two words", rule: "twowords" },
    { id: "qf3p16", pack: "3", cat: "places", n: 16, prompt: "A cold destination", constraint: "Starts with I", rule: "starts" },
    { id: "qf3p17", pack: "3", cat: "places", n: 17, prompt: "A place to see a show", constraint: "Ends with E", rule: "ends" },
    { id: "qf3p18", pack: "3", cat: "places", n: 18, prompt: "Something you find in a car", constraint: "No letter E and starts with M", rule: "noe" },
    { id: "qf3u01", pack: "3", cat: "fun", n: 1, prompt: "A board game", constraint: "No letter E", rule: "noe" },
    { id: "qf3u02", pack: "3", cat: "fun", n: 2, prompt: "A sport", constraint: "Exactly 10 letters", rule: "letters" },
    { id: "qf3u03", pack: "3", cat: "fun", n: 3, prompt: "A musical instrument", constraint: "Starts with X", rule: "starts" },
    { id: "qf3u04", pack: "3", cat: "fun", n: 4, prompt: "Something at a concert", constraint: "Exactly 3 syllables", rule: "syllables" },
    { id: "qf3u05", pack: "3", cat: "fun", n: 5, prompt: "A film genre", constraint: "Two words", rule: "twowords" },
    { id: "qf3u06", pack: "3", cat: "fun", n: 6, prompt: "A superhero", constraint: "Ends with N", rule: "ends" },
    { id: "qf3u07", pack: "3", cat: "fun", n: 7, prompt: "Something funny", constraint: "No letter E", rule: "noe" },
    { id: "qf3u08", pack: "3", cat: "fun", n: 8, prompt: "A party item", constraint: "Rhymes with soon", rule: "rhymes" },
    { id: "qf3u09", pack: "3", cat: "fun", n: 9, prompt: "A dance", constraint: "Starts with T and ends with O", rule: "ends" },
    { id: "qf3u10", pack: "3", cat: "fun", n: 10, prompt: "A toy", constraint: "Exactly 4 letters and no E", rule: "letters" },
    { id: "qf3u11", pack: "3", cat: "fun", n: 11, prompt: "A sport you play on ice", constraint: "Starts with H", rule: "starts" },
    { id: "qf3u12", pack: "3", cat: "fun", n: 12, prompt: "Something in a magic trick", constraint: "Starts with C and ends with D", rule: "ends" },
    { id: "qf3u13", pack: "3", cat: "fun", n: 13, prompt: "A music style", constraint: "Exactly 4 letters", rule: "letters" },
    { id: "qf3u14", pack: "3", cat: "fun", n: 14, prompt: "A playground item", constraint: "No letter E", rule: "noe" },
    { id: "qf3u15", pack: "3", cat: "fun", n: 15, prompt: "A prize", constraint: "Two words", rule: "twowords" },
    { id: "qf3u16", pack: "3", cat: "fun", n: 16, prompt: "Something you shout in a game", constraint: "Starts with B", rule: "starts" },
    { id: "qf3u17", pack: "3", cat: "fun", n: 17, prompt: "A cartoon hero", constraint: "Starts with B and ends with N", rule: "ends" },
    { id: "qf3u18", pack: "3", cat: "fun", n: 18, prompt: "A game night snack", constraint: "Rhymes with corn", rule: "rhymes" },
    { id: "qf3e01", pack: "3", cat: "everyday", n: 1, prompt: "Something in a kitchen", constraint: "Exactly 8 letters", rule: "letters" },
    { id: "qf3e02", pack: "3", cat: "everyday", n: 2, prompt: "Something in a car", constraint: "No letter E", rule: "noe" },
    { id: "qf3e03", pack: "3", cat: "everyday", n: 3, prompt: "A school item", constraint: "Exactly 3 syllables", rule: "syllables" },
    { id: "qf3e04", pack: "3", cat: "everyday", n: 4, prompt: "Something you wear", constraint: "Ends with S and starts with G", rule: "ends" },
    { id: "qf3e05", pack: "3", cat: "everyday", n: 5, prompt: "A bathroom item", constraint: "No letter E and starts with S", rule: "noe" },
    { id: "qf3e06", pack: "3", cat: "everyday", n: 6, prompt: "Something with a plug", constraint: "Two words", rule: "twowords" },
    { id: "qf3e07", pack: "3", cat: "everyday", n: 7, prompt: "A colour", constraint: "Starts with V", rule: "starts" },
    { id: "qf3e08", pack: "3", cat: "everyday", n: 8, prompt: "Something that tells time", constraint: "Exactly 5 letters", rule: "letters" },
    { id: "qf3e09", pack: "3", cat: "everyday", n: 9, prompt: "A piece of furniture", constraint: "No letter E", rule: "noe" },
    { id: "qf3e10", pack: "3", cat: "everyday", n: 10, prompt: "Something you write with", constraint: "Exactly 6 letters", rule: "letters" },
    { id: "qf3e11", pack: "3", cat: "everyday", n: 11, prompt: "A cleaning item", constraint: "Starts with B and ends with M", rule: "ends" },
    { id: "qf3e12", pack: "3", cat: "everyday", n: 12, prompt: "Something in a pocket", constraint: "Exactly 6 letters", rule: "letters" },
    { id: "qf3e13", pack: "3", cat: "everyday", n: 13, prompt: "A weather word", constraint: "No letter E", rule: "noe" },
    { id: "qf3e14", pack: "3", cat: "everyday", n: 14, prompt: "Something round", constraint: "Starts with C and ends with N", rule: "ends" },
    { id: "qf3e15", pack: "3", cat: "everyday", n: 15, prompt: "A job", constraint: "Exactly 4 syllables", rule: "syllables" },
    { id: "qf3e16", pack: "3", cat: "everyday", n: 16, prompt: "Something that opens", constraint: "Two words", rule: "twowords" },
    { id: "qf3e17", pack: "3", cat: "everyday", n: 17, prompt: "A bedroom item", constraint: "No letter E", rule: "noe" },
    { id: "qf3e18", pack: "3", cat: "everyday", n: 18, prompt: "Something that holds water", constraint: "Starts with B and ends with L", rule: "ends" },
  ];

  function categoryById(id) {
    for (var i = 0; i < CATEGORIES.length; i++) {
      if (CATEGORIES[i].id === id) return CATEGORIES[i];
    }
    return CATEGORIES[0];
  }

  function packById(id) {
    for (var i = 0; i < PACKS.length; i++) {
      if (PACKS[i].id === String(id)) return PACKS[i];
    }
    return PACKS[0];
  }

  function cardsForPack(packId) {
    return CARDS.filter(function (card) { return card.pack === String(packId); });
  }

  function collides(a, b) {
    if (!a || !b) return false;
    return a.cat === b.cat || a.rule === b.rule;
  }

  function sequenceOk(list) {
    for (var i = 1; i < list.length; i++) {
      if (collides(list[i - 1], list[i])) return false;
    }
    return true;
  }

  function buildOrder(source, randomize) {
    var attempt;
    for (attempt = 0; attempt < 80; attempt++) {
      var remaining = source.slice();
      var i;
      if (randomize || attempt) {
        for (i = remaining.length - 1; i > 0; i--) {
          var j = Math.floor(Math.random() * (i + 1));
          var tmp = remaining[i];
          remaining[i] = remaining[j];
          remaining[j] = tmp;
        }
      }
      var order = [];
      var stuck = false;
      while (remaining.length) {
        var prev = order[order.length - 1];
        var choices = [];
        for (i = 0; i < remaining.length; i++) {
          if (!prev || !collides(prev, remaining[i])) choices.push(i);
        }
        if (!choices.length) { stuck = true; break; }
        choices.sort(function (a, b) {
          function score(card) {
            var catLeft = 0;
            var ruleLeft = 0;
            remaining.forEach(function (item) {
              if (item.cat === card.cat) catLeft++;
              if (item.rule === card.rule) ruleLeft++;
            });
            return catLeft + ruleLeft;
          }
          return score(remaining[b]) - score(remaining[a]);
        });
        var pick = randomize ? choices[Math.floor(Math.random() * Math.min(3, choices.length))] : choices[0];
        order.push(remaining[pick]);
        remaining.splice(pick, 1);
      }
      if (!stuck && order.length === source.length && sequenceOk(order)) return order;
    }
    return source.slice();
  }

  function defaultOrder(packId) {
    return buildOrder(cardsForPack(packId), false);
  }

  function shuffle(packId) {
    var order = buildOrder(cardsForPack(packId), true);
    if (order.length === 90 && sequenceOk(order)) return order;
    return defaultOrder(packId);
  }

  function sampleCardForCategory(packId, catId) {
    var cards = cardsForPack(packId);
    for (var i = 0; i < cards.length; i++) {
      if (cards[i].cat === catId && cards[i].n === 1) return cards[i];
    }
    return null;
  }

  function findCollisions(list) {
    var hits = [];
    for (var i = 1; i < list.length; i++) {
      if (collides(list[i - 1], list[i])) hits.push({ index: i, a: list[i - 1].id, b: list[i].id });
    }
    return hits;
  }

  root.QuickFireCards = {
    CATEGORIES: CATEGORIES,
    PACKS: PACKS,
    CARDS: CARDS,
    categoryById: categoryById,
    packById: packById,
    cardsForPack: cardsForPack,
    collides: collides,
    sequenceOk: sequenceOk,
    defaultOrder: defaultOrder,
    shuffle: shuffle,
    sampleCardForCategory: sampleCardForCategory,
    findCollisions: findCollisions
  };
})(typeof window !== "undefined" ? window : global);
