// The books in the Restricted Section. scripts/build-pages.mjs turns each into
// books/<id>.html with an interactive spell. Edit here, then: npm run pages
//
// cover / scene: images in assets/img without the -<width>.webp suffix.
// spell.effect: levitate | lumos | patronus | accio | stupefy | slash | duel | time | rain | fire
// spell.colors: colours for the effect.

export const books = [
  {
    id: 'hp1', series: 'Harry Potter', title: 'The Philosopher’s Stone', year: 1997, cover: 'book-hp1', scene: 'movie-hp1',
    blurb: 'A young boy discovers his magical heritage and faces the dark wizard who killed his parents.',
    spell: {
      name: 'Wingardium Leviosa', kind: 'Levitation Charm', effect: 'levitate', colors: ['#fff6d8', '#ffe39a', '#cfe8ff'],
      story: 'In Professor Flitwick’s Charms class Hermione floats her feather first: “It’s Levi-O-sa, not Levio-SA.” Later the same charm lets Ron knock out a mountain troll with its own club.',
      hint: 'Move to stir the air · click to levitate',
    },
  },
  {
    id: 'hp2', series: 'Harry Potter', title: 'The Chamber of Secrets', year: 1998, cover: 'book-hp2', scene: 'movie-hp2',
    blurb: 'Harry investigates a mysterious threat lurking beneath Hogwarts and confronts a dark secret from the past.',
    spell: {
      name: 'Lumos', kind: 'Wand-Lighting Charm', effect: 'lumos', colors: ['#fffbe6', '#cfe6ff'],
      story: 'Following the spiders into the Forbidden Forest, Harry lights the tip of his wand to find the way to Aragog’s hollow.',
      hint: 'Your wand lights the darkness · click for Lumos Maxima',
    },
  },
  {
    id: 'hp3', series: 'Harry Potter', title: 'The Prisoner of Azkaban', year: 1999, cover: 'book-hp3', scene: 'movie-hp3',
    blurb: 'A dangerous escapee from Azkaban prison threatens Harry while he learns the truth about his parents’ betrayal.',
    spell: {
      name: 'Expecto Patronum', kind: 'Patronus Charm', effect: 'patronus', colors: ['#e8f4ff', '#a8d8ff', '#ffffff', '#7fc4ff'],
      story: 'Taught by Professor Lupin, Harry drives off a hundred Dementors at the lake with a silver stag, the shape his father’s Patronus once took.',
      hint: 'Think of your happiest memory · hold to cast',
    },
  },
  {
    id: 'hp4', series: 'Harry Potter', title: 'The Goblet of Fire', year: 2000, cover: 'book-hp4', scene: 'movie-hp4',
    blurb: 'Harry competes in a dangerous tournament and uncovers a plot to bring back Voldemort.',
    spell: {
      name: 'Accio', kind: 'Summoning Charm', effect: 'accio', colors: ['#ffb347', '#ff7b2e', '#ffe0a3', '#ff4d2e'],
      story: 'Facing the Hungarian Horntail in the First Task, Harry summons his Firebolt from the castle and outflies the dragon to snatch the golden egg.',
      hint: 'Everything flies to your wand · click to summon',
    },
  },
  {
    id: 'hp5', series: 'Harry Potter', title: 'The Order of the Phoenix', year: 2003, cover: 'book-hp5', scene: 'movie-hp5',
    blurb: 'Harry trains to fight Voldemort while battling the Ministry of Magic’s denial of the Dark Lord’s return.',
    spell: {
      name: 'Stupefy', kind: 'Stunning Spell', effect: 'stupefy', colors: ['#ff2d2d', '#ff8a8a', '#ffd0d0'],
      story: 'In the Room of Requirement, Dumbledore’s Army practise Stunners on a cushion-covered floor until they can knock each other flat.',
      hint: 'Click to fire a Stunner',
    },
  },
  {
    id: 'hp6', series: 'Harry Potter', title: 'The Half-Blood Prince', year: 2005, cover: 'book-hp6', scene: 'movie-hp6',
    blurb: 'Harry learns Voldemort’s secrets while battling the temptations of a mysterious potions book.',
    spell: {
      name: 'Sectumsempra', kind: 'For enemies', effect: 'slash', colors: ['#ff1f3d', '#b3001b', '#ff8095'],
      story: 'Scrawled in the margins of the Half-Blood Prince’s potions book, the curse slashes Draco Malfoy in a bathroom duel. Harry had no idea what it did.',
      hint: 'Drag to slash',
    },
  },
  {
    id: 'hp7', series: 'Harry Potter', title: 'The Deathly Hallows', year: 2007, cover: 'book-hp7', scene: 'movie-hp8',
    blurb: 'Harry embarks on a quest to destroy Voldemort’s Horcruxes and face his final destiny.',
    spell: {
      name: 'Expelliarmus', kind: 'Disarming Charm', effect: 'duel', colors: ['#ff3030', '#ffc2c2', '#2dff6a', '#b8ffcf'],
      story: 'In the Great Hall at dawn, Harry’s Disarming Charm meets Voldemort’s Killing Curse. The Elder Wand will not kill its true master, and the curse rebounds.',
      hint: 'Move to push the clash · click to disarm',
    },
  },
  {
    id: 'hp8', series: 'Harry Potter', title: 'The Cursed Child', year: 2016, cover: 'book-hp8', scene: 'book-hp8',
    blurb: 'Years later, Harry’s son Albus struggles with his legacy and meddles with time, altering the course of history.',
    spell: {
      name: 'Time-Turner', kind: 'Forbidden magic', effect: 'time', colors: ['#ffd27a', '#ffb800', '#fff1c7', '#c58b00'],
      story: 'Albus Potter and Scorpius Malfoy steal an illegal Time-Turner to save Cedric Diggory, and each trip back rewrites the world they return to.',
      hint: 'Turn back time · click to spin the hourglass',
    },
  },
  {
    id: 'fb1', series: 'Fantastic Beasts', title: 'Fantastic Beasts and Where to Find Them', year: 2016, cover: 'book-fb1', scene: 'movie-fb1',
    blurb: 'Newt Scamander, a magizoologist, arrives in 1920s New York with a suitcase full of magical creatures, which escape and wreak havoc in the city.',
    spell: {
      name: 'Obliviate', kind: 'Memory Charm', effect: 'rain', colors: ['#bfe9ff', '#7fd1ff', '#e9f8ff', '#9be7ff'],
      story: 'Newt’s Thunderbird carries Swooping Evil venom into a storm over New York, and the rain gently wipes the city’s memory of magic.',
      hint: 'The rain forgets · click to make it pour',
    },
  },
  {
    id: 'fb2', series: 'Fantastic Beasts', title: 'The Crimes of Grindelwald', year: 2018, cover: 'book-fb2', scene: 'movie-fb2',
    blurb: 'Gellert Grindelwald, a dark wizard, escapes custody and seeks to rally pure-blood wizards to rule over all non-magical beings, while Newt is drawn into the conflict.',
    spell: {
      name: 'Protego Diabolica', kind: 'Grindelwald’s blue fire', effect: 'fire', colors: ['#1f6bff', '#58a6ff', '#0a1a4f', '#b8dcff'],
      story: 'At the Lestrange mausoleum in Paris, Grindelwald raises a ring of black-blue fire. Those loyal to him pass through; everyone else burns.',
      hint: 'Fire follows your wand · click to raise the ring',
    },
  },
  {
    id: 'fb3', series: 'Fantastic Beasts', title: 'The Secrets of Dumbledore', year: 2022, cover: 'book-fb3', scene: 'movie-fb3',
    blurb: 'Albus Dumbledore enlists Newt and his allies on a dangerous mission to thwart Grindelwald’s plans for domination and expose his secrets.',
    spell: {
      name: 'The Blood Pact', kind: 'Dumbledore and Grindelwald', effect: 'duel', colors: ['#ff8a1f', '#ffd6a3', '#3fa9ff', '#c7e6ff'],
      story: 'In Bhutan, Dumbledore and Grindelwald raise their wands at each other at last. Their spells meet and lock, and the blood pact that bound them shatters.',
      hint: 'Move to push the clash · click to break the pact',
    },
  },
];
