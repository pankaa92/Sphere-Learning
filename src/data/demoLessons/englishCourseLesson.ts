import type { Lesson } from '../../types/lesson';

export const englishCourseLessonEn: Lesson = {
  id: 'demo-english-language-course',
  title: 'English Language Complete Course',
  topic: 'English Language Complete Course',
  description:
    'Master English from the ground up: phonics and sounds, the 8 parts of speech, SVO sentence structure, all 12 tenses, punctuation, and everyday fluent speaking.',
  category: 'languages',
  language: 'en',
  difficulty: 'beginner',
  durationMinutes: 10,
  learningObjectives: [
    'Distinguish English vowels, consonants, and 44 core spoken phonemes.',
    'Identify and use nouns, pronouns, verbs, adjectives, adverbs, and prepositions accurately.',
    'Build crystal-clear sentences using the English Subject-Verb-Object (SVO) pattern.',
    'Choose Past, Present, and Future tenses confidently in daily conversation and writing.',
  ],
  introduction:
    'English becomes effortless once you see it as a clean system of building blocks rather than thousands of random rules. In six visual lessons, you will explore how sounds form words, how words snap into sentences, and how tenses express exact time.',
  realWorldExamples: [
    'Writing clear emails, essays, and job interview answers without grammar guesswork.',
    'Understanding movies, podcasts, and international workplace discussions.',
    'Speaking politely using modals like could, would, and might in real situations.',
  ],
  summary:
    'Mastering English rests on four pillars: clear phonics, parts of speech, SVO word order, and accurate tense selection—practiced in short daily sentences.',
  isDemo: true,
  createdAt: 1765000019000,
  updatedAt: 1765000019000,
  scenes: [
    {
      id: 'eng-s1',
      order: 1,
      title: 'Sounds, Vowels & Phonics Foundations',
      summary: 'How 26 letters combine to produce 44 distinct spoken English sounds.',
      detailedExplanation:
        'English has 26 written letters—5 vowels (A, E, I, O, U) and 21 consonants—yet spoken English uses around 44 sounds (phonemes). Vowels let air flow freely and give every syllable its beat, while consonants shape the start and end of words. Letter teams called digraphs (like sh, ch, th) create single smooth sounds.',
      narrationScript:
        'Every English word starts with sound building blocks. Although the alphabet has twenty-six letters, spoken English uses five key vowels and twenty-one consonants that blend together to form forty-four distinct sounds.',
      subtitleSentences: [
        'Every English word starts with sound building blocks.',
        'Although the alphabet has twenty-six letters, spoken English uses five key vowels and twenty-one consonants that blend together to form forty-four distinct sounds.',
      ],
      keyConcepts: ['5 Vowels (A, E, I, O, U)', '21 Consonants', 'Digraphs (sh, ch, th)'],
      terminology: [
        { term: 'Vowel', definition: 'An open vocal sound (A, E, I, O, U) required in virtually every English syllable.' },
        { term: 'Digraph', definition: 'Two letters working together to make one sound, such as "sh" in ship or "ch" in chair.' },
      ],
      realWorldExample: 'Notice how changing one vowel turns "hat" into "hit", "hot", and "hut".',
      storyAnalogy: {
        storyTitle: 'Musical Notes and Rhythm',
        narrative:
          'Think of vowels as the singing voice that carries a syllable, while consonants are the crisp drumbeats at the beginning and end that give each word its sharp shape.',
      },
      knowledgeCheck: {
        question: 'Which two letters form a single-sound digraph in English?',
        options: ['"sh" in ship', '"at" in cat', '"tr" in train'],
        correctIndex: 0,
        explanation: 'A digraph pairs two letters like s + h to produce one completely new sound (/ʃ/).',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Highlight vowels, consonant teams, and long/short vowel pairs across interactive sound tiles.',
      visualData: {
        formula: '26 Letters -> 44 Sounds (Phonemes)',
        nodes: [
          { id: 'v-a', label: 'A · /æ/ /eɪ/', sublabel: 'Apple / Cake', role: 'core', highlight: true, description: 'Short "a" as in apple; long "a" as in cake.' },
          { id: 'v-e', label: 'E · /ɛ/ /iː/', sublabel: 'Egg / Tree', role: 'core', description: 'Short "e" as in egg; long "ee" as in tree.' },
          { id: 'v-i', label: 'I · /ɪ/ /aɪ/', sublabel: 'Igloo / Kite', role: 'core', description: 'Short "i" as in igloo; long "i" as in kite.' },
          { id: 'v-o', label: 'O · /ɒ/ /oʊ/', sublabel: 'Octopus / Boat', role: 'core', description: 'Short "o" as in octopus; long "o" as in boat.' },
          { id: 'v-u', label: 'U · /ʌ/ /juː/', sublabel: 'Umbrella / Cube', role: 'core', description: 'Short "u" as in umbrella; long "u" as in cube.' },
          { id: 'd-sh', label: 'SH · /ʃ/', sublabel: 'Ship · Shine', role: 'process', description: 'Consonant digraph combining S and H.' },
          { id: 'd-ch', label: 'CH · /tʃ/', sublabel: 'Chair · Check', role: 'process', description: 'Consonant digraph combining C and H.' },
          { id: 'd-th', label: 'TH · /θ/', sublabel: 'Think · This', role: 'output', description: 'Voiceless or voiced dental sound made with tongue tip.' },
        ],
      },
    },
    {
      id: 'eng-s2',
      order: 2,
      title: 'The Parts of Speech Toolkit',
      summary: 'How nouns, verbs, adjectives, and connectors play distinct roles in a sentence.',
      detailedExplanation:
        'Every word in an English sentence plays a specific job. Nouns name people, places, or ideas; Pronouns replace repeated nouns (she, they); Verbs express action or being; Adjectives describe nouns; Adverbs modify verbs or adjectives; and Prepositions show position or time (in, on, at).',
      narrationScript:
        'Just like players on a sports team, every English word has a clear job. Nouns name things, verbs drive the action, adjectives add color, and prepositions connect time and place.',
      subtitleSentences: [
        'Just like players on a sports team, every English word has a clear job.',
        'Nouns name things, verbs drive the action, adjectives add color, and prepositions connect time and place.',
      ],
      keyConcepts: ['Nouns & Pronouns', 'Action & Linking Verbs', 'Adjectives vs. Adverbs'],
      terminology: [
        { term: 'Verb', definition: 'The engine of a sentence showing what happens (run, write) or a state of being (is, seem).' },
        { term: 'Preposition', definition: 'A relationship word linking nouns in time or space (on the table, at 5 PM).' },
      ],
      realWorldExample: 'In "The bright student quickly solved the puzzle", bright (adjective) describes student, while quickly (adverb) describes solved.',
      storyAnalogy: {
        storyTitle: 'Actors, Costumes, and Stage Directions',
        narrative:
          'Nouns are the actors on stage, adjectives are their colorful costumes, verbs are the actions they perform, and adverbs are the director’s instructions like "slowly" or "loudly".',
      },
      knowledgeCheck: {
        question: 'In "She speaks clearly", what part of speech is "clearly"?',
        options: ['Adjective', 'Adverb', 'Pronoun'],
        correctIndex: 1,
        explanation: '"Clearly" describes how she performs the verb "speaks", making it an adverb.',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Display interactive grammar tiles for the core parts of speech.',
      visualData: {
        formula: '8 Building Blocks of English Grammar',
        nodes: [
          { id: 'pos-1', label: 'Noun', sublabel: 'book, city, joy', role: 'input', description: 'Names a person, place, object, or abstract idea.' },
          { id: 'pos-2', label: 'Pronoun', sublabel: 'I, she, we, they', role: 'input', description: 'Replaces a noun so sentences avoid repetition.' },
          { id: 'pos-3', label: 'Verb', sublabel: 'learn, build, is', role: 'core', highlight: true, description: 'Expresses action or state of being—every sentence needs one.' },
          { id: 'pos-4', label: 'Adjective', sublabel: 'bright, fast, tall', role: 'process', description: 'Describes qualities of a noun or pronoun.' },
          { id: 'pos-5', label: 'Adverb', sublabel: 'quickly, very, well', role: 'process', description: 'Tells how, when, or how much an action happens.' },
          { id: 'pos-6', label: 'Preposition', sublabel: 'in, on, at, under', role: 'storage', description: 'Connects nouns to location, direction, or time.' },
          { id: 'pos-7', label: 'Conjunction', sublabel: 'and, but, because', role: 'output', description: 'Joins words, phrases, or whole clauses smoothly.' },
          { id: 'pos-8', label: 'Article', sublabel: 'a, an, the', role: 'output', description: 'Marks whether a noun is general (a/an) or specific (the).' },
        ],
      },
    },
    {
      id: 'eng-s3',
      order: 3,
      title: 'Sentence Structure: The SVO Engine',
      summary: 'Why English strictly follows Subject + Verb + Object word order.',
      detailedExplanation:
        'Unlike Hindi or Japanese (which place the verb at the end), standard English statements follow Subject + Verb + Object (SVO). "Maya (Subject) reads (Verb) books (Object)." Questions often flip an auxiliary verb (do, does, is, can) to the front: "Does Maya read books?"',
      narrationScript:
        'Word order in English works like a predictable assembly line: Subject comes first, Verb comes in the middle, and Object follows at the end. Changing that order changes who performs the action.',
      subtitleSentences: [
        'Word order in English works like a predictable assembly line: Subject comes first, Verb comes in the middle, and Object follows at the end.',
        'Changing that order changes who performs the action.',
      ],
      keyConcepts: ['Subject + Verb + Object (SVO)', 'Subject-Verb Agreement', 'Yes/No Question Inversion'],
      terminology: [
        { term: 'Subject', definition: 'The person or thing performing the action in the sentence.' },
        { term: 'Auxiliary Verb', definition: 'Helper verb (do, does, is, have, can) used to form questions and negatives.' },
      ],
      realWorldExample: 'Notice "He reads daily" adds -s to the verb because a third-person singular subject matches a singular verb.',
      storyAnalogy: {
        storyTitle: 'Driver, Engine, and Cargo',
        narrative:
          'Picture a delivery truck: the Subject is the driver up front, the Verb is the engine in the middle, and the Object is the cargo carried behind—if you swap driver and cargo, the whole meaning flips!',
      },
      knowledgeCheck: {
        question: 'Which sentence correctly follows English Subject-Verb-Object (SVO) order?',
        options: ['Aarav writes clear emails.', 'Aarav clear emails writes.', 'Writes Aarav emails clear.'],
        correctIndex: 0,
        explanation: '"Aarav" (Subject) + "writes" (Verb) + "clear emails" (Object) follows standard SVO order.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate Subject flowing through Verb into Object and optional time/place phrase.',
      visualData: {
        nodes: [
          { id: 'subj', label: 'Subject', sublabel: 'Who acts (Maya)', role: 'input', description: 'Starts the statement: "Maya" or "The team".' },
          { id: 'verb', label: 'Verb', sublabel: 'Action (writes)', role: 'core', description: 'Follows right after the subject and agrees with singular/plural.' },
          { id: 'obj', label: 'Object', sublabel: 'Target (notes)', role: 'process', description: 'Receives the action directly after the verb.' },
          { id: 'mod', label: 'Time / Place', sublabel: 'every morning', role: 'output', description: 'Optional closing detail answering where or when.' },
        ],
        links: [
          { from: 'subj', to: 'verb', label: 'subject' },
          { from: 'verb', to: 'obj', label: 'action' },
          { from: 'obj', to: 'mod', label: 'context' },
        ],
      },
    },
    {
      id: 'eng-s4',
      order: 4,
      title: 'Mastering English Tenses in Time',
      summary: 'Simple, Continuous, and Perfect tenses across Past, Present, and Future.',
      detailedExplanation:
        'English tenses combine two ingredients: Time (Past, Present, Future) and Aspect (Simple for habits/facts, Continuous for actions happening right now, Perfect for completed experiences linked to another moment). Knowing these three aspects unlocks all 12 tenses cleanly.',
      narrationScript:
        'Instead of memorizing twelve disconnected tables, focus on time plus aspect. Simple expresses habits and facts, continuous shows an action in progress, and perfect connects a completed action to another point in time.',
      subtitleSentences: [
        'Instead of memorizing twelve disconnected tables, focus on time plus aspect.',
        'Simple expresses habits and facts, continuous shows an action in progress, and perfect connects a completed action to another point in time.',
      ],
      keyConcepts: ['Simple vs. Continuous', 'Present Perfect (have + V3)', 'Future with Will & Going To'],
      terminology: [
        { term: 'Present Continuous', definition: 'am/is/are + verb-ing used for actions happening right now.' },
        { term: 'Present Perfect', definition: 'have/has + past participle linking a past event to the present result.' },
      ],
      realWorldExample: '"I work in Bengaluru" (habit) vs. "I am working right now" (this moment) vs. "I have worked here for two years" (up to now).',
      storyAnalogy: {
        storyTitle: 'Camera Modes: Snapshot, Video, and Stamp',
        narrative:
          'Simple tense is a routine calendar note, Continuous is a live video stream happening right now, and Perfect is a "Done" stamp showing an experience you carry with you today.',
      },
      knowledgeCheck: {
        question: 'Which sentence describes an action happening at this very moment?',
        options: ['She studies English every evening.', 'She is studying English right now.', 'She studied English yesterday.'],
        correctIndex: 1,
        explanation: 'Present Continuous ("is + verb-ing") describes an action actively in progress now.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show Past, Present, and Future timeline transition nodes with examples.',
      visualData: {
        nodes: [
          { id: 'past', label: 'Past Tense', sublabel: 'walked / was walking', role: 'storage', description: 'Completed or ongoing actions before now (Yesterday, last year).' },
          { id: 'pres', label: 'Present Tense', sublabel: 'walks / is walking', role: 'core', description: 'Habits, facts, and actions unfolding right now.' },
          { id: 'perf', label: 'Perfect Link', sublabel: 'has walked / had gone', role: 'security', description: 'Connects completed actions to a later time reference.' },
          { id: 'fut', label: 'Future Tense', sublabel: 'will walk / going to', role: 'output', description: 'Plans, promises, and predictions ahead in time.' },
        ],
        links: [
          { from: 'past', to: 'pres', label: 'before' },
          { from: 'pres', to: 'perf', label: 'result' },
          { from: 'perf', to: 'fut', label: 'next' },
        ],
      },
    },
    {
      id: 'eng-s5',
      order: 5,
      title: 'Polite Modals, Connectors & Punctuation',
      summary: 'Upgrading simple lines into natural, expressive, and polite sentences.',
      detailedExplanation:
        'Modal verbs (can, could, should, must, might) express ability, politeness, advice, or certainty without changing form for he/she/it. Pair them with logical connectors (because, although, however) and crisp punctuation (commas, apostrophes, question marks) to make writing sound mature and effortless.',
      narrationScript:
        'Small helper words transform basic sentences into polite, persuasive communication. Modals like could and should soften requests, while connectors like because and although glue thoughts together logically.',
      subtitleSentences: [
        'Small helper words transform basic sentences into polite, persuasive communication.',
        'Modals like could and should soften requests, while connectors like because and although glue thoughts together logically.',
      ],
      keyConcepts: ['Modal Verbs (can, could, should, must)', 'Cause & Contrast Connectors', 'Apostrophes & Commas'],
      terminology: [
        { term: 'Modal Verb', definition: 'A helper verb showing possibility, permission, or advice (e.g., "Could you help me?").' },
        { term: 'Contraction', definition: 'Two words shortened with an apostrophe, like "do not" -> "don’t" or "I am" -> "I’m".' },
      ],
      realWorldExample: 'Saying "Could you please share the notes?" sounds far warmer than "Give me the notes."',
      storyAnalogy: {
        storyTitle: 'Road Signs and Bridges',
        narrative:
          'Connectors act like bridges ("because" explains why, "but" turns a corner), while commas and periods act like traffic lights telling the reader when to pause or stop.',
      },
      knowledgeCheck: {
        question: 'Which request sounds the most polite in a workplace or classroom?',
        options: ['Send me the file.', 'Could you please send me the file?', 'You must send the file now.'],
        correctIndex: 1,
        explanation: '"Could you please..." uses a polite modal verb to ask respectfully.',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Display interactive tiles for essential modals, connectors, and punctuation marks.',
      visualData: {
        formula: 'Polite Modals + Connectors + Crisp Punctuation',
        nodes: [
          { id: 'm-can', label: 'Can / Could', sublabel: 'Ability & Polite Ask', role: 'core', description: '"Could you repeat that?" sounds warmer than "Can you?".' },
          { id: 'm-should', label: 'Should / Must', sublabel: 'Advice & Rule', role: 'core', description: '"Should" gives friendly advice; "must" expresses obligation.' },
          { id: 'c-bec', label: 'Because / So', sublabel: 'Cause & Result', role: 'process', description: 'Explains reasons clearly in complex sentences.' },
          { id: 'c-alt', label: 'Although / But', sublabel: 'Contrast Ideas', role: 'process', description: 'Shows a surprising twist between two clauses.' },
          { id: 'p-com', label: 'Comma ( , )', sublabel: 'Natural Pause', role: 'output', description: 'Separates list items and introductory clauses.' },
          { id: 'p-apo', label: 'Apostrophe ( ’ )', sublabel: 'I’m · Maya’s', role: 'output', description: 'Marks contractions (I am -> I’m) and ownership.' },
        ],
      },
    },
    {
      id: 'eng-s6',
      order: 6,
      title: 'Fluency Blueprint: Thinking & Speaking Daily',
      summary: 'A practical daily habit loop to turn grammar knowledge into confident speaking.',
      detailedExplanation:
        'Fluency comes from output, not passive memorizing. Follow the 4-step daily loop: Listen to short natural audio (active shadowing), Speak 5 complete SVO sentences aloud about your day, Read one short article noticing new phrases, and Write a 3-sentence reflection before bed.',
      narrationScript:
        'True fluency grows through steady daily practice. Listen actively, shadow natural pronunciation aloud, build real-life phrases instead of isolated words, and speak short complete sentences every single day.',
      subtitleSentences: [
        'True fluency grows through steady daily practice.',
        'Listen actively, shadow natural pronunciation aloud, build real-life phrases instead of isolated words, and speak short complete sentences every single day.',
      ],
      keyConcepts: ['Active Shadowing', 'Chunking Whole Phrases', 'Daily 10-Minute Output Loop'],
      terminology: [
        { term: 'Shadowing', definition: 'Repeating spoken audio aloud right behind a speaker to train rhythm and pronunciation.' },
        { term: 'Collocation', definition: 'Words that naturally belong together, such as "make a decision" or "take a break".' },
      ],
      realWorldExample: 'Learn whole chunks like "I’m looking forward to meeting you" instead of translating word-for-word.',
      storyAnalogy: {
        storyTitle: 'Learning to Ride a Bicycle',
        narrative:
          'Reading a manual about balance won’t make you ride a bike—short 10-minute rides every day build muscle memory until your tongue moves smoothly without translating.',
      },
      knowledgeCheck: {
        question: 'Which habit accelerates spoken English fluency fastest?',
        options: [
          'Shadowing spoken audio aloud and speaking short daily sentences',
          'Memorizing rare dictionary words in silence',
          'Translating every sentence word-by-word before speaking',
        ],
        correctIndex: 0,
        explanation: 'Active speaking, phrase chunking, and shadowing build real-time confidence and natural rhythm.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate the 4-stage daily English fluency cycle from Listen to Speak.',
      visualData: {
        nodes: [
          { id: 'listen', label: '1. Listen & Shadow', sublabel: 'Catch natural rhythm', role: 'input', description: 'Mimic tone, stress, and pronunciation from short audio.' },
          { id: 'chunk', label: '2. Learn Chunks', sublabel: 'Phrases over words', role: 'process', description: 'Save practical expressions like "Could you clarify?".' },
          { id: 'speak', label: '3. Speak Aloud', sublabel: '5 SVO sentences/day', role: 'core', description: 'Narrate your plans or summarize a video out loud.' },
          { id: 'write', label: '4. Write & Review', sublabel: 'Refine clarity', role: 'output', description: 'Check verbs and tenses in a short 3-line journal.' },
        ],
        links: [
          { from: 'listen', to: 'chunk', label: 'notice' },
          { from: 'chunk', to: 'speak', label: 'practice' },
          { from: 'speak', to: 'write', label: 'polish' },
        ],
      },
    },
  ],
};
