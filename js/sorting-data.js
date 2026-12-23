// The Sorting Hat: everything the four ceremonies know.
// Lore (houses, wand woods and cores, Patronuses, familiars) and the quizzes
// that score against it. Every answer carries points; see js/sorting.js for
// how each ceremony turns its points into a result.

/* ------------------------------------------------------------------ houses */
export const HOUSES = {
  gryffindor: {
    name: 'Gryffindor', color: '#ae0001', color2: '#eeba30', accent: '#e8413c', crest: 'crest-gryffindor',
    founder: 'Godric Gryffindor', element: 'Fire', colours: 'Scarlet and gold', animal: 'Lion',
    ghost: 'Nearly Headless Nick', head: 'Minerva McGonagall', room: 'Gryffindor Tower, behind the portrait of the Fat Lady',
    traits: ['Courage', 'Daring', 'Nerve', 'Chivalry'],
    blurb: 'You move toward trouble when others step back. Gryffindors act on what is right before it is safe, and their loyalty shows up as action: the first hand raised, the first foot through the door.',
  },
  hufflepuff: {
    name: 'Hufflepuff', color: '#ecb939', color2: '#372e29', accent: '#f0c541', crest: 'crest-hufflepuff',
    founder: 'Helga Hufflepuff', element: 'Earth', colours: 'Yellow and black', animal: 'Badger',
    ghost: 'The Fat Friar', head: 'Pomona Sprout', room: 'Near the kitchens, behind a stack of barrels you tap in rhythm',
    traits: ['Loyalty', 'Patience', 'Hard work', 'Fair play'],
    blurb: 'You are the friend people call at two in the morning. Hufflepuffs value what is earned over what is handed out, and they stay when staying is hard. Underestimate one at your peril.',
  },
  ravenclaw: {
    name: 'Ravenclaw', color: '#222f5b', color2: '#946b2d', accent: '#5b86e5', crest: 'crest-ravenclaw',
    founder: 'Rowena Ravenclaw', element: 'Air', colours: 'Blue and bronze', animal: 'Eagle',
    ghost: 'The Grey Lady', head: 'Filius Flitwick', room: 'Ravenclaw Tower, through a door that answers only a riddle',
    traits: ['Wit', 'Learning', 'Wisdom', 'Creativity'],
    blurb: 'Your mind is the place you live. Ravenclaws collect ideas the way others collect friends, and they are happiest when a question has no easy answer. Odd is a compliment here.',
  },
  slytherin: {
    name: 'Slytherin', color: '#1a472a', color2: '#aaaaaa', accent: '#3fae6a', crest: 'crest-slytherin',
    founder: 'Salazar Slytherin', element: 'Water', colours: 'Green and silver', animal: 'Serpent',
    ghost: 'The Bloody Baron', head: 'Severus Snape', room: 'The dungeons, under the Black Lake',
    traits: ['Ambition', 'Cunning', 'Resourcefulness', 'Leadership'],
    blurb: 'You know what you want and you are willing to work out how to get it. Slytherins plan, adapt and protect their own fiercely; they are judged harshly and rarely mind.',
  },
};

/* --------------------------------------------------------------- wand lore */
// Wood traits score against: brave, loyal, clever, ambitious, gentle, protective, curious, fierce.
export const WOODS = [
  { id: 'holly', name: 'Holly', color: '#e8dcc0', traits: { protective: 3, fierce: 2, brave: 1 }, note: 'Protective, and best for someone with a quick temper they are learning to master. Holly does well on dangerous, worthwhile quests.' },
  { id: 'yew', name: 'Yew', color: '#8a3b2a', traits: { ambitious: 3, fierce: 2, protective: 1 }, note: 'Rare and formidable, said to hold the power of life and death, with a fearsome reputation in duelling and curses. Yew never chooses the mediocre or timid, and it picks fierce protectors as readily as fearsome enemies.' },
  { id: 'vine', name: 'Vine', color: '#6b4f2a', traits: { curious: 3, ambitious: 2, clever: 1 }, note: 'Drawn to people with hidden depths and a larger purpose than others guess. Vine reacts strongly the moment it senses a match.' },
  { id: 'willow', name: 'Willow', color: '#cdb98f', traits: { gentle: 3, clever: 2, curious: 1 }, note: 'A healer\'s wood. Willow favours people who hide an insecurity they needn\'t have, and those with the most to learn, and it is especially good at advanced non-verbal magic.' },
  { id: 'elm', name: 'Elm', color: '#7a4a30', traits: { ambitious: 3, clever: 2, brave: 1 }, note: 'Elegant and capable of highly refined magic. Elm wants an owner with presence, skill and dignity, and it makes the fewest accidents and foolish errors. The old belief that it works only for pure-bloods is, Ollivander says, unfounded.' },
  { id: 'ash', name: 'Ash', color: '#d8c9a6', traits: { loyal: 3, brave: 2, fierce: 1 }, note: 'Stubbornly faithful to its first owner. Ash suits people who are steadfast and hard to talk out of their convictions.' },
  { id: 'oak', name: 'English Oak', color: '#9a7046', traits: { loyal: 3, protective: 2, brave: 1 }, note: 'Strong, steady and intuitive. Oak stands by its owner in bad weather and good, and loves magic close to nature.' },
  { id: 'rowan', name: 'Rowan', color: '#b5654a', traits: { protective: 3, gentle: 2, clever: 1 }, note: 'Famous for shields and clear heads. Rowan rarely ends up with a dark witch or wizard; it chooses the good-hearted.' },
  { id: 'hawthorn', name: 'Hawthorn', color: '#a05c3b', traits: { curious: 3, fierce: 2, gentle: 1 }, note: 'Strange and contradictory, and drawn to owners who are complicated or going through turmoil. Hawthorn is as good at healing as at curses, and it is not easy to master.' },
  { id: 'walnut', name: 'Walnut', color: '#5a3a22', traits: { clever: 3, curious: 2, ambitious: 1 }, note: 'The wood of inventors and innovators. Walnut wants a brilliant owner and is unusually versatile: it will do almost anything that owner asks, which makes it a truly lethal weapon in the hands of a witch or wizard with no conscience.' },
  { id: 'blackthorn', name: 'Blackthorn', color: '#2e2420', traits: { brave: 3, fierce: 2, loyal: 1 }, note: 'A warrior\'s wood that bonds through hardship. Blackthorn is happiest when its owner has been through danger together with it.' },
  { id: 'larch', name: 'Larch', color: '#c49a6c', traits: { brave: 3, curious: 2, clever: 1 }, note: 'Strong and warm, and known for giving its owner courage and confidence. Larch finds people with hidden talents, who often do not know their own worth until the wand draws it out.' },
  { id: 'cedar', name: 'Cedar', color: '#b0703f', traits: { loyal: 3, clever: 2, protective: 1 }, note: 'Perceptive and strong of character. Never cross someone who carries cedar: they see through you.' },
  { id: 'cherry', name: 'Cherry', color: '#7d2e2e', traits: { fierce: 3, ambitious: 2, clever: 1 }, note: 'Rare and powerful. Cherry with a dragon core needs an owner with real self-control.' },
];

export const CORES = {
  unicorn: { name: 'Unicorn hair', note: 'The most consistent magic: faithful, the hardest core to turn to the Dark Arts, and strongly attached to its first owner. It is not the most powerful core, and if badly mishandled it can turn melancholy.' },
  dragon: { name: 'Dragon heartstring', note: 'Produces the most powerful wands and the most flamboyant spells. It learns quickly, and it is the most temperamental and accident-prone. It will change allegiance if it is won from its owner, and it is the easiest core to turn to the Dark Arts, though it never leans that way by itself.' },
  phoenix: { name: 'Phoenix feather', note: 'The rarest core and the choosiest. It has the widest range of magic but takes longer to show it, sometimes acts of its own accord, and is the hardest to tame. Harry\'s wand and Voldemort\'s hold feathers from the same phoenix, Fawkes.' },
};

// Flexibility, from the wand quiz's `flex` points (lowest to highest).
export const FLEX = ['unyielding', 'rigid', 'fairly rigid', 'solid', 'slightly yielding', 'pliant', 'supple'];

/* ---------------------------------------------------------------- patronus */
// Traits score against: protective, playful, clever, loyal, free, fierce, calm, gentle.
export const PATRONUSES = [
  { id: 'stag', name: 'Stag', emoji: '🦌', traits: { protective: 3, loyal: 2, fierce: 1 }, note: 'A guardian. Stags stand between their people and harm, and lead by example.' },
  { id: 'otter', name: 'Otter', emoji: '🦦', traits: { playful: 3, clever: 2, loyal: 1 }, note: 'Bright and quick, with a gift for joy. Otters learn by playing and are fiercely fond of their friends.' },
  { id: 'hare', name: 'Hare', emoji: '🐇', traits: { free: 3, calm: 2, gentle: 1 }, note: 'Dreamy and impossible to pin down. Hares trust their instincts over anyone\'s rules.' },
  { id: 'wolf', name: 'Wolf', emoji: '🐺', traits: { loyal: 3, fierce: 2, protective: 1 }, note: 'Devoted to a chosen pack. Wolves are strongest together and dangerous when their people are threatened.' },
  { id: 'horse', name: 'Horse', emoji: '🐎', traits: { free: 3, loyal: 2, fierce: 1 }, note: 'Spirited and loyal at once. Horses need room to run, and give their trust slowly but completely.' },
  { id: 'cat', name: 'Cat', emoji: '🐈', traits: { calm: 3, clever: 2, free: 1 }, note: 'Self-possessed and watchful. Cats decide for themselves who deserves their affection.' },
  { id: 'fox', name: 'Fox', emoji: '🦊', traits: { clever: 3, playful: 2, free: 1 }, note: 'Resourceful and sly in the best way. Foxes find the path no one else noticed.' },
  { id: 'owl', name: 'Owl', emoji: '🦉', traits: { clever: 3, calm: 2, loyal: 1 }, note: 'Wise, patient and observant. Owls see more in the dark than others do in daylight.' },
  { id: 'swan', name: 'Swan', emoji: '🦢', traits: { gentle: 3, loyal: 2, calm: 1 }, note: 'Graceful, devoted and quietly strong. Swans stand by what they love without a fuss.' },
  { id: 'dolphin', name: 'Dolphin', emoji: '🐬', traits: { playful: 3, gentle: 2, clever: 1 }, note: 'Warm and social. Dolphins lift the mood of everyone around them.' },
  { id: 'lion', name: 'Lion', emoji: '🦁', traits: { fierce: 3, protective: 2, loyal: 1 }, note: 'Bold and proud. Lions face danger head-on and expect others to follow.' },
  { id: 'bear', name: 'Bear', emoji: '🐻', traits: { protective: 3, calm: 2, gentle: 1 }, note: 'Gentle until it matters. Bears are slow to anger and impossible to move once they have chosen to stand.' },
  { id: 'eagle', name: 'Eagle', emoji: '🦅', traits: { free: 3, fierce: 2, clever: 1 }, note: 'Far-sighted and independent. Eagles see the whole picture and act decisively.' },
  { id: 'hedgehog', name: 'Hedgehog', emoji: '🦔', traits: { gentle: 3, protective: 2, calm: 1 }, note: 'Shy, kind and better defended than it looks. Hedgehogs open up to very few.' },
  { id: 'dog', name: 'Dog', emoji: '🐕', traits: { loyal: 3, playful: 2, protective: 1 }, note: 'Faithful to the end. Dogs give their hearts completely and ask little back.' },
  { id: 'butterfly', name: 'Butterfly', emoji: '🦋', traits: { gentle: 3, free: 2, playful: 1 }, note: 'A symbol of change. Butterflies have been through something and come out lighter.' },
  { id: 'tiger', name: 'Tiger', emoji: '🐅', traits: { fierce: 3, free: 2, calm: 1 }, note: 'Powerful and solitary. Tigers trust themselves above anyone else.' },
];

/* --------------------------------------------------------------- familiars */
export const FAMILIARS = {
  owl: { name: 'Owl', emoji: '🦉', note: 'Reliable and well-travelled. An owl carries your letters anywhere and always finds its way home.' },
  cat: { name: 'Cat', emoji: '🐈', note: 'Independent, clever and a good judge of character. A cat will tell you, firmly, who not to trust.' },
  toad: { name: 'Toad', emoji: '🐸', note: 'Patient and low-maintenance, if a little prone to wandering off. A toad asks for nothing and stays loyal anyway.' },
  rat: { name: 'Rat', emoji: '🐀', note: 'Resourceful and pocket-sized. A rat goes everywhere with you and is cleverer than people assume.' },
};

/* ----------------------------------------------------------------- quizzes */
// Each option's `score` adds points. Houses and familiars count directly.
// Wands: trait keys pick the wood; `core:<id>` the core; `len` and `flex` the
// length and flexibility. Patronus: trait keys, matched against PATRONUSES.
export const QUIZZES = {
  house: {
    title: 'Your House',
    lead: 'The Hat sees what you value, and what you would do about it.',
    pick: 8,
    questions: [
      {
        q: 'A door you have never noticed appears in a corridor. Behind it, something is breathing.',
        options: [
          { text: 'Open it. If something needs help, better me than no one.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'Sketch the runes on the frame and come back with a theory.', score: { ravenclaw: 3 } },
          { text: 'Fetch a friend first. Some things should not be faced alone.', score: { hufflepuff: 3 } },
          { text: 'Hide and watch. I want to know what it is before it knows me.', score: { ravenclaw: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'You find a purse of Galleons on the castle stairs, with no name inside.',
        options: [
          { text: 'Hand it to a teacher straight away.', score: { hufflepuff: 2 } },
          { text: 'Track the owner down myself; it is more interesting.', score: { gryffindor: 1, ravenclaw: 2 } },
          { text: 'Ask the whole Great Hall at dinner whose it is.', score: { gryffindor: 2, hufflepuff: 2 } },
          { text: 'Keep it safe, and watch who comes looking.', score: { ravenclaw: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'Pick a subject to study long after lessons end.',
        options: [
          { text: 'Duelling', score: { gryffindor: 3, slytherin: 1 } },
          { text: 'Ancient Runes', score: { ravenclaw: 3 } },
          { text: 'Herbology', score: { hufflepuff: 3 } },
          { text: 'Potions', score: { ravenclaw: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'Your team loses a match because a friend made a mistake.',
        options: [
          { text: 'Defend them, loudly, in front of everyone.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'Work out exactly what went wrong so it never happens again.', score: { ravenclaw: 2, slytherin: 1 } },
          { text: 'Sit with them, quietly, for as long as it takes.', score: { hufflepuff: 3 } },
          { text: 'Take charge of the team talk and plan how we win the next one.', score: { gryffindor: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'A rival is about to win something you badly wanted.',
        options: [
          { text: 'Put in more hours. Next time I will have earned it.', score: { hufflepuff: 3 } },
          { text: 'Study how they did it.', score: { ravenclaw: 2, slytherin: 2 } },
          { text: 'Challenge them to a rematch, out loud.', score: { gryffindor: 3 } },
          { text: 'Remember. My moment will come, and it will be bigger.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'Choose a place in the castle to sit and think.',
        options: [
          { text: 'The top of the Astronomy Tower, wind and all.', score: { gryffindor: 2, ravenclaw: 1 } },
          { text: 'A library window seat behind a stack of books.', score: { ravenclaw: 3 } },
          { text: 'The greenhouses, warm and smelling of earth.', score: { hufflepuff: 3 } },
          { text: 'The lake shore at night, where no one bothers me.', score: { ravenclaw: 1, slytherin: 2 } },
        ],
      },
      {
        q: 'What would you most like to leave behind?',
        options: [
          { text: 'A rescue people still tell stories about.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'An idea that changes how magic is taught.', score: { ravenclaw: 3 } },
          { text: 'Friends who say I never once let them down.', score: { hufflepuff: 3 } },
          { text: 'A name nobody can ignore.', score: { gryffindor: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'A teacher sets a task you think is pointless.',
        options: [
          { text: 'Say so, politely but plainly.', score: { gryffindor: 2, ravenclaw: 1 } },
          { text: 'Find a better way, and do it that way instead.', score: { ravenclaw: 3, slytherin: 1 } },
          { text: 'Do it properly anyway; someone thought it mattered.', score: { hufflepuff: 3 } },
          { text: 'Do it brilliantly, and make sure the right people notice.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'The night before an exam, a friend begs to copy your notes.',
        options: [
          { text: 'Refuse, and tell them plainly why. A friend should hear it.', score: { gryffindor: 2, hufflepuff: 1 } },
          { text: 'Write them a cleaner summary; explaining it helps me too.', score: { hufflepuff: 1, ravenclaw: 3 } },
          { text: 'Hand them over, and stay up helping them understand.', score: { hufflepuff: 3 } },
          { text: 'Take charge: drill them on the questions most likely to come up.', score: { ravenclaw: 1, slytherin: 2 } },
        ],
      },
      {
        q: 'A Hogsmeade weekend. Where do you go first?',
        options: [
          { text: 'The Shrieking Shack, to see if it really is haunted.', score: { gryffindor: 3, ravenclaw: 1 } },
          { text: 'The bookshop, before anyone else gets the new arrivals.', score: { ravenclaw: 3 } },
          { text: 'Honeydukes, for enough sweets to share with the whole dormitory.', score: { hufflepuff: 3 } },
          { text: 'The Three Broomsticks, where the useful gossip is.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'Which would you hate most to be called?',
        options: [
          { text: 'Cowardly.', score: { gryffindor: 3 } },
          { text: 'Ignorant.', score: { ravenclaw: 3 } },
          { text: 'Selfish.', score: { hufflepuff: 3 } },
          { text: 'Ordinary.', score: { ravenclaw: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'A first-year is lost and crying in a corridor.',
        options: [
          { text: 'Find whoever upset them and have a word.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'Show them the trick staircase so they never get lost again.', score: { hufflepuff: 1, ravenclaw: 2 } },
          { text: 'Walk them all the way back to their common room.', score: { hufflepuff: 3 } },
          { text: 'Teach them to walk like they own the place. Nobody bothers them then.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'You are made captain of your house Quidditch team.',
        options: [
          { text: 'Lead from the front in every match.', score: { gryffindor: 3, slytherin: 1 } },
          { text: 'Study every opponent until I know their moves better than they do.', score: { ravenclaw: 2, slytherin: 2 } },
          { text: 'Make sure everyone gets a fair go and the team stays close.', score: { hufflepuff: 3 } },
          { text: 'Pick whoever will win us the Cup, friend or not.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'Late at night you hear footsteps behind you in the dungeons.',
        options: [
          { text: 'Turn and face them, wand out.', score: { gryffindor: 3 } },
          { text: 'Keep walking and listen; the steps will tell me who it is.', score: { ravenclaw: 2, slytherin: 1 } },
          { text: 'Call out a friendly hello.', score: { gryffindor: 1, hufflepuff: 3 } },
          { text: 'Slip into a side passage and let them pass.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'Which reward would mean the most to you?',
        options: [
          { text: 'A medal for bravery.', score: { gryffindor: 3 } },
          { text: 'A book with my name on the spine.', score: { ravenclaw: 3, slytherin: 1 } },
          { text: 'A thank-you note from someone I helped.', score: { hufflepuff: 3 } },
          { text: 'A seat at the table where the decisions are made.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'Your friend is about to break a school rule for a good reason.',
        options: [
          { text: 'Go with them.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'Find a loophole so nobody has to break anything.', score: { ravenclaw: 2, slytherin: 2 } },
          { text: 'Cover for them if anyone asks.', score: { hufflepuff: 3 } },
          { text: 'Help, as long as nothing can be traced back to us.', score: { hufflepuff: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'Pick a magical creature to study for a whole term.',
        options: [
          { text: 'A hippogriff.', score: { gryffindor: 2, hufflepuff: 1 } },
          { text: 'A sphinx.', score: { ravenclaw: 3 } },
          { text: 'A bowtruckle.', score: { hufflepuff: 2 } },
          { text: 'A basilisk, from a very safe distance.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'Someone insults your family in front of everyone.',
        options: [
          { text: 'Answer them, there and then.', score: { gryffindor: 3 } },
          { text: 'Say something so clever it ends the conversation.', score: { ravenclaw: 3, slytherin: 1 } },
          { text: 'Walk away. My family knows who they are.', score: { hufflepuff: 3 } },
          { text: 'Stay perfectly calm. Losing my temper is what they want.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'You have a free afternoon and nothing to do.',
        options: [
          { text: 'Fly, as fast as the broom will go.', score: { gryffindor: 3 } },
          { text: 'Read ahead in a subject nobody set.', score: { ravenclaw: 3 } },
          { text: 'Help Hagrid with the pumpkin patch.', score: { hufflepuff: 3 } },
          { text: 'Practise until I am the best in the year at something.', score: { hufflepuff: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'The answers to tomorrow\'s test are being passed around.',
        options: [
          { text: 'Report it, even if people hate me for it.', score: { gryffindor: 2, hufflepuff: 2 } },
          { text: 'Ignore them. I would rather know I earned it.', score: { hufflepuff: 3 } },
          { text: 'Bet they are fakes. Nobody leaks the real answers that easily.', score: { ravenclaw: 2, slytherin: 1 } },
          { text: 'Tip off the teacher quietly so the test is changed in time.', score: { hufflepuff: 1, slytherin: 2 } },
        ],
      },
      {
        q: 'A dragon egg falls into your hands. Illegal, beautiful and warm.',
        options: [
          { text: 'Hatch it and deal with the consequences.', score: { gryffindor: 3 } },
          { text: 'Find out exactly what species it is before doing anything.', score: { ravenclaw: 3 } },
          { text: 'Get it somewhere it can be cared for properly.', score: { hufflepuff: 3 } },
          { text: 'Keep it secret. A dragon on my side changes everything.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'In a group project, you usually end up…',
        options: [
          { text: 'Presenting it, nerves and all.', score: { gryffindor: 3 } },
          { text: 'Doing the research nobody else wanted.', score: { hufflepuff: 2, ravenclaw: 2 } },
          { text: 'Keeping everyone together and on time.', score: { hufflepuff: 3, slytherin: 1 } },
          { text: 'In charge, whether I asked to be or not.', score: { gryffindor: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'Pick a motto.',
        options: [
          { text: 'Fortune favours the bold.', score: { gryffindor: 3 } },
          { text: 'Know more, fear less.', score: { gryffindor: 1, ravenclaw: 3 } },
          { text: 'Nobody gets left behind.', score: { gryffindor: 1, hufflepuff: 3 } },
          { text: 'Aim higher.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'You are offered a glimpse of your future, at a price nobody will name.',
        options: [
          { text: 'Take it. I will face whatever it costs.', score: { gryffindor: 3 } },
          { text: 'Ask how it works before anything else.', score: { ravenclaw: 3, slytherin: 1 } },
          { text: 'Refuse. Some things are not mine to know.', score: { hufflepuff: 2, ravenclaw: 1 } },
          { text: 'Bargain for a better price.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'In Defence Against the Dark Arts, the boggart wardrobe rattles. You are next in line.',
        options: [
          { text: 'Think up the funniest possible version of my fear.', score: { ravenclaw: 3 } },
          { text: 'Wait my turn and cheer on the person in front.', score: { hufflepuff: 3 } },
          { text: 'Ask to go next. I would rather face it than dread it.', score: { gryffindor: 3 } },
          { text: 'Watch everyone else so I know its tricks before my go.', score: { ravenclaw: 2, slytherin: 2 } },
        ],
      },
      {
        q: 'Which Patronus would you secretly like to cast?',
        options: [
          { text: 'An owl, watching everything from above.', score: { ravenclaw: 3 } },
          { text: 'A badger, steady and impossible to shift.', score: { hufflepuff: 3 } },
          { text: 'A lion, loud enough to fill the room.', score: { gryffindor: 3 } },
          { text: 'A fox, quick and hard to catch.', score: { ravenclaw: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'Your name comes out of a goblet for a dangerous tournament.',
        options: [
          { text: 'Train every morning, rain or shine, until I am ready.', score: { gryffindor: 1, hufflepuff: 3 } },
          { text: 'Work out which judges matter and what they like.', score: { slytherin: 3 } },
          { text: 'Grin. I have wanted something like this for years.', score: { gryffindor: 3 } },
          { text: 'Read every record of past tournaments in the library.', score: { ravenclaw: 3, slytherin: 1 } },
        ],
      },
      {
        q: 'The trolley witch stops at your compartment. You buy…',
        options: [
          { text: 'Chocolate Frogs. I read every card and learn who they were.', score: { ravenclaw: 2 } },
          { text: 'A box of Bertie Bott\'s. I will try the worst flavours.', score: { gryffindor: 2 } },
          { text: 'Just enough to swap for something better later.', score: { slytherin: 3 } },
          { text: 'Pumpkin Pasties for everyone in the carriage.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'Your first ride on the Hogwarts Express. Where do you sit?',
        options: [
          { text: 'With the loudest group, who look like trouble.', score: { gryffindor: 3 } },
          { text: 'Alone with a book, until someone interesting turns up.', score: { ravenclaw: 3 } },
          { text: 'Next to the nervous kid nobody has sat beside.', score: { gryffindor: 1, hufflepuff: 3 } },
          { text: 'Wherever the older students with prefect badges are.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'You are handed an Invisibility Cloak for one night only.',
        options: [
          { text: 'Listen in outside the staffroom.', score: { ravenclaw: 1, slytherin: 3 } },
          { text: 'Explore the Restricted Section, top to bottom.', score: { gryffindor: 1, ravenclaw: 3 } },
          { text: 'Sneak food from the kitchens to the whole dormitory.', score: { gryffindor: 1, hufflepuff: 3 } },
          { text: 'Go into the Forbidden Forest, just to see.', score: { gryffindor: 3 } },
        ],
      },
      {
        q: 'The Mirror of Erised would most likely show you…',
        options: [
          { text: 'Charging into danger and coming back out of it.', score: { gryffindor: 3 } },
          { text: 'Finally understanding something nobody else ever has.', score: { ravenclaw: 3 } },
          { text: 'Holding the House Cup above my head, everyone cheering.', score: { gryffindor: 1, slytherin: 3 } },
          { text: 'Surrounded by everyone I love, all safe and well.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'The Room of Requirement opens for you. It becomes…',
        options: [
          { text: 'A cosy kitchen with a big table and plenty of chairs.', score: { hufflepuff: 3 } },
          { text: 'A workshop full of half-finished inventions.', score: { ravenclaw: 3 } },
          { text: 'A private study with a desk and a very good lock.', score: { ravenclaw: 1, slytherin: 2 } },
          { text: 'A practice hall full of targets and dummies.', score: { gryffindor: 3, slytherin: 1 } },
        ],
      },
      {
        q: 'You wander off the path in the Forbidden Forest and lose your way.',
        options: [
          { text: 'Climb a tree and spot the castle lights.', score: { gryffindor: 1, ravenclaw: 1, slytherin: 2 } },
          { text: 'Follow the moss and stars back. I know how.', score: { ravenclaw: 3 } },
          { text: 'Keep going. I might as well see what is out here.', score: { gryffindor: 3, ravenclaw: 1 } },
          { text: 'Stay put and send up red sparks so someone finds me.', score: { hufflepuff: 2, slytherin: 1 } },
        ],
      },
      {
        q: 'Pick a career at the Ministry of Magic.',
        options: [
          { text: 'Creature welfare, making sure nothing is mistreated.', score: { hufflepuff: 3 } },
          { text: 'Unspeakable, in the Department of Mysteries.', score: { ravenclaw: 3 } },
          { text: 'Auror, out where the danger is.', score: { gryffindor: 3 } },
          { text: 'Head of a department, then higher.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'Which letter would you most like an owl to bring you?',
        options: [
          { text: 'An offer of a job most people would never be given.', score: { slytherin: 3 } },
          { text: 'A dare from someone who does not think I will do it.', score: { gryffindor: 3 } },
          { text: 'An invitation to join a famous research society.', score: { ravenclaw: 3 } },
          { text: 'A note from an old friend saying they miss me.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'Your cauldron starts to smoke purple halfway through Potions.',
        options: [
          { text: 'Add the next ingredient anyway and see what happens.', score: { gryffindor: 2, ravenclaw: 1 } },
          { text: 'Work back through the method to find my mistake.', score: { hufflepuff: 1, ravenclaw: 3 } },
          { text: 'Quietly swap to a cleaner method before anyone notices.', score: { slytherin: 3 } },
          { text: 'Ask the student next to me if theirs did the same.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'You are given one bottle of Felix Felicis. When do you drink it?',
        options: [
          { text: 'The day I try something nobody thinks can be done.', score: { gryffindor: 3 } },
          { text: 'Never. I would give it to a friend who needs it more.', score: { hufflepuff: 3 } },
          { text: 'When I have one chance at something that matters to my future.', score: { slytherin: 3 } },
          { text: 'I would rather analyse it and learn how to brew it.', score: { ravenclaw: 3 } },
        ],
      },
      {
        q: 'You can go back one hour with a Time-Turner, once.',
        options: [
          { text: 'Use it to be in two places when it counts.', score: { gryffindor: 1, ravenclaw: 1, slytherin: 2 } },
          { text: 'Undo something unkind I said to someone.', score: { hufflepuff: 3 } },
          { text: 'Sit an extra lesson I could not fit in.', score: { ravenclaw: 3 } },
          { text: 'Get back in time to stop someone getting hurt.', score: { gryffindor: 3, hufflepuff: 1 } },
        ],
      },
      {
        q: 'A prefect badge arrives with your letter. Your first thought?',
        options: [
          { text: 'The patrol routes will let me see parts of the castle at night.', score: { gryffindor: 2, ravenclaw: 2 } },
          { text: 'Shame. I will have to stop breaking rules myself.', score: { gryffindor: 3 } },
          { text: 'Now I can actually change how things are run.', score: { slytherin: 3 } },
          { text: 'Good. I can keep an eye on the younger ones.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'You inherit a shop in Diagon Alley. Which would you keep?',
        options: [
          { text: 'Quality Quidditch Supplies.', score: { gryffindor: 2 } },
          { text: 'The Leaky Cauldron, so everyone has somewhere warm.', score: { hufflepuff: 3 } },
          { text: 'Whichever turns the best profit. Then I buy the next one.', score: { slytherin: 3 } },
          { text: 'Flourish and Blotts.', score: { ravenclaw: 3 } },
        ],
      },
      {
        q: 'Summer holidays stretch ahead. What do you do with them?',
        options: [
          { text: 'Shadow someone at the Ministry. It is never too early to start.', score: { slytherin: 3 } },
          { text: 'Visit friends, one house at a time.', score: { hufflepuff: 2 } },
          { text: 'Read every book on next year\'s list, and some that are not.', score: { ravenclaw: 3 } },
          { text: 'Go somewhere I have never been, with no plan at all.', score: { gryffindor: 3 } },
        ],
      },
      {
        q: 'Pick a pet to bring to Hogwarts.',
        options: [
          { text: 'An owl with a temper, who will fly through anything.', score: { gryffindor: 2, ravenclaw: 1 } },
          { text: 'A cat that sits on my homework while I write it.', score: { ravenclaw: 2 } },
          { text: 'A toad, because someone has to love them.', score: { hufflepuff: 3 } },
          { text: 'A snake. People leave you alone with a snake.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'Pick a Quidditch position.',
        options: [
          { text: 'Keeper. I hold the line, every single match.', score: { gryffindor: 1, hufflepuff: 3 } },
          { text: 'Chaser. It is all about plays and angles.', score: { ravenclaw: 2, slytherin: 1 } },
          { text: 'Beater. Someone has to go after the Bludgers.', score: { gryffindor: 3 } },
          { text: 'Seeker. One moment, one catch, all the glory.', score: { gryffindor: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'Which weather suits you best?',
        options: [
          { text: 'Thick fog, when no one can quite see you.', score: { slytherin: 3 } },
          { text: 'Soft rain against a window while I read.', score: { ravenclaw: 3 } },
          { text: 'A clear spring morning, with everyone outside.', score: { hufflepuff: 3 } },
          { text: 'A thunderstorm. I want to be out in it.', score: { gryffindor: 3 } },
        ],
      },
      {
        q: 'It is your best friend\'s birthday and you have no money.',
        options: [
          { text: 'Bake something myself and spend all day on it.', score: { hufflepuff: 3 } },
          { text: 'Write them a puzzle that leads to a hidden note.', score: { ravenclaw: 3 } },
          { text: 'Plan a surprise so big they will never forget it.', score: { gryffindor: 2, slytherin: 1 } },
          { text: 'Trade a favour to get them exactly what they wanted.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'Your friends would probably describe you as…',
        options: [
          { text: 'The one who knows a strange fact about everything.', score: { ravenclaw: 3 } },
          { text: 'The one who does the dares.', score: { gryffindor: 3 } },
          { text: 'The one who always has a plan.', score: { ravenclaw: 1, slytherin: 3 } },
          { text: 'The one who never forgets a birthday.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'Halfway through an argument, you realise you are wrong.',
        options: [
          { text: 'Own it out loud, even though it stings.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'Concede gracefully. Knowing when to fold is a strength.', score: { slytherin: 3 } },
          { text: 'Admit it, then help them make their point even better.', score: { hufflepuff: 3 } },
          { text: 'Say so, and ask what made them see it first.', score: { hufflepuff: 1, ravenclaw: 3 } },
        ],
      },
      {
        q: 'Which spell would you want to master first?',
        options: [
          { text: 'Protego.', score: { gryffindor: 1, hufflepuff: 2 } },
          { text: 'A Disillusionment Charm.', score: { slytherin: 3 } },
          { text: 'Homenum Revelio.', score: { ravenclaw: 2 } },
          { text: 'Expelliarmus.', score: { gryffindor: 3 } },
        ],
      },
      {
        q: 'The train lurches to a halt, the windows frost over and the lights go out.',
        options: [
          { text: 'Get between the younger students and the door.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'Hand round chocolate and keep everyone calm.', score: { hufflepuff: 3 } },
          { text: 'Think. What creature does this, and what stops it?', score: { ravenclaw: 3 } },
          { text: 'Get myself and my friends into the safest corner first.', score: { hufflepuff: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'You find a secret passage that seems to lead out of the castle.',
        options: [
          { text: 'Tell my friends so we can all use it together.', score: { hufflepuff: 3 } },
          { text: 'Go through it tonight.', score: { gryffindor: 3 } },
          { text: 'Map it, time it and work out who built it.', score: { ravenclaw: 3 } },
          { text: 'Keep it quiet. A way out nobody else knows could save us one day.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'A house ghost offers to tell you one secret about the castle.',
        options: [
          { text: 'Ask about the oldest unsolved mystery in the school.', score: { ravenclaw: 3 } },
          { text: 'Ask which hidden rooms only the most able students ever find.', score: { ravenclaw: 1, slytherin: 2 } },
          { text: 'Ask where the most dangerous room is.', score: { gryffindor: 3 } },
          { text: 'Ask who it was when it was alive, and listen.', score: { hufflepuff: 3, ravenclaw: 1 } },
        ],
      },
      {
        q: 'Peeves is dropping ink bombs on a younger student.',
        options: [
          { text: 'Fetch the Bloody Baron. Peeves listens to him.', score: { slytherin: 3 } },
          { text: 'Help the student clean their books and walk with them.', score: { hufflepuff: 3 } },
          { text: 'Distract him with a riddle he cannot resist.', score: { ravenclaw: 3 } },
          { text: 'Shout at him until he goes.', score: { gryffindor: 3 } },
        ],
      },
      {
        q: 'You have detention polishing trophies with Filch.',
        options: [
          { text: 'Do every one properly. A job is a job.', score: { hufflepuff: 3 } },
          { text: 'Read the names and look up the stories behind them.', score: { ravenclaw: 3 } },
          { text: 'Talk Filch into letting me off early. It is worth a try.', score: { gryffindor: 1, slytherin: 2 } },
          { text: 'Make a game of it and finish in record time.', score: { gryffindor: 2, slytherin: 1 } },
        ],
      },
      {
        q: 'Your exam results arrive. You got an Acceptable instead of the Outstanding you wanted.',
        options: [
          { text: 'Find out what grade I actually need for my plans.', score: { slytherin: 3 } },
          { text: 'Ask for the paper back and find exactly where I lost marks.', score: { hufflepuff: 1, ravenclaw: 3 } },
          { text: 'Shrug. I did my best, and I will do it again.', score: { hufflepuff: 3 } },
          { text: 'Sign up for the harder class next year anyway.', score: { gryffindor: 3, slytherin: 1 } },
        ],
      },
      {
        q: 'At Duelling Club, you are paired against the best duellist in the school.',
        options: [
          { text: 'Watch their footwork and use it against them.', score: { ravenclaw: 2, slytherin: 2 } },
          { text: 'Let them underestimate me, then strike once.', score: { slytherin: 3 } },
          { text: 'Bow and give it everything I have.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'Lose with good grace and ask them to teach me.', score: { hufflepuff: 3, ravenclaw: 1 } },
        ],
      },
      {
        q: 'You stumble on the school kitchens and the house-elves crowd round.',
        options: [
          { text: 'Ask how their magic works without wands.', score: { ravenclaw: 3 } },
          { text: 'Ask the head elf how they run a kitchen that feeds the whole castle.', score: { ravenclaw: 1, slytherin: 2 } },
          { text: 'Ask if anyone has ever stood up for them.', score: { gryffindor: 2, hufflepuff: 1 } },
          { text: 'Thank them, and offer to help wash up.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'Pick something to keep in your Gringotts vault.',
        options: [
          { text: 'Letters from everyone who matters to me.', score: { hufflepuff: 3 } },
          { text: 'A rare first edition, safe from damp and thieves.', score: { ravenclaw: 3 } },
          { text: 'A sword I have not earned the right to use yet.', score: { gryffindor: 3 } },
          { text: 'Enough gold to never have to ask anyone for anything.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'A Portkey can take you anywhere in the world. Where?',
        options: [
          { text: 'Wherever the most powerful witches and wizards meet.', score: { slytherin: 3 } },
          { text: 'A dragon reserve in Romania.', score: { gryffindor: 3 } },
          { text: 'The greatest wizarding library in existence.', score: { ravenclaw: 3 } },
          { text: 'Home, if someone there needed me.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'Your Divination teacher announces you will meet a terrible fate.',
        options: [
          { text: 'Shrug. My future is something I plan, not something I am told.', score: { slytherin: 3 } },
          { text: 'Comfort the classmate who looks more frightened than me.', score: { hufflepuff: 3 } },
          { text: 'Laugh. I will meet it head on if it comes.', score: { gryffindor: 3 } },
          { text: 'Ask how exactly the prediction was made.', score: { ravenclaw: 3 } },
        ],
      },
      {
        q: 'A new transfer student is being ignored by everyone.',
        options: [
          { text: 'Ask about their old school. It must be fascinating.', score: { hufflepuff: 1, ravenclaw: 3 } },
          { text: 'Stand up for them the first time someone sneers.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'Find out what they are good at and get them on my team.', score: { hufflepuff: 1, slytherin: 3 } },
          { text: 'Invite them to sit with my friends at dinner.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'Which day of the school year do you look forward to most?',
        options: [
          { text: 'The first Quidditch match of the year, whatever the weather.', score: { gryffindor: 2 } },
          { text: 'The Halloween feast, with the whole school in one hall.', score: { hufflepuff: 2 } },
          { text: 'The first day of term, with new subjects to start.', score: { ravenclaw: 2 } },
          { text: 'The leaving feast, when the House Cup is decided.', score: { slytherin: 2 } },
        ],
      },
      {
        q: 'Your famous new teacher clearly has no idea what they are doing.',
        options: [
          { text: 'Watch how they got so famous. That is a lesson in itself.', score: { ravenclaw: 1, slytherin: 2 } },
          { text: 'Ask a question in class that exposes it.', score: { gryffindor: 2, ravenclaw: 1 } },
          { text: 'Teach myself from proper books instead.', score: { ravenclaw: 3 } },
          { text: 'Help my classmates keep up so nobody fails.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'Your broom snaps the morning of a big match.',
        options: [
          { text: 'Lend my spare broom to a teammate and cheer instead.', score: { hufflepuff: 3 } },
          { text: 'Talk the best flyer in the house into lending me theirs.', score: { slytherin: 3 } },
          { text: 'Fly a battered school broom and win anyway.', score: { gryffindor: 3 } },
          { text: 'Mend it myself with a charm I have been studying.', score: { ravenclaw: 3, slytherin: 1 } },
        ],
      },
      {
        q: 'When you walk into a crowded party, you…',
        options: [
          { text: 'Find out who the host is and how they know everyone.', score: { slytherin: 3 } },
          { text: 'Help in the kitchen until I settle in.', score: { hufflepuff: 3 } },
          { text: 'Look for the corner where the interesting talk is.', score: { ravenclaw: 3 } },
          { text: 'Head straight for the person I do not know yet.', score: { gryffindor: 2, hufflepuff: 1 } },
        ],
      },
      {
        q: 'The best way to learn a new spell is…',
        options: [
          { text: 'Practising it a hundred times until it is second nature.', score: { hufflepuff: 3 } },
          { text: 'Understanding the theory before raising my wand.', score: { ravenclaw: 3 } },
          { text: 'Trying it straight away and seeing what happens.', score: { gryffindor: 3 } },
          { text: 'Learning from whoever does it best.', score: { ravenclaw: 1, slytherin: 2 } },
        ],
      },
      {
        q: 'Open your school trunk. What is on top?',
        options: [
          { text: 'Whatever I threw in last. I packed in five minutes.', score: { gryffindor: 2 } },
          { text: 'Notebooks crammed with drawings and ideas.', score: { ravenclaw: 3 } },
          { text: 'Snacks and a spare jumper, in case someone needs one.', score: { hufflepuff: 3 } },
          { text: 'My best robes, pressed and ready. First impressions count.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'The Daily Prophet prints a lie about you on the front page.',
        options: [
          { text: 'Let my friends know the truth. They are who matter.', score: { hufflepuff: 3 } },
          { text: 'Find out who fed them the story, and why.', score: { ravenclaw: 1, slytherin: 3 } },
          { text: 'Storm into the office and demand a correction.', score: { gryffindor: 3 } },
          { text: 'Write a letter that takes the story apart, fact by fact.', score: { ravenclaw: 3 } },
        ],
      },
      {
        q: 'The Yule Ball is announced. You…',
        options: [
          { text: 'Go with a friend, so neither of us is left out.', score: { hufflepuff: 3 } },
          { text: 'Plan the perfect entrance.', score: { slytherin: 3 } },
          { text: 'Spend more time on the enchanted decorations than on finding a date.', score: { ravenclaw: 3 } },
          { text: 'Ask the person I like, in front of everyone.', score: { gryffindor: 3 } },
        ],
      },
      {
        q: 'Hagrid asks you to look after a creature for the weekend. It bites.',
        options: [
          { text: 'Say yes and wear thick gloves.', score: { gryffindor: 2, slytherin: 1 } },
          { text: 'Say yes. Someone has to, and Hagrid needs me.', score: { hufflepuff: 3 } },
          { text: 'Say yes, as long as I can read up on it first.', score: { ravenclaw: 3 } },
          { text: 'Say yes, then set up the room so it can never get near me.', score: { slytherin: 2 } },
        ],
      },
      {
        q: 'A Howler from home bursts open at breakfast in front of everyone.',
        options: [
          { text: 'Act like I meant it to happen. Nobody laughs then.', score: { slytherin: 3 } },
          { text: 'Stand up and take it, head high.', score: { gryffindor: 3 } },
          { text: 'Apologise to the people around me for the noise.', score: { hufflepuff: 3 } },
          { text: 'Count how many seconds until it burns out.', score: { ravenclaw: 2 } },
        ],
      },
      {
        q: 'In a joke shop with five Galleons to spend. What do you buy?',
        options: [
          { text: 'A box of enchanted fireworks.', score: { gryffindor: 3 } },
          { text: 'A Daydream Charm, to see how they did it.', score: { ravenclaw: 3 } },
          { text: 'Extendable Ears.', score: { slytherin: 3 } },
          { text: 'A Pygmy Puff.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'A friend tells you a secret that could get them hurt.',
        options: [
          { text: 'Keep it, and stay close in case they need me.', score: { hufflepuff: 3 } },
          { text: 'Look into it quietly, so I know how serious it is.', score: { ravenclaw: 2, slytherin: 1 } },
          { text: 'Make a plan to get them out of it without anyone finding out.', score: { hufflepuff: 1, slytherin: 3 } },
          { text: 'Talk to someone who can help, even if they hate me for it.', score: { gryffindor: 3, hufflepuff: 1 } },
        ],
      },
      {
        q: 'You are designing your own house. Which room gets the most care?',
        options: [
          { text: 'The kitchen, where everyone ends up.', score: { hufflepuff: 3 } },
          { text: 'The library, with a ladder on rails.', score: { ravenclaw: 3 } },
          { text: 'A training room in the attic.', score: { gryffindor: 2, slytherin: 1 } },
          { text: 'A grand study to receive guests.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'A teacher blames you for something you did not do.',
        options: [
          { text: 'See them after class and talk them round, calmly and in private.', score: { slytherin: 2 } },
          { text: 'Say clearly that it was not me.', score: { gryffindor: 3 } },
          { text: 'Take it calmly. The truth will come out.', score: { hufflepuff: 3 } },
          { text: 'Lay out the facts that prove it could not have been me.', score: { ravenclaw: 3 } },
        ],
      },
      {
        q: 'You are the only person who saw who broke the Sorting Hat\'s stool.',
        options: [
          { text: 'Wait and see if it matters before saying anything.', score: { slytherin: 2 } },
          { text: 'Find the charm to mend it perfectly. Problem solved.', score: { ravenclaw: 2, slytherin: 1 } },
          { text: 'Tell a teacher, though the culprit is a friend.', score: { gryffindor: 2, hufflepuff: 1 } },
          { text: 'Go to my friend first and help them own up.', score: { gryffindor: 1, hufflepuff: 3 } },
        ],
      },
      {
        q: 'Before making a big decision, you…',
        options: [
          { text: 'Make a list of every pro and con.', score: { ravenclaw: 3 } },
          { text: 'Ask the people it will affect.', score: { hufflepuff: 3 } },
          { text: 'Think several moves ahead.', score: { ravenclaw: 1, slytherin: 3 } },
          { text: 'Trust my gut and go.', score: { gryffindor: 3 } },
        ],
      },
      {
        q: 'Pick a breakfast in the Great Hall.',
        options: [
          { text: 'A full fry-up, the bigger the better.', score: { gryffindor: 2 } },
          { text: 'Porridge, every day, without fail.', score: { hufflepuff: 3 } },
          { text: 'Toast and marmalade, with a book open beside it.', score: { ravenclaw: 3 } },
          { text: 'Something light. I have places to be.', score: { slytherin: 2 } },
        ],
      },
      {
        q: 'You get hold of a map that shows everyone in the castle.',
        options: [
          { text: 'Learn everyone\'s habits. Who goes where, and when.', score: { ravenclaw: 1, slytherin: 3 } },
          { text: 'Use it to sneak into places nobody is allowed.', score: { gryffindor: 3 } },
          { text: 'Work out the enchantment that makes it work.', score: { ravenclaw: 3 } },
          { text: 'Keep an eye on my friends and make sure they are safe.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'Your house is last in the points table by a mile.',
        options: [
          { text: 'Win the next Quidditch match by any fair means.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'Find which teachers give points most generously.', score: { slytherin: 3 } },
          { text: 'Answer every question in class until we catch up.', score: { ravenclaw: 3 } },
          { text: 'Get the whole house helping each other with homework.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'An owl drops a package with no note. It is ticking.',
        options: [
          { text: 'Listen carefully and count the rhythm first.', score: { ravenclaw: 3 } },
          { text: 'Carry it outside myself, away from everyone else.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'Levitate it out of the window and test it from a safe distance.', score: { ravenclaw: 1, slytherin: 2 } },
          { text: 'Get everyone out first, then fetch a teacher.', score: { hufflepuff: 2, slytherin: 1 } },
        ],
      },
      {
        q: 'In Knockturn Alley, an old witch asks you to carry her shopping.',
        options: [
          { text: 'Carry it. She looks tired.', score: { hufflepuff: 3 } },
          { text: 'Carry it, and keep my wand handy.', score: { gryffindor: 2, slytherin: 1 } },
          { text: 'Carry it, and ask about the odd things in her bag.', score: { ravenclaw: 3 } },
          { text: 'Carry it, and ask her which shops are safe to deal with.', score: { ravenclaw: 1, slytherin: 2 } },
        ],
      },
      {
        q: 'Pick a rare magical talent to be born with.',
        options: [
          { text: 'Healing hands that soothe any creature.', score: { hufflepuff: 3 } },
          { text: 'Being an Animagus.', score: { gryffindor: 2, ravenclaw: 1 } },
          { text: 'Being a Seer, with true visions of what is coming.', score: { ravenclaw: 2 } },
          { text: 'Parseltongue.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'Your very last day at Hogwarts. What do you do?',
        options: [
          { text: 'Return every library book, and borrow one last one.', score: { hufflepuff: 1, ravenclaw: 3 } },
          { text: 'Map out the next five years. The real work starts tomorrow.', score: { slytherin: 3 } },
          { text: 'One final night flight over the grounds.', score: { gryffindor: 3 } },
          { text: 'Say goodbye to every teacher and house-elf in person.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'A classmate hands in your idea as their own and gets top marks.',
        options: [
          { text: 'Have a quiet word with them first. Maybe it was a mistake.', score: { hufflepuff: 3 } },
          { text: 'Show my earlier notes to the teacher.', score: { hufflepuff: 1, ravenclaw: 2 } },
          { text: 'Let it go, and make sure my next idea is far bigger.', score: { ravenclaw: 1, slytherin: 3 } },
          { text: 'Say so, right there in the classroom.', score: { gryffindor: 3 } },
        ],
      },
      {
        q: 'A rainy Saturday in the common room. You…',
        options: [
          { text: 'Start a game of Exploding Snap.', score: { gryffindor: 2 } },
          { text: 'Teach the first-years how to play wizard chess.', score: { hufflepuff: 3, ravenclaw: 1 } },
          { text: 'Finally finish that essay I keep rewriting.', score: { hufflepuff: 1, ravenclaw: 2 } },
          { text: 'Organise next week so I am ahead of everyone.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'You are asked to give a speech at the leaving feast.',
        options: [
          { text: 'Use it to tell the room where I am going next.', score: { slytherin: 3 } },
          { text: 'Get up and speak from the heart, no notes.', score: { gryffindor: 3 } },
          { text: 'Thank everyone by name, even the portraits.', score: { hufflepuff: 3 } },
          { text: 'Write something clever enough to be quoted for years.', score: { ravenclaw: 3, slytherin: 1 } },
        ],
      },
      {
        q: 'A Niffler snatches your ring and dives under a bench.',
        options: [
          { text: 'Coax it out gently. It cannot help being a Niffler.', score: { hufflepuff: 3 } },
          { text: 'Wonder how far down its pouch really goes.', score: { ravenclaw: 3 } },
          { text: 'Dive after it.', score: { gryffindor: 3 } },
          { text: 'Wait. It will come back for the shiny button I put down.', score: { ravenclaw: 1, slytherin: 3 } },
        ],
      },
      {
        q: 'Rules are…',
        options: [
          { text: 'Interesting, once you know why they were made.', score: { ravenclaw: 3 } },
          { text: 'Useful to know well, especially the gaps.', score: { slytherin: 3 } },
          { text: 'Something to break when they are wrong.', score: { gryffindor: 3 } },
          { text: 'Mostly fair, and worth keeping.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'Which book would you pick for a long journey?',
        options: [
          { text: 'An adventure with a dragon on the cover.', score: { gryffindor: 3 } },
          { text: 'A biography of a great Minister for Magic.', score: { slytherin: 3 } },
          { text: 'A thick history of ancient magic.', score: { ravenclaw: 3 } },
          { text: 'A story about friends who stick together.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'Over the summer, a Muggle neighbour nearly sees your wand.',
        options: [
          { text: 'Ask kindly about their roses. They love to talk about them.', score: { hufflepuff: 2, slytherin: 1 } },
          { text: 'Make up a story so good they believe every word.', score: { slytherin: 3 } },
          { text: 'Work out exactly what the Statute of Secrecy says to do next.', score: { hufflepuff: 1, ravenclaw: 2 } },
          { text: 'Laugh it off and wave it around like a toy.', score: { gryffindor: 3 } },
        ],
      },
      {
        q: 'Your best friend joins a club run by your biggest rival.',
        options: [
          { text: 'Ask them what they see in it. I might be wrong.', score: { hufflepuff: 1, ravenclaw: 2 } },
          { text: 'Tell my rival to their face that I am watching.', score: { gryffindor: 2, slytherin: 1 } },
          { text: 'Be happy for them. A friend is a friend.', score: { hufflepuff: 3 } },
          { text: 'Join too, and keep an eye on things.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'The Sorting Hat hesitates over you. What do you whisper?',
        options: [
          { text: 'Put me where I can learn the most.', score: { ravenclaw: 3 } },
          { text: 'Put me where I will go furthest.', score: { slytherin: 3 } },
          { text: 'Put me where I will be needed.', score: { hufflepuff: 3 } },
          { text: 'Put me where I will be tested.', score: { gryffindor: 3 } },
        ],
      },
      {
        q: 'Pick a sound to fall asleep to.',
        options: [
          { text: 'A roaring fire in the common room grate.', score: { gryffindor: 2, hufflepuff: 1 } },
          { text: 'The turning of pages.', score: { ravenclaw: 3 } },
          { text: 'Friends chatting in the next bed.', score: { hufflepuff: 3 } },
          { text: 'The lake against the window, deep and quiet.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'Swimming in the Black Lake, a grindylow grabs your ankle.',
        options: [
          { text: 'Go still, then slip free the second it relaxes.', score: { hufflepuff: 1, slytherin: 2 } },
          { text: 'Kick hard and swim for it.', score: { gryffindor: 2 } },
          { text: 'Remember their fingers are brittle and break its grip.', score: { ravenclaw: 3 } },
          { text: 'Shout for the others to stay out of the water.', score: { gryffindor: 1, hufflepuff: 3 } },
        ],
      },
      {
        q: 'A plan you worked on for weeks falls apart. What next?',
        options: [
          { text: 'Thank everyone who helped and pick myself up slowly.', score: { hufflepuff: 3 } },
          { text: 'Already have a backup. I always do.', score: { slytherin: 3 } },
          { text: 'Try again, straight away, twice as hard.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'Work out why it failed before trying anything.', score: { ravenclaw: 3 } },
        ],
      },
      {
        q: 'A moving staircase swings you off to a floor you have never seen.',
        options: [
          { text: 'Note the time and the route. Staircases have patterns.', score: { ravenclaw: 3 } },
          { text: 'Find a portrait to ask the way, and make friends with it.', score: { hufflepuff: 3 } },
          { text: 'Learn the shortcut. It could save me time later.', score: { ravenclaw: 1, slytherin: 2 } },
          { text: 'Explore. This is the best thing that has happened all week.', score: { gryffindor: 3 } },
        ],
      },
      {
        q: 'You suddenly come into a hundred Galleons. You…',
        options: [
          { text: 'Buy the fastest broom in the shop.', score: { gryffindor: 3 } },
          { text: 'Share it out with friends who are short of money.', score: { hufflepuff: 3 } },
          { text: 'Spend it on lessons and books.', score: { ravenclaw: 3 } },
          { text: 'Invest it. A hundred today is a thousand tomorrow.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'A friend asks for honest feedback on some truly awful poetry.',
        options: [
          { text: 'Help them rework it until it is good enough to win something.', score: { hufflepuff: 1, slytherin: 2 } },
          { text: 'Tell them gently, and help them make it better.', score: { hufflepuff: 3 } },
          { text: 'Tell them straight. They asked.', score: { gryffindor: 3 } },
          { text: 'Point out the one line that works and build from there.', score: { hufflepuff: 1, ravenclaw: 2 } },
        ],
      },
      {
        q: 'You are offered the chance to sit at the High Table for one feast.',
        options: [
          { text: 'Sit next to the teacher who knows the most.', score: { ravenclaw: 3 } },
          { text: 'Make sure I am seated beside the most important guest.', score: { slytherin: 3 } },
          { text: 'Take it and ask the headmaster a bold question.', score: { gryffindor: 3 } },
          { text: 'Ask if my friends can come too.', score: { hufflepuff: 3 } },
        ],
      },
      {
        q: 'Pick a Hogwarts subject you would love to teach one day.',
        options: [
          { text: 'Care of Magical Creatures.', score: { gryffindor: 1, hufflepuff: 3 } },
          { text: 'Arithmancy.', score: { ravenclaw: 3 } },
          { text: 'Potions. Precise, powerful and badly underestimated.', score: { ravenclaw: 1, slytherin: 3 } },
          { text: 'Defence Against the Dark Arts, and break the curse on the job.', score: { gryffindor: 3 } },
        ],
      },
    ],
  },

  wand: {
    title: 'Your Wand',
    lead: 'The wand chooses the wizard. Tell it who you are.',
    pick: 8,
    groups: { core: 1, flex: 1, len: 1 },
    questions: [
      {
        q: 'What do you trust most?',
        options: [
          { text: 'My instincts, when there is no time to think.', score: { brave: 2, fierce: 1 } },
          { text: 'Evidence.', score: { clever: 3, curious: 1 } },
          { text: 'The people I love.', score: { loyal: 3, gentle: 1, protective: 1 } },
          { text: 'Myself, alone.', score: { brave: 1, ambitious: 2 } },
        ],
      },
      {
        g: 'flex',
        q: 'Halfway through, your plan falls apart.',
        options: [
          { text: 'Improvise something wild.', score: { brave: 2, curious: 2, flex: 2 } },
          { text: 'Go back to first principles.', score: { clever: 3 } },
          { text: 'Hold the line; the plan was right.', score: { brave: 1, loyal: 2, flex: -2 } },
          { text: 'Push through, harder.', score: { brave: 1, ambitious: 2, fierce: 2, flex: -1 } },
        ],
      },
      {
        q: 'Which spell would you master first?',
        options: [
          { text: 'A shield that holds against anything.', score: { protective: 3 } },
          { text: 'A charm that mends what is broken.', score: { clever: 1, gentle: 3, protective: 1 } },
          { text: 'The quickest disarming spell in the school.', score: { brave: 2, ambitious: 1, fierce: 2 } },
          { text: 'One nobody has invented yet.', score: { clever: 2, ambitious: 1, curious: 3 } },
        ],
      },
      {
        q: 'Pick a sky.',
        options: [
          { text: 'A storm rolling in.', score: { brave: 1, fierce: 3 } },
          { text: 'A clear, quiet dawn.', score: { gentle: 3 } },
          { text: 'A field of stars.', score: { clever: 1, curious: 3 } },
          { text: 'The sky over home, whatever the weather.', score: { loyal: 2, gentle: 1 } },
        ],
      },
      {
        g: 'core',
        q: 'What should your wand be like with you?',
        options: [
          { text: 'Faithful, even if it is a little plain.', score: { loyal: 2, 'core:unicorn': 3 } },
          { text: 'Powerful, even if it has a temper.', score: { ambitious: 1, fierce: 1, 'core:dragon': 3 } },
          { text: 'Rare and choosy, even if it takes its time.', score: { curious: 1, 'core:phoenix': 3 } },
          { text: 'Able to do anything, even if it sometimes acts alone.', score: { curious: 2, 'core:phoenix': 3 } },
        ],
      },
      {
        q: 'Someone you love is in danger.',
        options: [
          { text: 'Step in front of them.', score: { brave: 2, loyal: 1, protective: 3 } },
          { text: 'Out-think whatever is coming.', score: { clever: 3, protective: 1 } },
          { text: 'Call everyone. We face it together.', score: { loyal: 3, protective: 1 } },
          { text: 'Do whatever it takes, whatever it costs.', score: { loyal: 1, protective: 1, fierce: 2 } },
        ],
      },
      {
        g: 'flex',
        q: 'How often do you change your mind?',
        options: [
          { text: 'Rarely. Once I decide, I stick to it.', score: { loyal: 2, flex: -2 } },
          { text: 'When someone proves me wrong.', score: { clever: 2 } },
          { text: 'Often. I like a new angle.', score: { curious: 3, flex: 2 } },
          { text: 'Whenever a better plan gets me what I want.', score: { clever: 1, ambitious: 2, flex: 1 } },
        ],
      },
      {
        g: 'len',
        q: 'When you walk into a room…',
        options: [
          { text: 'Everyone knows.', score: { ambitious: 2, fierce: 1, len: 2 } },
          { text: 'People relax a little.', score: { gentle: 3, len: -1 } },
          { text: 'Hardly anyone notices, and I notice everything.', score: { clever: 2, curious: 2, len: -2 } },
          { text: 'Everyone I know waves me over.', score: { loyal: 2, len: 1 } },
        ],
      },
      {
        g: 'core',
        q: 'Which creature would you trust with your life?',
        options: [
          { text: 'A unicorn: gentle, faithful and hard to find.', score: { loyal: 2, gentle: 2, 'core:unicorn': 3 } },
          { text: 'A dragon: dangerous, magnificent and nobody\'s pet.', score: { brave: 1, fierce: 2, 'core:dragon': 3 } },
          { text: 'A phoenix: it comes when it is truly needed.', score: { loyal: 1, protective: 1, 'core:phoenix': 3 } },
          { text: 'Whichever one could never be made to do harm.', score: { gentle: 1, protective: 1, 'core:unicorn': 2 } },
        ],
      },
      {
        g: 'core',
        q: 'At its best, your magic is…',
        options: [
          { text: 'Steady. It never lets me down.', score: { loyal: 1, 'core:unicorn': 3 } },
          { text: 'Spectacular. People feel it.', score: { ambitious: 2, 'core:dragon': 3 } },
          { text: 'Strange. It surprises even me.', score: { curious: 2, 'core:phoenix': 3 } },
          { text: 'Capable of anything, once it has had time to grow.', score: { curious: 1, 'core:phoenix': 3 } },
        ],
      },
      {
        g: 'flex',
        q: 'Someone gives you advice you did not ask for.',
        options: [
          { text: 'Thank them, and carry on exactly as planned.', score: { loyal: 1, gentle: 1, flex: -2 } },
          { text: 'Think it over carefully.', score: { clever: 2 } },
          { text: 'Try it straight away.', score: { curious: 2, flex: 2 } },
          { text: 'Take the useful part and bend it to my plan.', score: { clever: 2, ambitious: 2, flex: 1 } },
        ],
      },
      {
        g: 'len',
        q: 'How do you like your spells to look?',
        options: [
          { text: 'Huge and dazzling. Why else cast them?', score: { ambitious: 2, 'core:dragon': 1, len: 2 } },
          { text: 'Clean and exact, with nothing wasted.', score: { clever: 3, len: -1 } },
          { text: 'Gentle. Magic should soothe, not shout.', score: { gentle: 3, len: -2 } },
          { text: 'Strong enough to stop anything in its tracks.', score: { protective: 2, fierce: 1, len: 1 } },
        ],
      },
      {
        g: 'len',
        q: 'Your handwriting is…',
        options: [
          { text: 'Big and sweeping, with a flourish on every letter.', score: { ambitious: 2, len: 2 } },
          { text: 'Small and neat.', score: { clever: 2, len: -2 } },
          { text: 'Round and careful, so anyone can read it.', score: { gentle: 2, len: -1 } },
          { text: 'Firm, pressed hard into the page.', score: { ambitious: 1, fierce: 2, len: 1 } },
        ],
      },
      {
        q: 'Which treasure would you reach for in a Gringotts vault?',
        options: [
          { text: 'A sword only the brave can lift.', score: { brave: 3 } },
          { text: 'A book that writes back.', score: { clever: 2, curious: 3 } },
          { text: 'A locket with a picture of home.', score: { loyal: 3, gentle: 1 } },
          { text: 'A crown.', score: { ambitious: 3 } },
        ],
      },
      {
        q: 'A stranger needs help at the edge of the Forbidden Forest.',
        options: [
          { text: 'Go in after them.', score: { brave: 3, protective: 2 } },
          { text: 'Heal them where they stand.', score: { gentle: 3, protective: 1 } },
          { text: 'Work out what attacked them.', score: { clever: 2, curious: 2 } },
          { text: 'Help, and make sure the Headmaster hears who did.', score: { ambitious: 2, protective: 1 } },
        ],
      },
      {
        q: 'Pick an element.',
        options: [
          { text: 'Fire.', score: { brave: 1, fierce: 3 } },
          { text: 'Water.', score: { gentle: 2 } },
          { text: 'Earth.', score: { loyal: 2, protective: 1 } },
          { text: 'Air.', score: { clever: 1, curious: 2 } },
        ],
      },
      {
        q: 'What would make you lose your temper?',
        options: [
          { text: 'Someone picking on the weak.', score: { brave: 1, protective: 3, fierce: 1 } },
          { text: 'Someone lying to my face.', score: { loyal: 2, clever: 1 } },
          { text: 'Someone wasting my time.', score: { ambitious: 3, fierce: 1 } },
          { text: 'Almost nothing.', score: { gentle: 3 } },
        ],
      },
      {
        q: 'Your favourite lesson so far?',
        options: [
          { text: 'Defence Against the Dark Arts, to protect my friends.', score: { brave: 1, loyal: 1, protective: 3 } },
          { text: 'Care of Magical Creatures, however much they bite.', score: { brave: 1, gentle: 2, curious: 1 } },
          { text: 'Transfiguration, the hardest subject there is.', score: { clever: 2, ambitious: 2 } },
          { text: 'Ancient Runes, for spells nobody can read any more.', score: { clever: 2, curious: 2 } },
        ],
      },
      {
        q: 'If your wand could talk, it would call you…',
        options: [
          { text: 'Reckless.', score: { brave: 3, fierce: 2 } },
          { text: 'Stubborn.', score: { loyal: 2, fierce: 1 } },
          { text: 'Restless.', score: { curious: 3 } },
          { text: 'Driven.', score: { ambitious: 3 } },
        ],
      },
      {
        q: 'Pick a tree to sit under.',
        options: [
          { text: 'A great oak that has stood through every storm.', score: { brave: 1, loyal: 2, protective: 2 } },
          { text: 'A willow trailing in the water.', score: { gentle: 3 } },
          { text: 'An ancient yew in a churchyard.', score: { ambitious: 1, fierce: 2 } },
          { text: 'A rowan heavy with red berries.', score: { gentle: 1, protective: 3 } },
        ],
      },
      {
        q: 'You discover a spell that could change the world, but it is dangerous.',
        options: [
          { text: 'Use it, carefully, to help people.', score: { brave: 1, gentle: 2, protective: 2 } },
          { text: 'Study it until I understand every risk.', score: { clever: 3 } },
          { text: 'Test it on myself first.', score: { brave: 3, curious: 1 } },
          { text: 'Keep it. One day it will matter.', score: { clever: 1, ambitious: 3 } },
        ],
      },
      {
        q: 'What do you collect?',
        options: [
          { text: 'Stories of daring deeds.', score: { brave: 3 } },
          { text: 'Facts nobody else knows.', score: { clever: 3, curious: 1 } },
          { text: 'Letters from friends.', score: { loyal: 3 } },
          { text: 'Odd things from odd places.', score: { curious: 3 } },
        ],
      },
      {
        q: 'A duel is about to begin. You…',
        options: [
          { text: 'Strike first.', score: { brave: 1, fierce: 3 } },
          { text: 'Wait for their mistake.', score: { clever: 3 } },
          { text: 'Shield my second before myself.', score: { loyal: 2, protective: 3 } },
          { text: 'Try to talk them out of it.', score: { gentle: 3 } },
        ],
      },
      {
        q: 'What does home feel like to you?',
        options: [
          { text: 'A fortress.', score: { protective: 3 } },
          { text: 'A workshop.', score: { clever: 2, curious: 1 } },
          { text: 'A crowd of people I love.', score: { loyal: 3, gentle: 1 } },
          { text: 'A place to launch from.', score: { ambitious: 3 } },
        ],
      },
      {
        g: 'core',
        q: 'Ollivander hands you a wand and it sparks. What do you hope it does next?',
        options: [
          { text: 'Settles warmly in my hand, as if it was always mine.', score: { loyal: 1, gentle: 1, 'core:unicorn': 3 } },
          { text: 'Shatters a vase across the shop. Impressive.', score: { ambitious: 1, fierce: 2, 'core:dragon': 3 } },
          { text: 'Waits, deciding whether I am worth it.', score: { 'core:phoenix': 3 } },
          { text: 'Masters the first spell I try, faster than any wand should.', score: { ambitious: 1, 'core:dragon': 2 } },
        ],
      },
      {
        g: 'core',
        q: 'If a rival won your wand from you in a duel, what should it do?',
        options: [
          { text: 'Switch sides to the stronger witch or wizard.', score: { ambitious: 1, 'core:dragon': 3 } },
          { text: 'Refuse every dark spell they try to cast with it.', score: { protective: 1, 'core:unicorn': 3 } },
          { text: 'Stay mine at heart, whoever is holding it.', score: { loyal: 3, 'core:unicorn': 3 } },
          { text: 'Refuse to work for anyone it has not chosen.', score: { loyal: 1, 'core:phoenix': 3 } },
        ],
      },
      {
        g: 'core',
        q: 'Which flaw in a wand could you live with?',
        options: [
          { text: 'It bites back when I am careless.', score: { fierce: 1, 'core:dragon': 3 } },
          { text: 'It is a little dull for showy spells.', score: { loyal: 1, gentle: 1, 'core:unicorn': 3 } },
          { text: 'It makes darker spells a little too easy.', score: { ambitious: 1, 'core:dragon': 2 } },
          { text: 'It took months to warm to me.', score: { gentle: 1, 'core:phoenix': 3 } },
        ],
      },
      {
        g: 'core',
        q: 'Your Patronus finally appears. How does it arrive?',
        options: [
          { text: 'As something nobody expected, least of all me.', score: { curious: 1, 'core:phoenix': 3 } },
          { text: 'On my very first try, far sooner than anyone expected.', score: { ambitious: 1, 'core:dragon': 2 } },
          { text: 'Calmly, in the same shape every time.', score: { loyal: 1, 'core:unicorn': 3 } },
          { text: 'Blazing, bright enough to light the whole room.', score: { ambitious: 1, fierce: 1, 'core:dragon': 3 } },
        ],
      },
      {
        g: 'core',
        q: 'What would you like people to say about your spellwork?',
        options: [
          { text: 'You can always count on it.', score: { loyal: 2, 'core:unicorn': 3 } },
          { text: 'It picks up new spells faster than anyone\'s.', score: { clever: 1, 'core:dragon': 3 } },
          { text: 'It is a little frightening to watch.', score: { fierce: 3, 'core:dragon': 3 } },
          { text: 'Nobody else casts quite like that.', score: { ambitious: 1, curious: 1, 'core:phoenix': 2 } },
        ],
      },
      {
        g: 'core',
        q: 'You find an old wand in your grandmother\'s attic. What do you hope?',
        options: [
          { text: 'That it has a dangerous past.', score: { curious: 1, 'core:dragon': 2 } },
          { text: 'That it never did a single cruel thing in its life.', score: { gentle: 2, 'core:unicorn': 2 } },
          { text: 'That it decides for itself whether to wake up for me.', score: { 'core:phoenix': 3 } },
          { text: 'That it remembers her and will look after me.', score: { loyal: 2, protective: 1, 'core:unicorn': 3 } },
        ],
      },
      {
        g: 'core',
        q: 'How should your magic feel when you cast?',
        options: [
          { text: 'Like it knows what I need before I do.', score: { curious: 1, 'core:phoenix': 3 } },
          { text: 'Like a warm, steady current.', score: { gentle: 1, 'core:unicorn': 3 } },
          { text: 'Like every spell in the world is within reach.', score: { ambitious: 1, curious: 2, 'core:phoenix': 2 } },
          { text: 'Like holding a lit firework.', score: { fierce: 2, 'core:dragon': 3 } },
        ],
      },
      {
        g: 'core',
        q: 'Which words from Ollivander would you be proudest to hear?',
        options: [
          { text: 'Handle it with care. It is very powerful.', score: { ambitious: 1, 'core:dragon': 3 } },
          { text: 'A loyal match. It will never leave you.', score: { loyal: 3, 'core:unicorn': 3 } },
          { text: 'Mind its temper. It does not suffer fools.', score: { fierce: 1, 'core:dragon': 3 } },
          { text: 'I have sold only three like it in fifty years.', score: { ambitious: 1, 'core:phoenix': 3 } },
        ],
      },
      {
        g: 'core',
        q: 'What kind of companion would you want on a long journey?',
        options: [
          { text: 'One who vanishes for days and comes back with answers.', score: { curious: 2, 'core:phoenix': 3 } },
          { text: 'One who keeps me honest, every step of the way.', score: { loyal: 1, 'core:unicorn': 2 } },
          { text: 'One who starts fights and finishes them.', score: { fierce: 3, 'core:dragon': 3 } },
          { text: 'One who never changes, mile after mile.', score: { loyal: 2, 'core:unicorn': 3 } },
        ],
      },
      {
        g: 'flex',
        q: 'A professor changes the exam topic the night before.',
        options: [
          { text: 'Grumble, then learn the new topic overnight.', score: { clever: 2, flex: 1 } },
          { text: 'Raise it on behalf of the whole class.', score: { brave: 1, protective: 2, flex: -1 } },
          { text: 'Brilliant. I like a surprise.', score: { brave: 1, curious: 3, flex: 2 } },
          { text: 'Stick to what I know and argue my case.', score: { fierce: 2, flex: -2 } },
        ],
      },
      {
        g: 'flex',
        q: 'A moving staircase swings away just as you reach it.',
        options: [
          { text: 'Jump across anyway. I am going where I planned.', score: { brave: 3, fierce: 1, flex: -2 } },
          { text: 'Take the next staircase, wherever it goes.', score: { curious: 2, flex: 2 } },
          { text: 'Wait patiently for it to swing back.', score: { gentle: 2, flex: -1 } },
          { text: 'Use a secret passage I read about.', score: { clever: 3, curious: 1, flex: 1 } },
        ],
      },
      {
        g: 'flex',
        q: 'How do you feel about rules?',
        options: [
          { text: 'I follow them until they stop making sense.', score: { clever: 2 } },
          { text: 'I break them whenever there is something worth finding.', score: { brave: 1, curious: 2, flex: 2 } },
          { text: 'They are there for good reasons. I keep them.', score: { loyal: 2, flex: -2 } },
          { text: 'I bend them when someone needs help.', score: { loyal: 1, gentle: 2, protective: 2, flex: 1 } },
        ],
      },
      {
        g: 'flex',
        q: 'Halfway through a duel, your opponent switches style completely.',
        options: [
          { text: 'Keep to my best spells and hit harder.', score: { fierce: 3, flex: -2 } },
          { text: 'Adjust a little, but stay on the attack.', score: { brave: 1, clever: 1, fierce: 2, flex: 1 } },
          { text: 'Switch with them, move for move.', score: { brave: 1, clever: 2, flex: 2 } },
          { text: 'Fall back to defence and watch.', score: { clever: 2, protective: 2 } },
        ],
      },
      {
        g: 'flex',
        q: 'A friend wants to cancel your plans at the last minute.',
        options: [
          { text: 'Go anyway, on my own.', score: { brave: 1, ambitious: 1, flex: -1 } },
          { text: 'Disappointed, but I will move it to next week.', score: { loyal: 2, gentle: 1, flex: 1 } },
          { text: 'Fine. Let\'s do something else entirely.', score: { gentle: 1, curious: 2, flex: 2 } },
          { text: 'I hold them to it. We agreed.', score: { loyal: 1, fierce: 1, flex: -2 } },
        ],
      },
      {
        g: 'flex',
        q: 'Hogwarts gets a new Defence teacher every year. How do you feel about it?',
        options: [
          { text: 'Excited. Each one teaches something new.', score: { curious: 3, flex: 2 } },
          { text: 'Annoyed. I liked the last one.', score: { loyal: 2, flex: -1 } },
          { text: 'Wary. I watch each new one until I trust them.', score: { clever: 1, protective: 2, flex: -1 } },
          { text: 'It changes nothing. I train the same way every day.', score: { ambitious: 2, flex: -2 } },
        ],
      },
      {
        g: 'flex',
        q: 'You are told a spell must be cast exactly as written.',
        options: [
          { text: 'I want to know why first.', score: { clever: 2, curious: 2 } },
          { text: 'I instantly wonder what happens if I don\'t.', score: { brave: 1, curious: 3, flex: 2 } },
          { text: 'Then I cast it exactly as written.', score: { loyal: 1, flex: -2 } },
          { text: 'Perfect it first, then try my own twist.', score: { clever: 2, ambitious: 2, curious: 1, flex: 1 } },
        ],
      },
      {
        g: 'flex',
        q: 'You are moving to a new country tomorrow.',
        options: [
          { text: 'I would rather stay where my roots are.', score: { loyal: 2, flex: -2 } },
          { text: 'Nervous, but I would make new friends fast.', score: { brave: 1, gentle: 2, flex: 1 } },
          { text: 'Thrilled. I would go tonight.', score: { brave: 2, curious: 3, flex: 2 } },
          { text: 'I would bring as much of home as I can carry.', score: { loyal: 2, gentle: 1, flex: -1 } },
        ],
      },
      {
        g: 'flex',
        q: 'You are losing an argument.',
        options: [
          { text: 'Change tack and come at it from another side.', score: { clever: 2, flex: 1 } },
          { text: 'Hold my ground, but keep listening.', score: { loyal: 1, clever: 1, flex: -1 } },
          { text: 'Dig in. Being outnumbered is not being wrong.', score: { brave: 2, fierce: 1, flex: -2 } },
          { text: 'Concede gracefully and learn something.', score: { clever: 1, gentle: 2, curious: 1, flex: 2 } },
        ],
      },
      {
        g: 'len',
        q: 'At a party, where will people find you?',
        options: [
          { text: 'Wandering off to explore the rest of the house.', score: { curious: 3, len: -1 } },
          { text: 'In the middle of the room, telling the story.', score: { brave: 1, ambitious: 2, len: 2 } },
          { text: 'Making sure nobody is standing alone.', score: { gentle: 3, protective: 1 } },
          { text: 'In the kitchen with a few close friends.', score: { loyal: 3, gentle: 1, len: -2 } },
        ],
      },
      {
        g: 'len',
        q: 'How would you most like to win?',
        options: [
          { text: 'Spectacularly, with the whole school watching.', score: { ambitious: 3, len: 2 } },
          { text: 'Quietly, before anyone saw it coming.', score: { clever: 2, ambitious: 1, len: -2 } },
          { text: 'Together, or it does not feel like winning.', score: { loyal: 3, gentle: 1 } },
          { text: 'By refusing to give up long after everyone else.', score: { brave: 2, fierce: 1, len: 1 } },
        ],
      },
      {
        g: 'len',
        q: 'Your ideal place on a Quidditch team?',
        options: [
          { text: 'Beater, smashing Bludgers at the other side.', score: { brave: 1, fierce: 3, len: 1 } },
          { text: 'Seeker. All eyes on me when it counts.', score: { brave: 1, ambitious: 3, len: 2 } },
          { text: 'Reserve, studying the other team\'s tactics.', score: { clever: 3, len: -2 } },
          { text: 'Keeper, quietly guarding the hoops.', score: { protective: 3, len: -1 } },
        ],
      },
      {
        g: 'len',
        q: 'How do you tell a story?',
        options: [
          { text: 'Straight to the exciting bit, where the danger is.', score: { brave: 2, len: 1 } },
          { text: 'I would rather listen to yours.', score: { gentle: 2, len: -2 } },
          { text: 'With voices, gestures and a few exaggerations.', score: { ambitious: 2, len: 2 } },
          { text: 'Carefully, with every detail right.', score: { clever: 2, len: -1 } },
        ],
      },
      {
        g: 'len',
        q: 'Choose a way to travel.',
        options: [
          { text: 'On a hippogriff, after a proper bow, of course.', score: { brave: 2, gentle: 1, len: 1 } },
          { text: 'The fastest racing broom on the market.', score: { brave: 1, ambitious: 2, fierce: 1, len: 2 } },
          { text: 'On foot, by the quiet path through the woods.', score: { gentle: 2, curious: 1, len: -2 } },
          { text: 'An old Cleansweep I tuned up myself.', score: { clever: 2, curious: 1, len: -1 } },
        ],
      },
      {
        g: 'len',
        q: 'Your House wins the House Cup. You…',
        options: [
          { text: 'Hug every person on the team.', score: { loyal: 2, gentle: 1, len: 1 } },
          { text: 'Smile and quietly enjoy it.', score: { gentle: 2, len: -2 } },
          { text: 'Climb on the table and lead the cheering.', score: { brave: 1, loyal: 1, ambitious: 1, len: 2 } },
          { text: 'Am already planning how to win next year.', score: { clever: 1, ambitious: 3 } },
        ],
      },
      {
        g: 'len',
        q: 'Your dream wizarding job?',
        options: [
          { text: 'Healer at St Mungo\'s.', score: { gentle: 3, protective: 1, len: -1 } },
          { text: 'Unspeakable in the Department of Mysteries.', score: { clever: 2, curious: 3, len: -2 } },
          { text: 'Minister for Magic.', score: { ambitious: 3, len: 2 } },
          { text: 'Auror.', score: { brave: 3, protective: 2, fierce: 1, len: 1 } },
        ],
      },
      {
        g: 'len',
        q: 'Professor McGonagall asks for a volunteer to demonstrate a spell.',
        options: [
          { text: 'Hand up before she finishes the sentence.', score: { brave: 2, ambitious: 1, len: 2 } },
          { text: 'Volunteer, so a nervous friend does not have to.', score: { brave: 1, loyal: 1, protective: 2, len: 1 } },
          { text: 'Only if I am sure I will get it right.', score: { clever: 2, ambitious: 1, len: -1 } },
          { text: 'Stay put and learn from watching someone else.', score: { clever: 1, curious: 2, len: -2 } },
        ],
      },
      {
        g: 'len',
        q: 'When you are excited about something, you…',
        options: [
          { text: 'Get straight to work on it.', score: { ambitious: 2 } },
          { text: 'Tell the whole House and talk them into joining in.', score: { loyal: 1, ambitious: 2, len: 2 } },
          { text: 'Tell one person I trust.', score: { loyal: 2, len: -1 } },
          { text: 'Keep it secret until it is finished and perfect.', score: { clever: 2, ambitious: 1, len: -2 } },
        ],
      },
      {
        q: 'You find a lost first-year crying on the stairs.',
        options: [
          { text: 'Teach them the trick for remembering the staircases.', score: { clever: 2, gentle: 1 } },
          { text: 'Sit with them until they feel better.', score: { gentle: 3 } },
          { text: 'Introduce them to my friends so they are never lost again.', score: { loyal: 2, gentle: 1 } },
          { text: 'Walk them all the way to their common room.', score: { gentle: 1, protective: 3 } },
        ],
      },
      {
        q: 'Pick a Hogsmeade shop to spend an afternoon in.',
        options: [
          { text: 'The Hog\'s Head, whoever is drinking in there.', score: { brave: 2, curious: 1 } },
          { text: 'Dervish and Banges, poking at strange instruments.', score: { clever: 1, curious: 3 } },
          { text: 'Gladrags, for something that gets me noticed.', score: { ambitious: 3 } },
          { text: 'Madam Puddifoot\'s, with someone special.', score: { loyal: 2, gentle: 2 } },
        ],
      },
      {
        q: 'What do you see in the Mirror of Erised?',
        options: [
          { text: 'Everyone I love, all in one place.', score: { loyal: 3 } },
          { text: 'Myself, holding a prize nobody else has won.', score: { ambitious: 3 } },
          { text: 'The people I care about, safe from harm.', score: { loyal: 1, protective: 3 } },
          { text: 'Myself, finally understanding everything.', score: { clever: 2, curious: 3 } },
        ],
      },
      {
        q: 'A Boggart bursts out of the wardrobe.',
        options: [
          { text: 'Push the younger students behind me.', score: { brave: 1, protective: 3 } },
          { text: 'Step forward first.', score: { brave: 3 } },
          { text: 'Get angry at it. That always helps.', score: { fierce: 3 } },
          { text: 'Remember the spell and think of something funny.', score: { brave: 1, clever: 2 } },
        ],
      },
      {
        q: 'What sort of friend are you?',
        options: [
          { text: 'The one who pushes you to aim higher.', score: { ambitious: 3 } },
          { text: 'The one who listens without judging.', score: { gentle: 3 } },
          { text: 'The one who turns up at three in the morning.', score: { loyal: 3 } },
          { text: 'The one who drags you into adventures.', score: { brave: 2, curious: 2 } },
        ],
      },
      {
        q: 'You are given a Time-Turner for one day.',
        options: [
          { text: 'Go back and watch something historic.', score: { curious: 3 } },
          { text: 'Go back and face the thing I once ran from.', score: { brave: 3 } },
          { text: 'Get twice as much done as anyone else.', score: { ambitious: 3 } },
          { text: 'Undo one bad thing that happened to a friend.', score: { loyal: 2, protective: 2 } },
        ],
      },
      {
        q: 'Which magical creature would you look after?',
        options: [
          { text: 'A Hungarian Horntail, if they would let me.', score: { brave: 2, fierce: 2 } },
          { text: 'A three-headed dog guarding something important.', score: { protective: 3, fierce: 1 } },
          { text: 'A wounded hippogriff, nursed back to health.', score: { gentle: 3 } },
          { text: 'A Niffler, to see what it digs up.', score: { curious: 3 } },
        ],
      },
      {
        q: 'How do you handle a secret?',
        options: [
          { text: 'Wonder what else they are not telling me.', score: { clever: 2, curious: 2 } },
          { text: 'Keep it forever.', score: { loyal: 3 } },
          { text: 'Share it only if it keeps someone safe.', score: { loyal: 1, protective: 3 } },
          { text: 'Keep it, and remember it might be useful.', score: { clever: 1, ambitious: 3 } },
        ],
      },
      {
        q: 'Your school trunk has one spare corner. You pack…',
        options: [
          { text: 'Biscuits to share.', score: { loyal: 1, gentle: 2 } },
          { text: 'Another book.', score: { clever: 3 } },
          { text: 'A Beater\'s bat.', score: { brave: 1, fierce: 3 } },
          { text: 'A pocket knife, just in case.', score: { protective: 2 } },
        ],
      },
      {
        q: 'You win a thousand Galleons.',
        options: [
          { text: 'Save it to keep my family safe if hard times come.', score: { loyal: 1, protective: 3 } },
          { text: 'Invest it and turn it into ten thousand.', score: { clever: 1, ambitious: 3 } },
          { text: 'Travel somewhere I have never heard of.', score: { brave: 1, curious: 3 } },
          { text: 'Treat my family to something lovely.', score: { loyal: 2, gentle: 2 } },
        ],
      },
      {
        q: 'If you were part of a castle, which part would you be?',
        options: [
          { text: 'The library.', score: { clever: 3 } },
          { text: 'The outer wall.', score: { protective: 3 } },
          { text: 'The hearth everyone gathers around.', score: { loyal: 2, gentle: 2 } },
          { text: 'The highest tower.', score: { ambitious: 3 } },
        ],
      },
      {
        q: 'A teacher unfairly accuses your friend of cheating.',
        options: [
          { text: 'Tell the teacher exactly what I think.', score: { brave: 2, fierce: 2 } },
          { text: 'Calm everyone down before it gets worse.', score: { gentle: 3 } },
          { text: 'Back my friend, loudly and in public.', score: { brave: 1, loyal: 3 } },
          { text: 'Gather proof that they did not.', score: { loyal: 1, clever: 3 } },
        ],
      },
      {
        q: 'Pick a sound.',
        options: [
          { text: 'A door creaking open somewhere in the dark.', score: { brave: 1, curious: 3 } },
          { text: 'Thunder.', score: { fierce: 3 } },
          { text: 'A crowd roaring my name.', score: { ambitious: 3 } },
          { text: 'Rain against the window.', score: { gentle: 2 } },
        ],
      },
      {
        q: 'How do you spend a free period?',
        options: [
          { text: 'With my friends, wherever they are.', score: { loyal: 3 } },
          { text: 'Working on a plan nobody knows about yet.', score: { clever: 1, ambitious: 2 } },
          { text: 'In the library, ahead on next week\'s reading.', score: { clever: 2, ambitious: 1 } },
          { text: 'Practising hexes by the lake.', score: { brave: 1, fierce: 2 } },
        ],
      },
      {
        q: 'You are locked in a room with another student.',
        options: [
          { text: 'Blast the door off its hinges.', score: { fierce: 3 } },
          { text: 'Pick the lock.', score: { clever: 2 } },
          { text: 'Search for a hidden way out.', score: { clever: 1, curious: 3 } },
          { text: 'Keep them calm.', score: { gentle: 2, protective: 2 } },
        ],
      },
      {
        q: 'Which of these would you never forgive?',
        options: [
          { text: 'Cowardice when it counted.', score: { brave: 3 } },
          { text: 'Betrayal.', score: { loyal: 3 } },
          { text: 'Being held back on purpose.', score: { ambitious: 3 } },
          { text: 'Someone putting my family at risk.', score: { loyal: 1, protective: 3 } },
        ],
      },
      {
        q: 'Your Quidditch team is losing by 150 points.',
        options: [
          { text: 'Make sure nobody blames the Keeper.', score: { loyal: 1, gentle: 2, protective: 2 } },
          { text: 'Play harder. Dirtier, if it comes to that.', score: { ambitious: 2, fierce: 3 } },
          { text: 'Change the tactics completely.', score: { clever: 3 } },
          { text: 'Keep going. It is not over until it is over.', score: { brave: 2 } },
        ],
      },
      {
        q: 'Pick a potion to brew.',
        options: [
          { text: 'Polyjuice, to find out what my rival is plotting.', score: { brave: 2, clever: 1, curious: 2 } },
          { text: 'Felix Felicis, for one day when everything goes my way.', score: { ambitious: 3 } },
          { text: 'Skele-Gro, for the next time someone breaks a bone.', score: { gentle: 2, protective: 2 } },
          { text: 'The Draught of Living Death, brewed perfectly.', score: { clever: 3, ambitious: 1 } },
        ],
      },
      {
        q: 'Someone dares you to cross the Forbidden Forest at night.',
        options: [
          { text: 'Go, for the chance to see what lives in there.', score: { brave: 1, curious: 3 } },
          { text: 'Agree before they have finished asking.', score: { brave: 3, fierce: 1 } },
          { text: 'Decline, and talk them out of going too.', score: { gentle: 1, protective: 2 } },
          { text: 'Go, but plan the safest route first.', score: { brave: 1, clever: 2, protective: 1 } },
        ],
      },
      {
        q: 'What kind of leader would you be?',
        options: [
          { text: 'The one who never leaves anyone behind.', score: { loyal: 3, protective: 2 } },
          { text: 'The one with the vision.', score: { clever: 1, ambitious: 3 } },
          { text: 'The one who makes sure everyone is heard.', score: { gentle: 3 } },
          { text: 'The one at the front when it gets dangerous.', score: { brave: 3, protective: 2 } },
        ],
      },
      {
        q: 'Which Hogwarts ghost would you sit next to at dinner?',
        options: [
          { text: 'Professor Binns, to ask him one good question.', score: { clever: 2, curious: 2 } },
          { text: 'The Bloody Baron. Someone has to.', score: { brave: 2, gentle: 1 } },
          { text: 'The Grey Lady, for her secrets.', score: { curious: 3 } },
          { text: 'Nearly Headless Nick, who just wants company.', score: { loyal: 1, gentle: 3 } },
        ],
      },
      {
        q: 'A giant spider blocks your path.',
        options: [
          { text: 'Get everyone else out first.', score: { brave: 1, protective: 3 } },
          { text: 'Remember everything I have read about Acromantulas.', score: { clever: 3 } },
          { text: 'Walk past it. Slowly.', score: { brave: 3 } },
          { text: 'Wand out first, questions later.', score: { fierce: 3 } },
        ],
      },
      {
        q: 'What do you hope people remember about you?',
        options: [
          { text: 'That I was kind.', score: { gentle: 3 } },
          { text: 'That I was never afraid.', score: { brave: 3 } },
          { text: 'That I changed things.', score: { ambitious: 3 } },
          { text: 'That I was always there.', score: { loyal: 3 } },
        ],
      },
      {
        q: 'Pick a wand movement.',
        options: [
          { text: 'A precise flick.', score: { clever: 3 } },
          { text: 'A sharp slash.', score: { fierce: 3 } },
          { text: 'A spiral nobody taught me.', score: { curious: 3 } },
          { text: 'A soft swish.', score: { gentle: 3 } },
        ],
      },
      {
        q: 'Your exam results come back lower than you hoped.',
        options: [
          { text: 'Furious, mostly with myself.', score: { ambitious: 2, fierce: 2 } },
          { text: 'Shrug. I tried, and that matters.', score: { gentle: 2 } },
          { text: 'Ask the teacher, face to face, where I went wrong.', score: { brave: 2, clever: 1 } },
          { text: 'Make a plan to top the year next time.', score: { ambitious: 3 } },
        ],
      },
      {
        q: 'Pick a birthday present for a friend.',
        options: [
          { text: 'A scrapbook of everything we have done together.', score: { loyal: 3, gentle: 1 } },
          { text: 'The most impressive present anyone gives them.', score: { loyal: 1, ambitious: 2 } },
          { text: 'Something strange from a market abroad.', score: { curious: 3 } },
          { text: 'A Sneakoscope, so nobody catches them out.', score: { protective: 3 } },
        ],
      },
      {
        q: 'How do you react to a dare?',
        options: [
          { text: 'Take it, and raise it.', score: { brave: 2, ambitious: 1, fierce: 2 } },
          { text: 'Ask what is in it for me.', score: { ambitious: 3 } },
          { text: 'Take it.', score: { brave: 3 } },
          { text: 'Laugh and pass.', score: { gentle: 2 } },
        ],
      },
      {
        q: 'You overhear a plot against the Headmaster.',
        options: [
          { text: 'Confront them myself.', score: { brave: 3, fierce: 1 } },
          { text: 'Warn the Headmaster at once.', score: { loyal: 2, protective: 2 } },
          { text: 'Write it all down and work out who is behind it.', score: { clever: 3 } },
          { text: 'Follow them to find out more.', score: { brave: 1, curious: 3 } },
        ],
      },
      {
        q: 'Which part of the Ministry would you want a key to?',
        options: [
          { text: 'The Minister\'s office.', score: { ambitious: 3 } },
          { text: 'The office that looks after magical creatures.', score: { gentle: 3, protective: 1 } },
          { text: 'The Hall of Prophecy.', score: { curious: 3 } },
          { text: 'The law library, to understand every rule.', score: { clever: 3 } },
        ],
      },
      {
        q: 'What is your study style?',
        options: [
          { text: 'Whatever it takes to come top.', score: { ambitious: 3, fierce: 1 } },
          { text: 'Follow tangents until midnight.', score: { curious: 3 } },
          { text: 'A study group with my friends.', score: { loyal: 3 } },
          { text: 'Colour-coded notes and a timetable.', score: { clever: 3, ambitious: 1 } },
        ],
      },
      {
        q: 'A troll is loose in the dungeons.',
        options: [
          { text: 'Work out how it got in.', score: { clever: 2, curious: 2 } },
          { text: 'Go and find it.', score: { brave: 3 } },
          { text: 'Check everyone in my dorm is accounted for.', score: { loyal: 1, protective: 3 } },
          { text: 'Find it before it finds anyone, and flatten it.', score: { brave: 1, protective: 2, fierce: 3 } },
        ],
      },
      {
        q: 'Pick a pet to bring to Hogwarts.',
        options: [
          { text: 'A fluffy Pygmy Puff.', score: { gentle: 3 } },
          { text: 'A rare snake nobody else would dare keep.', score: { brave: 1, ambitious: 2, fierce: 1 } },
          { text: 'An owl who always finds me.', score: { loyal: 3 } },
          { text: 'A cat that disappears for days.', score: { curious: 2 } },
        ],
      },
      {
        q: 'How do you apologise?',
        options: [
          { text: 'With a very well-reasoned letter.', score: { clever: 3 } },
          { text: 'Face to face, straight away, however awkward.', score: { brave: 3 } },
          { text: 'Once I have finished winning the argument.', score: { ambitious: 2, fierce: 2 } },
          { text: 'By making it up to them, however long it takes.', score: { loyal: 3, gentle: 1 } },
        ],
      },
      {
        q: 'Your best quality, honestly?',
        options: [
          { text: 'I wonder about everything.', score: { curious: 3 } },
          { text: 'Nerve.', score: { brave: 3 } },
          { text: 'Drive.', score: { ambitious: 3 } },
          { text: 'I never give up on people.', score: { loyal: 3, gentle: 1 } },
        ],
      },
      {
        q: 'Your first wand snaps. What do you do with it?',
        options: [
          { text: 'Get a better one.', score: { ambitious: 3 } },
          { text: 'Splint it and keep it close. It looked after me.', score: { loyal: 3, protective: 1 } },
          { text: 'Bury it somewhere quiet, with thanks.', score: { loyal: 1, gentle: 3 } },
          { text: 'Study the core to understand why it broke.', score: { clever: 2, curious: 3 } },
        ],
      },
      {
        q: 'Which class would you teach at Hogwarts?',
        options: [
          { text: 'Defensive charms for first-years.', score: { gentle: 1, protective: 3 } },
          { text: 'Divination, done properly.', score: { clever: 2, curious: 2 } },
          { text: 'Duelling Club.', score: { brave: 1, fierce: 3 } },
          { text: 'Herbology.', score: { gentle: 2 } },
        ],
      },
      {
        q: 'The Sorting Hat takes a long time over you. Why?',
        options: [
          { text: 'I am arguing with it.', score: { brave: 1, fierce: 2 } },
          { text: 'I told it I would be happy anywhere.', score: { gentle: 3 } },
          { text: 'It knows I would be great in any House.', score: { ambitious: 3 } },
          { text: 'It is checking I am brave enough for what is coming.', score: { brave: 3 } },
        ],
      },
      {
        q: 'What do you do when you cannot sleep?',
        options: [
          { text: 'Check on everyone else.', score: { loyal: 1, protective: 3 } },
          { text: 'Train.', score: { ambitious: 2, fierce: 1 } },
          { text: 'Explore the castle under a cloak.', score: { brave: 1, curious: 3 } },
          { text: 'Read by wandlight.', score: { clever: 3 } },
        ],
      },
      {
        q: 'What would you rely on against a dark wizard?',
        options: [
          { text: 'Hitting back twice as hard.', score: { fierce: 3 } },
          { text: 'Standing my ground and staring them down.', score: { brave: 3 } },
          { text: 'A shield charm, cast wide.', score: { protective: 3 } },
          { text: 'Knowing every counter-curse in the book.', score: { clever: 3 } },
        ],
      },
      {
        q: 'Someone copies your homework and gets the better mark.',
        options: [
          { text: 'Let it go. They clearly needed it.', score: { gentle: 3 } },
          { text: 'If they are a friend, I would have helped anyway.', score: { loyal: 3, gentle: 1 } },
          { text: 'I will have a word. A loud one.', score: { fierce: 3 } },
          { text: 'Make sure the teacher knows whose work it was.', score: { ambitious: 2 } },
        ],
      },
      {
        q: 'Where would you hide something precious?',
        options: [
          { text: 'In a room that only appears when you need it.', score: { clever: 1, curious: 2 } },
          { text: 'With the one person I trust most.', score: { loyal: 3 } },
          { text: 'Somewhere only I can reach, behind wards.', score: { protective: 3 } },
          { text: 'In plain sight, disguised as something boring.', score: { clever: 3 } },
        ],
      },
      {
        q: 'Choose a souvenir from a trip abroad.',
        options: [
          { text: 'Seeds of a rare healing plant.', score: { gentle: 3 } },
          { text: 'A goblin-made goblet.', score: { ambitious: 2 } },
          { text: 'A map that redraws itself.', score: { curious: 3 } },
          { text: 'A dragon\'s tooth from Romania.', score: { brave: 2, fierce: 2 } },
        ],
      },
      {
        q: 'You are Head Boy or Head Girl for a day.',
        options: [
          { text: 'Patrol the corridors and keep trouble away.', score: { protective: 3 } },
          { text: 'Fix the timetable so it finally makes sense.', score: { clever: 3 } },
          { text: 'Scrap three rules I have always hated.', score: { ambitious: 1, fierce: 2 } },
          { text: 'Give my friends the afternoon off.', score: { loyal: 3, gentle: 1 } },
        ],
      },
      {
        q: 'A new student sits alone at lunch.',
        options: [
          { text: 'Ask them everything about where they are from.', score: { curious: 3 } },
          { text: 'Stand up for them when someone makes a remark.', score: { brave: 2, protective: 3 } },
          { text: 'Sit down and say hello.', score: { gentle: 3 } },
          { text: 'Bring them over to my friends.', score: { loyal: 2, gentle: 1 } },
        ],
      },
      {
        q: 'What does your perfect Saturday look like?',
        options: [
          { text: 'Getting ahead on my plans.', score: { ambitious: 3 } },
          { text: 'Wandering, with no map.', score: { curious: 3 } },
          { text: 'Something that makes my heart pound.', score: { brave: 3, fierce: 1 } },
          { text: 'A slow breakfast and nowhere to be.', score: { gentle: 3 } },
        ],
      },
      {
        q: 'You lose a game of wizard\'s chess.',
        options: [
          { text: 'Laugh. It was fun playing together.', score: { loyal: 2, gentle: 2 } },
          { text: 'Replay every move in my head.', score: { clever: 3 } },
          { text: 'Demand a rematch, right now.', score: { ambitious: 1, fierce: 3 } },
          { text: 'Challenge the school champion next.', score: { brave: 1, ambitious: 3 } },
        ],
      },
      {
        q: 'What scares you most?',
        options: [
          { text: 'Not being there when it mattered.', score: { loyal: 2, protective: 3 } },
          { text: 'Losing my friends.', score: { loyal: 3 } },
          { text: 'Never knowing what is out there.', score: { curious: 3 } },
          { text: 'Being ordinary.', score: { ambitious: 3 } },
        ],
      },
      {
        q: 'Choose a magical light.',
        options: [
          { text: 'A beacon on the highest tower.', score: { ambitious: 1, protective: 2 } },
          { text: 'A candle floating over the Great Hall.', score: { gentle: 2 } },
          { text: 'Fiendfyre, barely under control.', score: { fierce: 3, 'core:dragon': 1 } },
          { text: 'Lumos, cast without a word.', score: { clever: 3 } },
        ],
      },
      {
        q: 'A rival offers to team up with you for the Triwizard Tournament.',
        options: [
          { text: 'Refuse. I will beat them myself.', score: { ambitious: 2, fierce: 2 } },
          { text: 'Accept, and keep a close eye on them.', score: { clever: 2, ambitious: 1 } },
          { text: 'Refuse. I already have a partner.', score: { loyal: 3 } },
          { text: 'Accept. Winning matters more.', score: { ambitious: 3 } },
        ],
      },
    ],
  },

  patronus: {
    title: 'Your Patronus',
    lead: 'Think of your happiest memory. Hold it. Now answer.',
    pick: 8,
    questions: [
      {
        q: 'Which kind of memory makes you happiest?',
        options: [
          { text: 'Laughing until it hurt.', score: { playful: 3 } },
          { text: 'Someone choosing me.', score: { loyal: 3 } },
          { text: 'A moment I was completely free.', score: { free: 3 } },
          { text: 'A moment I kept someone safe.', score: { protective: 3 } },
        ],
      },
      {
        q: 'Pick a landscape.',
        options: [
          { text: 'A wild moor under a big wind.', score: { free: 3, fierce: 1 } },
          { text: 'A still pool in a quiet forest.', score: { calm: 3, gentle: 1 } },
          { text: 'A shore full of rock pools to poke about in.', score: { playful: 2, clever: 1 } },
          { text: 'A hillside above home.', score: { protective: 2, loyal: 2, calm: 1 } },
        ],
      },
      {
        q: 'At a crowded party you are…',
        options: [
          { text: 'The one making everyone laugh.', score: { playful: 3 } },
          { text: 'Watching everyone.', score: { clever: 2, calm: 2 } },
          { text: 'Next to my people.', score: { loyal: 3, protective: 1 } },
          { text: 'Already slipping out the door.', score: { free: 3 } },
        ],
      },
      {
        q: 'Something threatens your home.',
        options: [
          { text: 'I stand in the doorway.', score: { protective: 3, fierce: 2 } },
          { text: 'I outwit it.', score: { clever: 3, protective: 1 } },
          { text: 'I gather everyone together.', score: { protective: 2, loyal: 2 } },
          { text: 'I keep everyone calm until it passes.', score: { calm: 3, protective: 1 } },
        ],
      },
      {
        q: 'When do you feel most like yourself?',
        options: [
          { text: 'Early morning, before anyone else is up.', score: { calm: 2, free: 1 } },
          { text: 'Midday, right in the thick of things.', score: { playful: 2, fierce: 1 } },
          { text: 'Evening, when everyone is back home.', score: { loyal: 2, gentle: 1 } },
          { text: 'Late at night, when my mind is sharpest.', score: { clever: 3 } },
        ],
      },
      {
        q: 'Your friends would call you…',
        options: [
          { text: 'Fierce.', score: { fierce: 3 } },
          { text: 'Kind.', score: { gentle: 3 } },
          { text: 'Sharp.', score: { clever: 3 } },
          { text: 'Steady.', score: { calm: 3, protective: 1, loyal: 1 } },
        ],
      },
      {
        q: 'Which Hogwarts ghost would you sit beside at the feast?',
        options: [
          { text: 'Nearly Headless Nick, for his party stories.', score: { playful: 2 } },
          { text: 'The Fat Friar, who forgives everyone.', score: { gentle: 3 } },
          { text: 'The Grey Lady, who knows the castle\'s oldest secrets.', score: { clever: 3, calm: 1 } },
          { text: 'The Bloody Baron, since nobody else dares.', score: { fierce: 3 } },
        ],
      },
      {
        q: 'When you are hurt, you…',
        options: [
          { text: 'Need to be alone for a while.', score: { free: 2, calm: 2 } },
          { text: 'Need my people around me.', score: { loyal: 3 } },
          { text: 'Get angry, then get up.', score: { fierce: 3 } },
          { text: 'Make a joke of it.', score: { playful: 3 } },
        ],
      },
      {
        q: 'Pick a season.',
        options: [
          { text: 'The first warm day of spring.', score: { gentle: 2, playful: 1, free: 1 } },
          { text: 'High summer, long and wild.', score: { playful: 2, free: 2, fierce: 1 } },
          { text: 'Autumn, with everyone back round the table.', score: { loyal: 2, gentle: 1 } },
          { text: 'Deep winter, still and silver.', score: { calm: 3 } },
        ],
      },
      {
        q: 'Someone you love is sad. You…',
        options: [
          { text: 'Make them laugh.', score: { playful: 3, gentle: 1 } },
          { text: 'Sit with them in silence.', score: { calm: 2, gentle: 2, loyal: 1 } },
          { text: 'Fix whatever hurt them.', score: { protective: 2, clever: 1, fierce: 1 } },
          { text: 'Take them somewhere new.', score: { free: 2, playful: 1 } },
        ],
      },
      {
        q: 'Which would you rather be?',
        options: [
          { text: 'Fast.', score: { free: 2, playful: 1 } },
          { text: 'Strong.', score: { protective: 2, fierce: 2 } },
          { text: 'Wise.', score: { clever: 3, calm: 1 } },
          { text: 'Gentle.', score: { gentle: 3 } },
        ],
      },
      {
        q: 'Where would you rather spend a night?',
        options: [
          { text: 'On a rooftop, under the stars.', score: { free: 2, clever: 1, calm: 1 } },
          { text: 'Curled up by a fire.', score: { calm: 2, gentle: 1 } },
          { text: 'Keeping watch by a campfire while others sleep.', score: { protective: 3, calm: 1 } },
          { text: 'Wherever my friends are.', score: { loyal: 3 } },
        ],
      },
      {
        q: 'Pick a gift for a friend.',
        options: [
          { text: 'Something I made myself.', score: { gentle: 2, loyal: 1 } },
          { text: 'A puzzle they will not solve for weeks.', score: { clever: 3, playful: 1 } },
          { text: 'A ticket to anywhere.', score: { free: 3 } },
          { text: 'A promise that I will always be there.', score: { loyal: 3, protective: 1 } },
        ],
      },
      {
        q: 'When a rule makes no sense, you…',
        options: [
          { text: 'Ignore it.', score: { free: 3 } },
          { text: 'Work out why it exists.', score: { clever: 3, calm: 1 } },
          { text: 'Follow it anyway, for everyone else\'s sake.', score: { loyal: 2, protective: 1, calm: 1, gentle: 1 } },
          { text: 'Fight to change it.', score: { fierce: 3, protective: 1 } },
        ],
      },
      {
        q: 'Which water calls to you?',
        options: [
          { text: 'Crashing surf.', score: { fierce: 2, playful: 1, free: 1 } },
          { text: 'A mountain lake.', score: { calm: 3, free: 1 } },
          { text: 'A pond where the deer come to drink.', score: { gentle: 2, calm: 1 } },
          { text: 'A river running out to sea.', score: { free: 3 } },
        ],
      },
      {
        q: 'What makes you feel safe?',
        options: [
          { text: 'Being with my people.', score: { loyal: 3 } },
          { text: 'Knowing a way out.', score: { clever: 2, free: 2 } },
          { text: 'Being the one keeping watch.', score: { protective: 3 } },
          { text: 'Quiet.', score: { calm: 3 } },
        ],
      },
      {
        q: 'A dementor drifts towards a stranger.',
        options: [
          { text: 'Step between them.', score: { protective: 3, fierce: 2 } },
          { text: 'Steady my breath and find my happiest memory.', score: { calm: 3 } },
          { text: 'Think fast: chocolate, light, anything.', score: { clever: 3 } },
          { text: 'Hold their hand and remind them of something happy.', score: { gentle: 3, playful: 1, calm: 1 } },
        ],
      },
      {
        q: 'Your laugh is…',
        options: [
          { text: 'Loud, and often.', score: { playful: 3 } },
          { text: 'Rare, but worth the wait.', score: { calm: 2 } },
          { text: 'Warm, like a hug.', score: { gentle: 3 } },
          { text: 'Wild.', score: { playful: 2, free: 2, fierce: 1 } },
        ],
      },
      {
        q: 'Pick a sky to fly through.',
        options: [
          { text: 'A thunderstorm.', score: { fierce: 3, free: 1 } },
          { text: 'Dawn, flying with my flock around me.', score: { loyal: 2 } },
          { text: 'A starry night.', score: { calm: 2, clever: 1 } },
          { text: 'Any sky, as long as it is wide open.', score: { free: 3 } },
        ],
      },
      {
        q: 'What do you guard most fiercely?',
        options: [
          { text: 'My friends.', score: { loyal: 3, protective: 2 } },
          { text: 'My freedom.', score: { free: 3 } },
          { text: 'My home.', score: { protective: 3, loyal: 1 } },
          { text: 'My joy.', score: { playful: 3 } },
        ],
      },
      {
        q: 'How do you solve a problem?',
        options: [
          { text: 'Charge at it.', score: { fierce: 3 } },
          { text: 'Think it through, slowly.', score: { clever: 2, calm: 2 } },
          { text: 'Play with it until it gives way.', score: { playful: 3, clever: 1 } },
          { text: 'Ask the people I trust.', score: { loyal: 3 } },
        ],
      },
      {
        q: 'Which trail would you follow through the forest?',
        options: [
          { text: 'Silver unicorn blood. Something is hurt.', score: { protective: 2, gentle: 2, fierce: 1 } },
          { text: 'Paw prints that circle and tumble.', score: { playful: 3 } },
          { text: 'Tiny marks only a sharp eye would spot.', score: { clever: 3 } },
          { text: 'No trail. I make my own.', score: { free: 3 } },
        ],
      },
      {
        q: 'What is the happiest sound you know?',
        options: [
          { text: 'My name, called by someone I love.', score: { loyal: 3 } },
          { text: 'Rain on the window.', score: { calm: 3, gentle: 1 } },
          { text: 'A crowd cheering.', score: { playful: 2, fierce: 1 } },
          { text: 'Wind rushing past me on a broomstick.', score: { free: 3, playful: 1 } },
        ],
      },
      {
        q: 'You find an injured bird.',
        options: [
          { text: 'Nurse it back to health.', score: { gentle: 3, protective: 1 } },
          { text: 'Keep it safe until it can fly.', score: { protective: 3, gentle: 1 } },
          { text: 'Work out what is wrong with it.', score: { clever: 3 } },
          { text: 'Name it. It is my friend now.', score: { loyal: 2, playful: 1, gentle: 1 } },
        ],
      },
      {
        q: 'Your first trip to Hogsmeade. Where do you go first?',
        options: [
          { text: 'Honeydukes, for everything sweet.', score: { playful: 2 } },
          { text: 'The Shrieking Shack, the scariest place in town.', score: { fierce: 2, playful: 1 } },
          { text: 'Scrivenshaft\'s, for a new quill and ink.', score: { clever: 2 } },
          { text: 'The Three Broomsticks, saving seats for my friends.', score: { loyal: 3 } },
        ],
      },
      {
        q: 'A Boggart bursts out of a wardrobe. You…',
        options: [
          { text: 'Step in front of the younger students.', score: { protective: 3, fierce: 1 } },
          { text: 'Laugh before I even raise my wand.', score: { playful: 3 } },
          { text: 'Study its shape before it changes again.', score: { clever: 3 } },
          { text: 'Stay still and say the spell clearly.', score: { calm: 3, fierce: 1 } },
        ],
      },
      {
        q: 'Which corner of Hogwarts would you claim as your own?',
        options: [
          { text: 'The Astronomy Tower at midnight.', score: { free: 2, clever: 1, calm: 1 } },
          { text: 'A hidden alcove in the library.', score: { clever: 2, calm: 1 } },
          { text: 'The kitchens, chatting with the house-elves.', score: { gentle: 2, playful: 1 } },
          { text: 'The common room fire, with my friends.', score: { loyal: 3, calm: 1 } },
        ],
      },
      {
        q: 'You are lost in the Forbidden Forest after dark.',
        options: [
          { text: 'Light my wand and walk boldly on.', score: { fierce: 3 } },
          { text: 'Follow the stars until the trees thin out.', score: { clever: 2, free: 1, calm: 1 } },
          { text: 'Keep hold of my friend\'s hand and keep going.', score: { loyal: 3, protective: 1 } },
          { text: 'Stay still and listen to the forest.', score: { calm: 3, clever: 1 } },
        ],
      },
      {
        q: 'A hippogriff bows back to you. What next?',
        options: [
          { text: 'Stroke its feathers very softly.', score: { gentle: 3 } },
          { text: 'Ask if I can climb on and fly.', score: { free: 3, playful: 1 } },
          { text: 'Thank it and keep a respectful distance.', score: { calm: 2, clever: 1, gentle: 1 } },
          { text: 'Stand guard while the others take a turn.', score: { protective: 3 } },
        ],
      },
      {
        q: 'Which memory would you choose for your very first Patronus?',
        options: [
          { text: 'The first time I did something all on my own.', score: { free: 3 } },
          { text: 'Coming home after a long time away.', score: { loyal: 3, calm: 1 } },
          { text: 'A day spent laughing with my cousins.', score: { playful: 3, loyal: 1 } },
          { text: 'The day I was brave and it worked.', score: { fierce: 3 } },
        ],
      },
      {
        q: 'Which job at the Ministry of Magic would suit you?',
        options: [
          { text: 'Department of Mysteries, solving puzzles.', score: { clever: 3 } },
          { text: 'Auror, out in the field.', score: { protective: 2, fierce: 2 } },
          { text: 'Portkey Office, sending people everywhere.', score: { free: 2 } },
          { text: 'Magical Creatures, caring for strays.', score: { gentle: 3, protective: 1 } },
        ],
      },
      {
        q: 'You have one free afternoon. You…',
        options: [
          { text: 'Bake something for the neighbours.', score: { gentle: 2, loyal: 1 } },
          { text: 'Wander with no plan at all.', score: { free: 3 } },
          { text: 'Build a den with the children next door.', score: { playful: 3, gentle: 1 } },
          { text: 'Read in the garden until the light goes.', score: { calm: 2, clever: 1 } },
        ],
      },
      {
        q: 'What do you notice first in a new room?',
        options: [
          { text: 'Where the exits are.', score: { free: 2, protective: 1, clever: 1 } },
          { text: 'Something odd that nobody else has spotted.', score: { clever: 3 } },
          { text: 'Anyone who looks left out.', score: { gentle: 3, protective: 1 } },
          { text: 'Whether there is music.', score: { playful: 2 } },
        ],
      },
      {
        q: 'A friend breaks a promise to you.',
        options: [
          { text: 'I tell them straight: that was not all right.', score: { fierce: 2 } },
          { text: 'I forgive them, and quickly.', score: { gentle: 3 } },
          { text: 'I give them another chance. I always will.', score: { loyal: 3, gentle: 1 } },
          { text: 'I let it go and move on.', score: { free: 2, calm: 2 } },
        ],
      },
      {
        q: 'Which Hogwarts lesson would you never miss?',
        options: [
          { text: 'Charms, for all the silly spells.', score: { playful: 3 } },
          { text: 'Care of Magical Creatures.', score: { gentle: 2, protective: 1 } },
          { text: 'Astronomy, for the quiet hours.', score: { calm: 2, clever: 1 } },
          { text: 'Defence Against the Dark Arts.', score: { protective: 2, fierce: 2 } },
        ],
      },
      {
        q: 'What kind of walker are you?',
        options: [
          { text: 'Steady, so nobody falls behind.', score: { protective: 3, loyal: 1, calm: 1 } },
          { text: 'Fast, always a little ahead.', score: { free: 2, fierce: 1 } },
          { text: 'Zigzagging, hopping over every puddle.', score: { playful: 3 } },
          { text: 'Slow, stopping for every flower.', score: { calm: 2, gentle: 2 } },
        ],
      },
      {
        q: 'Pick a weather to stand outside in.',
        options: [
          { text: 'A gale on a clifftop.', score: { free: 2, fierce: 2 } },
          { text: 'Snow falling with no wind at all.', score: { calm: 3 } },
          { text: 'Soft summer rain.', score: { gentle: 3, calm: 1 } },
          { text: 'A bright, blowy day, perfect for kites.', score: { playful: 2, free: 1 } },
        ],
      },
      {
        q: 'The Sorting Hat hesitates over you. What is it weighing up?',
        options: [
          { text: 'My courage.', score: { fierce: 3 } },
          { text: 'My loyalty.', score: { loyal: 3 } },
          { text: 'My mind.', score: { clever: 3 } },
          { text: 'My kindness.', score: { gentle: 3 } },
        ],
      },
      {
        q: 'You see a younger student being teased.',
        options: [
          { text: 'Make the whole thing a joke on the bullies.', score: { playful: 3, protective: 1, clever: 1 } },
          { text: 'March over and stop it.', score: { fierce: 3, protective: 2 } },
          { text: 'Sit with them at lunch.', score: { gentle: 3, loyal: 1 } },
          { text: 'Walk them to class every day after.', score: { protective: 3, loyal: 2 } },
        ],
      },
      {
        q: 'What does home smell like to you?',
        options: [
          { text: 'Pine needles and cold air.', score: { free: 2 } },
          { text: 'Bread in the oven.', score: { gentle: 2, loyal: 1 } },
          { text: 'Old books and candle wax.', score: { clever: 2, calm: 1 } },
          { text: 'Wood smoke and wet dogs.', score: { loyal: 2, playful: 1 } },
        ],
      },
      {
        q: 'Which magical creature would you most like to befriend?',
        options: [
          { text: 'A thunderbird, for the storms.', score: { free: 2, fierce: 2 } },
          { text: 'A niffler, for the mischief.', score: { playful: 3 } },
          { text: 'A phoenix, which comes to the truly loyal.', score: { loyal: 3 } },
          { text: 'A thestral, gentle once you can see it.', score: { gentle: 2, calm: 1 } },
        ],
      },
      {
        q: 'You are made a prefect. Your first act is…',
        options: [
          { text: 'Checking the corridors at night.', score: { protective: 3 } },
          { text: 'Learning every first-year\'s name.', score: { loyal: 2, gentle: 2 } },
          { text: 'Making a plan for the whole year.', score: { clever: 3 } },
          { text: 'Quietly bending a silly rule.', score: { free: 3, playful: 1 } },
        ],
      },
      {
        q: 'When you were small, you loved…',
        options: [
          { text: 'Taking things apart to see inside.', score: { clever: 3 } },
          { text: 'Climbing as high as I could.', score: { free: 3, playful: 1 } },
          { text: 'Being read to at bedtime.', score: { calm: 2, gentle: 1 } },
          { text: 'Looking after a pet.', score: { loyal: 2, gentle: 2, protective: 1 } },
        ],
      },
      {
        q: 'A storm knocks the power out at home.',
        options: [
          { text: 'Light candles and tell ghost stories.', score: { playful: 3 } },
          { text: 'Go out to watch the lightning.', score: { free: 2, fierce: 1 } },
          { text: 'Check on the neighbours.', score: { protective: 3, gentle: 2 } },
          { text: 'Enjoy the dark and the quiet.', score: { calm: 3 } },
        ],
      },
      {
        q: 'On a long journey you are the one who…',
        options: [
          { text: 'Wants to stop and explore everything.', score: { free: 3, playful: 1 } },
          { text: 'Knows the way.', score: { clever: 3 } },
          { text: 'Starts the singing.', score: { playful: 3 } },
          { text: 'Makes sure everyone has eaten.', score: { protective: 2, gentle: 2 } },
        ],
      },
      {
        q: 'You are lent a broomstick for one day.',
        options: [
          { text: 'Fly over the sea as far as I can.', score: { free: 3 } },
          { text: 'Race the Quidditch team.', score: { fierce: 2, playful: 1 } },
          { text: 'Work out every trick it can do.', score: { clever: 3, playful: 1 } },
          { text: 'Take my little sister for a slow ride.', score: { gentle: 3, protective: 1, loyal: 1 } },
        ],
      },
      {
        q: 'What is your favourite kind of quiet?',
        options: [
          { text: 'A sleeping house with everyone home.', score: { protective: 2, loyal: 2, calm: 1 } },
          { text: 'Snowfall at night.', score: { calm: 3 } },
          { text: 'A library before anyone else arrives.', score: { clever: 2, calm: 2 } },
          { text: 'The hush after a long laugh.', score: { playful: 2, calm: 1 } },
        ],
      },
      {
        q: 'Which tree are you?',
        options: [
          { text: 'A willow, bending by the water.', score: { gentle: 3, calm: 1 } },
          { text: 'An old oak that no storm has ever shaken.', score: { calm: 3, loyal: 1 } },
          { text: 'A Whomping Willow. Do not come close.', score: { fierce: 3, protective: 1 } },
          { text: 'A rowan by the door, keeping harm away.', score: { protective: 3 } },
        ],
      },
      {
        q: 'Your best friend is in trouble, far away.',
        options: [
          { text: 'Find the cleverest way to reach them.', score: { clever: 3, loyal: 1 } },
          { text: 'Set off at once, whatever it takes.', score: { loyal: 2, fierce: 2 } },
          { text: 'Stay calm and make a proper plan.', score: { calm: 3, clever: 1 } },
          { text: 'Send my Patronus with a joke to keep them going.', score: { playful: 2, loyal: 1, gentle: 1 } },
        ],
      },
      {
        q: 'Pick a sweet from the trolley on the Hogwarts Express.',
        options: [
          { text: 'A Cauldron Cake, eaten slowly, watching the hills.', score: { calm: 2 } },
          { text: 'A Chocolate Frog, to read about the wizard on the card.', score: { clever: 2, playful: 1 } },
          { text: 'A Pumpkin Pasty to share.', score: { gentle: 2, loyal: 1 } },
          { text: 'Bertie Bott\'s beans. I will try any flavour.', score: { fierce: 2, playful: 1 } },
        ],
      },
      {
        q: 'What would you want your Patronus to do first?',
        options: [
          { text: 'Keep a frightened child company.', score: { gentle: 3, protective: 2 } },
          { text: 'Chase the dark far away.', score: { protective: 3, fierce: 2 } },
          { text: 'Bound round the room until everyone smiles.', score: { playful: 3, gentle: 1 } },
          { text: 'Carry a message across the country.', score: { free: 2, loyal: 1 } },
        ],
      },
      {
        q: 'Which place in the wizarding world would you visit?',
        options: [
          { text: 'The Burrow, for Sunday dinner.', score: { loyal: 3, playful: 1, gentle: 1 } },
          { text: 'Diagon Alley on a busy Saturday.', score: { playful: 2 } },
          { text: 'The dragon reserve in Romania.', score: { free: 2, fierce: 2 } },
          { text: 'The Black Lake at dawn.', score: { calm: 3 } },
        ],
      },
      {
        q: 'How do you like to learn something new?',
        options: [
          { text: 'Just try it and see.', score: { free: 2, playful: 1, fierce: 1 } },
          { text: 'Read everything about it first.', score: { clever: 3 } },
          { text: 'Practise quietly, on my own.', score: { calm: 2, free: 1 } },
          { text: 'Have a friend show me.', score: { loyal: 2 } },
        ],
      },
      {
        q: 'A first-year is frightened of the dark castle.',
        options: [
          { text: 'Walk them back to their dormitory.', score: { protective: 3 } },
          { text: 'Tell them it frightened me too.', score: { gentle: 3 } },
          { text: 'Show them the secret way to the kitchens.', score: { playful: 2, clever: 1 } },
          { text: 'Teach them Lumos.', score: { clever: 2, protective: 1 } },
        ],
      },
      {
        q: 'Pick a view from a window.',
        options: [
          { text: 'A garden full of birds.', score: { gentle: 2, calm: 1 } },
          { text: 'Waves crashing on rocks.', score: { fierce: 2, free: 1 } },
          { text: 'A quiet frozen field.', score: { calm: 3 } },
          { text: 'Rooftops and chimneys going on for miles.', score: { free: 3 } },
        ],
      },
      {
        q: 'What do you do with a secret someone tells you?',
        options: [
          { text: 'Keep it forever.', score: { loyal: 3 } },
          { text: 'Use it to help them, quietly.', score: { gentle: 2, protective: 1, clever: 1 } },
          { text: 'Work out why they chose to tell me.', score: { clever: 3 } },
          { text: 'Hold it quietly. It changes nothing between us.', score: { calm: 2, loyal: 1 } },
        ],
      },
      {
        q: 'A wild animal crosses your path.',
        options: [
          { text: 'Make myself big and stand firm.', score: { fierce: 3, protective: 1 } },
          { text: 'Freeze and let it pass.', score: { calm: 3, gentle: 1 } },
          { text: 'Follow it, just a little way.', score: { playful: 2, free: 2 } },
          { text: 'Watch it closely to learn its ways.', score: { clever: 3, calm: 1 } },
        ],
      },
      {
        q: 'Which memory warms you on a cold day?',
        options: [
          { text: 'Holding a newborn baby.', score: { gentle: 3, protective: 1 } },
          { text: 'Snowball fights that went on until dark.', score: { playful: 3 } },
          { text: 'A friend who stayed when it was hard.', score: { loyal: 3 } },
          { text: 'Running down a beach with no shoes on.', score: { free: 3, playful: 2 } },
        ],
      },
      {
        q: 'In a duel, you rely on…',
        options: [
          { text: 'A Shield Charm that never breaks.', score: { protective: 3 } },
          { text: 'Pure nerve.', score: { fierce: 3 } },
          { text: 'Speed.', score: { free: 2 } },
          { text: 'A clever trick.', score: { clever: 3, playful: 1 } },
        ],
      },
      {
        q: 'Which everyday spell would you use most?',
        options: [
          { text: 'Accio, so I never have to get up.', score: { playful: 2 } },
          { text: 'Lumos, for reading long after lights out.', score: { clever: 2, calm: 1 } },
          { text: 'Reparo, for other people\'s broken things.', score: { gentle: 2, protective: 1 } },
          { text: 'Alohomora, because no door should stay shut.', score: { free: 3 } },
        ],
      },
      {
        q: 'You are given a small patch of garden.',
        options: [
          { text: 'Let it run wild.', score: { free: 3 } },
          { text: 'Grow food for the whole street.', score: { protective: 2, gentle: 2 } },
          { text: 'Fill it with flowers for the bees.', score: { gentle: 3 } },
          { text: 'Plant herbs and study each one.', score: { clever: 3 } },
        ],
      },
      {
        q: 'How do you say sorry?',
        options: [
          { text: 'With a joke to break the ice.', score: { playful: 3 } },
          { text: 'Straight away, to their face, no excuses.', score: { fierce: 2 } },
          { text: 'By showing up, again and again.', score: { loyal: 3 } },
          { text: 'With a small, thoughtful gift.', score: { gentle: 2, clever: 1 } },
        ],
      },
      {
        q: 'You find a hidden door in a Hogwarts corridor.',
        options: [
          { text: 'Fetch my friends first.', score: { loyal: 3 } },
          { text: 'Open it at once.', score: { fierce: 2, playful: 1, free: 1 } },
          { text: 'Knock politely.', score: { gentle: 2, calm: 1 } },
          { text: 'Note exactly where it is before going in.', score: { clever: 3, calm: 1 } },
        ],
      },
      {
        q: 'What sort of friend are you?',
        options: [
          { text: 'The one who checks you got home.', score: { protective: 3, gentle: 1 } },
          { text: 'The one who never leaves.', score: { loyal: 3 } },
          { text: 'The one who drags you on adventures.', score: { playful: 2, free: 2 } },
          { text: 'The one with the best ideas.', score: { clever: 3 } },
        ],
      },
      {
        q: 'Which moment of the Hogwarts year do you love most?',
        options: [
          { text: 'The last Quidditch match of spring.', score: { playful: 2, fierce: 2 } },
          { text: 'The first feast in September.', score: { playful: 2, loyal: 2 } },
          { text: 'The first lesson of a brand-new subject.', score: { clever: 3 } },
          { text: 'Christmas, with the castle half empty.', score: { calm: 3, free: 1 } },
        ],
      },
      {
        q: 'Your hands are always…',
        options: [
          { text: 'Warm.', score: { gentle: 3 } },
          { text: 'Muddy.', score: { playful: 2, free: 2 } },
          { text: 'Ready to catch someone.', score: { protective: 3 } },
          { text: 'Busy making something.', score: { clever: 2 } },
        ],
      },
      {
        q: 'A dementor\'s chill creeps into your train carriage.',
        options: [
          { text: 'Breathe slowly and think of home.', score: { calm: 3, loyal: 1 } },
          { text: 'Hand my chocolate round to everyone.', score: { gentle: 3, protective: 1 } },
          { text: 'Get everyone singing to keep their spirits up.', score: { playful: 2, gentle: 1 } },
          { text: 'Hold the door shut with all my strength.', score: { protective: 3, fierce: 2 } },
        ],
      },
      {
        q: 'How do you face something you fear?',
        options: [
          { text: 'By laughing at it.', score: { playful: 3 } },
          { text: 'Slowly, one small step at a time.', score: { calm: 3 } },
          { text: 'Head on, before I can change my mind.', score: { fierce: 3 } },
          { text: 'With a friend beside me.', score: { loyal: 3 } },
        ],
      },
      {
        q: 'Which journey would you choose?',
        options: [
          { text: 'The hardest climb I can find, just to prove I can.', score: { fierce: 3 } },
          { text: 'A ship across an open ocean.', score: { free: 3 } },
          { text: 'A train through snowy hills, with a book.', score: { calm: 2, clever: 1 } },
          { text: 'A walk to an old friend\'s house.', score: { loyal: 3 } },
        ],
      },
      {
        q: 'Where do you sit in class?',
        options: [
          { text: 'At the back, passing notes.', score: { playful: 3 } },
          { text: 'Next to whoever looks lonely.', score: { gentle: 3 } },
          { text: 'At the front, with every answer.', score: { clever: 3 } },
          { text: 'By the window, half dreaming.', score: { free: 2, calm: 1 } },
        ],
      },
      {
        q: 'Which light do you love most?',
        options: [
          { text: 'Lightning splitting the sky.', score: { fierce: 3 } },
          { text: 'A lighthouse beam in the fog.', score: { protective: 3, loyal: 1 } },
          { text: 'The low gold of late afternoon.', score: { calm: 3, gentle: 1 } },
          { text: 'Fireflies at dusk.', score: { playful: 2, gentle: 1 } },
        ],
      },
      {
        q: 'Everyone is safe, but the house is on fire. You save…',
        options: [
          { text: 'Letters from people I love.', score: { loyal: 3 } },
          { text: 'Nothing. Things are only things.', score: { free: 2, calm: 2 } },
          { text: 'My notebooks, full of half-finished ideas.', score: { clever: 3 } },
          { text: 'The photo album full of silly faces.', score: { playful: 2, loyal: 1 } },
        ],
      },
      {
        q: 'What is your idea of a perfect holiday?',
        options: [
          { text: 'Somewhere I can sleep in every day.', score: { calm: 2 } },
          { text: 'Somewhere no one I know has been.', score: { free: 3 } },
          { text: 'Somewhere with all my family.', score: { loyal: 3 } },
          { text: 'Somewhere with a funfair.', score: { playful: 3 } },
        ],
      },
      {
        q: 'You are partnered with someone you do not get on with.',
        options: [
          { text: 'Clear the air with them on day one, honestly.', score: { fierce: 2 } },
          { text: 'Find something to like about them.', score: { gentle: 3 } },
          { text: 'Win them over with jokes.', score: { playful: 3 } },
          { text: 'Do the work well regardless.', score: { calm: 2 } },
        ],
      },
      {
        q: 'Which animal sound makes you smile?',
        options: [
          { text: 'A cat purring on my lap.', score: { calm: 2, gentle: 2 } },
          { text: 'A puppy yapping for a game.', score: { playful: 3 } },
          { text: 'A hippogriff\'s cry as it takes off.', score: { free: 2, fierce: 1 } },
          { text: 'A wolf pack howling together at night.', score: { loyal: 2, free: 1, fierce: 1 } },
        ],
      },
      {
        q: 'Your cauldron starts bubbling over in Potions.',
        options: [
          { text: 'Work out which ingredient did it.', score: { clever: 3 } },
          { text: 'Laugh. It is turning purple.', score: { playful: 3 } },
          { text: 'Calmly take it off the heat.', score: { calm: 3 } },
          { text: 'Shield everyone nearby.', score: { protective: 3 } },
        ],
      },
      {
        q: 'What gives you courage?',
        options: [
          { text: 'The people waiting for me at home.', score: { loyal: 3 } },
          { text: 'Someone smaller depending on me.', score: { protective: 3 } },
          { text: 'Not thinking about it too hard.', score: { fierce: 2, free: 1 } },
          { text: 'Remembering who I am.', score: { calm: 2, free: 1 } },
        ],
      },
      {
        q: 'The perfect bedroom has…',
        options: [
          { text: 'A fort made out of pillows.', score: { playful: 3 } },
          { text: 'A huge window onto the stars.', score: { free: 2, clever: 1 } },
          { text: 'Shelves and shelves of books.', score: { clever: 3 } },
          { text: 'Soft blankets and a sleeping cat.', score: { calm: 2, gentle: 2 } },
        ],
      },
      {
        q: 'You see a light far out on the dark lake.',
        options: [
          { text: 'Watch it for a long while.', score: { clever: 2, calm: 2 } },
          { text: 'Wonder if someone needs help.', score: { protective: 2, gentle: 2 } },
          { text: 'Row out to see what it is.', score: { free: 2, playful: 1, fierce: 1 } },
          { text: 'Warn the others to stay back.', score: { protective: 3 } },
        ],
      },
      {
        q: 'What do you do when you cannot sleep?',
        options: [
          { text: 'Check everyone is safe in bed.', score: { protective: 3 } },
          { text: 'Walk outside under the moon.', score: { free: 2, calm: 1 } },
          { text: 'Make cocoa and stay up a while.', score: { calm: 2, gentle: 1 } },
          { text: 'Write in a journal.', score: { clever: 2, calm: 1 } },
        ],
      },
      {
        q: 'Choose a motto to carve above your front door.',
        options: [
          { text: 'All are welcome here.', score: { gentle: 3 } },
          { text: 'Fortune favours the bold.', score: { fierce: 3 } },
          { text: 'Still waters run deep.', score: { calm: 3, clever: 1 } },
          { text: 'Mischief managed.', score: { playful: 3, clever: 1 } },
        ],
      },
      {
        q: 'A new student joins your year and knows no one.',
        options: [
          { text: 'Sit with them and ask about home.', score: { gentle: 3 } },
          { text: 'Keep an eye out for anyone unkind.', score: { protective: 3 } },
          { text: 'Introduce them to all my friends.', score: { loyal: 2, playful: 1, gentle: 1 } },
          { text: 'Show them every shortcut I know.', score: { playful: 2, clever: 1 } },
        ],
      },
      {
        q: 'Which kind of magic would you most like to master?',
        options: [
          { text: 'Apparition, to go anywhere at all.', score: { free: 3 } },
          { text: 'Healing spells.', score: { gentle: 3, protective: 1 } },
          { text: 'Transfiguration, for its puzzles.', score: { clever: 3 } },
          { text: 'Shield charms.', score: { protective: 3 } },
        ],
      },
      {
        q: 'Which do you trust most?',
        options: [
          { text: 'My reasoning.', score: { clever: 3 } },
          { text: 'My instincts.', score: { free: 2, fierce: 1 } },
          { text: 'My heart.', score: { gentle: 2, loyal: 1 } },
          { text: 'My oldest friends.', score: { loyal: 3 } },
        ],
      },
      {
        q: 'When you win something, you…',
        options: [
          { text: 'Quietly smile.', score: { calm: 3 } },
          { text: 'Share it with my team.', score: { loyal: 3 } },
          { text: 'Already want the next challenge.', score: { fierce: 2, free: 1 } },
          { text: 'Shout about it.', score: { playful: 3 } },
        ],
      },
      {
        q: 'You are lent a Time-Turner for one day.',
        options: [
          { text: 'Fit in every lesson I ever wanted to take.', score: { clever: 3 } },
          { text: 'Play the same prank twice and never get caught.', score: { playful: 3, clever: 1 } },
          { text: 'Spend the extra hours by the lake, doing nothing.', score: { calm: 3 } },
          { text: 'Be in two places at once for my friends.', score: { loyal: 3 } },
        ],
      },
      {
        q: 'The Room of Requirement opens for you. It becomes…',
        options: [
          { text: 'A field with no walls.', score: { free: 3 } },
          { text: 'A den for all my friends.', score: { loyal: 3, playful: 1 } },
          { text: 'A training room.', score: { fierce: 2, protective: 1 } },
          { text: 'A huge, silent library.', score: { clever: 3, calm: 1 } },
        ],
      },
      {
        q: 'Pick a path through the hills.',
        options: [
          { text: 'The one by the stream.', score: { calm: 2, gentle: 1 } },
          { text: 'The steepest one.', score: { fierce: 3 } },
          { text: 'The one my friends are taking.', score: { loyal: 3 } },
          { text: 'The one no one has walked.', score: { free: 3 } },
        ],
      },
      {
        q: 'Which compliment means most to you?',
        options: [
          { text: 'You always make me laugh.', score: { playful: 3 } },
          { text: 'You make me feel safe.', score: { protective: 3 } },
          { text: 'You never give up.', score: { fierce: 2, loyal: 1 } },
          { text: 'You understand me.', score: { gentle: 2, clever: 1 } },
        ],
      },
      {
        q: 'Which thing would you never leave behind?',
        options: [
          { text: 'A photo of my family.', score: { loyal: 3 } },
          { text: 'A map.', score: { clever: 2, free: 2 } },
          { text: 'My wand, always.', score: { protective: 2, fierce: 1 } },
          { text: 'A book for the journey.', score: { clever: 2, calm: 1 } },
        ],
      },
      {
        q: 'You lose your way in a strange town.',
        options: [
          { text: 'Work it out from the sun.', score: { clever: 3 } },
          { text: 'Ask a kind face, and thank them warmly.', score: { gentle: 2 } },
          { text: 'Keep calm and retrace my steps.', score: { calm: 3, clever: 1 } },
          { text: 'Enjoy being lost for a bit.', score: { free: 3, playful: 1 } },
        ],
      },
      {
        q: 'What do you love about the sea?',
        options: [
          { text: 'It can be wild.', score: { free: 2, fierce: 2 } },
          { text: 'It sounds like breathing.', score: { calm: 3 } },
          { text: 'It never stops moving.', score: { free: 3 } },
          { text: 'It is full of hidden life.', score: { clever: 2 } },
        ],
      },
      {
        q: 'Which game is yours?',
        options: [
          { text: 'Wizard chess.', score: { clever: 3 } },
          { text: 'Hide and seek.', score: { playful: 3 } },
          { text: 'Gobstones with my gran.', score: { loyal: 2, gentle: 2 } },
          { text: 'Quidditch.', score: { fierce: 2, playful: 1 } },
        ],
      },
      {
        q: 'Someone is rude to a waiter in front of you.',
        options: [
          { text: 'Leave a big tip and a warm smile.', score: { gentle: 3 } },
          { text: 'Say something, right there and then.', score: { fierce: 3, protective: 1 } },
          { text: 'Stand by the waiter until the rude one leaves.', score: { protective: 2, gentle: 1 } },
          { text: 'Ask them, calmly, why.', score: { calm: 3, clever: 1 } },
        ],
      },
      {
        q: 'What do you carry for other people?',
        options: [
          { text: 'A calm voice when things go wrong.', score: { calm: 3, protective: 1 } },
          { text: 'Their secrets.', score: { loyal: 3 } },
          { text: 'Plasters and spare sweets.', score: { protective: 2, gentle: 2 } },
          { text: 'A good joke for a bad day.', score: { playful: 3 } },
        ],
      },
      {
        q: 'Which part of a feast do you love most?',
        options: [
          { text: 'Slipping out early for a walk.', score: { free: 3 } },
          { text: 'The noise and the laughing.', score: { playful: 3 } },
          { text: 'The pudding I made for everyone.', score: { gentle: 2, loyal: 1 } },
          { text: 'Clearing up with my family after.', score: { loyal: 3 } },
        ],
      },
      {
        q: 'What would you like people to remember about you?',
        options: [
          { text: 'That I kept them safe.', score: { protective: 3 } },
          { text: 'That I was brave.', score: { fierce: 3 } },
          { text: 'That I was always there.', score: { loyal: 3 } },
          { text: 'That I was kind.', score: { gentle: 3 } },
        ],
      },
      {
        q: 'Hagrid asks you to mind a baby dragon for the night.',
        options: [
          { text: 'Read up on everything it needs.', score: { clever: 3 } },
          { text: 'Guard it with my life.', score: { protective: 3, loyal: 1, fierce: 1 } },
          { text: 'Let it stretch its wings outside.', score: { free: 3 } },
          { text: 'Sing it softly to sleep.', score: { gentle: 3 } },
        ],
      },
      {
        q: 'Pick a cosy place to read.',
        options: [
          { text: 'Up in a tree.', score: { free: 2, playful: 1 } },
          { text: 'A window seat on a rainy day.', score: { calm: 3 } },
          { text: 'Anywhere, as long as it is a mystery.', score: { clever: 3 } },
          { text: 'On the floor with my dog.', score: { loyal: 2, playful: 1, gentle: 1 } },
        ],
      },
      {
        q: 'Your Patronus can carry one message tonight. What does it say?',
        options: [
          { text: 'Hold on. I am on my way.', score: { loyal: 3, protective: 1 } },
          { text: 'Meet me on the roof at midnight. Bring snacks.', score: { playful: 3, free: 1 } },
          { text: 'I have worked it out. Come and see.', score: { clever: 3 } },
          { text: 'Breathe slowly. This will pass.', score: { calm: 3, gentle: 1 } },
        ],
      },
    ],
  },

  familiar: {
    title: 'Your Familiar',
    lead: 'Students may bring an owl, a cat or a toad. And sometimes a rat.',
    pick: 5,
    questions: [
      {
        q: 'Your perfect morning?',
        options: [
          { text: 'Up before dawn, with the post already sorted.', score: { owl: 3 } },
          { text: 'A long lie-in in a patch of sun.', score: { cat: 3 } },
          { text: 'A damp walk along the lake.', score: { toad: 3 } },
          { text: 'A rummage through the lost property box.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Your corner of the dormitory is…',
        options: [
          { text: 'Tidy, with letters stacked by date.', score: { owl: 3 } },
          { text: 'Cushions. Everywhere.', score: { cat: 3 } },
          { text: 'Plants and mysterious jars.', score: { toad: 3, rat: 1 } },
          { text: 'Full of clever little hiding places.', score: { rat: 3 } },
        ],
      },
      {
        q: 'A good companion should…',
        options: [
          { text: 'Carry a message anywhere.', score: { owl: 3 } },
          { text: 'Decide when I deserve attention.', score: { cat: 3 } },
          { text: 'Ask for nothing at all.', score: { toad: 3 } },
          { text: 'Fit in my pocket.', score: { toad: 1, rat: 3 } },
        ],
      },
      {
        q: 'Your best quality?',
        options: [
          { text: 'Reliable.', score: { owl: 3 } },
          { text: 'Independent.', score: { cat: 3 } },
          { text: 'Patient.', score: { toad: 3 } },
          { text: 'Resourceful.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Pick something from the trolley.',
        options: [
          { text: 'Sugar quills.', score: { owl: 3 } },
          { text: 'Cauldron cakes with cream.', score: { cat: 3 } },
          { text: 'A pumpkin pasty, eaten very slowly.', score: { toad: 2 } },
          { text: 'A bit of everything, to try them all.', score: { rat: 2 } },
        ],
      },
      {
        q: 'Your ideal weekend?',
        options: [
          { text: 'Writing letters to friends far away.', score: { owl: 3 } },
          { text: 'A nap, a book, another nap.', score: { cat: 3, toad: 1 } },
          { text: 'Pottering about by the pond.', score: { toad: 3 } },
          { text: 'Exploring every corner of Hogsmeade.', score: { owl: 1, rat: 3 } },
        ],
      },
      {
        q: 'How do you deal with a problem?',
        options: [
          { text: 'Rise above it and look at the whole thing.', score: { owl: 3 } },
          { text: 'Ignore it until it goes away.', score: { cat: 2, toad: 1 } },
          { text: 'Wait. It usually sorts itself out.', score: { toad: 3 } },
          { text: 'Find a way round it nobody else saw.', score: { cat: 1, rat: 3 } },
        ],
      },
      {
        q: 'Where would you take a nap?',
        options: [
          { text: 'A high rafter with a breezy view.', score: { owl: 3 } },
          { text: 'The warmest armchair in the common room.', score: { cat: 3 } },
          { text: 'Somewhere cool and damp.', score: { toad: 3 } },
          { text: 'Inside someone\'s school bag.', score: { cat: 1, rat: 3 } },
        ],
      },
      {
        q: 'Your friends count on you to…',
        options: [
          { text: 'Keep in touch.', score: { owl: 3 } },
          { text: 'Tell them the truth about people.', score: { cat: 3 } },
          { text: 'Stay calm when nobody else can.', score: { toad: 3 } },
          { text: 'Find whatever they have lost.', score: { rat: 3 } },
        ],
      },
      {
        q: 'When you are happy, you…',
        options: [
          { text: 'Throw the window open and take in the sky.', score: { owl: 3 } },
          { text: 'Curl up somewhere warm.', score: { cat: 3 } },
          { text: 'Sit perfectly still and enjoy it.', score: { cat: 1, toad: 3 } },
          { text: 'Bounce about.', score: { toad: 1, rat: 2 } },
        ],
      },
      {
        q: 'Which would you hate most?',
        options: [
          { text: 'Being stuck indoors.', score: { owl: 3 } },
          { text: 'Being told what to do.', score: { cat: 3 } },
          { text: 'Being rushed.', score: { toad: 3 } },
          { text: 'Being bored.', score: { rat: 3 } },
        ],
      },
      {
        q: 'You get lost in the castle. You…',
        options: [
          { text: 'Find a window and work out where I am from outside.', score: { owl: 3 } },
          { text: 'Wander about as if I own the place.', score: { cat: 3, toad: 1 } },
          { text: 'Stay put. Someone will find me.', score: { toad: 3 } },
          { text: 'Squeeze through a gap I should not fit through.', score: { cat: 1, rat: 3 } },
        ],
      },
      {
        q: 'Where would you hide a secret?',
        options: [
          { text: 'Sealed in an envelope.', score: { owl: 3 } },
          { text: 'Somewhere only I can reach.', score: { owl: 1, cat: 3, rat: 1 } },
          { text: 'At the bottom of the lake.', score: { toad: 3 } },
          { text: 'Inside the walls.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Your favourite time of day?',
        options: [
          { text: 'Breakfast, when the post arrives.', score: { owl: 3 } },
          { text: 'A sunny afternoon.', score: { cat: 3 } },
          { text: 'Just after the rain.', score: { toad: 3 } },
          { text: 'The middle of the night.', score: { cat: 1, rat: 3 } },
        ],
      },
      {
        q: 'What do you bring back from a trip?',
        options: [
          { text: 'Postcards for everyone.', score: { owl: 3 } },
          { text: 'Nothing. I went for me.', score: { cat: 3 } },
          { text: 'A smooth pebble from the river.', score: { toad: 3 } },
          { text: 'Pockets full of odd little things.', score: { rat: 3 } },
        ],
      },
      {
        q: 'How do you pack your trunk for term?',
        options: [
          { text: 'Last minute, on top of whatever I am sitting on.', score: { cat: 2, toad: 1 } },
          { text: 'A list, ticked off the night before.', score: { owl: 3 } },
          { text: 'Squashed in cleverly, with room to spare.', score: { owl: 1, rat: 2 } },
          { text: 'Slowly, over several relaxed days.', score: { toad: 3 } },
        ],
      },
      {
        q: 'Which Hogsmeade shop do you head for first?',
        options: [
          { text: 'The quiet tea shop with the steamy windows.', score: { cat: 1, toad: 2 } },
          { text: 'The post office, naturally.', score: { owl: 3 } },
          { text: 'Wherever I fancy, and alone.', score: { cat: 3 } },
          { text: 'Zonko\'s, to see how every trick works.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Your favourite lesson?',
        options: [
          { text: 'Charms, because I am rather good at it.', score: { cat: 2 } },
          { text: 'Potions, for all the odd ingredients.', score: { toad: 1, rat: 2 } },
          { text: 'Herbology, up to my elbows in compost.', score: { toad: 2, rat: 1 } },
          { text: 'Astronomy, out under the open sky.', score: { owl: 3 } },
        ],
      },
      {
        q: 'A storm rolls in over the castle. You…',
        options: [
          { text: 'Rather enjoy it. Lovely and wet.', score: { toad: 3 } },
          { text: 'Watch the clouds from the highest tower.', score: { owl: 3 } },
          { text: 'Find a fire and refuse to move.', score: { cat: 3 } },
          { text: 'Explore the empty corridors while everyone hides.', score: { rat: 3 } },
        ],
      },
      {
        q: 'How quickly do you answer letters?',
        options: [
          { text: 'The same day, neatly and in full.', score: { owl: 3 } },
          { text: 'Eventually. It will keep.', score: { cat: 1, toad: 3 } },
          { text: 'A quick note, scribbled on whatever I can find.', score: { owl: 1, rat: 2 } },
          { text: 'Only if the letter was interesting.', score: { cat: 2, rat: 1 } },
        ],
      },
      {
        q: 'You find a locked door. You…',
        options: [
          { text: 'Decide it was not worth opening anyway.', score: { cat: 3 } },
          { text: 'Ask a prefect who keeps the key.', score: { owl: 3 } },
          { text: 'Sit beside it and see what comes out.', score: { cat: 1, toad: 3 } },
          { text: 'Look for a gap underneath it.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Where do you sit in the Great Hall?',
        options: [
          { text: 'Squeezed in with my friends, wherever they are.', score: { rat: 3 } },
          { text: 'The quiet end, where nobody minds.', score: { cat: 1, toad: 2 } },
          { text: 'Wherever the sunbeam lands.', score: { cat: 3 } },
          { text: 'By the windows, to spot the post coming in.', score: { owl: 3 } },
        ],
      },
      {
        q: 'Pick a spot in the grounds.',
        options: [
          { text: 'The sunniest stone step.', score: { cat: 3 } },
          { text: 'The muddy edge of the lake.', score: { toad: 3 } },
          { text: 'The top of the Astronomy Tower.', score: { owl: 3 } },
          { text: 'Under the roots of a very old tree.', score: { toad: 1, rat: 2 } },
        ],
      },
      {
        q: 'How do you handle homework?',
        options: [
          { text: 'Done early and handed in on time.', score: { owl: 3 } },
          { text: 'Brilliant, but only once I feel like it.', score: { cat: 3 } },
          { text: 'Slow and steady, a little each evening.', score: { owl: 1, toad: 3 } },
          { text: 'Pieced together from three different books.', score: { rat: 3 } },
        ],
      },
      {
        q: 'A friend is upset. You…',
        options: [
          { text: 'Sit with them. No need to talk.', score: { cat: 1, toad: 3 } },
          { text: 'Make them laugh until they forget why.', score: { rat: 2 } },
          { text: 'Send a note so they know I am thinking of them.', score: { owl: 3 } },
          { text: 'Quietly judge whoever upset them.', score: { cat: 3 } },
        ],
      },
      {
        q: 'What do you collect?',
        options: [
          { text: 'Smooth stones and pressed leaves.', score: { toad: 3 } },
          { text: 'Nothing. Things collect me.', score: { cat: 3 } },
          { text: 'Stamps and postmarks.', score: { owl: 3 } },
          { text: 'Buttons, keys and shiny bits.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Pick a Quidditch position.',
        options: [
          { text: 'Commentator, in the middle of all the chatter.', score: { owl: 1, rat: 2 } },
          { text: 'Seeker, with my eyes on the whole sky.', score: { owl: 3 } },
          { text: 'Chaser, scoring when it suits me.', score: { cat: 3 } },
          { text: 'Keeper, staying in one spot all match.', score: { toad: 3 } },
        ],
      },
      {
        q: 'What does your laugh sound like?',
        options: [
          { text: 'A giggle that sets the whole table off.', score: { rat: 2 } },
          { text: 'A small, knowing smile.', score: { cat: 3 } },
          { text: 'A slow, deep chuckle.', score: { toad: 3 } },
          { text: 'A bright call you can hear across the grounds.', score: { owl: 2 } },
        ],
      },
      {
        q: 'Your ideal bedtime?',
        options: [
          { text: 'When I am tired, and not a moment before.', score: { cat: 3 } },
          { text: 'Whenever. I can doze off just about anywhere.', score: { cat: 1, toad: 3 } },
          { text: 'Bed? I have places to be.', score: { cat: 1, rat: 3 } },
          { text: 'Early, so I am up for the morning post.', score: { owl: 3 } },
        ],
      },
      {
        q: 'Someone tells you a rumour. You…',
        options: [
          { text: 'Check the facts before passing anything on.', score: { owl: 3 } },
          { text: 'Smile, nod and let it float on by.', score: { toad: 3 } },
          { text: 'Already knew, and knew it was nonsense.', score: { cat: 3 } },
          { text: 'Pass it to exactly two trusted friends.', score: { owl: 1, rat: 2 } },
        ],
      },
      {
        q: 'Pick a drink at the Three Broomsticks.',
        options: [
          { text: 'Hot chocolate, extra cream, best chair.', score: { cat: 3 } },
          { text: 'Something new from the back of the menu.', score: { rat: 2 } },
          { text: 'A pot of tea I take an hour to finish.', score: { toad: 3 } },
          { text: 'A quick butterbeer before my next errand.', score: { owl: 2 } },
        ],
      },
      {
        q: 'How do you get to class?',
        options: [
          { text: 'The fastest route, mapped in my head.', score: { owl: 3 } },
          { text: 'A shortcut behind a tapestry.', score: { rat: 3 } },
          { text: 'Late, but looking as if I meant it.', score: { cat: 3 } },
          { text: 'Slowly. I stop at every window.', score: { toad: 3 } },
        ],
      },
      {
        q: 'What is in your wardrobe?',
        options: [
          { text: 'Practical, warm and smartly pressed.', score: { owl: 3 } },
          { text: 'Wellies, mostly.', score: { toad: 3 } },
          { text: 'Anything with lots of pockets.', score: { rat: 3 } },
          { text: 'Soft jumpers and one excellent scarf.', score: { cat: 3 } },
        ],
      },
      {
        q: 'Your school bag always contains…',
        options: [
          { text: 'A damp hanky and a nice leaf.', score: { toad: 3 } },
          { text: 'A soft scarf, and not much else.', score: { cat: 2 } },
          { text: 'Spare parchment and three quills.', score: { owl: 3 } },
          { text: 'String, wire and other useful bits.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Pick a summer holiday.',
        options: [
          { text: 'A city full of markets and alleyways.', score: { rat: 3 } },
          { text: 'A long journey with mountain views.', score: { owl: 3 } },
          { text: 'A warm hotel with a very soft bed.', score: { cat: 3 } },
          { text: 'A cottage by a quiet river.', score: { toad: 3 } },
        ],
      },
      {
        q: 'How do you take criticism?',
        options: [
          { text: 'Calmly. It rolls right off me.', score: { toad: 3 } },
          { text: 'I consider the source first.', score: { cat: 3 } },
          { text: 'I write it down and fix it properly.', score: { owl: 3 } },
          { text: 'I find a clever way to prove them wrong.', score: { cat: 1, rat: 3 } },
        ],
      },
      {
        q: 'Pick a sound you love.',
        options: [
          { text: 'A crackling fire.', score: { cat: 3 } },
          { text: 'Rain on the lake.', score: { toad: 3 } },
          { text: 'Friends chattering in a cosy little room.', score: { rat: 2 } },
          { text: 'Wings flapping at dawn.', score: { owl: 3 } },
        ],
      },
      {
        q: 'You are invited to a party. You…',
        options: [
          { text: 'Arrive late, leave early, have a lovely time.', score: { cat: 3 } },
          { text: 'Find a comfy corner and stay there.', score: { cat: 1, toad: 2 } },
          { text: 'Stay till the end and chat to everyone.', score: { rat: 2 } },
          { text: 'Arrive on time with a card.', score: { owl: 3 } },
        ],
      },
      {
        q: 'What is your handwriting like?',
        options: [
          { text: 'Tiny, crammed into the margins.', score: { rat: 3 } },
          { text: 'Neat and easy to read.', score: { owl: 3 } },
          { text: 'Elegant, with a few flourishes.', score: { cat: 3 } },
          { text: 'Big, round and never in a hurry.', score: { toad: 3 } },
        ],
      },
      {
        q: 'Pick a creature to study in Care of Magical Creatures.',
        options: [
          { text: 'Grindylows in the lake.', score: { toad: 3 } },
          { text: 'Hippogriffs, for the chance of a flight.', score: { owl: 2 } },
          { text: 'Nifflers, to see where they hide things.', score: { rat: 3 } },
          { text: 'Unicorns. They only trust the right people.', score: { cat: 2 } },
        ],
      },
      {
        q: 'How do you spend Christmas at Hogwarts?',
        options: [
          { text: 'By the common room fire, unbothered.', score: { cat: 3 } },
          { text: 'Pulling crackers with everyone who stayed.', score: { rat: 2 } },
          { text: 'Dozing through it, perfectly content.', score: { cat: 1, toad: 3 } },
          { text: 'Sending cards to everyone I know.', score: { owl: 3 } },
        ],
      },
      {
        q: 'A teacher asks a question nobody can answer. You…',
        options: [
          { text: 'Put my hand up straight away.', score: { owl: 3 } },
          { text: 'Wait calmly. Good answers take time.', score: { toad: 3 } },
          { text: 'Have a guess that turns out to be right.', score: { cat: 1, rat: 2 } },
          { text: 'Know the answer, but keep it to myself.', score: { cat: 3 } },
        ],
      },
      {
        q: 'Your approach to school rules?',
        options: [
          { text: 'Find the loopholes.', score: { cat: 1, rat: 3 } },
          { text: 'Follow them. They are there for a reason.', score: { owl: 3 } },
          { text: 'Follow the ones I agree with.', score: { cat: 3 } },
          { text: 'I never cause enough fuss to find out.', score: { toad: 3 } },
        ],
      },
      {
        q: 'How do you make new friends?',
        options: [
          { text: 'Ask them a hundred curious questions.', score: { rat: 3 } },
          { text: 'Write first, and keep writing.', score: { owl: 3 } },
          { text: 'Let them come to me.', score: { cat: 3, toad: 1 } },
          { text: 'Sit next to them long enough.', score: { toad: 3 } },
        ],
      },
      {
        q: 'Where do you like to study?',
        options: [
          { text: 'A tidy desk with good light.', score: { owl: 3 } },
          { text: 'Under a table, surrounded by books.', score: { rat: 3 } },
          { text: 'The greenhouse, among the damp plants.', score: { toad: 3 } },
          { text: 'The library window seat. It is mine.', score: { cat: 3 } },
        ],
      },
      {
        q: 'What wakes you up?',
        options: [
          { text: 'Very little, honestly.', score: { cat: 1, toad: 3 } },
          { text: 'A rustle I simply have to investigate.', score: { cat: 1, rat: 3 } },
          { text: 'Nothing. I am already awake.', score: { owl: 3 } },
          { text: 'Someone daring to open the curtains.', score: { cat: 3 } },
        ],
      },
      {
        q: 'Which spell would you use every single day?',
        options: [
          { text: 'The Four-Point Spell, so I never lose my way.', score: { owl: 3 } },
          { text: 'A Cushioning Charm on every chair I sit in.', score: { cat: 3 } },
          { text: 'Aguamenti, to keep things nice and damp.', score: { toad: 3 } },
          { text: 'Lumos, for poking about in dark corners.', score: { rat: 3 } },
        ],
      },
      {
        q: 'How do you feel about the Forbidden Forest?',
        options: [
          { text: 'It is best seen from above.', score: { owl: 3 } },
          { text: 'I go where I please, thank you.', score: { cat: 3 } },
          { text: 'I would love a proper look round.', score: { rat: 3 } },
          { text: 'Fine, as long as there is a damp log.', score: { toad: 3 } },
        ],
      },
      {
        q: 'On the Hogwarts Express, you…',
        options: [
          { text: 'Visit every single compartment.', score: { rat: 3 } },
          { text: 'Claim a whole seat and stretch out.', score: { cat: 3 } },
          { text: 'Fall asleep before the train leaves.', score: { cat: 1, toad: 3 } },
          { text: 'Watch the countryside roll by.', score: { owl: 2, toad: 1 } },
        ],
      },
      {
        q: 'How do you handle pocket money?',
        options: [
          { text: 'Spent on nice things for me.', score: { cat: 3 } },
          { text: 'I hardly spend it. I have all I need.', score: { toad: 3 } },
          { text: 'A careful budget, written down.', score: { owl: 3 } },
          { text: 'Coins tucked away in clever places.', score: { rat: 3 } },
        ],
      },
      {
        q: 'How do you play Wizard\'s Chess?',
        options: [
          { text: 'I try a daring trick that somehow works.', score: { cat: 1, rat: 2 } },
          { text: 'I win, then pretend it was easy.', score: { cat: 3 } },
          { text: 'I plan five moves ahead.', score: { owl: 3, cat: 1 } },
          { text: 'I take ages, but I get there.', score: { toad: 3 } },
        ],
      },
      {
        q: 'A Howler arrives for you. You…',
        options: [
          { text: 'Open it at once and get it over with.', score: { owl: 2 } },
          { text: 'Leave the hall. Let it shout at nobody.', score: { cat: 3 } },
          { text: 'Let it shout. I can wait.', score: { toad: 3 } },
          { text: 'Find a clever way to muffle it.', score: { rat: 3 } },
        ],
      },
      {
        q: 'You climb to the top of a draughty tower. You…',
        options: [
          { text: 'Admire the view, then leave. It is draughty.', score: { owl: 1, cat: 2 } },
          { text: 'Poke about in every nook for dropped things.', score: { rat: 3 } },
          { text: 'Head back down. It is far too dry up here.', score: { toad: 3 } },
          { text: 'Stay to watch the sun come up over the hills.', score: { owl: 3 } },
        ],
      },
      {
        q: 'A surprise test is announced. You are…',
        options: [
          { text: 'Calm. Panic never helped anyone.', score: { toad: 3 } },
          { text: 'Already improvising something clever.', score: { cat: 1, rat: 3 } },
          { text: 'Ready. I revised anyway.', score: { owl: 3 } },
          { text: 'Unbothered. I will charm my way through.', score: { cat: 3 } },
        ],
      },
      {
        q: 'Pick a broomstick.',
        options: [
          { text: 'A little one I can fix myself.', score: { rat: 3 } },
          { text: 'Fast, reliable and well looked after.', score: { owl: 3 } },
          { text: 'The most stylish one in the shed.', score: { cat: 3 } },
          { text: 'Something slow with a comfy seat.', score: { cat: 1, toad: 3 } },
        ],
      },
      {
        q: 'How do you eat your meals?',
        options: [
          { text: 'In lots of little bites, all day long.', score: { rat: 3 } },
          { text: 'Slowly, and only the best bits.', score: { cat: 3, toad: 1 } },
          { text: 'At regular times, without fail.', score: { owl: 3 } },
          { text: 'Whatever comes past. I am not fussy.', score: { toad: 3, rat: 1 } },
        ],
      },
      {
        q: 'Your idea of an adventure?',
        options: [
          { text: 'Crawling through a secret passage.', score: { rat: 3 } },
          { text: 'Doing exactly what I like, wherever it leads.', score: { cat: 3 } },
          { text: 'A boat trip across the lake.', score: { toad: 3 } },
          { text: 'A long journey somewhere new.', score: { owl: 3 } },
        ],
      },
      {
        q: 'You hear a strange noise at night. You…',
        options: [
          { text: 'Decide it is not my problem.', score: { cat: 3 } },
          { text: 'Sleep straight through it.', score: { toad: 3 } },
          { text: 'Go and find out what it is.', score: { cat: 1, rat: 3 } },
          { text: 'Look out of the window for clues.', score: { owl: 2, cat: 1 } },
        ],
      },
      {
        q: 'What kind of room makes you happiest?',
        options: [
          { text: 'Small and cosy, full of things to poke.', score: { cat: 1, rat: 3 } },
          { text: 'Bright, with a big open window.', score: { owl: 3 } },
          { text: 'Warm and soft, with a fireplace.', score: { cat: 3 } },
          { text: 'Cool and green, a little damp.', score: { toad: 3 } },
        ],
      },
      {
        q: 'How punctual are you?',
        options: [
          { text: 'Early. Always.', score: { owl: 3 } },
          { text: 'I arrive when I arrive.', score: { cat: 3, toad: 1 } },
          { text: 'Late, but so relaxed that nobody minds.', score: { toad: 3 } },
          { text: 'Just in time, thanks to a shortcut.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Pick a happy memory.',
        options: [
          { text: 'Being the centre of attention, on purpose.', score: { cat: 2 } },
          { text: 'A lazy summer afternoon by the water.', score: { toad: 3 } },
          { text: 'A midnight feast with friends.', score: { rat: 3 } },
          { text: 'The very first letter I ever got.', score: { owl: 3 } },
        ],
      },
      {
        q: 'What do you do with leftovers?',
        options: [
          { text: 'Wrap them neatly for tomorrow.', score: { owl: 3 } },
          { text: 'Cold or warm, I am happy either way.', score: { toad: 2 } },
          { text: 'Pocket them for later.', score: { rat: 3 } },
          { text: 'Leave them. I only eat what I like.', score: { cat: 3 } },
        ],
      },
      {
        q: 'A new student joins your house. You…',
        options: [
          { text: 'Smile and let them settle in.', score: { toad: 3 } },
          { text: 'Watch them for a while before deciding.', score: { cat: 3 } },
          { text: 'Show them where everything is.', score: { owl: 3 } },
          { text: 'Show them the secret passages.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Pick a magical skill to master.',
        options: [
          { text: 'Apparating anywhere in a blink.', score: { owl: 3 } },
          { text: 'Becoming an Animagus, like Professor McGonagall.', score: { cat: 3 } },
          { text: 'Breathing underwater.', score: { toad: 3 } },
          { text: 'Shrinking to fit anywhere.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Your bath-time habits?',
        options: [
          { text: 'I would rather not, thanks.', score: { cat: 3 } },
          { text: 'Quick and efficient.', score: { owl: 3 } },
          { text: 'A splash, then off exploring.', score: { toad: 1, rat: 2 } },
          { text: 'Long soaks. The longer the better.', score: { toad: 3 } },
        ],
      },
      {
        q: 'Someone asks to borrow your things. You say…',
        options: [
          { text: '"Keep it as long as you like."', score: { toad: 3 } },
          { text: '"Only if I can borrow something back."', score: { rat: 3 } },
          { text: '"Back by Friday, please."', score: { owl: 3 } },
          { text: '"No."', score: { cat: 3 } },
        ],
      },
      {
        q: 'Your favourite place inside the castle?',
        options: [
          { text: 'The kitchens, through the pear painting.', score: { rat: 3 } },
          { text: 'The tallest tower.', score: { owl: 3 } },
          { text: 'Any warm windowsill.', score: { cat: 3 } },
          { text: 'The dungeons, nice and cool.', score: { toad: 3 } },
        ],
      },
      {
        q: 'How do you give directions?',
        options: [
          { text: 'Clearly, with landmarks.', score: { owl: 3 } },
          { text: 'Point once. Anyone clever will manage.', score: { cat: 2 } },
          { text: '"Go slowly and you will find it."', score: { toad: 3 } },
          { text: 'A route with seven shortcuts.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Pick a motto.',
        options: [
          { text: 'My way, or no way.', score: { cat: 3 } },
          { text: 'All in good time.', score: { toad: 3 } },
          { text: 'Waste not, want not.', score: { rat: 3 } },
          { text: 'Always deliver.', score: { owl: 3 } },
        ],
      },
      {
        q: 'A Dungbomb goes off in the corridor. You…',
        options: [
          { text: 'Open the windows and fetch a teacher.', score: { owl: 3 } },
          { text: 'Barely notice.', score: { toad: 3 } },
          { text: 'Track it to its source. I have to know.', score: { rat: 3 } },
          { text: 'Leave with dignity.', score: { cat: 3 } },
        ],
      },
      {
        q: 'How do you read a book?',
        options: [
          { text: 'Five at once, all half-finished.', score: { rat: 2 } },
          { text: 'Front to back, with a bookmark.', score: { owl: 3 } },
          { text: 'The good bits, in any order I like.', score: { cat: 3 } },
          { text: 'Slowly, one page a day.', score: { toad: 3 } },
        ],
      },
      {
        q: 'You are bored in class. You…',
        options: [
          { text: 'Explore the inside of my desk.', score: { rat: 3 } },
          { text: 'Gaze out of the window at the sky.', score: { owl: 3, toad: 1 } },
          { text: 'Nap with my eyes open.', score: { cat: 1, toad: 3 } },
          { text: 'I am never bored. I am resting.', score: { cat: 3, toad: 1 } },
        ],
      },
      {
        q: 'What do you take on a picnic?',
        options: [
          { text: 'A map and a flask, packed by eight.', score: { owl: 3 } },
          { text: 'A cushion. I am not sitting on grass.', score: { cat: 3 } },
          { text: 'A rug for the water\'s edge.', score: { toad: 3 } },
          { text: 'Every snack in the cupboard.', score: { rat: 3 } },
        ],
      },
      {
        q: 'How do you take a compliment?',
        options: [
          { text: 'Smile, and feel warm for the rest of the day.', score: { toad: 3 } },
          { text: 'Grin. Nobody expected me to manage that.', score: { rat: 3 } },
          { text: 'Graciously. It is true, after all.', score: { cat: 3 } },
          { text: 'Say thank you and return one.', score: { owl: 3 } },
        ],
      },
      {
        q: 'Your Halloween costume?',
        options: [
          { text: 'Built from bits I found around the castle.', score: { rat: 3 } },
          { text: 'Something smart that took weeks to make.', score: { owl: 3, toad: 1 } },
          { text: 'Black, simple and devastating.', score: { cat: 3 } },
          { text: 'The same one as last year. Still lovely.', score: { toad: 2 } },
        ],
      },
      {
        q: 'You win fifty House points. You…',
        options: [
          { text: 'Write home about it straight away.', score: { owl: 3 } },
          { text: 'Act as if it happens every day.', score: { cat: 3 } },
          { text: 'Smile and carry on.', score: { toad: 3 } },
          { text: 'Throw a tiny party for my friends.', score: { rat: 2 } },
        ],
      },
      {
        q: 'Pick a view from your window.',
        options: [
          { text: 'A sunny garden I can judge from here.', score: { cat: 3 } },
          { text: 'The lake, misty and grey.', score: { toad: 3 } },
          { text: 'A busy street full of goings-on.', score: { rat: 3 } },
          { text: 'Miles and miles of open sky.', score: { owl: 3 } },
        ],
      },
      {
        q: 'You are stuck in a long queue. You…',
        options: [
          { text: 'Chat to everyone and make three new friends.', score: { rat: 2 } },
          { text: 'Use the time to plan my week.', score: { owl: 3 } },
          { text: 'Wait happily. There is no hurry.', score: { toad: 3 } },
          { text: 'Leave. My time is precious.', score: { cat: 3 } },
        ],
      },
      {
        q: 'There is a heatwave. You…',
        options: [
          { text: 'Retreat to a cool cellar I found last term.', score: { toad: 1, rat: 2 } },
          { text: 'Find the coolest, dampest spot I can.', score: { toad: 3 } },
          { text: 'Stretch out on the floor, unmovable.', score: { cat: 3 } },
          { text: 'Go somewhere high to catch the breeze.', score: { owl: 3 } },
        ],
      },
      {
        q: 'Your favourite kind of present?',
        options: [
          { text: 'A long, thoughtful letter.', score: { owl: 3 } },
          { text: 'Something soft and expensive.', score: { cat: 3 } },
          { text: 'A potted plant.', score: { toad: 3 } },
          { text: 'A puzzle box with a secret drawer.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Someone sits in your usual seat. You…',
        options: [
          { text: 'Sit somewhere else. It is all fine.', score: { toad: 3 } },
          { text: 'Politely point out the seating plan.', score: { owl: 3 } },
          { text: 'Squeeze in beside them.', score: { rat: 3 } },
          { text: 'Stare at them until they move.', score: { cat: 3 } },
        ],
      },
      {
        q: 'How do you say goodbye?',
        options: [
          { text: 'A slow, cheerful wave.', score: { toad: 3 } },
          { text: 'A big group hug, everyone squashed in.', score: { rat: 2 } },
          { text: '"Write to me!"', score: { owl: 3 } },
          { text: 'I just leave.', score: { cat: 3 } },
        ],
      },
      {
        q: 'Pick a shop in Diagon Alley.',
        options: [
          { text: 'Ollivanders, to poke through the dusty boxes.', score: { rat: 3 } },
          { text: 'Scribbulus, for fresh ink and parchment.', score: { owl: 3 } },
          { text: 'Madam Malkin\'s, for something beautifully fitted.', score: { owl: 1, cat: 2 } },
          { text: 'The apothecary, with its jars of slime.', score: { toad: 2, rat: 1 } },
        ],
      },
      {
        q: 'How do you sleep?',
        options: [
          { text: 'Curled into a perfect circle.', score: { cat: 3 } },
          { text: 'Upright, ready to go.', score: { owl: 3 } },
          { text: 'Flat out, wherever I landed.', score: { cat: 1, toad: 3 } },
          { text: 'Wedged into a tiny gap.', score: { cat: 1, rat: 3 } },
        ],
      },
      {
        q: 'How do you learn a new spell?',
        options: [
          { text: 'Get it right first time, naturally.', score: { cat: 3 } },
          { text: 'Practise slowly until it clicks.', score: { toad: 3 } },
          { text: 'Try it three different ways.', score: { rat: 3 } },
          { text: 'Read the instructions twice.', score: { owl: 3 } },
        ],
      },
      {
        q: 'Your friends describe you as…',
        options: [
          { text: 'Easy-going.', score: { toad: 3 } },
          { text: 'Full of surprises.', score: { cat: 1, rat: 3 } },
          { text: 'Dependable.', score: { owl: 3, toad: 1 } },
          { text: 'Mysterious.', score: { cat: 3 } },
        ],
      },
      {
        q: 'How do you spend a rainy Saturday?',
        options: [
          { text: 'Exploring the castle attics.', score: { rat: 3 } },
          { text: 'Outside, obviously.', score: { toad: 3 } },
          { text: 'Under a blanket.', score: { cat: 3 } },
          { text: 'Sorting out the week ahead.', score: { owl: 3 } },
        ],
      },
      {
        q: 'How do you play hide and seek?',
        options: [
          { text: 'I hide where nobody could possibly fit.', score: { rat: 3 } },
          { text: 'I do not play. I simply vanish.', score: { cat: 3 } },
          { text: 'I stay so still nobody spots me.', score: { toad: 3 } },
          { text: 'I seek, and I find everyone.', score: { owl: 2, rat: 1 } },
        ],
      },
      {
        q: 'You have a free period. You…',
        options: [
          { text: 'Do something lovely, just for me.', score: { cat: 3 } },
          { text: 'Sit by the lake and think about nothing.', score: { toad: 3 } },
          { text: 'Poke about in a classroom nobody uses.', score: { rat: 3 } },
          { text: 'Get ahead on tomorrow\'s work.', score: { owl: 3 } },
        ],
      },
      {
        q: 'What do you make of Peeves?',
        options: [
          { text: 'Someone ought to report him.', score: { owl: 3 } },
          { text: 'He gives up on me. I am hard to ruffle.', score: { toad: 3 } },
          { text: 'He is beneath my notice.', score: { cat: 3 } },
          { text: 'I am secretly impressed.', score: { rat: 3 } },
        ],
      },
      {
        q: 'You spot a spider. You…',
        options: [
          { text: 'Let it share my corner.', score: { toad: 1, rat: 2 } },
          { text: 'Eye it hungrily. Kidding. Mostly.', score: { cat: 1, toad: 3 } },
          { text: 'Bat it about a bit.', score: { cat: 3 } },
          { text: 'Spot it from across the room. Nothing gets past me.', score: { owl: 2, cat: 1 } },
        ],
      },
      {
        q: 'It snows overnight. You…',
        options: [
          { text: 'Climb high to see everything white.', score: { owl: 3 } },
          { text: 'Watch from the window, nice and warm.', score: { cat: 3 } },
          { text: 'Sleep until spring.', score: { toad: 3 } },
          { text: 'Dig a tunnel through the drift.', score: { rat: 3 } },
        ],
      },
      {
        q: 'What would you take to a desert island?',
        options: [
          { text: 'My favourite cushion.', score: { cat: 3 } },
          { text: 'Nothing. I would be fine.', score: { cat: 1, toad: 2 } },
          { text: 'A penknife, some string and a plan.', score: { rat: 3 } },
          { text: 'Paper and ink for messages.', score: { owl: 3 } },
        ],
      },
      {
        q: 'How do you get noticed in class?',
        options: [
          { text: 'I wait my turn.', score: { owl: 1, toad: 3 } },
          { text: 'A well-timed joke.', score: { rat: 2 } },
          { text: 'Hand straight up.', score: { owl: 3 } },
          { text: 'I do not need to. It finds me.', score: { cat: 3 } },
        ],
      },
      {
        q: 'You find a Galleon on the floor. You…',
        options: [
          { text: 'Ask around until I find who dropped it.', score: { rat: 2 } },
          { text: 'Hand it in at once.', score: { owl: 3 } },
          { text: 'Know at a glance whose it is.', score: { cat: 2 } },
          { text: 'Leave it where it is. Its owner will be back.', score: { toad: 2 } },
        ],
      },
      {
        q: 'The staircase moves under you. You…',
        options: [
          { text: 'Already know where it is going.', score: { owl: 2, cat: 1 } },
          { text: 'Act as if I meant to go this way.', score: { cat: 3 } },
          { text: 'Enjoy the ride.', score: { toad: 3 } },
          { text: 'Jump across to the next one.', score: { rat: 2 } },
        ],
      },
      {
        q: 'Pick a seat on the Knight Bus.',
        options: [
          { text: 'The bed at the back, curtains shut.', score: { cat: 2, toad: 1 } },
          { text: 'A bed that keeps sliding about. I go with it.', score: { toad: 2 } },
          { text: 'Up front, chatting to the conductor.', score: { owl: 1, rat: 2 } },
          { text: 'By the window, watching the road.', score: { owl: 2, toad: 1 } },
        ],
      },
      {
        q: 'How do you take your tea?',
        options: [
          { text: 'Lukewarm. I am in no rush.', score: { toad: 3 } },
          { text: 'With four biscuits for dunking.', score: { rat: 3 } },
          { text: 'Strong, and on time.', score: { owl: 3 } },
          { text: 'Milky, and brought to me.', score: { cat: 3 } },
        ],
      },
      {
        q: 'You get a bad mark. You…',
        options: [
          { text: 'Find a clever way to earn extra credit.', score: { cat: 1, rat: 3 } },
          { text: 'Work out exactly what went wrong.', score: { owl: 3 } },
          { text: 'Blame the marking.', score: { cat: 3 } },
          { text: 'Shrug. Next time.', score: { toad: 3 } },
        ],
      },
      {
        q: 'Your dream job after Hogwarts?',
        options: [
          { text: 'Running the Ministry post room.', score: { owl: 3 } },
          { text: 'A big office with a very soft chair.', score: { cat: 3 } },
          { text: 'Gamekeeper beside the lake.', score: { toad: 3 } },
          { text: 'Curse-breaker, poking about old tombs.', score: { rat: 3 } },
        ],
      },
    ],
  },
};
