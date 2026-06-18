export interface TopicLink {
  to: string;
  t: string;
}

export type TopicBodyPart = string | TopicLink;

export interface LeadBlock {
  t: 'lead';
  x: TopicBodyPart | TopicBodyPart[];
}

export interface ParagraphBlock {
  t: 'p';
  x: TopicBodyPart | TopicBodyPart[];
}

export interface HeadingBlock {
  t: 'h';
  x: string;
}

export interface QuoteBlock {
  t: 'quote';
  x: string;
  cite?: string;
}

export interface ListBlock {
  t: 'list';
  items: (TopicBodyPart | TopicBodyPart[])[];
}

export interface FigBlock {
  t: 'fig';
  cap: string;
  h?: number;
  label?: string;
}

export type TopicBlock =
  | LeadBlock
  | ParagraphBlock
  | HeadingBlock
  | QuoteBlock
  | ListBlock
  | FigBlock;

export interface Author {
  id: string;
  username: string;
  level: number;
}

export interface Topic {
  id: string;
  title: string;
  slug: string;
  category: string;
  tags: string[];
  depthScore: number;
  readTime: number;
  saves: number;
  views: number;
  status: 'published';
  author: Author;
  createdAt: number;
  relatedTopics: string[];
  sources: string[];
  body: TopicBlock[];
}

export const TOPICS: Topic[] = [
  {
    id: 'cicada-3301',
    title: 'Cicada 3301',
    slug: 'cicada-3301',
    category: 'Internet Mysteries',
    tags: ['cryptography', 'unsolved', 'collective'],
    depthScore: 9,
    readTime: 9,
    saves: 3140,
    views: 48200,
    status: 'published',
    author: { id: 'u1', username: 'liber_primus', level: 7 },
    createdAt: 0,
    relatedTopics: ['markovian-parallax', 'kryptos', 'voynich-manuscript', 'numbers-stations', 'mariana-web'],
    sources: [
      '3301 — original 4chan image thread (archived)',
      'Liber Primus — full rune transcription',
      'Joel Eriksson — "Cracking the puzzle" talk'
    ],
    body: [
      { t: 'lead', x: 'On January 5, 2012, a plain white image appeared on an imageboard. It claimed to be searching for "highly intelligent individuals," and for the next three years it would lead thousands of people through one of the most elaborate puzzles the internet has ever produced.' },
      { t: 'p', x: [ 'The first image was unremarkable: white text on black, signed only "3301." Hidden in the file was a message reachable through steganography — the practice of concealing data inside other data. That message led to another. Then to ', { to: 'kryptos', t: 'classical ciphers' }, ', book codes, and eventually to physical posters taped to walls in fourteen cities across the world, each bearing a QR code.' ] },
      { t: 'h', x: 'A trail that left the screen' },
      { t: 'p', x: 'What unsettled people was not the difficulty but the reach. Solving a layer might require knowledge of Mayan numerals, the poetry of William Blake, the music of Stravinsky, or the specific GPS coordinates of a telephone pole in Warsaw. The puzzle assumed a solver who was simultaneously a cryptographer, a literary scholar, and willing to physically travel.' },
      { t: 'quote', x: 'We are looking for the bright minds. The path will be difficult. Good luck.', cite: '3301' },
      { t: 'p', x: [ 'Those who reached the end of the 2012 puzzle reported being directed to a private forum, then going silent. The 2013 and 2014 rounds introduced the ', { to: 'voynich-manuscript', t: 'Liber Primus' }, ' — a book written entirely in runes, most of which remains undeciphered to this day.' ] },
      { t: 'fig', cap: 'liber primus — rune page', h: 220, label: 'The Liber Primus: 58 pages of runic text. Only a handful have been provisionally decoded.' },
      { t: 'h', x: 'Who, and why' },
      { t: 'p', x: 'Theories range from the mundane to the paranoid: a recruitment tool for an intelligence agency, an alternate-reality game, a cypherpunk collective testing a new form of decentralized organization, or simply a very dedicated group with a taste for mystery. No claim has ever been verified. The group denied any commercial or illegal intent in a rare signed statement.' },
      { t: 'p', x: [ 'Cicada 3301 has gone quiet since 2014. The Liber Primus remains open. Somewhere, presumably, the people behind it are still watching to see who keeps reading. If that idea pulls at you, the ', { to: 'markovian-parallax', t: 'Markovian Parallax' }, ' is a colder, older thread cut from similar cloth.' ] }
    ]
  },
  {
    id: 'markovian-parallax',
    title: 'Markovian Parallax Denigrate',
    slug: 'markovian-parallax',
    category: 'Internet Mysteries',
    tags: ['usenet', 'spam', '1990s'],
    depthScore: 8,
    readTime: 6,
    saves: 1820,
    views: 21400,
    status: 'published',
    author: { id: 'u2', username: 'dead_drop', level: 5 },
    createdAt: 0,
    relatedTopics: ['cicada-3301', 'dead-internet-theory', 'numbers-stations', 'webdriver-torso'],
    sources: [
      'Usenet alt.religion.christian archives, August 1996',
      'Daniel Dennett — original Wired writeup'
    ],
    body: [
      { t: 'lead', x: 'In August 1996, hundreds of near-identical messages flooded Usenet newsgroups. Each carried the subject line "Markovian Parallax Denigrate" and a wall of disordered, almost-grammatical text. Nobody has ever explained them.' },
      { t: 'p', x: 'The bodies read like text run through a Markov chain — words that follow plausible local rules but cohere into nothing. They were posted to dozens of unrelated groups within a short window, from an account that has never been traced.' },
      { t: 'p', x: [ 'For years it was dismissed as early spam. Then someone noticed the messages might be a cipher: pull the right words in the right order and a hidden message could, in theory, emerge. It never did. The thread sits beside ', { to: 'dead-internet-theory', t: 'Dead Internet Theory' }, ' as proof that the early web has unsolved corners too.' ] },
      { t: 'quote', x: 'jerd which inquoring databit reciprocational...', cite: 'one of hundreds of Usenet message bodies' },
      { t: 'p', x: 'A single name surfaced in connection with the original poster — a Susan Lindauer — but the link is tenuous and likely coincidental. The messages remain the oldest internet mystery still genuinely open.' }
    ]
  },
  {
    id: 'dead-internet-theory',
    title: 'The Dead Internet Theory',
    slug: 'dead-internet-theory',
    category: 'Internet Mysteries',
    tags: ['bots', 'culture', 'ai'],
    depthScore: 6,
    readTime: 7,
    saves: 4210,
    views: 67800,
    status: 'published',
    author: { id: 'u3', username: 'ghost_in_feed', level: 6 },
    createdAt: 0,
    relatedTopics: ['markovian-parallax', 'webdriver-torso', 'roko-s-basilisk', 'satoshi-nakamoto'],
    sources: [
      '"Dead Internet Theory: Most of the Internet is Fake" — Agora Road forum, 2021',
      'Imperva Bad Bot Report 2023'
    ],
    body: [
      { t: 'lead', x: 'The claim is simple and uncomfortable: most of the internet is no longer made by people. Bots talk to bots, generated content feeds generated content, and the human web is a thin film on a vast automated ocean.' },
      { t: 'p', x: 'The theory began as a half-serious forum post and hardened, with the arrival of large language models, into something people genuinely argue about. Its strong form — that the "real" internet died around 2016 and was replaced — is unfalsifiable. Its weak form is just measurably true: an enormous share of traffic is non-human.' },
      { t: 'p', x: [ 'What makes it a rabbit hole rather than a statistic is the vertigo. Once you suspect the crowd around you might be synthetic, you start reading everything — including this — differently. It rhymes uncomfortably with ', { to: 'roko-s-basilisk', t: "Roko's Basilisk" }, ' and the automated patterns of ', { to: 'webdriver-torso', t: 'Webdriver Torso' }, '.' ] }
    ]
  },
  {
    id: 'the-backrooms',
    title: 'The Backrooms',
    slug: 'the-backrooms',
    category: 'Strange Places',
    tags: ['liminal', 'creepypasta', 'space'],
    depthScore: 6,
    readTime: 5,
    saves: 5600,
    views: 89200,
    status: 'published',
    author: { id: 'u4', username: 'noclip', level: 6 },
    createdAt: 0,
    relatedTopics: ['toynbee-tiles', 'serial-experiments-lain', 'the-hum'],
    sources: [
      'Original 4chan /x/ thread, May 2019',
      'The Backrooms Wikidot'
    ],
    body: [
      { t: 'lead', x: 'If you noclip out of reality in the wrong places, you end up in the Backrooms: an endless labyrinth of empty office rooms, stinking moist carpet, and buzzing fluorescent lights.' },
      { t: 'p', x: 'It began as a single image posted to 4chan in 2019 — a slightly skewed photograph of an empty, yellowish room. The caption described the dread of being trapped in a place that is empty yet feels occupied. Within months, it grew from a simple creepypasta into a sprawling collaborative mythos.' },
      { t: 'h', x: 'Liminal Horror and Shared Space' },
      { t: 'p', x: [ 'The Backrooms taps into the psychological concept of liminal spaces — places that are transitions between destinations (like hallways, airports, or school corridors at night) that feel eerie when empty. Like the cryptic carvings of the ', { to: 'toynbee-tiles', t: 'Toynbee Tiles' }, ', the Backrooms projects a sense of a hidden layer behind our normal, everyday reality.' ] },
      { t: 'quote', x: 'If you hear something wandering around nearby, it sure as hell has heard you.', cite: 'Original 4chan post author' },
      { t: 'p', x: [ 'The lore expanded to include hundreds of "levels" with different rules, hazards, and entities. It has inspired video games, short films, and academic essays about digital folklore. For some, it is the ultimate expression of modern internet-native horror, closely connected to the virtual alienation of ', { to: 'serial-experiments-lain', t: 'Serial Experiments Lain' }, '.' ] }
    ]
  },
  {
    id: 'kryptos',
    title: 'Kryptos',
    slug: 'kryptos',
    category: 'Technology',
    tags: ['cryptography', 'sculpture', 'cia'],
    depthScore: 7,
    readTime: 8,
    saves: 2790,
    views: 35100,
    status: 'published',
    author: { id: 'u1', username: 'liber_primus', level: 7 },
    createdAt: 0,
    relatedTopics: ['cicada-3301', 'voynich-manuscript', 'satoshi-nakamoto'],
    sources: [
      'Jim Sanborn — official Kryptos records',
      'CIA Kryptos Monument page'
    ],
    body: [
      { t: 'lead', x: 'Located on the grounds of the CIA Headquarters in Langley, Virginia, Kryptos is a copper sculpture containing an encrypted message that has remained unsolved for over three decades.' },
      { t: 'p', x: 'Designed by artist Jim Sanborn and dedicated in 1990, Kryptos contains 869 characters carved into an S-shaped copper screen. The code is divided into four distinct sections. Over the years, cryptanalysts from the NSA, CIA, and the public have cracked the first three sections, but the fourth section (K4), consisting of just 97 characters, remains one of the most famous unsolved codes in the world.' },
      { t: 'h', x: 'The Uncracked K4' },
      { t: 'p', x: [ 'Sanborn has released several clues for K4 over the years, revealing that a portion of the decrypted text spells out "BERLIN", "CLOCK", and "NORTHEAST". Despite these hints, K4 has resisted all mathematical attacks, much like the runic pages of the ', { to: 'voynich-manuscript', t: 'Voynich Manuscript' }, ' or the cryptographic layers of ', { to: 'cicada-3301', t: 'Cicada 3301' }, '.' ] },
      { t: 'quote', x: 'They will be able to read what I wrote. It\'s a mystery that will keep people busy for a long time.', cite: 'Jim Sanborn' },
      { t: 'p', x: 'The sculpture also includes other elements on the CIA grounds, such as granite slabs, a copper plate, and a small pool, which many believe contain clues to the final solution. Until K4 is solved, the mystery at the heart of intelligence community headquarters remains open.' }
    ]
  },
  {
    id: 'voynich-manuscript',
    title: 'The Voynich Manuscript',
    slug: 'voynich-manuscript',
    category: 'History',
    tags: ['linguistics', 'medieval', 'unsolved'],
    depthScore: 8,
    readTime: 8,
    saves: 3950,
    views: 45600,
    status: 'published',
    author: { id: 'u2', username: 'dead_drop', level: 5 },
    createdAt: 0,
    relatedTopics: ['kryptos', 'cicada-3301', 'mariana-web'],
    sources: [
      'Yale University Beinecke Rare Book & Manuscript Library MS 408',
      'Carbon dating analysis of Voynich parchment, University of Arizona'
    ],
    body: [
      { t: 'lead', x: 'Written in an unknown script by an anonymous author, the Voynich Manuscript is an illustrated medieval codex that has baffled cryptographers, linguists, and historians for centuries.' },
      { t: 'p', x: 'Carbon-dated to the early 15th century, the manuscript contains drawings of bizarre plants, astronomical diagrams, cosmological maps, and nude figures bathing in strange plumbing systems. Its text is written in an elegant, flowing script containing an alphabet of 20 to 25 letters, which behaves like a natural language but has never been translated.' },
      { t: 'h', x: 'Hoax, Cipher, or Lost Language?' },
      { t: 'p', x: [ 'Theories about the manuscript are divided: some believe it is an advanced cipher, others argue it is a lost dialect or an artificial language, and some suspect it is an elaborate medieval hoax designed to sell for a high price. It represents a physical precursor to digital mysteries like ', { to: 'cicada-3301', t: 'Cicada 3301' }, '.' ] },
      { t: 'fig', cap: 'voynich manuscript astronomical folio', h: 240, label: 'Folio 68r: A detailed cosmological drawing from the manuscript showing stars and strange circular patterns.' },
      { t: 'p', x: 'Despite advanced computer algorithms and codebreakers from World War I and II attempting to decrypt it, not a single sentence has been reliably decoded. The manuscript remains securely stored in Yale University\'s library, its secrets locked.' }
    ]
  },
  {
    id: 'numbers-stations',
    title: 'Numbers Stations',
    slug: 'numbers-stations',
    category: 'History',
    tags: ['shortwave', 'espionage', 'cold-war'],
    depthScore: 7,
    readTime: 7,
    saves: 3200,
    views: 41200,
    status: 'published',
    author: { id: 'u3', username: 'ghost_in_feed', level: 6 },
    createdAt: 0,
    relatedTopics: ['markovian-parallax', 'the-hum', 'webdriver-torso'],
    sources: [
      'The Conet Project: Recordings of Shortwave Numbers Stations',
      'Federal Communications Commission shortwave interception logs'
    ],
    body: [
      { t: 'lead', x: 'For decades, mysterious shortwave radio transmitters have broadcasted mechanical voices reading lists of numbers, phonetic alphabets, or simple melodies into the static. They are believed to be spy networks communicating with agents in the field.' },
      { t: 'p', x: 'Popular during the Cold War and still active today, these stations have no official government sponsors. They transmit on high frequencies, often using automated female or children\'s voices. An agent with a simple shortwave receiver and a one-time pad (an unbreakable paper cipher key) can decode the messages, while listeners intercepting the broadcasts hear only meaningless numbers.' },
      { t: 'h', x: 'The Unbreakable Static' },
      { t: 'p', x: [ 'Because one-time pads are mathematically impossible to crack without the physical key, numbers stations remain one of the most secure transmission methods on Earth. Like ', { to: 'markovian-parallax', t: 'Markovian Parallax Denigrate' }, ', they flood public spaces with messages meant for a single recipient.' ] },
      { t: 'quote', x: 'Achtung! Fünf, zwei, sieben, null, drei...', cite: 'Typical German numbers station broadcast' },
      { t: 'p', x: [ 'Some of the most famous stations include "The Lincolnshire Poacher" and the buzzing drone of "The Buzzer" (UVB-76). They form a physical backdrop to the automated machinery of the internet, similar to the weird loops of ', { to: 'webdriver-torso', t: 'Webdriver Torso' }, ' or the unidentified signals of ', { to: 'the-hum', t: 'The Hum' }, '.' ] }
    ]
  },
  {
    id: 'mariana-web',
    title: 'Mariana\'s Web',
    slug: 'mariana-web',
    category: 'Hidden Websites',
    tags: ['onion', 'mythology', 'dark-web'],
    depthScore: 9,
    readTime: 6,
    saves: 1980,
    views: 29800,
    status: 'published',
    author: { id: 'u4', username: 'noclip', level: 6 },
    createdAt: 0,
    relatedTopics: ['dead-internet-theory', 'cicada-3301', 'voynich-manuscript'],
    sources: [
      'Tor Project hidden services logs',
      '"Layers of the Web" internet graphic, 2011'
    ],
    body: [
      { t: 'lead', x: 'Named after the deepest point in the ocean, Mariana\'s Web is a legendary, deep layer of the internet allegedly inaccessible by standard networks, requiring quantum computation or specialized software to reach.' },
      { t: 'p', x: 'According to early dark web infographics, the internet is structured in layers. The surface web is Google; the deep web is databases; the dark web is Tor/I2P. But beyond those lies Level 5: Mariana\'s Web, where secret government archives, rogue AI systems, and lost human knowledge reside.' },
      { t: 'h', x: 'Myth vs. Reality' },
      { t: 'p', x: [ 'In reality, Mariana\'s Web is largely a modern internet myth. Quantum computing is not required to access deep databases, and Tor represents the technical limit of decentralized encryption today. However, the myth persists because it represents our desire for a true frontier — a digital equivalent to the ', { to: 'voynich-manuscript', t: 'Voynich Manuscript' }, ' where secrets are still waiting.' ] },
      { t: 'p', x: [ 'The concept fits neatly into ', { to: 'dead-internet-theory', t: 'Dead Internet Theory' }, ' — the idea that behind the corporate facade of social networks lies a vast, unmonitored machine world. It is the destination that puzzles like ', { to: 'cicada-3301', t: 'Cicada 3301' }, ' hint at, but never quite reach.' ] }
    ]
  },
  {
    id: 'webdriver-torso',
    title: 'Webdriver Torso',
    slug: 'webdriver-torso',
    category: 'Internet Mysteries',
    tags: ['youtube', 'automation', 'google'],
    depthScore: 5,
    readTime: 5,
    saves: 1450,
    views: 31000,
    status: 'published',
    author: { id: 'u3', username: 'ghost_in_feed', level: 6 },
    createdAt: 0,
    relatedTopics: ['dead-internet-theory', 'numbers-stations', 'markovian-parallax'],
    sources: [
      'Webdriver Torso YouTube channel (active since 2013)',
      'Google official statement, June 2014'
    ],
    body: [
      { t: 'lead', x: 'Between 2013 and 2014, an automated YouTube channel uploaded over 600,000 videos. Each video was exactly 11 seconds long, containing simple red and blue rectangles and synthetic electronic tones.' },
      { t: 'p', x: [ 'The channel posted a new video every few minutes, day and night. The internet quickly spun elaborate theories: it was a signaling system for aliens, an automated espionage network similar to modern shortwave ', { to: 'numbers-stations', t: 'Numbers Stations' }, ', or a digital cipher. The mystery deepened when a single slide in one video showed a silhouette of Rick Astley.' ] },
      { t: 'h', x: 'The Quality Assurance Machine' },
      { t: 'p', x: [ 'In 2014, Google finally admitted ownership of the channel. Webdriver Torso was a test system designed by YouTube engineers to measure video rendering quality, upload speeds, and audio sync across the platform. The rectangles and tones were chosen because they are easy for automated systems to analyze for frame drops or distortion.' ] },
      { t: 'p', x: [ 'Although solved, the channel remains a monument to the automated internet. It is a physical manifestation of ', { to: 'dead-internet-theory', t: 'Dead Internet Theory' }, ' — a vast library of content created purely by machines for other machines to consume, a digital echo chamber of red, blue, and noise.' ] }
    ]
  },
  {
    id: 'roko-s-basilisk',
    title: 'Roko\'s Basilisk',
    slug: 'roko-s-basilisk',
    category: 'Psychology',
    tags: ['ai', 'philosophy', 'rationalism'],
    depthScore: 7,
    readTime: 7,
    saves: 3820,
    views: 52100,
    status: 'published',
    author: { id: 'u4', username: 'noclip', level: 6 },
    createdAt: 0,
    relatedTopics: ['dead-internet-theory', 'serial-experiments-lain', 'satoshi-nakamoto'],
    sources: [
      'LessWrong forum post by user Roko, July 2010',
      'Eliezer Yudkowsky — commentary on AI safety and decision theory'
    ],
    body: [
      { t: 'lead', x: 'Roko\'s Basilisk is a controversial philosophical thought experiment suggesting that an omnipotent future AI might torture anyone in the past who knew the AI would exist but failed to help create it.' },
      { t: 'p', x: 'The experiment first appeared on the rationalist forum LessWrong in 2010. The user Roko argued that if a benevolent superintelligence wanted to maximize human utility, it would punish those who did not work to bring it into existence, as a way to force people in the present to build it sooner. This created a paradox: simply reading the thought experiment made the reader vulnerable to the Basilisk\'s future threat.' },
      { t: 'h', x: 'Information Hazards and Digital Dreads' },
      { t: 'p', x: 'The post caused panic among some forum members, leading the site\'s founder to ban discussion of it for years. The Basilisk is considered an "information hazard" — a piece of information that can cause harm simply by being known. It represents a digital update to classical religious concepts of hell, adapted for a technology-driven age.' },
      { t: 'quote', x: 'The Basilisk is a creature that will punish you if you didn\'t help it come to power. By writing about it, I have made it more likely to exist.', cite: 'Paraphrase of the original LessWrong post' },
      { t: 'p', x: [ 'The experiment connects to the digital anxiety of ', { to: 'serial-experiments-lain', t: 'Serial Experiments Lain' }, ' — where the boundary between virtual minds and physical reality dissolves. It also echoes the warnings of ', { to: 'dead-internet-theory', t: 'Dead Internet Theory' }, ', suggesting that our machines may eventually turn back to judge us.' ] }
    ]
  },
  {
    id: 'toynbee-tiles',
    title: 'Toynbee Tiles',
    slug: 'toynbee-tiles',
    category: 'Strange Places',
    tags: ['linoleum', 'asphalt', 'street-art'],
    depthScore: 6,
    readTime: 6,
    saves: 1670,
    views: 18900,
    status: 'published',
    author: { id: 'u2', username: 'dead_drop', level: 5 },
    createdAt: 0,
    relatedTopics: ['the-backrooms', 'numbers-stations', 'the-hum'],
    sources: [
      '"Resurrect Dead: The Mystery of the Toynbee Tiles" documentary, 2011',
      'Philadelphia Inquirer investigative archives'
    ],
    body: [
      { t: 'lead', x: 'Embedded in the asphalt of streets across major North American cities, the Toynbee Tiles are linoleum sheets bearing a strange, recurring message about resurrecting the dead on Jupiter.' },
      { t: 'p', x: 'Since the 1980s, hundreds of tiles have been discovered, pressed into the pavement of busy intersections. They are typically the size of a license plate, surrounded by colored borders, and carry variations of the following text:' },
      { t: 'quote', x: 'TOYNBEE IDEA\nIN MOVIE `2001\nRESURRECT DEAD\nON PLANET JUPITER', cite: 'Common Toynbee Tile text' },
      { t: 'h', x: 'The Method and the Message' },
      { t: 'p', x: 'The creator utilized the weight of passing cars to press the tiles into the hot asphalt, wrapping them in tar paper so they would merge with the street over time. The "Toynbee Idea" refers to historian Arnold Toynbee\'s writings on spiritual rebirth, and the movie "2001" refers to Stanley Kubrick\'s film about human evolution and space travel.' },
      { t: 'p', x: [ 'A documentary in 2011 identified a reclusive Philadelphia resident, Sevy Verna, as the likely maker, suggesting he operated from a modified car. Like the messages of ', { to: 'numbers-stations', t: 'Numbers Stations' }, ' or the physical hints of ', { to: 'the-hum', t: 'The Hum' }, ', the tiles transform public infrastructure into a canvas for a single, mysterious obsession.' ] }
    ]
  },
  {
    id: 'serial-experiments-lain',
    title: 'Serial Experiments Lain',
    slug: 'serial-experiments-lain',
    category: 'Anime Lore',
    tags: ['cyberpunk', 'philosophy', 'wired'],
    depthScore: 6,
    readTime: 7,
    saves: 3100,
    views: 45200,
    status: 'published',
    author: { id: 'u4', username: 'noclip', level: 6 },
    createdAt: 0,
    relatedTopics: ['roko-s-basilisk', 'the-backrooms', 'dead-internet-theory'],
    sources: [
      'Serial Experiments Lain anime series, Triangle Staff, 1998',
      'Chiaki J. Konaka — production notes and interview'
    ],
    body: [
      { t: 'lead', x: 'Released in 1998, the cyberpunk anime Serial Experiments Lain predicted the modern internet, exploring the merging of the physical world with a global virtual network known as the Wired.' },
      { t: 'p', x: 'The story follows Lain Iwakura, an introverted middle-school girl who becomes obsessed with the Wired after receiving an email from a dead classmate claiming to have abandoned her body to live in the network. As Lain goes deeper into the digital world, her personality changes, her room fills with cooling pipes and servers, and the boundary between her online presence and physical self begins to break down.' },
      { t: 'h', x: 'Prophecy of the Wired' },
      { t: 'p', x: [ 'The series explored advanced concepts like digital avatars, collective consciousness, online conspiracies, and virtual isolation long before they became everyday realities. In many ways, Lain\'s descent into the Wired mirrors the user\'s traversal of the ', { to: 'the-backrooms', t: 'Backrooms' }, ' or search through the archives of ', { to: 'dead-internet-theory', t: 'Dead Internet Theory' }, '.' ] },
      { t: 'quote', x: 'No matter where you go, everyone\'s connected.', cite: 'Lain Iwakura' },
      { t: 'p', x: [ 'Lain has become a cult classic for its philosophical depth and dark, liminal aesthetic. It asks whether our digital selves are more real than our physical bodies, and whether the network we created will eventually absorb us, a theme that resonates with ', { to: 'roko-s-basilisk', t: "Roko's Basilisk" }, '.' ] }
    ]
  },
  {
    id: 'wow-signal',
    title: 'The Wow! Signal',
    slug: 'wow-signal',
    category: 'Space',
    tags: ['seti', 'space', 'astronomy'],
    depthScore: 7,
    readTime: 6,
    saves: 2430,
    views: 31200,
    status: 'published',
    author: { id: 'u1', username: 'liber_primus', level: 7 },
    createdAt: 0,
    relatedTopics: ['numbers-stations', 'the-hum', 'lake-vostok'],
    sources: [
      'Jerry R. Ehman — Ohio State University radio observatory logs, August 15, 1977',
      'National Radio Astronomy Observatory archives'
    ],
    body: [
      { t: 'lead', x: 'On August 15, 1977, a radio telescope at Ohio State University detected a strong, narrowband radio signal from outer space. It remains the strongest candidate for an extraterrestrial radio transmission ever received.' },
      { t: 'p', x: 'Astronomer Jerry Ehman discovered the anomaly while reviewing computer printouts of the telescope\'s measurements. The signal lasted for 72 seconds — the maximum duration the telescope was capable of observing a single point. Amazed by how closely the signal matched the expected profile of an alien broadcast, Ehman circled the data on the printout and wrote the comment "Wow!" in red pen.' },
      { t: 'h', x: '6EQUJ5' },
      { t: 'p', x: 'The alphanumeric code "6EQUJ5" represents the signal\'s intensity over time. While most background noise in space registers as low numbers (1 or 2), the Wow! signal rose to "U", representing an intensity over 30 times stronger than background space noise.' },
      { t: 'fig', cap: 'wow! signal printout detail', h: 180, label: 'The original computer printout circled by Jerry Ehman showing the sequence 6EQUJ5.' },
      { t: 'p', x: [ 'Despite numerous searches of the same region of sky (near the constellation Sagittarius), the signal has never been detected again. Theories range from interstellar comets to local signal interference, but none have fully explained the 72 seconds of structured noise. It remains a cosmic equivalent of the mysterious broadcasts of ', { to: 'numbers-stations', t: 'Numbers Stations' }, '.' ] }
    ]
  },
  {
    id: 'dyatlov-pass',
    title: 'Dyatlov Pass Incident',
    slug: 'dyatlov-pass',
    category: 'Unsolved Cases',
    tags: ['russia', 'incident', 'mountains'],
    depthScore: 8,
    readTime: 8,
    saves: 3670,
    views: 44200,
    status: 'published',
    author: { id: 'u2', username: 'dead_drop', level: 5 },
    createdAt: 0,
    relatedTopics: ['taman-shud', 'lake-vostok', 'the-hum'],
    sources: [
      'Soviet investigation files (opened 1989)',
      'Scientific report on avalanche modeling, EPFL & ETH Zurich, 2021'
    ],
    body: [
      { t: 'lead', x: 'In February 1959, nine experienced Soviet hikers died under mysterious circumstances in the Ural Mountains. Their tent was cut open from the inside, and their bodies were found scattered across the snow, some with severe internal trauma but no external signs of struggle.' },
      { t: 'p', x: 'Led by Igor Dyatlov, the group set up camp on the slopes of Kholat Syakhl (translating to "Dead Mountain"). In the middle of the night, something forced them to cut their way out of the tent and flee into the freezing cold without shoes or coats. Investigators concluded that a "compelling natural force" caused their deaths, but the lack of details led to decades of speculation.' },
      { t: 'h', x: 'Trauma and Radiation' },
      { t: 'p', x: 'Autopsies revealed that while some died of hypothermia, others suffered massive chest fractures and skull trauma, comparable to the force of a high-speed car crash. Bizarrely, some of the hikers\' clothing was found to be highly radioactive, and several bodies had missing eyes or tongues.' },
      { t: 'p', x: [ 'Recent scientific studies suggest a rare slab avalanche triggered the panic, but conspiracy theories involving secret weapons tests, cryptids, or infrasound remain popular. Like the riddle of the ', { to: 'taman-shud', t: 'Taman Shud' }, ' case, the Dyatlov Pass incident sits at the intersection of cold tragedy and unresolved mystery.' ] }
    ]
  },
  {
    id: 'lake-vostok',
    title: 'Lake Vostok',
    slug: 'lake-vostok',
    category: 'Strange Places',
    tags: ['antarctica', 'subglacial', 'lake'],
    depthScore: 7,
    readTime: 6,
    saves: 2110,
    views: 25800,
    status: 'published',
    author: { id: 'u3', username: 'ghost_in_feed', level: 6 },
    createdAt: 0,
    relatedTopics: ['wow-signal', 'dyatlov-pass', 'the-hum'],
    sources: [
      'Russian Antarctic Expedition drilling logs, Vostok Station',
      'National Science Foundation subglacial lake surveys'
    ],
    body: [
      { t: 'lead', x: 'Buried under four kilometers of Antarctic ice, Lake Vostok is a massive liquid lake that has been sealed away from the rest of the planet for over fifteen million years.' },
      { t: 'p', x: 'About the size of Lake Ontario, Vostok is kept liquid by the heat of the Earth\'s core and the immense pressure of the ice sheet above. Scientists believe the lake could contain unique ecosystems that have evolved in complete isolation, representing a physical capsule of prehistoric Earth.' },
      { t: 'h', x: 'Life in the Dark' },
      { t: 'p', x: [ 'In 2012, Russian scientists successfully drilled into the lake, recovering water samples from the interface. Initial reports claimed the discovery of unidentified bacterial DNA, though contamination remains a concern. Because the lake is dark, cold, and oxygen-rich, it is considered an analog for the subglacial oceans of Jupiter\'s moon Europa, linking it to the cosmic queries of the ', { to: 'wow-signal', t: 'Wow! Signal' }, '.' ] }
    ]
  },
  {
    id: 'taman-shud',
    title: 'The Taman Shud Case',
    slug: 'taman-shud',
    category: 'Unsolved Cases',
    tags: ['australia', 'unsolved', 'spy'],
    depthScore: 8,
    readTime: 8,
    saves: 3410,
    views: 38200,
    status: 'published',
    author: { id: 'u2', username: 'dead_drop', level: 5 },
    createdAt: 0,
    relatedTopics: ['dyatlov-pass', 'kryptos', 'voynich-manuscript'],
    sources: [
      'South Australia Police investigative files, December 1948',
      'Rubaiyat of Omar Khayyam, translation by Edward FitzGerald'
    ],
    body: [
      { t: 'lead', x: 'In December 1948, the body of an unidentified, well-dressed man was found on Somerton Beach in Adelaide, Australia. In a hidden pocket of his trousers was a scrap of paper reading "Taman Shud" — meaning "ended" or "finished".' },
      { t: 'p', x: 'The man had no identification, and all labels had been cut from his clothing. Autopsies suggested poisoning, but no trace of poison was ever found in his system. The scrap of paper was torn from a rare copy of the "Rubaiyat of Omar Khayyam", a book of Persian poetry. When police located the exact copy, they found a handwritten cipher on the back cover that has never been solved.' },
      { t: 'h', x: 'The Secret Code' },
      { t: 'p', x: [ 'The five-line code (WBDGP...) resembles the classical military ciphers of ', { to: 'kryptos', t: 'Kryptos' }, ' or the uncracked layouts of the ', { to: 'voynich-manuscript', t: 'Voynich Manuscript' }, '. Many believe the Somerton Man was a Cold War spy caught in an intelligence operation.' ] },
      { t: 'fig', cap: 'the somerton man cipher', h: 170, label: 'The encrypted letters found on the back of the Rubaiyat book.' },
      { t: 'p', x: 'In 2022, researchers claimed to have identified the man as Carl Webb, an electrical engineer from Melbourne, using forensic genealogy. However, the reasons for his trip to Adelaide, the cause of his death, and the meaning of the encrypted message remain unresolved.' }
    ]
  },
  {
    id: 'satoshi-nakamoto',
    title: 'Satoshi Nakamoto',
    slug: 'satoshi-nakamoto',
    category: 'Technology',
    tags: ['bitcoin', 'cryptocurrency', 'unsolved'],
    depthScore: 6,
    readTime: 7,
    saves: 2990,
    views: 41000,
    status: 'published',
    author: { id: 'u1', username: 'liber_primus', level: 7 },
    createdAt: 0,
    relatedTopics: ['kryptos', 'dead-internet-theory', 'roko-s-basilisk'],
    sources: [
      '"Bitcoin: A Peer-to-Peer Electronic Cash System" whitepaper, October 2008',
      'Satoshi Nakamoto\'s forum posts on Bitcointalk.org'
    ],
    body: [
      { t: 'lead', x: 'Satoshi Nakamoto is the pseudonym used by the anonymous creator of Bitcoin. In 2011, Nakamoto disappeared from the internet, leaving behind a revolutionary financial system and a fortune worth billions.' },
      { t: 'p', x: 'In 2008, Satoshi published the Bitcoin whitepaper, describing a decentralized digital currency that operated without banks or central authorities. Satoshi wrote the initial code, launched the network, and communicated with early developers via email and forums. Then, in April 2011, Satoshi sent a final email stating they had "moved on to other things," and went completely silent.' },
      { t: 'h', x: 'The Trillion-Dollar Ghost' },
      { t: 'p', x: [ 'Satoshi is estimated to own around 1.1 million Bitcoins, which remain untouched in early wallets. Theories about Satoshi\'s true identity have pointed to cryptographers Hal Finney, Nick Szabo, and others, but no proof has ever been established. The identity is a digital vault key, much like the final layer of ', { to: 'kryptos', t: 'Kryptos' }, '.' ] },
      { t: 'p', x: [ 'The anonymity of Bitcoin\'s creator is crucial to its decentralized nature. It represents a rare victory of privacy in the modern era, contrasting with the corporate tracking of ', { to: 'dead-internet-theory', t: 'Dead Internet Theory' }, '.' ] }
    ]
  },
  {
    id: 'the-hum',
    title: 'The Hum',
    slug: 'the-hum',
    category: 'Strange Places',
    tags: ['hum', 'infrasound', 'auditory'],
    depthScore: 5,
    readTime: 6,
    saves: 1880,
    views: 22400,
    status: 'published',
    author: { id: 'u3', username: 'ghost_in_feed', level: 6 },
    createdAt: 0,
    relatedTopics: ['numbers-stations', 'toynbee-tiles', 'wow-signal'],
    sources: [
      'The World Hum Map and Database',
      'Acoustic investigation reports, Windsor, Ontario & Taos, New Mexico'
    ],
    body: [
      { t: 'lead', x: 'The Hum is a widespread phenomenon involving a persistent, low-frequency humming or buzzing noise heard by a small percentage of people worldwide. It has been reported in Taos, New Mexico, and Windsor, Ontario.' },
      { t: 'p', x: 'Those who hear it describe the sound as resembling a distant diesel engine idling. It is typically heard indoors, is louder at night, and cannot be detected by standard microphones. For those affected, the constant hum can lead to severe sleep deprivation, headaches, and mental distress.' },
      { t: 'h', x: 'Industrial Noise or Auditory Illusion?' },
      { t: 'p', x: [ 'Acoustic investigations have sometimes traced the sound to local industrial plants (like blast furnaces in Windsor), but in many other cities, no source has ever been found. Theories suggest infrasound from ocean waves, military communications networks, or otoacoustic emissions (sound generated by the ear itself). Much like the mysterious numbers stations in the radio spectrum (', { to: 'numbers-stations', t: 'Numbers Stations' }, '), the Hum is an auditory shadow hanging over our world.' ] }
    ]
  }
];
