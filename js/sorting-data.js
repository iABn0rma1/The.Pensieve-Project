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
  { id: 'holly', name: 'Holly', color: '#e8dcc0', traits: { protective: 3, fierce: 2, loyal: 1 }, note: 'Protective, and best for someone with a quick temper they are learning to master. Holly does well on dangerous, worthwhile quests.' },
  { id: 'yew', name: 'Yew', color: '#8a3b2a', traits: { fierce: 3, ambitious: 2, brave: 1 }, note: 'Rare and strong-willed. Yew suits people who are never ordinary, for better or worse, and it is said to guard its owner fiercely.' },
  { id: 'vine', name: 'Vine', color: '#6b4f2a', traits: { curious: 3, clever: 2 }, note: 'Drawn to people with hidden depths and a larger purpose than others guess. Vine reacts strongly the moment it senses a match.' },
  { id: 'willow', name: 'Willow', color: '#cdb98f', traits: { gentle: 3, clever: 1, curious: 1 }, note: 'A healer\'s wood. Willow favours people who doubt themselves more than they need to, and who have great potential.' },
  { id: 'elm', name: 'Elm', color: '#7a4a30', traits: { ambitious: 3, clever: 2 }, note: 'Elegant and precise. Elm likes dignity and skill, and it makes fewer mistakes than most woods.' },
  { id: 'ash', name: 'Ash', color: '#d8c9a6', traits: { loyal: 3, brave: 2 }, note: 'Stubbornly faithful to its first owner. Ash suits people who are steadfast and hard to talk out of their convictions.' },
  { id: 'oak', name: 'English Oak', color: '#9a7046', traits: { loyal: 2, protective: 2, brave: 2 }, note: 'Strong, steady and intuitive. Oak stands by its owner in bad weather and good, and loves magic close to nature.' },
  { id: 'rowan', name: 'Rowan', color: '#b5654a', traits: { protective: 3, gentle: 2 }, note: 'Famous for shields and clear heads. Rowan rarely ends up with a dark witch or wizard; it chooses the good-hearted.' },
  { id: 'hawthorn', name: 'Hawthorn', color: '#a05c3b', traits: { fierce: 2, curious: 2, clever: 1 }, note: 'Contradictory and complex, like the people it chooses. Hawthorn is as good at healing as at curses.' },
  { id: 'walnut', name: 'Walnut', color: '#5a3a22', traits: { clever: 3, curious: 2 }, note: 'The wood of inventors. Walnut wants a brilliant owner, and will do almost anything that owner asks.' },
  { id: 'blackthorn', name: 'Blackthorn', color: '#2e2420', traits: { brave: 3, fierce: 2 }, note: 'A warrior\'s wood that bonds through hardship. Blackthorn is happiest when its owner has been through danger together with it.' },
  { id: 'larch', name: 'Larch', color: '#c49a6c', traits: { brave: 2, curious: 3 }, note: 'Gives courage and confidence. Larch tends to find people with hidden talents who later surprise everyone.' },
  { id: 'cedar', name: 'Cedar', color: '#b0703f', traits: { loyal: 2, clever: 2, protective: 1 }, note: 'Perceptive and strong of character. Never cross someone who carries cedar: they see through you.' },
  { id: 'cherry', name: 'Cherry', color: '#7d2e2e', traits: { fierce: 2, ambitious: 1, protective: 2 }, note: 'Rare and powerful. Cherry with a dragon core needs an owner with real self-control.' },
];

export const CORES = {
  unicorn: { name: 'Unicorn hair', note: 'The steadiest core: faithful, hard to turn to dark magic, and slow to change owners. Its weakness is that it can be a little plain.' },
  dragon: { name: 'Dragon heartstring', note: 'The most powerful core. It learns quickly and loves flamboyant magic, and it can be temperamental with anyone it has not chosen.' },
  phoenix: { name: 'Phoenix feather', note: 'The rarest core and the choosiest. It has the widest range of magic, and it sometimes acts of its own accord.' },
};

// Flexibility, from the wand quiz's `flex` points (lowest to highest).
export const FLEX = ['unyielding', 'rigid', 'fairly rigid', 'solid', 'slightly yielding', 'pliant', 'supple'];

/* ---------------------------------------------------------------- patronus */
// Traits score against: protective, playful, clever, loyal, free, fierce, calm, gentle.
export const PATRONUSES = [
  { id: 'stag', name: 'Stag', emoji: '🦌', traits: { protective: 3, loyal: 2, fierce: 1 }, note: 'A guardian. Stags stand between their people and harm, and lead by example.' },
  { id: 'otter', name: 'Otter', emoji: '🦦', traits: { playful: 3, clever: 2, loyal: 1 }, note: 'Bright and quick, with a gift for joy. Otters learn by playing and are fiercely fond of their friends.' },
  { id: 'hare', name: 'Hare', emoji: '🐇', traits: { free: 2, playful: 2, gentle: 1 }, note: 'Dreamy and impossible to pin down. Hares trust their instincts over anyone\'s rules.' },
  { id: 'wolf', name: 'Wolf', emoji: '🐺', traits: { loyal: 3, fierce: 2, protective: 1 }, note: 'Devoted to a chosen pack. Wolves are strongest together and dangerous when their people are threatened.' },
  { id: 'horse', name: 'Horse', emoji: '🐎', traits: { free: 3, loyal: 2 }, note: 'Spirited and loyal at once. Horses need room to run, and give their trust slowly but completely.' },
  { id: 'cat', name: 'Cat', emoji: '🐈', traits: { clever: 2, calm: 2, free: 2 }, note: 'Self-possessed and watchful. Cats decide for themselves who deserves their affection.' },
  { id: 'fox', name: 'Fox', emoji: '🦊', traits: { clever: 3, playful: 2, free: 1 }, note: 'Resourceful and sly in the best way. Foxes find the path no one else noticed.' },
  { id: 'owl', name: 'Owl', emoji: '🦉', traits: { clever: 3, calm: 2 }, note: 'Wise, patient and observant. Owls see more in the dark than others do in daylight.' },
  { id: 'swan', name: 'Swan', emoji: '🦢', traits: { gentle: 2, loyal: 2, calm: 2 }, note: 'Graceful, devoted and quietly strong. Swans protect what they love without a fuss.' },
  { id: 'dolphin', name: 'Dolphin', emoji: '🐬', traits: { playful: 3, gentle: 2, clever: 1 }, note: 'Warm and social. Dolphins lift the mood of everyone around them.' },
  { id: 'lion', name: 'Lion', emoji: '🦁', traits: { fierce: 3, protective: 2 }, note: 'Bold and proud. Lions face danger head-on and expect others to follow.' },
  { id: 'bear', name: 'Bear', emoji: '🐻', traits: { protective: 3, calm: 2, fierce: 1 }, note: 'Gentle until it matters. Bears are slow to anger and impossible to move once they have chosen to stand.' },
  { id: 'eagle', name: 'Eagle', emoji: '🦅', traits: { free: 3, fierce: 2, clever: 1 }, note: 'Far-sighted and independent. Eagles see the whole picture and act decisively.' },
  { id: 'hedgehog', name: 'Hedgehog', emoji: '🦔', traits: { gentle: 3, protective: 2, calm: 1 }, note: 'Shy, kind and better defended than it looks. Hedgehogs open up to very few.' },
  { id: 'dog', name: 'Dog', emoji: '🐕', traits: { loyal: 3, playful: 2, protective: 1 }, note: 'Faithful to the end. Dogs give their hearts completely and ask little back.' },
  { id: 'butterfly', name: 'Butterfly', emoji: '🦋', traits: { free: 2, gentle: 2, playful: 1 }, note: 'A symbol of change. Butterflies have been through something and come out lighter.' },
  { id: 'tiger', name: 'Tiger', emoji: '🐅', traits: { fierce: 3, free: 2 }, note: 'Powerful and solitary. Tigers trust themselves above anyone else.' },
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
    questions: [
      {
        q: 'A door you have never noticed appears in a corridor. Behind it, something is breathing.',
        options: [
          { text: 'Open it. If something needs help, better me than no one.', score: { gryffindor: 3, hufflepuff: 1 } },
          { text: 'Sketch the runes on the frame and come back with a theory.', score: { ravenclaw: 3, slytherin: 1 } },
          { text: 'Fetch a friend first. Some things should not be faced alone.', score: { hufflepuff: 3, gryffindor: 1 } },
          { text: 'Tell no one, and work out what it could do for me.', score: { slytherin: 3, ravenclaw: 1 } },
        ],
      },
      {
        q: 'You find a purse of Galleons on the castle stairs, with no name inside.',
        options: [
          { text: 'Hand it to a teacher straight away.', score: { hufflepuff: 3 } },
          { text: 'Track the owner down myself; it is more interesting.', score: { ravenclaw: 2, gryffindor: 1 } },
          { text: 'Ask the whole Great Hall at dinner whose it is.', score: { gryffindor: 3 } },
          { text: 'Keep it safe, and watch who comes looking.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'Pick a subject to study long after lessons end.',
        options: [
          { text: 'Duelling', score: { gryffindor: 3, slytherin: 1 } },
          { text: 'Ancient Runes', score: { ravenclaw: 3 } },
          { text: 'Herbology', score: { hufflepuff: 3 } },
          { text: 'Potions', score: { slytherin: 3, ravenclaw: 1 } },
        ],
      },
      {
        q: 'Your team loses a match because a friend made a mistake.',
        options: [
          { text: 'Defend them, loudly, in front of everyone.', score: { gryffindor: 2, hufflepuff: 2 } },
          { text: 'Work out exactly what went wrong so it never happens again.', score: { ravenclaw: 3 } },
          { text: 'Sit with them, quietly, for as long as it takes.', score: { hufflepuff: 3 } },
          { text: 'Make sure the blame lands where it really belongs.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'A rival is about to win something you badly wanted.',
        options: [
          { text: 'Congratulate them, mean it, and train harder.', score: { hufflepuff: 2, gryffindor: 1 } },
          { text: 'Study how they did it.', score: { ravenclaw: 3 } },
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
          { text: 'The lake shore at night, where no one bothers me.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'What would you most like to leave behind?',
        options: [
          { text: 'A rescue people still tell stories about.', score: { gryffindor: 3 } },
          { text: 'An idea that changes how magic is taught.', score: { ravenclaw: 3 } },
          { text: 'Friends who say I never once let them down.', score: { hufflepuff: 3 } },
          { text: 'A name nobody can ignore.', score: { slytherin: 3 } },
        ],
      },
      {
        q: 'A teacher sets a task you think is pointless.',
        options: [
          { text: 'Say so, politely but plainly.', score: { gryffindor: 3 } },
          { text: 'Find a better way, and do it that way instead.', score: { ravenclaw: 2, slytherin: 1 } },
          { text: 'Do it properly anyway; someone thought it mattered.', score: { hufflepuff: 3 } },
          { text: 'Do it brilliantly, and make sure the right people notice.', score: { slytherin: 3 } },
        ],
      },
    ],
  },

  wand: {
    title: 'Your Wand',
    lead: 'The wand chooses the wizard. Tell it who you are.',
    questions: [
      {
        q: 'What do you trust most?',
        options: [
          { text: 'My instincts.', score: { fierce: 2, brave: 1, 'core:dragon': 1 } },
          { text: 'Evidence.', score: { clever: 3, 'core:unicorn': 1 } },
          { text: 'The people I love.', score: { loyal: 2, gentle: 1, 'core:unicorn': 2 } },
          { text: 'Myself, alone.', score: { ambitious: 2, curious: 1, 'core:phoenix': 2 } },
        ],
      },
      {
        q: 'Halfway through, your plan falls apart.',
        options: [
          { text: 'Improvise something wild.', score: { curious: 3, flex: 2 } },
          { text: 'Go back to first principles.', score: { clever: 2, flex: 0 } },
          { text: 'Hold the line; the plan was right.', score: { loyal: 2, protective: 1, flex: -2 } },
          { text: 'Push through, harder.', score: { fierce: 2, ambitious: 1, flex: -1 } },
        ],
      },
      {
        q: 'Which spell would you master first?',
        options: [
          { text: 'A shield that holds against anything.', score: { protective: 3 } },
          { text: 'A charm that mends what is broken.', score: { gentle: 3 } },
          { text: 'The quickest disarming spell in the school.', score: { brave: 3 } },
          { text: 'One nobody has invented yet.', score: { curious: 2, clever: 1, 'core:phoenix': 1 } },
        ],
      },
      {
        q: 'Pick a sky.',
        options: [
          { text: 'A storm rolling in.', score: { fierce: 3 } },
          { text: 'A clear, quiet dawn.', score: { gentle: 2, loyal: 1 } },
          { text: 'A field of stars.', score: { clever: 2, curious: 1 } },
          { text: 'A blood-red sunset.', score: { ambitious: 2, brave: 1 } },
        ],
      },
      {
        q: 'What should your wand be like with you?',
        options: [
          { text: 'Faithful, even if it is a little plain.', score: { 'core:unicorn': 3 } },
          { text: 'Powerful, even if it has a temper.', score: { 'core:dragon': 3 } },
          { text: 'Rare and choosy, even if it takes its time.', score: { 'core:phoenix': 3 } },
          { text: 'Whatever matches me best.', score: { 'core:unicorn': 1, 'core:dragon': 1, 'core:phoenix': 1 } },
        ],
      },
      {
        q: 'Someone you love is in danger.',
        options: [
          { text: 'Step in front of them.', score: { protective: 2, brave: 2 } },
          { text: 'Out-think whatever is coming.', score: { clever: 3 } },
          { text: 'Call everyone. We face it together.', score: { loyal: 3 } },
          { text: 'Do whatever it takes, whatever it costs.', score: { fierce: 2, ambitious: 2, 'core:dragon': 1 } },
        ],
      },
      {
        q: 'How often do you change your mind?',
        options: [
          { text: 'Rarely. Once I decide, I decide.', score: { loyal: 1, flex: -2 } },
          { text: 'When someone proves me wrong.', score: { clever: 1, flex: 0 } },
          { text: 'Often. I like a new angle.', score: { curious: 1, flex: 2 } },
          { text: 'It depends who is asking.', score: { ambitious: 1, flex: 1 } },
        ],
      },
      {
        q: 'When you walk into a room…',
        options: [
          { text: 'Everyone knows.', score: { len: 2, brave: 1 } },
          { text: 'People relax a little.', score: { len: 0, gentle: 1 } },
          { text: 'Hardly anyone notices, and I notice everything.', score: { len: -2, clever: 1 } },
          { text: 'They remember it later.', score: { len: 1, ambitious: 1 } },
        ],
      },
    ],
  },

  patronus: {
    title: 'Your Patronus',
    lead: 'Think of your happiest memory. Hold it. Now answer.',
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
          { text: 'A wild moor under a big wind.', score: { free: 2, fierce: 1 } },
          { text: 'A still pool in a quiet forest.', score: { calm: 2, gentle: 1 } },
          { text: 'A river running fast over rocks.', score: { playful: 2, clever: 1 } },
          { text: 'A hillside above home.', score: { protective: 2, loyal: 1 } },
        ],
      },
      {
        q: 'At a crowded party you are…',
        options: [
          { text: 'The one making everyone laugh.', score: { playful: 3 } },
          { text: 'Watching everyone.', score: { clever: 2, calm: 1 } },
          { text: 'Next to my people.', score: { loyal: 3 } },
          { text: 'Already slipping out the door.', score: { free: 3 } },
        ],
      },
      {
        q: 'Something threatens your home.',
        options: [
          { text: 'I stand in the doorway.', score: { protective: 2, fierce: 1 } },
          { text: 'I outwit it.', score: { clever: 3 } },
          { text: 'I gather everyone together.', score: { loyal: 2, protective: 1 } },
          { text: 'I lead it away from them.', score: { free: 1, fierce: 2 } },
        ],
      },
      {
        q: 'Your time of day?',
        options: [
          { text: 'First light.', score: { gentle: 2, calm: 1 } },
          { text: 'High noon.', score: { fierce: 2, playful: 1 } },
          { text: 'Dusk.', score: { calm: 2, clever: 1 } },
          { text: 'The middle of the night.', score: { free: 2, clever: 1 } },
        ],
      },
      {
        q: 'Your friends would call you…',
        options: [
          { text: 'Fierce.', score: { fierce: 3 } },
          { text: 'Kind.', score: { gentle: 3 } },
          { text: 'Sharp.', score: { clever: 3 } },
          { text: 'Steady.', score: { calm: 2, loyal: 1 } },
        ],
      },
      {
        q: 'Which sound do you love most?',
        options: [
          { text: 'Waves on a beach.', score: { playful: 1, calm: 2 } },
          { text: 'Wind in tall grass.', score: { free: 3 } },
          { text: 'A fire crackling at home.', score: { protective: 1, loyal: 2 } },
          { text: 'Owls calling at night.', score: { clever: 2, calm: 1 } },
        ],
      },
      {
        q: 'When you are hurt, you…',
        options: [
          { text: 'Need to be alone for a while.', score: { free: 2, calm: 1 } },
          { text: 'Need my people around me.', score: { loyal: 2, gentle: 1 } },
          { text: 'Get angry, then get up.', score: { fierce: 3 } },
          { text: 'Make a joke of it.', score: { playful: 3 } },
        ],
      },
    ],
  },

  familiar: {
    title: 'Your Familiar',
    lead: 'Students may bring an owl, a cat or a toad. And sometimes a rat.',
    questions: [
      {
        q: 'Your perfect morning?',
        options: [
          { text: 'Up before dawn, with the post already sorted.', score: { owl: 3 } },
          { text: 'A long lie-in in a patch of sun.', score: { cat: 3 } },
          { text: 'A damp walk along the lake.', score: { toad: 3 } },
          { text: 'A midnight snack I did not plan.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Your corner of the dormitory is…',
        options: [
          { text: 'Tidy, with letters stacked by date.', score: { owl: 3 } },
          { text: 'Cushions. Everywhere.', score: { cat: 3 } },
          { text: 'Plants and mysterious jars.', score: { toad: 3 } },
          { text: 'Full of crumbs and secrets.', score: { rat: 3 } },
        ],
      },
      {
        q: 'A good companion should…',
        options: [
          { text: 'Carry a message anywhere.', score: { owl: 3 } },
          { text: 'Decide when I deserve attention.', score: { cat: 3 } },
          { text: 'Ask for nothing at all.', score: { toad: 3 } },
          { text: 'Fit in my pocket.', score: { rat: 3 } },
        ],
      },
      {
        q: 'Your best quality?',
        options: [
          { text: 'Reliable.', score: { owl: 2, toad: 1 } },
          { text: 'Independent.', score: { cat: 3 } },
          { text: 'Patient.', score: { toad: 3 } },
          { text: 'Resourceful.', score: { rat: 2, cat: 1 } },
        ],
      },
      {
        q: 'Pick something from the trolley.',
        options: [
          { text: 'Sugar quills.', score: { owl: 3 } },
          { text: 'Cauldron cakes with cream.', score: { cat: 3 } },
          { text: 'Chocolate frogs, obviously.', score: { toad: 3 } },
          { text: 'Whatever cheese is going.', score: { rat: 3 } },
        ],
      },
    ],
  },
};
