import type { Lesson } from '../../types/lesson';

export const kidsAlphabetHiLessonEn: Lesson = {
  id: 'demo-kids-hindi-alphabets',
  title: 'All Hindi Alphabets for Kids (हिंदी वर्णमाला — अ से ज्ञ तक)',
  topic: 'Hindi Alphabets Varnamala',
  description:
    'Discover every single Hindi letter in one joyful visual adventure! Explore all 13 Swar (अ–अः), all Vyanjan consonants (क–ज्ञ), playful Matras, and simple first words like कमल and घर.',
  category: 'kids',
  language: 'en',
  difficulty: 'beginner',
  durationMinutes: 5,
  learningObjectives: [
    'Recognize and pronounce all 13 Hindi Swar vowels from अ (Anar) to अः.',
    'Explore every Hindi Vyanjan consonant from क (Kabootar) through ज्ञ (Gyani).',
    'Understand how Matra strokes dress up consonants to change vowel sounds.',
    'Join Hindi letters smoothly to read simple everyday words like घर and कमल.',
  ],
  introduction:
    'Welcome to Hindi Varnamala (हिंदी वर्णमाला)—literally a "garland of letters"! Unlike random alphabets, Hindi groups all its vowels (स्वर) together first and then all its consonants (व्यंजन) in neat musical families. Tap any tile below to explore every letter from अ to ज्ञ!',
  realWorldExamples: [
    'Reading colorful Hindi storybooks, children’s poems, and family names.',
    'Recognizing Hindi street signs and festival greetings like नमस्ते (Namaste).',
    'Writing simple words like आम (mango), जल (water), and कमल (lotus).',
  ],
  summary:
    'With 13 Swar vowels, 36 Vyanjan consonants, and easy Matra signs, Hindi Varnamala lets kids read almost any Hindi word cleanly as soon as they know the letter sounds.',
  isDemo: true,
  createdAt: 1765000022000,
  updatedAt: 1765000022000,
  scenes: [
    {
      id: 'kid-hi-s1',
      order: 1,
      title: 'Swar: All 13 Hindi Vowels (अ से अः तक)',
      summary: 'Meet every Swar vowel from अ (Anar) to औ (Aurat), plus अं and अः.',
      detailedExplanation:
        'Swar (स्वर) are the 13 clear singing vowels of Hindi: अ (a · अनार), आ (aa · आम), इ (i · इमली), ई (ee · ईख), उ (u · उल्लू), ऊ (oo · ऊन), ऋ (ri · ऋषि), ए (e · एड़ी), ऐ (ai · ऐनक), ओ (o · ओखली), औ (au · औरत), अं (am · अंगूर), and अः (aha). Notice they come in short-and-long pairs!',
      narrationScript:
        'Let us meet the thirteen Hindi vowels, called Swar! Say them in cheerful short and long pairs: A for Anaar, Aa for Aam, I for Imli, Ee for Eekh, U for Ullu, Oo for Oon, all the way to Angoor and Aha!',
      subtitleSentences: [
        'Let us meet the thirteen Hindi vowels, called Swar!',
        'Say them in cheerful short and long pairs: A for Anaar, Aa for Aam, I for Imli, Ee for Eekh, U for Ullu, Oo for Oon, all the way to Angoor and Aha!',
      ],
      keyConcepts: ['13 Swar Vowels (अ–अः)', 'Short & Long Vowel Pairs', 'Shirorekha Top Line'],
      terminology: [
        { term: 'स्वर (Swar)', definition: 'Independent Hindi vowels spoken cleanly without blocking airflow.' },
      ],
      realWorldExample: 'Notice how pairs rhyme in length: अ/आ (short/long a), इ/ई (short/long i), उ/ऊ (short/long u).',
      storyAnalogy: {
        storyTitle: 'Thirteen Singing Bells in Pair Sizes',
        narrative:
          'Imagine pairs of tiny and big bells ringing in turn: little ding (अ) then big dong (आ), little ting (इ) then big tong (ई)—each vowel sings cleanly on its own!',
      },
      knowledgeCheck: {
        question: 'Which picture word starts with "आ" (long aa)?',
        options: ['आम (Aam - Mango)', 'अनार (Anaar - Pomegranate)', 'इमली (Imli - Tamarind)'],
        correctIndex: 0,
        explanation: 'आ से आम (Aa se Aam) starts with the long vowel आ!',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Display all 13 Swar tiles from अ through अः with English sound + example.',
      visualData: {
        formula: 'स्वर (Swar) · अ से अः तक (All 13 Hindi Vowels)',
        nodes: [
          { id: 'sw-1', label: 'अ', sublabel: 'a · अनार (Anaar)', role: 'core', description: 'Short "a" like in America: अ से अनार.' },
          { id: 'sw-2', label: 'आ', sublabel: 'aa · आम (Aam)', role: 'core', description: 'Long "aa" like in father: आ से आम.' },
          { id: 'sw-3', label: 'इ', sublabel: 'i · इमली (Imli)', role: 'process', description: 'Short "i" like in sit: इ से इमली.' },
          { id: 'sw-4', label: 'ई', sublabel: 'ee · ईख (Eekh)', role: 'process', description: 'Long "ee" like in tree: ई से ईख.' },
          { id: 'sw-5', label: 'उ', sublabel: 'u · उल्लू (Ullu)', role: 'process', description: 'Short "u" like in put: उ से उल्लू.' },
          { id: 'sw-6', label: 'ऊ', sublabel: 'oo · ऊन (Oon)', role: 'process', description: 'Long "oo" like in moon: ऊ से ऊन.' },
          { id: 'sw-7', label: 'ऋ', sublabel: 'ri · ऋषि (Rishi)', role: 'storage', description: 'Classic "ri" sound: ऋ से ऋषि.' },
          { id: 'sw-8', label: 'ए', sublabel: 'e · एड़ी (Edi)', role: 'output', description: 'Clean "e/ay" sound: ए से एड़ी.' },
          { id: 'sw-9', label: 'ऐ', sublabel: 'ai · ऐनक (Ainak)', role: 'output', description: 'Wide "ai" sound: ऐ से ऐनक.' },
          { id: 'sw-10', label: 'ओ', sublabel: 'o · ओखली (Okhli)', role: 'output', description: 'Round "o" sound: ओ से ओखली.' },
          { id: 'sw-11', label: 'औ', sublabel: 'au · औरत (Aurat)', role: 'output', description: 'Open "au" sound: औ से औरत.' },
          { id: 'sw-12', label: 'अं', sublabel: 'am · अंगूर (Angoor)', role: 'core', description: 'Nasal dot (Anusvara): अं से अंगूर.' },
          { id: 'sw-13', label: 'अः', sublabel: 'aha · प्रातः', role: 'core', description: 'Gentle breath Visarga sound: अः.' },
        ],
      },
    },
    {
      id: 'kid-hi-s2',
      order: 2,
      title: 'Vyanjan Part 1: क से न तक (20 Consonants)',
      summary: 'Explore the first four consonant families: Ka, Cha, Ta (retroflex), and Ta (soft).',
      detailedExplanation:
        'Now meet the first 20 Vyanjan consonants arranged in 4 neat rows of 5! Row 1 (Ka-varga): क ख ग घ ङ. Row 2 (Cha-varga): च छ ज झ ञ. Row 3 (Retroflex Ta-varga): ट ठ ड ढ ण. Row 4 (Soft Ta-varga): त थ द ध न. Tap any letter to see its English pronunciation and fun word!',
      narrationScript:
        'Next come the first twenty consonants, organized in four musical teams of five: Ka Kha Ga Gha Nga, Cha Chha Ja Jha Yan, Ta Tha Da Dha Na, and soft Ta Tha Da Dha Na!',
      subtitleSentences: [
        'Next come the first twenty consonants, organized in four musical teams of five: Ka Kha Ga Gha Nga, Cha Chha Ja Jha Yan, Ta Tha Da Dha Na, and soft Ta Tha Da Dha Na!',
      ],
      keyConcepts: ['क-वर्ग (Throat)', 'च-वर्ग (Palate)', 'ट-वर्ग & त-वर्ग'],
      terminology: [
        { term: 'व्यंजन (Vyanjan)', definition: 'Hindi consonant letters arranged neatly in 5-letter mouth-position families.' },
      ],
      realWorldExample: 'Every row alternates soft and breathy pairs: क (ka) -> ख (kha), ग (ga) -> घ (gha)!',
      storyAnalogy: {
        storyTitle: 'Four Neighborhood Streets with 5 Houses Each',
        narrative:
          'Imagine four clean streets in Letter Town, each with 5 colorful houses: Ka-Street, Cha-Street, Curly-Ta-Street, and Soft-Ta-Street!',
      },
      knowledgeCheck: {
        question: 'Which letter comes right after च (Cha) in Hindi Varnamala?',
        options: ['छ (Chha)', 'ज (Ja)', 'क (Ka)'],
        correctIndex: 0,
        explanation: 'The Cha-varga row reads: च (Cha), छ (Chha), ज (Ja), झ (Jha), ञ!',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Display all 20 consonants from क through न across 4 rows.',
      visualData: {
        formula: 'व्यंजन भाग 1 · क से न तक (Ka to Na)',
        nodes: [
          { id: 'v1', label: 'क', sublabel: 'ka · कबूतर', role: 'core', description: 'क से कबूतर (Pigeon).' },
          { id: 'v2', label: 'ख', sublabel: 'kha · खरगोश', role: 'core', description: 'ख से खरगोश (Rabbit).' },
          { id: 'v3', label: 'ग', sublabel: 'ga · गमला', role: 'core', description: 'ग से गमला (Flowerpot).' },
          { id: 'v4', label: 'घ', sublabel: 'gha · घर', role: 'core', description: 'घ से घर (Home).' },
          { id: 'v5', label: 'ङ', sublabel: 'nga · अनुनासिक', role: 'storage', description: 'Nasal throat sound ङ.' },
          { id: 'v6', label: 'च', sublabel: 'cha · चम्मच', role: 'process', description: 'च से चम्मच (Spoon).' },
          { id: 'v7', label: 'छ', sublabel: 'chha · छाता', role: 'process', description: 'छ से छाता (Umbrella).' },
          { id: 'v8', label: 'ज', sublabel: 'ja · जहाज़', role: 'process', description: 'ज से जहाज़ (Ship).' },
          { id: 'v9', label: 'झ', sublabel: 'jha · झंडा', role: 'process', description: 'झ से झंडा (Flag).' },
          { id: 'v10', label: 'ञ', sublabel: 'nya · अनुनासिक', role: 'storage', description: 'Nasal palate sound ञ.' },
          { id: 'v11', label: 'ट', sublabel: 'ta · टमाटर', role: 'output', description: 'ट से टमाटर (Tomato).' },
          { id: 'v12', label: 'ठ', sublabel: 'tha · ठठेरा', role: 'output', description: 'ठ से ठठेरा (Coppersmith).' },
          { id: 'v13', label: 'ड', sublabel: 'da · डमरू', role: 'output', description: 'ड से डमरू (Little drum).' },
          { id: 'v14', label: 'ढ', sublabel: 'dha · ढक्कन', role: 'output', description: 'ढ से ढक्कन (Lid).' },
          { id: 'v15', label: 'ण', sublabel: 'na · बाण', role: 'storage', description: 'Retroflex nasal sound ण (as in बाण, गणेश).' },
          { id: 'v16', label: 'त', sublabel: 'ta · तरबूज', role: 'input', description: 'त से तरबूज (Watermelon).' },
          { id: 'v17', label: 'थ', sublabel: 'tha · थर्मस', role: 'input', description: 'थ से थर्मस (Thermos).' },
          { id: 'v18', label: 'द', sublabel: 'da · दवात', role: 'input', description: 'द से दवात (Inkpot).' },
          { id: 'v19', label: 'ध', sublabel: 'dha · धनुष', role: 'input', description: 'ध से धनुष (Bow).' },
          { id: 'v20', label: 'न', sublabel: 'na · नल', role: 'input', description: 'न से नल (Tap).' },
        ],
      },
    },
    {
      id: 'kid-hi-s3',
      order: 3,
      title: 'Vyanjan Part 2: प से ज्ञ तक (16 Consonants)',
      summary: 'Complete the entire Hindi alphabet from प (Patang) through क्ष, त्र, ज्ञ!',
      detailedExplanation:
        'Now finish the complete Hindi Varnamala! Lip sounds (Pa-varga): प फ ब भ म. Glides (Antahstha): य र ल व. Hissing sounds (Ushma): श ष स ह. And the special twin letters (Sanyukt Vyanjan): क्ष (ksha), त्र (tra), ज्ञ (gya)!',
      narrationScript:
        'Let us complete every letter of Hindi Varnamala from Pa to Gya! Say Pa Pha Ba Bha Ma with your lips, then Ya Ra La Va, Sha Sha Sa Ha, and finally the combined letters Ksha, Tra, and Gya!',
      subtitleSentences: [
        'Let us complete every letter of Hindi Varnamala from Pa to Gya!',
        'Say Pa Pha Ba Bha Ma with your lips, then Ya Ra La Va, Sha Sha Sa Ha, and finally the combined letters Ksha, Tra, and Gya!',
      ],
      keyConcepts: ['प-वर्ग (प फ ब भ म)', 'य र ल व · श ष स ह', 'संयुक्त व्यंजन (क्ष, त्र, ज्ञ)'],
      terminology: [
        { term: 'संयुक्त व्यंजन', definition: 'Joint consonants combining two sounds cleanly: क्ष (क्+ष), त्र (त्+र), ज्ञ (ज्+ञ).' },
      ],
      realWorldExample: 'Notice you cannot say प, फ, ब, भ, म without touching your lips together!',
      storyAnalogy: {
        storyTitle: 'The Grand Finale Parade',
        narrative:
          'Lip letters march first, gliding letters (य र ल व) skate smoothly behind, windy letters (श ष स ह) whoosh past, and superhero twins (क्ष त्र ज्ञ) close the parade!',
      },
      knowledgeCheck: {
        question: 'Which three special letters finish the classic Hindi Varnamala?',
        options: ['क्ष, त्र, ज्ञ', 'क, ख, ग', 'अ, आ, इ'],
        correctIndex: 0,
        explanation: 'क्ष (Ksha), त्र (Tra), and ज्ञ (Gya) are the closing joint consonants of Varnamala.',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Display all 16 consonants from प through ज्ञ.',
      visualData: {
        formula: 'व्यंजन भाग 2 · प से ज्ञ तक (Pa to Gya)',
        nodes: [
          { id: 'v21', label: 'प', sublabel: 'pa · पतंग', role: 'core', description: 'प से पतंग (Kite).' },
          { id: 'v22', label: 'फ', sublabel: 'pha · फल', role: 'core', description: 'फ से फल (Fruit).' },
          { id: 'v23', label: 'ब', sublabel: 'ba · बत्तख', role: 'core', description: 'ब से बत्तख (Duck).' },
          { id: 'v24', label: 'भ', sublabel: 'bha · भालू', role: 'core', description: 'भ से भालू (Bear).' },
          { id: 'v25', label: 'म', sublabel: 'ma · मछली', role: 'core', description: 'म से मछली (Fish).' },
          { id: 'v26', label: 'य', sublabel: 'ya · यज्ञ', role: 'process', description: 'य से यज्ञ / यान.' },
          { id: 'v27', label: 'र', sublabel: 'ra · रथ', role: 'process', description: 'र से रथ (Chariot).' },
          { id: 'v28', label: 'ल', sublabel: 'la · लट्टू', role: 'process', description: 'ल से लट्टू (Spinning top).' },
          { id: 'v29', label: 'व', sublabel: 'va · वन', role: 'process', description: 'व से वन (Forest).' },
          { id: 'v30', label: 'श', sublabel: 'sha · शलगम', role: 'output', description: 'श से शलगम (Turnip).' },
          { id: 'v31', label: 'ष', sublabel: 'sha · षट्कोण', role: 'output', description: 'ष से षट्कोण (Hexagon).' },
          { id: 'v32', label: 'स', sublabel: 'sa · सपेरा', role: 'output', description: 'स से सपेरा / सूरज (Sun).' },
          { id: 'v33', label: 'ह', sublabel: 'ha · हाथी', role: 'output', description: 'ह से हाथी (Elephant).' },
          { id: 'v34', label: 'क्ष', sublabel: 'ksha · क्षत्रिय', role: 'storage', description: 'क्ष से क्षत्रिय / कक्षा.' },
          { id: 'v35', label: 'त्र', sublabel: 'tra · त्रिशूल', role: 'storage', description: 'त्र से त्रिशूल / पत्र.' },
          { id: 'v36', label: 'ज्ञ', sublabel: 'gya · ज्ञानी', role: 'storage', description: 'ज्ञ से ज्ञानी (Wise scholar).' },
        ],
      },
    },
    {
      id: 'kid-hi-s4',
      order: 4,
      title: 'Playing with Matras (मात्राओं का जादू)',
      summary: 'See how vowel signs transform a consonant like क into का, कि, की, कु, के, को.',
      detailedExplanation:
        'Each Swar vowel has a matching helper sign called a Matra (मात्रा). Instead of writing क + आ side by side, we put a friendly आ-bar (ा) next to क to make का! Put a hat on top (े) to make के, or a curl underneath (ु) to make कु. Every consonant uses the exact same Matra shapes!',
      narrationScript:
        'Watch how Matra magic changes letter sounds! Take क and add आ’s bar to get का, add इ’s hook to get कि, add उ’s curl below to get कु, and add ओ to get को!',
      subtitleSentences: [
        'Watch how Matra magic changes letter sounds!',
        'Take क and add आ’s bar to get का, add इ’s hook to get कि, add उ’s curl below to get कु, and add ओ to get को!',
      ],
      keyConcepts: ['Same Matras Fit Every Consonant', 'आ (ा), इ (ि), ई (ी), उ (ु), ऊ (ू)', 'ए (े), ऐ (ै), ओ (ो), औ (ौ)'],
      terminology: [
        { term: 'मात्रा (Matra)', definition: 'A vowel symbol attached to a consonant to change its sound smoothly.' },
      ],
      realWorldExample: 'Add ा to म + म -> मामा (Mama - Uncle)!',
      storyAnalogy: {
        storyTitle: 'Colorful Magic Hats and Shoes',
        narrative:
          'Every consonant can put on Vowel Hats (े, ै, ि, ी) or Vowel Shoes (ु, ू) to sing new tunes without needing a whole extra vowel letter!',
      },
      knowledgeCheck: {
        question: 'Which Matra adds an "aa" sound (like in आम) to a consonant?',
        options: ['ा (as in का, मा, पा)', 'ु (as in कु, मु)', 'े (as in के, मे)'],
        correctIndex: 0,
        explanation: 'The vertical bar "ा" is the आ Matra, turning क into का (kaa)!',
      },
      visualType: '2d',
      templateId: 'alphabet-board-2d',
      animationInstructions: 'Show all common Matras transforming consonant क step by step.',
      visualData: {
        formula: 'मात्रा ज्ञान · Same Hats Work on Every Letter!',
        nodes: [
          { id: 'mt-1', label: 'क + ा = का', sublabel: 'आ की मात्रा (aa)', role: 'core', highlight: true, description: 'As in काला (black) or कान (ear).' },
          { id: 'mt-2', label: 'क + ि = कि', sublabel: 'इ की मात्रा (i)', role: 'process', description: 'Hooks from the left, as in किताब (book).' },
          { id: 'mt-3', label: 'क + ी = की', sublabel: 'ई की मात्रा (ee)', role: 'process', description: 'Hooks to the right, as in कील (nail).' },
          { id: 'mt-4', label: 'क + ु = कु', sublabel: 'उ की मात्रा (u)', role: 'storage', description: 'Curls left underneath, as in कुर्सी (chair).' },
          { id: 'mt-5', label: 'क + ू = कू', sublabel: 'ऊ की मात्रा (oo)', role: 'storage', description: 'Curls right underneath, as in कूलर (cooler).' },
          { id: 'mt-6', label: 'क + े = के', sublabel: 'ए की मात्रा (e)', role: 'output', description: 'One top feather, as in केला (banana).' },
          { id: 'mt-7', label: 'क + ै = कै', sublabel: 'ऐ की मात्रा (ai)', role: 'output', description: 'Two top feathers, as in कैमरा (camera).' },
          { id: 'mt-8', label: 'क + ो = को', sublabel: 'ओ की मात्रा (o)', role: 'output', description: 'Bar plus one feather, as in कोयल (cuckoo).' },
        ],
      },
    },
    {
      id: 'kid-hi-s5',
      order: 5,
      title: 'Joining Letters into First Hindi Words!',
      summary: 'Put क + म + ल together to read कमल (Lotus) and घ + र to read घर (Home).',
      detailedExplanation:
        'Now let us read whole Hindi words! Two-letter words without Matras are super easy: घ + र = घर (Ghar - Home), ज + ल = जल (Jal - Water). Three-letter words work the exact same way: क + म + ल = कमल (Kamal - Lotus)! Just sound out each letter smoothly from left to right.',
      narrationScript:
        'Let us join our Hindi letters into real words! Say घ and र together—ghar means home! Say क, म, and ल together—kamal means lotus!',
      subtitleSentences: [
        'Let us join our Hindi letters into real words!',
        'Say घ and र together—ghar means home! Say क, म, and ल together—kamal means lotus!',
      ],
      keyConcepts: ['Two-Letter Words (घर, जल)', 'Three-Letter Words (कमल, मटर)', 'Joining Under One Top Line'],
      terminology: [
        { term: 'शब्द (Shabd / Word)', definition: 'Two or more letters joined under a single Shirorekha line to carry meaning.' },
      ],
      realWorldExample: 'Try reading न + ल = नल (tap), फ + ल = फल (fruit), and ब + स = बस (bus)!',
      storyAnalogy: {
        storyTitle: 'Holding Hands Under One Umbrella Roof',
        narrative:
          'When Hindi letters join together to make a word, they stand side-by-side holding hands underneath one shared horizontal umbrella roof (शिरोरेखा)!',
      },
      knowledgeCheck: {
        question: 'When you join क + म + ल together, what beautiful Hindi word do you get?',
        options: ['कमल (Kamal - Lotus)', 'फल (Phal - Fruit)', 'घर (Ghar - Home)'],
        correctIndex: 0,
        explanation: 'क + म + ल joins cleanly to spell कमल (Kamal)!',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate letters क, म, ल joining together to form the word कमल.',
      visualData: {
        nodes: [
          { id: 'hw-1', label: 'क (ka)', sublabel: 'First letter', role: 'input', description: 'Sound "ka" as in कबूतर.' },
          { id: 'hw-2', label: 'म (ma)', sublabel: 'Middle letter', role: 'process', description: 'Sound "ma" as in मछली.' },
          { id: 'hw-3', label: 'ल (la)', sublabel: 'Final letter', role: 'core', description: 'Sound "la" as in लट्टू.' },
          { id: 'hw-4', label: 'कमल (Kamal)', sublabel: 'Lotus Flower!', role: 'output', description: 'Join all three under one top line: कमल!' },
        ],
        links: [
          { from: 'hw-1', to: 'hw-2', label: '+ म' },
          { from: 'hw-2', to: 'hw-3', label: '+ ल' },
          { from: 'hw-3', to: 'hw-4', label: '= कमल' },
        ],
      },
    },
  ],
};
