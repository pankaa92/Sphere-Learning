import type { Lesson } from '../../types/lesson';

export const hindiCourseLessonEn: Lesson = {
  id: 'demo-hindi-language-course',
  title: 'Hindi Language Complete Course (हिंदी भाषा पाठ्यक्रम)',
  topic: 'Hindi Language Complete Course',
  description:
    'Learn Hindi completely from script to conversation: Devanagari vowels & consonants, Matra vowel signs, SOV sentence order, gender & Karak postpositions, tenses, and polite conversation.',
  category: 'languages',
  language: 'en',
  difficulty: 'beginner',
  durationMinutes: 10,
  learningObjectives: [
    'Read the scientific Devanagari layout of Swar (vowels) and Vyanjan (consonants).',
    'Combine consonant bases with Matra signs and conjunct letters cleanly.',
    'Construct natural Hindi sentences using Subject-Object-Verb (SOV) word order.',
    'Use gender agreement, Karak postpositions (में, पर, को, से), and polite Aap/Tum forms.',
  ],
  introduction:
    'Hindi is written in Devanagari—one of the most phonetic and logical scripts in the world, where letters almost always sound exactly the way they are written. This complete course guides you from script structure through grammar and respectful everyday conversation.',
  realWorldExamples: [
    'Reading street signs, menus, and WhatsApp messages in Devanagari fluently.',
    'Speaking respectfully with elders (आप), friends (तुम), and colleagues across India.',
    'Understanding Hindi movies, songs, and news stories with grammar confidence.',
  ],
  summary:
    'With phonetic Devanagari spelling, clear Matra combinations, SOV verb placement, and polite register control, anyone can learn to read, write, and speak natural Hindi.',
  isDemo: true,
  createdAt: 1765000020000,
  updatedAt: 1765000020000,
  scenes: [
    {
      id: 'hin-s1',
      order: 1,
      title: 'Devanagari Foundations: Swar & Vyanjan',
      summary: 'A phonetic script organized logically by where each sound is formed in the mouth.',
      detailedExplanation:
        'Devanagari is written left-to-right with a signature top horizontal bar called the Shirorekha (शिरोरेखा). It groups sounds scientifically: Swar (13 vowels from अ to अः) and Vyanjan (consonants grouped in rows of 5 from throat to lips: क-वर्ग, च-वर्ग, ट-वर्ग, त-वर्ग, प-वर्ग). Unlike English, one letter almost always represents one consistent sound.',
      narrationScript:
        'Hindi uses the Devanagari script, where every letter is written strictly as it sounds. Vowels are called Swar, consonants are Vyanjan, and rows are grouped logically from throat sounds all the way to lip sounds.',
      subtitleSentences: [
        'Hindi uses the Devanagari script, where every letter is written strictly as it sounds.',
        'Vowels are called Swar, consonants are Vyanjan, and rows are grouped logically from throat sounds all the way to lip sounds.',
      ],
      keyConcepts: ['Phonetic 1-to-1 Spelling', 'Shirorekha Top Line', 'Throat-to-Lip Consonant Grid'],
      terminology: [
        { term: 'Swar (स्वर)', definition: 'Independent vowel letters (अ, आ, इ, ई...) spoken with open airflow.' },
        { term: 'Vyanjan (व्यंजन)', definition: 'Consonant letters (क, ख, ग...) each carrying a built-in short "a" sound unless modified.' },
      ],
      realWorldExample: 'Pronounce क ख ग घ (throat) vs. प फ ब भ म (lips)—you can literally feel your mouth moving forward!',
      storyAnalogy: {
        storyTitle: 'A Keyboard Sorted by Vocal Anatomy',
        narrative:
          'Unlike English’s scrambled A-B-C order, Devanagari arranges letters like a map of your mouth: throat letters come first, palate second, tongue-tip third, teeth fourth, and lips last.',
      },
      knowledgeCheck: {
        question: 'Why is Hindi spelling much easier to read aloud once you know Devanagari?',
        options: [
          'It is strictly phonetic—letters keep consistent sounds without silent-letter surprises',
          'Words are written from right to left',
          'All vowels are omitted when writing',
        ],
        correctIndex: 0,
        explanation: 'Devanagari maps each character directly to a predictable spoken phoneme.',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Display Devanagari sound families from throat to lips plus vowels.',
      visualData: {
        formula: 'देवनागरी (Devanagari): Swar + 5 Scientific Consonant Rows',
        nodes: [
          { id: 'swar', label: 'अ आ इ ई उ ऊ', sublabel: 'स्वर (Vowels)', role: 'core', highlight: true, description: 'Core Hindi vowels shaping every syllable sound.' },
          { id: 'ka', label: 'क ख ग घ ङ', sublabel: 'Throat (कण्ठ्य)', role: 'process', description: 'Sounds produced deep in the throat.' },
          { id: 'cha', label: 'च छ ज झ ञ', sublabel: 'Palate (तालव्य)', role: 'process', description: 'Tongue touching the upper roof of the mouth.' },
          { id: 'ta1', label: 'ट ठ ड ढ ण', sublabel: 'Curled Tongue', role: 'process', description: 'Retroflex sounds with tongue curled slightly back.' },
          { id: 'ta2', label: 'त थ द ध न', sublabel: 'Teeth (दन्त्य)', role: 'storage', description: 'Soft dental sounds touching upper front teeth.' },
          { id: 'pa', label: 'प फ ब भ म', sublabel: 'Lips (ओष्ठ्य)', role: 'output', description: 'Sounds formed by bringing both lips together.' },
        ],
      },
    },
    {
      id: 'hin-s2',
      order: 2,
      title: 'Matras (मात्राएँ) & Half-Letters',
      summary: 'How vowel signs attach to consonants like outfits to change their sound.',
      detailedExplanation:
        'When a vowel follows a consonant, Hindi shrinks the vowel into a compact sign called a Matra (मात्रा). For example, क + आ = का (kaa), क + इ = कि (ki), क + उ = कु (ku). When two consonants meet without a vowel between them, the first becomes a half-letter (संयुक्ताक्षर), as in नमस्ते (namaste) or प्यार (pyaar).',
      narrationScript:
        'To combine consonants and vowels smoothly, Hindi uses compact vowel attachments called Matras. By adding simple strokes above, below, or beside a consonant, you transform its sound effortlessly.',
      subtitleSentences: [
        'To combine consonants and vowels smoothly, Hindi uses compact vowel attachments called Matras.',
        'By adding simple strokes above, below, or beside a consonant, you transform its sound effortlessly.',
      ],
      keyConcepts: ['Inherent "a" Sound', 'Matra Vowel Signs (ा, ि, ी, ु, ू, े, ै, ो, औ)', 'Half-Consonants (संयुक्ताक्षर)'],
      terminology: [
        { term: 'Matra (मात्रा)', definition: 'A attached stroke showing which vowel follows a consonant (e.g., का, कि, की).' },
        { term: 'Halant (्)', definition: 'A small diagonal mark removing the default "a" sound from a consonant.' },
      ],
      realWorldExample: 'In "भारत" (Bhaarat), भ + ा (aa matra) + र + त cleanly spells Bha-a-rat.',
      storyAnalogy: {
        storyTitle: 'Musical Hats on Every Consonant',
        narrative:
          'Every consonant enters carrying a plain default "a" beat. Put a side-bar hat (ा) on it and it sings "aa"; put a top loop (ि) and it sings "i"; put a tail loop (ु) below and it sings "u"!',
      },
      knowledgeCheck: {
        question: 'What happens when you attach the "ी" (ee) Matra to the consonant म (ma)?',
        options: ['It becomes मी (mee)', 'It becomes मा (maa)', 'It removes the letter completely'],
        correctIndex: 0,
        explanation: 'The long-ee Matra (ी) changes म (ma) into मी (mee), as in "मीठा" (meetha).',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Show how Matra strokes transform base consonant क into का, कि, की, कु, कू, के, कै, को, कौ.',
      visualData: {
        formula: 'क + मात्रा = Barakhadi Transformations',
        nodes: [
          { id: 'm1', label: 'क (ka)', sublabel: 'Base letter', role: 'input', description: 'Inherent short "a" sound built in.' },
          { id: 'm2', label: 'का (kaa)', sublabel: '+ आ ( ा )', role: 'core', highlight: true, description: 'Long "aa" bar placed to the right.' },
          { id: 'm3', label: 'कि (ki)', sublabel: '+ इ ( ि )', role: 'process', description: 'Short "i" hooks to the left before the consonant.' },
          { id: 'm4', label: 'की (kee)', sublabel: '+ ई ( ी )', role: 'process', description: 'Long "ee" hooks to the right after the consonant.' },
          { id: 'm5', label: 'कु (ku)', sublabel: '+ उ ( ु )', role: 'storage', description: 'Short "u" curves left beneath the consonant.' },
          { id: 'm6', label: 'कू (koo)', sublabel: '+ ऊ ( ू )', role: 'storage', description: 'Long "oo" curves right beneath the consonant.' },
          { id: 'm7', label: 'के (ke)', sublabel: '+ ए ( े )', role: 'output', description: 'Single top slant above the top line.' },
          { id: 'm8', label: 'को (ko)', sublabel: '+ ओ ( ो )', role: 'output', description: 'Side bar plus single top slant.' },
        ],
      },
    },
    {
      id: 'hin-s3',
      order: 3,
      title: 'Hindi Sentence Order: SOV (कर्ता + कर्म + क्रिया)',
      summary: 'Why Hindi verbs always land proudly at the end of the sentence.',
      detailedExplanation:
        'While English uses Subject-Verb-Object ("I drink water"), Hindi uses Subject-Object-Verb (SOV): "मैं (I) पानी (water) पीता हूँ (drink)." Knowing this flip makes understanding spoken Hindi dramatically easier—wait until the end of the sentence for the action verb and time!',
      narrationScript:
        'The golden rule of Hindi grammar is Subject, Object, Verb. While English says "I read a book", Hindi says "Main kitaab padhta hoon"—literally "I book read".',
      subtitleSentences: [
        'The golden rule of Hindi grammar is Subject, Object, Verb.',
        'While English says "I read a book", Hindi says "Main kitaab padhta hoon"—literally "I book read".',
      ],
      keyConcepts: ['SOV Word Order', 'Verb at Sentence End', 'Yes/No Questions with "क्या"'],
      terminology: [
        { term: 'कर्ता (Subject)', definition: 'The person doing the action (मैं, वह, बच्चे).' },
        { term: 'क्रिया (Verb)', definition: 'The action word always placed at the end in standard Hindi.' },
      ],
      realWorldExample: 'Add "क्या" (kyaa) at the very start to turn a statement into a Yes/No question: "क्या आप हिंदी सीख रहे हैं?"',
      storyAnalogy: {
        storyTitle: 'Setting the Table Before Serving the Dish',
        narrative:
          'English puts the action first ("She bought apples"). Hindi introduces who is there and what items are on the table first, then reveals the action ("bought") at the end like a finale!',
      },
      knowledgeCheck: {
        question: 'How is "Maya drinks tea" ordered in natural Hindi?',
        options: ['माया चाय पीती है (Maya tea drinks)', 'माया पीती है चाय (Maya drinks tea)', 'चाय माया पीती (Tea Maya drinks)'],
        correctIndex: 0,
        explanation: 'Hindi places Subject ("माया"), then Object ("चाय"), and finishes with Verb ("पीती है").',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show Subject -> Object -> Verb -> Helper Auxiliary order in Hindi.',
      visualData: {
        nodes: [
          { id: 'h-sub', label: 'कर्ता · Subject', sublabel: 'मैं / Maya', role: 'input', description: 'Person performing the action.' },
          { id: 'h-obj', label: 'कर्म · Object', sublabel: 'हिंदी / किताब', role: 'process', description: 'Comes right after the subject—before the verb!' },
          { id: 'h-verb', label: 'क्रिया · Verb', sublabel: 'सीखता / पढ़ती', role: 'core', description: 'Action stem placed near the end.' },
          { id: 'h-aux', label: 'सहायक · Auxiliary', sublabel: 'हूँ / है / हैं', role: 'output', description: 'Closing helper marking tense and subject respect.' },
        ],
        links: [
          { from: 'h-sub', to: 'h-obj', label: 'what' },
          { from: 'h-obj', to: 'h-verb', label: 'action' },
          { from: 'h-verb', to: 'h-aux', label: 'tense' },
        ],
      },
    },
    {
      id: 'hin-s4',
      order: 4,
      title: 'Gender, Plurals & Karak Postpositions',
      summary: 'How masculine/feminine nouns and postpositions (में, पर, को, से) work.',
      detailedExplanation:
        'Every Hindi noun is either Masculine (पुल्लिंग, often ending in -आ like लड़का, कमरा) or Feminine (स्त्रीलिंग, often ending in -ई like लड़की, कुर्सी). Instead of prepositions placed BEFORE a noun ("in the room"), Hindi uses postpositions placed AFTER the noun: "कमरे में" (room in).',
      narrationScript:
        'In Hindi, every noun carries grammatical gender, and connecting words like "in", "on", and "from" come after the noun as postpositions—such as "ghar mein" meaning "house in".',
      subtitleSentences: [
        'In Hindi, every noun carries grammatical gender, and connecting words like "in", "on", and "from" come after the noun as postpositions—such as "ghar mein" meaning "house in".',
      ],
      keyConcepts: ['Masculine (-आ) vs. Feminine (-ई)', 'Postpositions After Nouns', 'Oblique Noun Forms'],
      terminology: [
        { term: 'Karak (कारक)', definition: 'Postpositions placed after nouns: में (in), पर (on), को (to), से (from/with), का/की (of).' },
        { term: 'Ling (लिंग)', definition: 'Grammatical gender (Masculine or Feminine) guiding adjective and verb endings.' },
      ],
      realWorldExample: '"अच्छा लड़का" (good boy) uses -आ while "अच्छी लड़की" (good girl) matches with -ई.',
      storyAnalogy: {
        storyTitle: 'Labels Pinned After the Package',
        narrative:
          'English puts location tags in front ("on the table"). Hindi puts the object name first and pins the tag right behind it ("मेज़ पर" — table on).',
      },
      knowledgeCheck: {
        question: 'Which phrase correctly translates "in the house" in Hindi?',
        options: ['घर में (ghar mein)', 'में घर (mein ghar)', 'घर को (ghar ko)'],
        correctIndex: 0,
        explanation: 'Postpositions like "में" (in) always follow right after the noun ("घर").',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Show gender endings and common Hindi Karak postpositions as interactive tiles.',
      visualData: {
        formula: 'Noun + कारक (Postpositions follow the Noun)',
        nodes: [
          { id: 'g-m', label: 'पुल्लिंग (-आ / -ए)', sublabel: 'लड़का · अच्छा', role: 'process', description: 'Masculine singular (-aa) changes to (-e) in plural.' },
          { id: 'g-f', label: 'स्त्रीलिंग (-ई / -इयाँ)', sublabel: 'लड़की · अच्छी', role: 'core', highlight: true, description: 'Feminine nouns and adjectives frequently end in -ee.' },
          { id: 'k-mein', label: 'में (in)', sublabel: 'घर में · In house', role: 'output', description: 'Indicates inside location.' },
          { id: 'k-par', label: 'पर (on/at)', sublabel: 'मेज़ पर · On table', role: 'output', description: 'Indicates surface or exact time.' },
          { id: 'k-se', label: 'से (from / by)', sublabel: 'दिल्ली से · With pen', role: 'storage', description: 'Marks origin, tool, or duration ("since").' },
          { id: 'k-ka', label: 'का / की / के', sublabel: 'Possession ("of")', role: 'input', description: 'Agrees with the owned object’s gender and number.' },
        ],
      },
    },
    {
      id: 'hin-s5',
      order: 5,
      title: 'Hindi Tenses & Verb Conjugation',
      summary: 'Expressing daily habits, live actions, past events, and future plans.',
      detailedExplanation:
        'Start from a Hindi verb root like बोल (speak) or पढ़ (read). Add -ता/ती/ते + हूँ/है for habits ("मैं पढ़ता हूँ" - I read), रहा/रही/रहे + हूँ/है for happening right now ("मैं पढ़ रहा हूँ"), या/ई/ए for past ("मैंने पढ़ा"), and -ऊँगा/-एगी for future ("मैं पढ़ूँगा").',
      narrationScript:
        'Hindi verbs grow cleanly from one root stem. Add "-taa" for daily habits, "rahaa hoon" for actions happening right now, and "-oongaa" or "-oongi" for future plans.',
      subtitleSentences: [
        'Hindi verbs grow cleanly from one root stem.',
        'Add "-taa" for daily habits, "rahaa hoon" for actions happening right now, and "-oongaa" or "-oongi" for future plans.',
      ],
      keyConcepts: ['Verb Root + ता/ती (Habit)', 'रहा/रही (Continuous)', 'ने (Ne) Ergative Past'],
      terminology: [
        { term: 'धातु (Verb Root)', definition: 'Base stem like खा (eat), जा (go), सीख (learn), कर (do).' },
        { term: 'ने (Ne) Rule', definition: 'In completed transitive past actions ("मैंने खाया"), the verb agrees with the object.' },
      ],
      realWorldExample: 'Notice the speaker’s gender in "मैं सीखता हूँ" (male) vs. "मैं सीखती हूँ" (female).',
      storyAnalogy: {
        storyTitle: 'One Seed Growing Four Seasonal Branches',
        narrative:
          'Take one verb seed like सीख (learn). Depending on the ending you attach, it turns into Habit ("सीखता है"), Live ("सीख रहा है"), Past ("सीखा"), or Future ("सीखेगा").',
      },
      knowledgeCheck: {
        question: 'Which phrase means "She is learning Hindi right now"?',
        options: ['वह हिंदी सीखती है', 'वह हिंदी सीख रही है', 'वह हिंदी सीखेगी'],
        correctIndex: 1,
        explanation: '"सीख रही है" uses the feminine continuous marker "रही है" for an action happening now.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate the root verb सीख transforming into Habit, Continuous, Past, and Future forms.',
      visualData: {
        nodes: [
          { id: 't-root', label: 'Root: सीख', sublabel: 'Core meaning "learn"', role: 'input', description: 'Every tense builds directly onto this root.' },
          { id: 't-hab', label: 'सीखता / सीखती है', sublabel: 'Habit (Simple Present)', role: 'process', description: 'Daily routines and universal facts.' },
          { id: 't-con', label: 'सीख रहा / रही है', sublabel: 'Live (Continuous)', role: 'core', description: 'Action actively underway at this moment.' },
          { id: 't-fut', label: 'सीखेगा / सीखेगी', sublabel: 'Future Plan', role: 'output', description: 'Intentions and upcoming events.' },
        ],
        links: [
          { from: 't-root', to: 't-hab', label: '+ ता/ती' },
          { from: 't-hab', to: 't-con', label: '+ रहा/रही' },
          { from: 't-con', to: 't-fut', label: '+ गा/गी' },
        ],
      },
    },
    {
      id: 'hin-s6',
      order: 6,
      title: 'Polite Conversation & Everyday Fluency',
      summary: 'Choosing तू, तुम, and आप respectfully plus essential daily expressions.',
      detailedExplanation:
        'Hindi expresses warmth and respect directly in how you say "you": आप (aap) shows polite respect for elders, teachers, and new acquaintances; तुम (tum) is warm and friendly for peers and younger family; तू (tu) is reserved for very close intimacy or small children. When unsure, always start with आप!',
      narrationScript:
        'Respect is woven right into Hindi conversation. Use "Aap" for polite respect with elders and new friends, "Tum" for casual peers, and essential phrases like Namaste and Dhanyavaad to connect warmly.',
      subtitleSentences: [
        'Respect is woven right into Hindi conversation.',
        'Use "Aap" for polite respect with elders and new friends, "Tum" for casual peers, and essential phrases like Namaste and Dhanyavaad to connect warmly.',
      ],
      keyConcepts: ['आप (Respectful You)', 'तुम (Friendly You)', 'Daily Polite Phrases'],
      terminology: [
        { term: 'आप (Aap)', definition: 'Formal, respectful "you" paired with plural verbs like "आप कैसे हैं?".' },
        { term: 'नमस्ते / धन्यवाद', definition: 'Universal respectful greeting ("Namaste") and expression of gratitude ("Thank you").' },
      ],
      realWorldExample: 'Asking "आप कैसे हैं?" (How are you?) and adding "कृपया" (please) immediately makes conversations welcoming.',
      storyAnalogy: {
        storyTitle: 'Three Doors of Social Warmth',
        narrative:
          'Think of आप (Aap) as a respectful formal welcome, तुम (Tum) as a cozy living-room chat among friends, and जी (Ji) as a gentle bow you can add to almost any answer ("हाँ जी", "ठीक है जी").',
      },
      knowledgeCheck: {
        question: 'Which pronoun should you always use when speaking politely with a teacher, elder, or new colleague?',
        options: ['आप (Aap)', 'तू (Tu)', 'वह (Vah)'],
        correctIndex: 0,
        explanation: '"आप" (Aap) is the universal polite and respectful pronoun in Hindi.',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Show polite pronouns and everyday conversational phrases on interactive cards.',
      visualData: {
        formula: 'Polite Respect + Everyday Conversational Hindi',
        nodes: [
          { id: 'c-aap', label: 'आप (Aap)', sublabel: 'Polite & Formal You', role: 'core', highlight: true, description: 'Always safe and respectful with elders, strangers, and colleagues.' },
          { id: 'c-tum', label: 'तुम (Tum)', sublabel: 'Friendly & Peer You', role: 'process', description: 'Warm everyday tone with close friends or younger people.' },
          { id: 'c-nam', label: 'नमस्ते (Namaste)', sublabel: 'Hello / Greetings', role: 'output', description: 'Respectful greeting appropriate at any hour.' },
          { id: 'c-kya', label: 'आप कैसे हैं?', sublabel: 'How are you?', role: 'input', description: 'Polite greeting; reply "मैं ठीक हूँ" (I am fine).' },
          { id: 'c-krp', label: 'कृपया (Kripya)', sublabel: 'Please', role: 'storage', description: 'Softens any request politely.' },
          { id: 'c-dhn', label: 'धन्यवाद (Dhanyavaad)', sublabel: 'Thank you', role: 'output', description: 'Classic expression of gratitude ("शुक्रिया" also works!).' },
        ],
      },
    },
  ],
};
