import type { Lesson } from '../../types/lesson';

export const kidsAlphabetEnLessonEn: Lesson = {
  id: 'demo-kids-a-to-z-alphabets',
  title: 'A to Z Alphabets for Kids: How Letters Look & Sound',
  topic: 'A to Z Alphabets for Kids',
  description:
    'A fun, colorful visual journey through all 26 English letters A to Z! Explore the 5 vowels, tap every letter tile from A to Z, compare capital and small shapes, and blend your first words.',
  category: 'kids',
  language: 'en',
  difficulty: 'beginner',
  durationMinutes: 5,
  learningObjectives: [
    'Recognize all 5 magical vowels (A, E, I, O, U) and their everyday picture words.',
    'See and tap all 26 letters from A to Z with clear phonics sounds and examples.',
    'Compare Capital (Uppercase) and Small (Lowercase) letter pairs easily.',
    'Blend single letters together to read simple 3-letter words like CAT and SUN.',
  ],
  introduction:
    'Welcome, young explorer! Every word in every storybook is built from the 26 friendly letters of the English alphabet. Tap each letter tile below to see how it looks, hear what sound it makes, and discover its matching picture word!',
  realWorldExamples: [
    'Spotting A, B, C letters on colorful street signs, toy blocks, and storybooks.',
    'Singing the A-to-Z Alphabet Song while pointing at each letter tile.',
    'Reading your own name and simple 3-letter words on labels.',
  ],
  summary:
    'With 5 vowels and 21 consonants making 26 letters from A to Z, every word becomes a fun puzzle waiting to be sounded out!',
  isDemo: true,
  createdAt: 1765000021000,
  updatedAt: 1765000021000,
  scenes: [
    {
      id: 'kid-en-s1',
      order: 1,
      title: 'Meet the 5 Magical Vowels: A, E, I, O, U',
      summary: 'The five special superhero letters found inside almost every English word!',
      detailedExplanation:
        'Out of the 26 letters, five letters have a super-special job: A, E, I, O, and U! They are called Vowels. You open your mouth wide to sing them—A for Apple, E for Elephant, I for Igloo, O for Octopus, and U for Umbrella. Try finding one of these five stars inside your own name!',
      narrationScript:
        'Welcome to the alphabet! First, let us meet the five magical vowels: A for Apple, E for Elephant, I for Igloo, O for Octopus, and U for Umbrella. Almost every English word has at least one vowel inside!',
      subtitleSentences: [
        'Welcome to the alphabet! First, let us meet the five magical vowels: A for Apple, E for Elephant, I for Igloo, O for Octopus, and U for Umbrella.',
        'Almost every English word has at least one vowel inside!',
      ],
      keyConcepts: ['5 Vowels: A, E, I, O, U', 'Open Mouth Sounds', 'Vowels in Every Word'],
      terminology: [
        { term: 'Vowel', definition: 'One of the 5 special letters (A, E, I, O, U) that gives words their voice.' },
      ],
      realWorldExample: 'Look at words like CAT (A), BED (E), PIG (I), DOG (O), SUN (U)—each one has a vowel in the middle!',
      storyAnalogy: {
        storyTitle: 'The Five Singing Stars of Word Land',
        narrative:
          'Imagine Word Land is a choir. The 5 Vowels (A, E, I, O, U) are the lead singers holding words together so every word can be sung clearly out loud!',
      },
      knowledgeCheck: {
        question: 'Which group shows all 5 English vowels?',
        options: ['A, E, I, O, U', 'B, C, D, F, G', 'X, Y, Z, A, B'],
        correctIndex: 0,
        explanation: 'A, E, I, O, and U are the five English vowels!',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Highlight each of the 5 vowel letter tiles with kid-friendly picture words.',
      visualData: {
        formula: 'The 5 Magical Vowels · A · E · I · O · U',
        nodes: [
          { id: 'va', label: 'A a', sublabel: 'Apple · /æ/', role: 'core', highlight: true, description: 'A is for Apple! Open your mouth wide and say "ah-pple".' },
          { id: 've', label: 'E e', sublabel: 'Elephant · /ɛ/', role: 'core', description: 'E is for Elephant! Say "eh-lephant" with a gentle smile.' },
          { id: 'vi', label: 'I i', sublabel: 'Igloo · /ɪ/', role: 'core', description: 'I is for Igloo! Quick, bright "ih-gloo" sound.' },
          { id: 'vo', label: 'O o', sublabel: 'Octopus · /ɒ/', role: 'core', description: 'O is for Octopus! Make a round "O" shape with your lips!' },
          { id: 'vu', label: 'U u', sublabel: 'Umbrella · /ʌ/', role: 'core', description: 'U is for Umbrella! Short cheerful "uh-mbrella" sound.' },
        ],
      },
    },
    {
      id: 'kid-en-s2',
      order: 2,
      title: 'Letters A to M: First Half of the Alphabet',
      summary: 'See, tap, and learn all 13 letters from A (Apple) through M (Monkey).',
      detailedExplanation:
        'Let us walk through the first 13 letters from A to M! Look closely at each capital and small letter shape. Tap any card to read its fun picture word and sound out loud: A for Apple, B for Ball, C for Cat, D for Dog, E for Elephant, F for Fish, G for Grapes, H for Hat, I for Ice Cream, J for Jug, K for Kite, L for Lion, and M for Monkey!',
      narrationScript:
        'Now let us explore the first thirteen letters, A through M! Watch the spotlight bounce from A for Apple, B for Ball, C for Cat, all the way to L for Lion and M for Monkey.',
      subtitleSentences: [
        'Now let us explore the first thirteen letters, A through M!',
        'Watch the spotlight bounce from A for Apple, B for Ball, C for Cat, all the way to L for Lion and M for Monkey.',
      ],
      keyConcepts: ['Letters A through M (13 Letters)', 'Initial Letter Sounds', 'Capital & Small Pairs'],
      terminology: [
        { term: 'Phonics Sound', definition: 'The crisp mouth sound a letter makes at the start of a word (like /b/ in Ball).' },
      ],
      realWorldExample: 'Can you spot items starting with A, B, or C right around your room—like an Apple, Book, or Cup?',
      storyAnalogy: {
        storyTitle: 'Thirteen Friendly Stepping Stones',
        narrative:
          'Picture hopping across 13 colorful stepping stones across a bright garden stream—each stone lights up with a new animal or toy starting with that exact letter!',
      },
      knowledgeCheck: {
        question: 'Which letter comes right after K in the alphabet?',
        options: ['L (for Lion)', 'J (for Jug)', 'M (for Monkey)'],
        correctIndex: 0,
        explanation: 'The order goes ... I, J, K, L, M — so L comes right after K!',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Display interactive A through M letter tiles cycling smoothly.',
      visualData: {
        formula: 'A to M · First 13 Letters (Tap any card!)',
        nodes: [
          { id: 'la', label: 'A a', sublabel: 'Apple', role: 'core', description: 'A is for crunchy red Apple.' },
          { id: 'lb', label: 'B b', sublabel: 'Ball', role: 'process', description: 'B is for bouncy Ball ("buh").' },
          { id: 'lc', label: 'C c', sublabel: 'Cat', role: 'process', description: 'C is for cute Cat ("kuh").' },
          { id: 'ld', label: 'D d', sublabel: 'Dog', role: 'process', description: 'D is for friendly Dog ("duh").' },
          { id: 'le', label: 'E e', sublabel: 'Elephant', role: 'core', description: 'E is for big grey Elephant.' },
          { id: 'lf', label: 'F f', sublabel: 'Fish', role: 'process', description: 'F is for swimming Fish ("fff").' },
          { id: 'lg', label: 'G g', sublabel: 'Grapes', role: 'process', description: 'G is for sweet green Grapes ("guh").' },
          { id: 'lh', label: 'H h', sublabel: 'Hat', role: 'process', description: 'H is for sunny Hat ("huh").' },
          { id: 'li', label: 'I i', sublabel: 'Ice Cream', role: 'core', description: 'I is for cool Ice Cream (or Igloo).' },
          { id: 'lj', label: 'J j', sublabel: 'Jug', role: 'output', description: 'J is for water Jug ("juh").' },
          { id: 'lk', label: 'K k', sublabel: 'Kite', role: 'output', description: 'K is for flying Kite ("kuh").' },
          { id: 'll', label: 'L l', sublabel: 'Lion', role: 'output', description: 'L is for roaring Lion ("lll").' },
          { id: 'lm', label: 'M m', sublabel: 'Monkey', role: 'output', description: 'M is for playful Monkey ("mmm").' },
        ],
      },
    },
    {
      id: 'kid-en-s3',
      order: 3,
      title: 'Letters N to Z: Completing the Alphabet!',
      summary: 'Explore the second half of the alphabet from N (Nest) all the way to Z (Zebra).',
      detailedExplanation:
        'Hooray! Now let us finish all 26 letters from N to Z: N for Nest, O for Orange, P for Parrot, Q for Queen, R for Rabbit, S for Sun, T for Tiger, U for Umbrella, V for Van, W for Watch, X for Xylophone, Y for Yak, and Z for Zebra! You now know every single letter from A to Z!',
      narrationScript:
        'Let us finish the second half of the alphabet from N to Z! From N for Nest, O for Orange, and R for Rabbit, all the way to Y for Yak and Z for Zebra!',
      subtitleSentences: [
        'Let us finish the second half of the alphabet from N to Z!',
        'From N for Nest, O for Orange, and R for Rabbit, all the way to Y for Yak and Z for Zebra!',
      ],
      keyConcepts: ['Letters N through Z (13 Letters)', 'Complete 26-Letter Set', 'Rare Letters Q, X, Z'],
      terminology: [
        { term: 'Alphabet', definition: 'The complete ordered family of 26 English letters from A to Z.' },
      ],
      realWorldExample: 'Notice how Q almost always brings its best friend U along, like in Queen or Quick!',
      storyAnalogy: {
        storyTitle: 'Completing the Puzzle Box',
        narrative:
          'When N through Z snap onto A through M, the 26-piece alphabet puzzle is complete—enough to write every storybook in the library!',
      },
      knowledgeCheck: {
        question: 'Which letter is the very last letter of the English alphabet?',
        options: ['X', 'Y', 'Z (Zebra)'],
        correctIndex: 2,
        explanation: 'Z is the 26th and final letter of the English alphabet!',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Display interactive N through Z letter tiles cycling smoothly.',
      visualData: {
        formula: 'N to Z · Completing All 26 Letters!',
        nodes: [
          { id: 'ln', label: 'N n', sublabel: 'Nest', role: 'process', description: 'N is for cozy bird Nest ("nnn").' },
          { id: 'lo', label: 'O o', sublabel: 'Orange', role: 'core', description: 'O is for juicy Orange ("o").' },
          { id: 'lp', label: 'P p', sublabel: 'Parrot', role: 'process', description: 'P is for colorful Parrot ("puh").' },
          { id: 'lq', label: 'Q q', sublabel: 'Queen', role: 'process', description: 'Q is for royal Queen ("kwuh").' },
          { id: 'lr', label: 'R r', sublabel: 'Rabbit', role: 'process', description: 'R is for hopping Rabbit ("rrr").' },
          { id: 'ls', label: 'S s', sublabel: 'Sun', role: 'output', description: 'S is for shining Sun ("sss").' },
          { id: 'lt', label: 'T t', sublabel: 'Tiger', role: 'output', description: 'T is for striped Tiger ("tuh").' },
          { id: 'lu', label: 'U u', sublabel: 'Umbrella', role: 'core', description: 'U is for rainy-day Umbrella ("uh").' },
          { id: 'lv', label: 'V v', sublabel: 'Van', role: 'output', description: 'V is for delivery Van ("vvv").' },
          { id: 'lw', label: 'W w', sublabel: 'Watch', role: 'output', description: 'W is for wrist Watch ("wuh").' },
          { id: 'lx', label: 'X x', sublabel: 'Xylophone', role: 'storage', description: 'X is for musical Xylophone ("ks / z").' },
          { id: 'ly', label: 'Y y', sublabel: 'Yak', role: 'storage', description: 'Y is for mountain Yak ("yuh").' },
          { id: 'lz', label: 'Z z', sublabel: 'Zebra', role: 'core', description: 'Z is for black-and-white Zebra ("zzz").' },
        ],
      },
    },
    {
      id: 'kid-en-s4',
      order: 4,
      title: 'Capital vs. Small Letters: Big & Little Shapes',
      summary: 'Why every letter has a tall Capital shape and a friendly Small shape.',
      detailedExplanation:
        'Each letter wears two outfits! Big Capital letters (like A, B, D, G, R) are used to start sentences, names like "Aarav", and book titles. Little Small letters (like a, b, d, g, r) fill the rest of the words. Some small letters stay short (a, c, e), some grow tall (b, d, h, k, l, t), and some dip tails below the line (g, j, p, q, y)!',
      narrationScript:
        'Every English letter has two outfits: a tall Capital letter for starting names and sentences, and a cozy Small letter for everyday reading. Look closely at tall letters like b and d, and tail letters like g and y!',
      subtitleSentences: [
        'Every English letter has two outfits: a tall Capital letter for starting names and sentences, and a cozy Small letter for everyday reading.',
        'Look closely at tall letters like b and d, and tail letters like g and y!',
      ],
      keyConcepts: ['Uppercase Capitals Start Names', 'Short, Tall & Tail Lowercase Letters', 'b vs. d Belly Trick'],
      terminology: [
        { term: 'Uppercase (Capital)', definition: 'Big letters (A–Z) used at the start of sentences and proper names.' },
        { term: 'Lowercase (Small)', definition: 'Small letters (a–z) used inside words—grouped into short, tall, and tail shapes.' },
      ],
      realWorldExample: 'Trick for b vs d: "b" has its belly facing forward like a Bat and Ball; "d" looks backward like a Drum!',
      storyAnalogy: {
        storyTitle: 'Big Captain Letters and Little Teammates',
        narrative:
          'Capital letters are the tall team captains standing proudly at the front of a sentence and at the start of your name, while small letters march smoothly right behind them.',
      },
      knowledgeCheck: {
        question: 'When do we always use a Big Capital letter?',
        options: [
          'At the start of a person’s name and the start of a sentence',
          'At the end of every word',
          'Only on Tuesdays',
        ],
        correctIndex: 0,
        explanation: 'Names of people/places and the first word of a sentence always start with a Capital letter!',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Show short, tall, and tail lowercase shapes alongside capital pairs.',
      visualData: {
        formula: 'Big Capital + Small Shape Families',
        nodes: [
          { id: 'sh-1', label: 'Aa · Ee · Oo', sublabel: 'Short Letters', role: 'input', description: 'Sit neatly between the middle and bottom lines.' },
          { id: 'sh-2', label: 'Bb · Dd · Hh', sublabel: 'Tall Sky Letters', role: 'core', highlight: true, description: 'Stretch tall up to the top sky line!' },
          { id: 'sh-3', label: 'Kk · Ll · Tt', sublabel: 'Tall Standing Letters', role: 'core', description: 'Straight tall lines standing upright.' },
          { id: 'sh-4', label: 'Gg · Jj · Pp', sublabel: 'Tail Dip Letters', role: 'process', description: 'Hang a little tail below the bottom grass line.' },
          { id: 'sh-5', label: 'Qq · Yy', sublabel: 'More Tail Letters', role: 'process', description: 'Loop or slant downward below the line.' },
          { id: 'sh-6', label: 'Mm · Ww', sublabel: 'Wide Zigzag Letters', role: 'output', description: 'M has two mountains; W looks like upside-down M!' },
        ],
      },
    },
    {
      id: 'kid-en-s5',
      order: 5,
      title: 'Magic Blending: Putting Letters into Words!',
      summary: 'Snap C + A + T together to read your first words effortlessly.',
      detailedExplanation:
        'Now comes the best magic trick of all: Blending! Pick a starting consonant sound (/c/), slide smoothly into a middle vowel (/a/), and close with an ending consonant (/t/). Put them together fast: C-A-T -> CAT! Try the same trick with S-U-N (SUN) and D-O-G (DOG)!',
      narrationScript:
        'Ready for reading magic? Sound out C, A, and T slowly, then slide them together fast: C-A-T makes CAT! That is how letters snap together into real words!',
      subtitleSentences: [
        'Ready for reading magic? Sound out C, A, and T slowly, then slide them together fast: C-A-T makes CAT!',
        'That is how letters snap together into real words!',
      ],
      keyConcepts: ['CVC Blending (Consonant-Vowel-Consonant)', 'Sounding Out Slowly Then Fast', 'Word Families (-at, -un)'],
      terminology: [
        { term: 'Blending', definition: 'Joining individual letter sounds smoothly together to say a whole word.' },
      ],
      realWorldExample: 'Once you read CAT, just swap the first letter to read BAT, HAT, MAT, and RAT!',
      storyAnalogy: {
        storyTitle: 'Train Cars Linking Together',
        narrative:
          'Each letter is a colorful train car: Engine C, Passenger Vowel A, and Caboose T. Hook them together on the track and they chug right out as the word CAT!',
      },
      knowledgeCheck: {
        question: 'If you blend the sounds S + U + N together, what word do you read?',
        options: ['SUN', 'HAT', 'DOG'],
        correctIndex: 0,
        explanation: '/s/ + /u/ + /n/ blends smoothly into SUN!',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate letter blocks C -> A -> T sliding together to build the word CAT.',
      visualData: {
        nodes: [
          { id: 'w-c', label: 'C (/k/)', sublabel: 'Start sound', role: 'input', description: 'First consonant sound: "kuh".' },
          { id: 'w-a', label: 'A (/æ/)', sublabel: 'Vowel glue', role: 'core', description: 'Middle vowel connecting the word: "ah".' },
          { id: 'w-t', label: 'T (/t/)', sublabel: 'End sound', role: 'process', description: 'Crisp closing consonant: "tuh".' },
          { id: 'w-cat', label: 'CAT', sublabel: 'Complete Word!', role: 'output', description: 'Blended together smoothly: C-A-T = CAT!' },
        ],
        links: [
          { from: 'w-c', to: 'w-a', label: 'blend' },
          { from: 'w-a', to: 'w-t', label: 'add' },
          { from: 'w-t', to: 'w-cat', label: 'read!' },
        ],
      },
    },
  ],
};
