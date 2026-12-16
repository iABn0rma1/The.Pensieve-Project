// Characters shown in the Order of Merlin, four per house.
// scripts/build-pages.mjs turns this into characters/<id>.html and the house
// sections of alumni.html. Edit here, then run:  npm run pages
//
// card: the Order of Merlin card. `cover` and `figure` name images in
//   assets/img without the -<width>.webp suffix. Without a figure the card
//   shows the cover only.
// magic: the cursor effect on the character's page.
//   type: sparks | embers | smoke | bubbles | leaves | stars | coins | letters | hearts
//   colors: the particle colours, picked at random.

export const houses = {
  gryffindor: { name: 'Gryffindor', colors: ['#ae0001', '#eeba30'], accent: '#c9302c', room: 'room-gryffindor', motto: 'Where dwell the brave at heart' },
  slytherin: { name: 'Slytherin', colors: ['#2a623d', '#aaaaaa'], accent: '#2f8f5b', room: 'room-slytherin', motto: 'Those cunning folk use any means to achieve their ends' },
  ravenclaw: { name: 'Ravenclaw', colors: ['#3a5cbf', '#946b2d'], accent: '#3a5cbf', room: 'room-ravenclaw', motto: 'Wit beyond measure is man’s greatest treasure' },
  hufflepuff: { name: 'Hufflepuff', colors: ['#ecb939', '#372e29'], accent: '#e0b432', room: 'room-hufflepuff', motto: 'Those patient Hufflepuffs are true and unafraid of toil' },
};

export const characters = [
  // ---------------- Gryffindor ----------------
  {
    id: 'harry', name: 'Harry Potter', house: 'gryffindor', actor: 'Daniel Radcliffe',
    tagline: 'The Boy Who Lived',
    quote: 'I solemnly swear that I am up to no good.',
    facts: [['Born', '31 July 1980'], ['Wand', 'Holly, phoenix feather, 11″'], ['Patronus', 'Stag'], ['Quidditch', 'Seeker']],
    bio: [
      'Orphaned as a baby when Voldemort’s Killing Curse rebounded off him, Harry grew up in the cupboard under the Dursleys’ stairs and learned on his eleventh birthday that he was a wizard.',
      'At Hogwarts he became the youngest Seeker in a century, and over seven years he hunted down Voldemort’s Horcruxes, walked willingly into the Forbidden Forest, and ended the Dark Lord at the Battle of Hogwarts.',
    ],
    card: { cover: 'cover-harry', figure: 'char-harry' },
    magic: { type: 'embers', colors: ['#ff3b30', '#ffb02e', '#ffd86b', '#ff6a3d'] },
  },
  {
    id: 'hermione', name: 'Hermione Granger', house: 'gryffindor', actor: 'Emma Watson',
    tagline: 'The brightest witch of her age',
    quote: 'Books! And cleverness! There are more important things — friendship and bravery.',
    facts: [['Born', '19 September 1979'], ['Wand', 'Vine, dragon heartstring, 10¾″'], ['Patronus', 'Otter'], ['Later', 'Minister for Magic']],
    bio: [
      'Muggle-born and fiercely clever, Hermione arrived at Hogwarts having already learned her course books by heart. She used a Time-Turner to attend extra classes in her third year and founded S.P.E.W. to fight for house-elves’ rights.',
      'Her planning kept Harry and Ron alive on the Horcrux hunt, and she destroyed Hufflepuff’s cup with a Basilisk fang in the Chamber of Secrets.',
    ],
    card: { cover: 'cover-hermione', figure: 'char-hermione' },
    magic: { type: 'letters', colors: ['#ffd86b', '#f4e3b5', '#e9b949', '#fff3d1'] },
  },
  {
    id: 'ron', name: 'Ron Weasley', house: 'gryffindor', actor: 'Rupert Grint',
    tagline: 'King of the chessboard',
    quote: 'Why spiders? Why couldn’t it be “follow the butterflies”?',
    facts: [['Born', '1 March 1980'], ['Wand', 'Willow, unicorn hair, 14″'], ['Patronus', 'Jack Russell terrier'], ['Quidditch', 'Keeper']],
    bio: [
      'The sixth of seven Weasley children, Ron was Harry’s first friend on the Hogwarts Express. In their first year he won a giant game of wizard’s chess by sacrificing himself so Harry could go on.',
      'He came back to the Horcrux hunt guided by Dumbledore’s Deluminator, pulled Harry out of a frozen pool and destroyed Slytherin’s locket with the Sword of Gryffindor.',
    ],
    card: { cover: 'cover-ron', figure: 'char-ron' },
    magic: { type: 'embers', colors: ['#ff7a1a', '#ff9f43', '#c0392b', '#ffd2a1'] },
  },
  {
    id: 'neville', name: 'Neville Longbottom', house: 'gryffindor', actor: 'Matthew Lewis',
    tagline: 'The true Gryffindor',
    quote: 'Why is it always me?',
    facts: [['Born', '30 July 1980'], ['Wand', 'Cherry, unicorn hair, 13″'], ['Best subject', 'Herbology'], ['Later', 'Herbology professor']],
    bio: [
      'Raised by his formidable grandmother after Bellatrix Lestrange tortured his parents into madness, Neville began at Hogwarts forgetful and unsure of himself.',
      'In his seventh year he led Dumbledore’s Army against the Carrows, and at the Battle of Hogwarts he pulled the Sword of Gryffindor from the Sorting Hat and killed Nagini, Voldemort’s last Horcrux.',
    ],
    card: { cover: 'cover-neville', figure: 'char-neville' },
    magic: { type: 'leaves', colors: ['#4caf50', '#8bc34a', '#2e7d32', '#c5e1a5'] },
  },

  // ---------------- Slytherin ----------------
  {
    id: 'draco', name: 'Draco Malfoy', house: 'slytherin', actor: 'Tom Felton',
    tagline: 'Heir to the Malfoy name',
    quote: 'My father will hear about this!',
    facts: [['Born', '5 June 1980'], ['Wand', 'Hawthorn, unicorn hair, 10″'], ['Quidditch', 'Seeker'], ['Family', 'Lucius and Narcissa Malfoy']],
    bio: [
      'Proud, sharp-tongued and raised on pure-blood prejudice, Draco was Harry’s rival from the first day at Madam Malkin’s.',
      'In his sixth year Voldemort ordered him to kill Dumbledore. He mended the Vanishing Cabinet that let Death Eaters into Hogwarts, but when the moment came on the Astronomy Tower he lowered his wand.',
    ],
    card: { cover: 'portrait-draco' },
    magic: { type: 'sparks', colors: ['#c9d6cf', '#2f8f5b', '#9fe0b8', '#ffffff'] },
  },
  {
    id: 'snape', name: 'Severus Snape', house: 'slytherin', actor: 'Alan Rickman',
    tagline: 'The Half-Blood Prince',
    quote: 'Always.',
    facts: [['Born', '9 January 1960'], ['Patronus', 'Doe'], ['Taught', 'Potions, then Defence Against the Dark Arts'], ['Later', 'Headmaster of Hogwarts']],
    bio: [
      'A Potions master with a cold manner and a long memory, Snape spent years as Dumbledore’s spy inside Voldemort’s inner circle, all for love of Lily Potter.',
      'He killed Dumbledore at Dumbledore’s own request, and as he died he gave Harry his memories. In the Pensieve, Harry finally saw the truth.',
    ],
    card: { cover: 'portrait-snape' },
    magic: { type: 'smoke', colors: ['#2b1d3a', '#3c2f4f', '#6b5b95', '#a8a0c0'] },
  },
  {
    id: 'bellatrix', name: 'Bellatrix Lestrange', house: 'slytherin', actor: 'Helena Bonham Carter',
    tagline: 'The Dark Lord’s most loyal servant',
    quote: 'I killed Sirius Black!',
    facts: [['Born', '1951'], ['Wand', 'Walnut, dragon heartstring, 12¾″'], ['Née', 'Black'], ['Escaped', 'Azkaban, 1996']],
    bio: [
      'The eldest of the Black sisters and Voldemort’s most fanatical follower, Bellatrix was sent to Azkaban for torturing Frank and Alice Longbottom.',
      'She broke out in the mass escape of 1996, killed her cousin Sirius at the Department of Mysteries, and was finally defeated by Molly Weasley at the Battle of Hogwarts.',
    ],
    card: { cover: 'portrait-bellatrix' },
    magic: { type: 'smoke', colors: ['#5b0f2e', '#8e1b4a', '#2a0a18', '#d23a75'] },
  },
  {
    id: 'slughorn', name: 'Horace Slughorn', house: 'slytherin', actor: 'Jim Broadbent',
    tagline: 'Collector of talent',
    quote: 'Desperately tricky to make, disastrous to get wrong.',
    facts: [['Taught', 'Potions'], ['Wand', 'Cedar, dragon heartstring, 10¼″'], ['Founded', 'The Slug Club'], ['Role', 'Head of Slytherin']],
    bio: [
      'A genial Potions master who loved crystallised pineapple and well-connected students, Slughorn gathered the most promising of them into his Slug Club.',
      'Decades earlier he had told a young Tom Riddle about Horcruxes, and he hid the memory in shame until Harry, lucky on Felix Felicis, persuaded him to give it up.',
    ],
    card: { cover: 'portrait-slughorn' },
    magic: { type: 'bubbles', colors: ['#ffd700', '#ffe066', '#c9a227', '#fff7cc'] },
  },

  // ---------------- Ravenclaw ----------------
  {
    id: 'luna', name: 'Luna Lovegood', house: 'ravenclaw', actor: 'Evanna Lynch',
    tagline: 'Wit beyond measure',
    quote: 'You’re just as sane as I am.',
    facts: [['Born', '13 February 1981'], ['Patronus', 'Hare'], ['Family', 'Xenophilius Lovegood, editor of The Quibbler'], ['Later', 'Naturalist']],
    bio: [
      'Dreamy, kind and utterly unbothered by what others think, Luna wears radish earrings and believes in Crumple-Horned Snorkacks.',
      'Because she had seen her mother die, she could see the Thestrals. She flew one to the Ministry with Harry, fought at the Department of Mysteries, and stood with Dumbledore’s Army to the end.',
    ],
    card: { cover: 'portrait-luna' },
    magic: { type: 'bubbles', colors: ['#ffb3de', '#b5e8ff', '#fff4a3', '#c7b8ff', '#b8ffcf'] },
  },
  {
    id: 'cho', name: 'Cho Chang', house: 'ravenclaw', actor: 'Katie Leung',
    tagline: 'Ravenclaw Seeker',
    facts: [['Quidditch', 'Seeker'], ['Patronus', 'Swan'], ['Year', 'One above Harry'], ['Member of', 'Dumbledore’s Army']],
    bio: [
      'A gifted Seeker for Ravenclaw, Cho went to the Yule Ball with Cedric Diggory and grieved deeply after his death in the Triwizard Tournament.',
      'She joined Dumbledore’s Army in Harry’s fifth year, learned to conjure a swan Patronus, and came back to fight at the Battle of Hogwarts.',
    ],
    card: { cover: 'portrait-cho' },
    magic: { type: 'stars', colors: ['#9ec5ff', '#e3ecff', '#5f8de8', '#ffffff'] },
  },
  {
    id: 'flitwick', name: 'Filius Flitwick', house: 'ravenclaw', actor: 'Warwick Davis',
    tagline: 'Master of Charms',
    quote: 'Swish and flick!',
    facts: [['Taught', 'Charms'], ['Role', 'Head of Ravenclaw'], ['Known for', 'Duelling champion in his youth']],
    bio: [
      'Tiny, cheerful and a former duelling champion, Professor Flitwick taught every Hogwarts student their first Levitation Charm, standing on a pile of books to see over his desk.',
      'When Voldemort attacked the castle, he helped raise the protective enchantments around Hogwarts and duelled Death Eaters in the Great Hall.',
    ],
    card: { cover: 'portrait-flitwick' },
    magic: { type: 'stars', colors: ['#946b2d', '#d4a857', '#3a5cbf', '#cfd8ff'] },
  },
  {
    id: 'lockhart', name: 'Gilderoy Lockhart', house: 'ravenclaw', actor: 'Kenneth Branagh',
    tagline: 'Order of Merlin, Third Class',
    quote: 'Celebrity is as celebrity does.',
    facts: [['Wand', 'Cherry, dragon heartstring, 9″'], ['Taught', 'Defence Against the Dark Arts, 1992–93'], ['Award', 'Witch Weekly’s Most-Charming-Smile, five times']],
    bio: [
      'Best-selling author and owner of a dazzling smile, Lockhart built his fame on other wizards’ deeds, wiping their memories so he could claim the credit.',
      'In the Chamber of Secrets he tried to Obliviate Harry and Ron with Ron’s broken wand. The charm backfired, and he ended up in St Mungo’s, happily signing autographs.',
    ],
    card: { cover: 'portrait-lockhart' },
    magic: { type: 'hearts', colors: ['#c89bff', '#ffd86b', '#ff9ad5', '#ffffff'] },
  },

  // ---------------- Hufflepuff ----------------
  {
    id: 'cedric', name: 'Cedric Diggory', house: 'hufflepuff', actor: 'Robert Pattinson',
    tagline: 'Hogwarts champion',
    facts: [['Born', '1977'], ['Wand', 'Ash, unicorn hair, 12¼″'], ['Champion', 'Triwizard Tournament, 1994'], ['Quidditch', 'Captain and Seeker']],
    bio: [
      'Handsome, fair and well liked, Cedric was chosen by the Goblet of Fire as the Hogwarts champion in the Triwizard Tournament.',
      'He and Harry chose to take the cup together, and it carried them to the graveyard at Little Hangleton, where Wormtail killed him on Voldemort’s order.',
    ],
    card: { cover: 'portrait-cedric' },
    magic: { type: 'sparks', colors: ['#ecb939', '#fff1b3', '#f5d061', '#ffffff'] },
  },
  {
    id: 'newt', name: 'Newt Scamander', house: 'hufflepuff', actor: 'Eddie Redmayne',
    tagline: 'Magizoologist',
    quote: 'My philosophy is that worrying means you suffer twice.',
    facts: [['Born', '1897'], ['Profession', 'Magizoologist'], ['Wrote', 'Fantastic Beasts and Where to Find Them']],
    bio: [
      'Expelled from Hogwarts (Dumbledore spoke up for him), Newt devoted his life to studying and protecting magical creatures.',
      'In 1926 he arrived in New York with a suitcase full of them. When a Niffler escaped, he was drawn into the fight against Gellert Grindelwald.',
    ],
    card: { cover: 'portrait-newt' },
    magic: { type: 'coins', colors: ['#ffd24a', '#f2b705', '#ffe999', '#c78f00'] },
  },
  {
    id: 'tonks', name: 'Nymphadora Tonks', house: 'hufflepuff', actor: 'Natalia Tena',
    tagline: 'Metamorphmagus and Auror',
    quote: 'Wotcher, Harry!',
    facts: [['Ability', 'Metamorphmagus'], ['Profession', 'Auror'], ['Patronus', 'Wolf'], ['Member of', 'The Order of the Phoenix']],
    bio: [
      'Clumsy, funny and fearless, Tonks could change her appearance at will, and she usually chose bubble-gum pink hair. Just don’t call her Nymphadora.',
      'She guarded Harry for the Order of the Phoenix, married Remus Lupin, and died fighting at the Battle of Hogwarts, leaving behind their son Teddy.',
    ],
    card: { cover: 'portrait-tonks' },
    magic: { type: 'sparks', colors: ['#ff4fa3', '#ff8ac9', '#b84dff', '#6ee7ff'], cycle: true },
  },
  {
    id: 'sprout', name: 'Pomona Sprout', house: 'hufflepuff', actor: 'Miriam Margolyes',
    tagline: 'Head of Hufflepuff',
    quote: 'Earmuffs on!',
    facts: [['Taught', 'Herbology'], ['Role', 'Head of Hufflepuff'], ['Known for', 'Greenhouse Three']],
    bio: [
      'Squat, kindly and usually covered in soil, Professor Sprout taught Herbology in the greenhouses behind the castle.',
      'In Harry’s second year she raised the Mandrakes whose draught revived the students petrified by the Basilisk, and she defended Hogwarts with her plants in the final battle.',
    ],
    card: { cover: 'portrait-sprout' },
    magic: { type: 'leaves', colors: ['#6a994e', '#a7c957', '#386641', '#f2e8cf'] },
  },
];
