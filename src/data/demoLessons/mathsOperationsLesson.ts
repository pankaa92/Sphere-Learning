import type { Lesson } from '../../types/lesson';

export const mathsOperationsLessonEn: Lesson = {
  id: 'demo-maths-operations',
  title: 'How Maths Works: Plus, Minus, Multiply & Divide',
  topic: 'How Maths Works Plus Minus Multiplication Division',
  description:
    'Understand the four core operations of mathematics visually! Explore Place Value, Addition (+), Subtraction (−), Multiplication arrays (×), Fair-Share Division (÷), and Order of Operations (BODMAS).',
  category: 'math',
  language: 'en',
  difficulty: 'beginner',
  durationMinutes: 10,
  learningObjectives: [
    'Understand how Ones, Tens, and Hundreds build every number in Place Value.',
    'Visualize Addition (+) as combining groups and hopping forward on a number line.',
    'Visualize Subtraction (−) as taking away items or measuring the gap between numbers.',
    'See Multiplication (×) as equal rectangular arrays and Division (÷) as fair sharing.',
  ],
  introduction:
    'Mathematics is not about memorizing scary symbols—it is a visual language for counting, combining, sharing, and comparing groups! Watch every operation come alive with blocks, number lines, arrays, and sharing baskets.',
  realWorldExamples: [
    'Adding prices together at a grocery shop and counting back exact change.',
    'Multiplying rows and columns to count tiles, cupcakes, or seats in seconds.',
    'Dividing pizza slices or pocket money fairly among friends.',
  ],
  summary:
    'Plus combines, Minus takes away, Multiply repeats equal groups, and Divide shares fairly—and BODMAS keeps multi-step expressions consistent everywhere in the world.',
  isDemo: true,
  createdAt: 1765000023000,
  updatedAt: 1765000023000,
  scenes: [
    {
      id: 'math-s1',
      order: 1,
      title: 'How Numbers Work: Place Value & Base-10',
      summary: 'Why digits change value depending on whether they sit in Ones, Tens, or Hundreds.',
      detailedExplanation:
        'Using just ten digits (0 through 9), we can write any huge number thanks to Place Value! Every step to the left multiplies a place by 10: the rightmost spot counts Ones (1s), the next spot groups bundles of Tens (10s), and the third bundles Hundreds (100s). So 342 literally means 3 hundreds + 4 tens + 2 ones.',
      narrationScript:
        'Before adding or multiplying, look at how numbers themselves are built. Each digit changes value by ten times every time it moves one column to the left: Ones, Tens, Hundreds, and Thousands.',
      subtitleSentences: [
        'Before adding or multiplying, look at how numbers themselves are built.',
        'Each digit changes value by ten times every time it moves one column to the left: Ones, Tens, Hundreds, and Thousands.',
      ],
      keyConcepts: ['Digits 0–9', 'Ones, Tens & Hundreds', '10× Base-10 Grouping'],
      terminology: [
        { term: 'Place Value', definition: 'The value a digit holds based on its column position (Ones, Tens, Hundreds).' },
      ],
      realWorldExample: 'Ten ₹1 coins trade neatly for one ₹10 note, and ten ₹10 notes trade for one ₹100 note!',
      storyAnalogy: {
        storyTitle: 'Bundling Pencils into Boxes of Ten',
        narrative:
          'Single pencils sit loose in the Ones tray. As soon as you collect 10 pencils, you tie them into a Tens bundle—and 10 bundles fill one big Hundreds box!',
      },
      knowledgeCheck: {
        question: 'In the number 358, what does the digit 5 actually stand for?',
        options: ['50 (5 Tens)', '5 Ones', '500 (5 Hundreds)'],
        correctIndex: 0,
        explanation: '5 sits in the Tens column (second from the right), representing 5 × 10 = 50.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show Ones bundling into Tens, Hundreds, and Thousands in base-10 steps.',
      visualData: {
        nodes: [
          { id: 'pv-1', label: 'Ones (1s)', sublabel: '0 to 9 singles', role: 'input', description: 'Rightmost digit counts individual units.' },
          { id: 'pv-10', label: 'Tens (10s)', sublabel: '10 Ones = 1 Ten', role: 'process', description: 'Second column counts groups of ten.' },
          { id: 'pv-100', label: 'Hundreds (100s)', sublabel: '10 Tens = 100', role: 'core', description: 'Third column counts packs of one hundred.' },
          { id: 'pv-num', label: 'Example: 358', sublabel: '300 + 50 + 8', role: 'output', description: '3 Hundreds + 5 Tens + 8 Ones = 358.' },
        ],
        links: [
          { from: 'pv-1', to: 'pv-10', label: '× 10' },
          { from: 'pv-10', to: 'pv-100', label: '× 10' },
          { from: 'pv-100', to: 'pv-num', label: 'builds' },
        ],
      },
    },
    {
      id: 'math-s2',
      order: 2,
      title: 'Addition (+): Combining Groups & Counting Up',
      summary: 'Watch 4 + 3 = 7 come together with visual counters and a number line.',
      detailedExplanation:
        'Addition (+) joins two or more quantities into one larger total. Put 4 blue counters together with 3 amber counters and count them all together: you get 7! On a number line, addition simply means hopping forward to the right. Order does not matter (4 + 3 = 3 + 4 = 7).',
      narrationScript:
        'Addition means bringing groups together to find the total. When you combine four items and three items, you get seven. On a number line, start at four and hop three steps to the right to land on seven!',
      subtitleSentences: [
        'Addition means bringing groups together to find the total.',
        'When you combine four items and three items, you get seven. On a number line, start at four and hop three steps to the right to land on seven!',
      ],
      keyConcepts: ['Combining Sets (+)', 'Forward Hops on Number Line', 'Commutative Rule (a + b = b + a)'],
      terminology: [
        { term: 'Sum', definition: 'The total result obtained when two or more numbers are added together.' },
      ],
      realWorldExample: 'Buying a ₹40 notebook and a ₹30 pen adds up to ₹40 + ₹30 = ₹70 total.',
      storyAnalogy: {
        storyTitle: 'Pouring Two Baskets of Apples Together',
        narrative:
          'You have 4 red apples in one basket and 3 green apples in another. Pour both baskets into one big bowl—now you have 7 apples altogether!',
      },
      knowledgeCheck: {
        question: 'If 6 + 4 = 10, what does 4 + 6 equal?',
        options: ['10 — order does not change the sum', '24', '2'],
        correctIndex: 0,
        explanation: 'Addition is commutative: swapping the order gives the exact same total (10).',
      },
      visualType: '2d',
      templateId: 'arithmetic-visual-2d',
      animationInstructions: 'Animate 4 items + 3 items combining into 7 with number-line hops.',
      visualData: {
        formula: '4 + 3 = 7',
        nodes: [
          { id: 'add-a', label: 'Addend: 4', sublabel: 'Starting count', role: 'input', description: 'First group of 4 items.' },
          { id: 'add-op', label: 'Plus ( + )', sublabel: 'Join together', role: 'core', description: 'Combines groups into a larger total.' },
          { id: 'add-b', label: 'Addend: 3', sublabel: 'Added count', role: 'process', description: 'Hop 3 steps forward on the number line.' },
          { id: 'add-sum', label: 'Sum: 7', sublabel: 'Final total', role: 'output', description: 'Total items after combining both groups.' },
        ],
      },
    },
    {
      id: 'math-s3',
      order: 3,
      title: 'Subtraction (−): Taking Away & Comparing',
      summary: 'Visualize 8 − 3 = 5 by crossing out items and hopping backward.',
      detailedExplanation:
        'Subtraction (−) is the reverse twin of addition. It answers two everyday questions: "If I start with 8 cookies and give away 3, how many are left?" (Take Away -> 5) and "How much bigger is 8 than 3?" (Difference -> 5). On a number line, subtraction hops backward to the left!',
      narrationScript:
        'Subtraction is the opposite of addition. Starting with eight items and taking away three leaves five remaining—just like starting at eight on a number line and hopping three steps backward!',
      subtitleSentences: [
        'Subtraction is the opposite of addition.',
        'Starting with eight items and taking away three leaves five remaining—just like starting at eight on a number line and hopping three steps backward!',
      ],
      keyConcepts: ['Taking Away (−)', 'Backward Hops on Number Line', 'Inverse of Addition'],
      terminology: [
        { term: 'Difference', definition: 'The result left over after subtracting one quantity from another.' },
      ],
      realWorldExample: 'Paying ₹80 with a ₹100 note leaves ₹100 − ₹80 = ₹20 change.',
      storyAnalogy: {
        storyTitle: 'Balloons Floating Away',
        narrative:
          'Hold 8 bright balloons in your hand. If 3 pop or float away, count the ones still tied safely—5 remain! Notice order DOES matter here: 8 − 3 is not the same as 3 − 8.',
      },
      knowledgeCheck: {
        question: 'If you know 5 + 3 = 8, what subtraction fact does it immediately prove?',
        options: ['8 − 3 = 5', '8 − 5 = 8', '5 − 3 = 8'],
        correctIndex: 0,
        explanation: 'Addition and subtraction are inverse operations: if 5 + 3 = 8, then 8 − 3 = 5!',
      },
      visualType: '2d',
      templateId: 'arithmetic-visual-2d',
      animationInstructions: 'Animate 8 items with 3 crossed out leaving 5, plus a backward number-line hop.',
      visualData: {
        formula: '8 - 3 = 5',
        nodes: [
          { id: 'sub-a', label: 'Start: 8', sublabel: 'Minuend', role: 'input', description: 'Whole group before taking any away.' },
          { id: 'sub-op', label: 'Minus ( − )', sublabel: 'Take away', role: 'core', description: 'Removes items or measures gap between numbers.' },
          { id: 'sub-b', label: 'Remove: 3', sublabel: 'Subtrahend', role: 'process', description: 'Hop 3 steps backward to the left.' },
          { id: 'sub-res', label: 'Difference: 5', sublabel: 'Remaining', role: 'output', description: 'Exact amount left after taking 3 away.' },
        ],
      },
    },
    {
      id: 'math-s4',
      order: 4,
      title: 'Multiplication (×): Fast Repeated Addition',
      summary: 'See how 3 × 4 = 12 forms a neat rectangular grid of 3 rows with 4 items each.',
      detailedExplanation:
        'Why add 4 + 4 + 4 slowly when you can multiply 3 × 4 = 12 in one step? Multiplication (×) means equal groups! Picture 3 neat rows with 4 dots in every row—a crisp rectangular array totaling 12 dots. Flip the grid sideways and 4 rows of 3 also equals 12!',
      narrationScript:
        'Multiplication is a super-fast shortcut for adding equal groups. Three times four simply means three neat rows with four items in each row, giving four plus four plus four equals twelve!',
      subtitleSentences: [
        'Multiplication is a super-fast shortcut for adding equal groups.',
        'Three times four simply means three neat rows with four items in each row, giving four plus four plus four equals twelve!',
      ],
      keyConcepts: ['Equal Rows & Arrays (×)', 'Repeated Addition Shortcut', 'Any Number × 0 = 0'],
      terminology: [
        { term: 'Product', definition: 'The total answer when factors are multiplied together (e.g., 3 × 4 = 12).' },
      ],
      realWorldExample: 'A chocolate bar with 3 rows of 4 squares gives 3 × 4 = 12 delicious pieces without counting one by one!',
      storyAnalogy: {
        storyTitle: 'Classroom Desks in Neat Rows',
        narrative:
          'Instead of counting every student chair individually, count how many rows there are (3) and how many chairs sit in each row (4)—multiply 3 × 4 to know all 12 chairs immediately!',
      },
      knowledgeCheck: {
        question: 'Which repeated addition matches 3 × 4?',
        options: ['4 + 4 + 4 (= 12)', '3 + 4 (= 7)', '4 − 3 (= 1)'],
        correctIndex: 0,
        explanation: '3 × 4 means 3 equal groups of 4 added together: 4 + 4 + 4 = 12.',
      },
      visualType: '2d',
      templateId: 'arithmetic-visual-2d',
      animationInstructions: 'Animate 3 rows of 4 dots highlighting row by row to show 4 + 4 + 4 = 12.',
      visualData: {
        formula: '3 × 4 = 12',
        nodes: [
          { id: 'mul-a', label: 'Rows: 3', sublabel: 'Equal groups', role: 'input', description: 'Number of equal groups or rows.' },
          { id: 'mul-op', label: 'Multiply ( × )', sublabel: 'Groups of', role: 'core', description: 'Fast shortcut for repeated addition.' },
          { id: 'mul-b', label: 'Each Row: 4', sublabel: 'Items per group', role: 'process', description: 'Count inside each identical row.' },
          { id: 'mul-res', label: 'Product: 12', sublabel: '4 + 4 + 4', role: 'output', description: 'Total across all 3 equal rows.' },
        ],
      },
    },
    {
      id: 'math-s5',
      order: 5,
      title: 'Division (÷): Fair Sharing & Grouping',
      summary: 'Watch 12 ÷ 3 = 4 split 12 items evenly into 3 equal baskets.',
      detailedExplanation:
        'Division (÷) is the fair-sharing twin of multiplication! Suppose you have 12 strawberries and 3 friends. Deal them out one by one into 3 equal baskets: every friend receives exactly 4 strawberries! That is why 12 ÷ 3 = 4—and multiplying back checks your answer: 3 × 4 = 12!',
      narrationScript:
        'Division means sharing fairly into equal groups. If you split twelve items evenly across three baskets, each basket receives four items—because three times four equals twelve!',
      subtitleSentences: [
        'Division means sharing fairly into equal groups.',
        'If you split twelve items evenly across three baskets, each basket receives four items—because three times four equals twelve!',
      ],
      keyConcepts: ['Fair Sharing Into Equal Groups (÷)', 'Inverse of Multiplication', 'Remainders When Uneven'],
      terminology: [
        { term: 'Quotient', definition: 'How many items land inside each equal group after dividing (12 ÷ 3 = 4).' },
        { term: 'Remainder', definition: 'Any extra items left over when a total cannot split evenly (e.g., 10 ÷ 3 = 3 R1).' },
      ],
      realWorldExample: 'Splitting a 12-slice pizza fairly among 3 people gives 12 ÷ 3 = 4 slices each!',
      storyAnalogy: {
        storyTitle: 'Dealing Cards Around a Table',
        narrative:
          'When you deal cards one-for-you, one-for-you, one-for-you around 3 friends until 12 cards are gone, everyone holds an equal hand of 4 cards—that’s division in action!',
      },
      knowledgeCheck: {
        question: 'If 20 stickers are shared equally among 4 kids, how many stickers does each kid get?',
        options: ['5 stickers (20 ÷ 4 = 5)', '4 stickers', '16 stickers'],
        correctIndex: 0,
        explanation: '20 divided equally into 4 groups gives 5 in each group (check: 4 × 5 = 20).',
      },
      visualType: '2d',
      templateId: 'arithmetic-visual-2d',
      animationInstructions: 'Animate 12 items divided fairly into 3 baskets with 4 items each.',
      visualData: {
        formula: '12 ÷ 3 = 4',
        nodes: [
          { id: 'div-a', label: 'Dividend: 12', sublabel: 'Total to share', role: 'input', description: 'Starting pile of items before sharing.' },
          { id: 'div-op', label: 'Divide ( ÷ )', sublabel: 'Share fairly', role: 'core', description: 'Splits a total into equal-sized parts.' },
          { id: 'div-b', label: 'Divisor: 3', sublabel: 'Equal baskets', role: 'process', description: 'Number of groups receiving equal shares.' },
          { id: 'div-res', label: 'Quotient: 4', sublabel: 'Per basket', role: 'output', description: 'Exact fair share inside each basket.' },
        ],
      },
    },
    {
      id: 'math-s6',
      order: 6,
      title: 'Order of Operations: BODMAS / PEMDAS',
      summary: 'Why 2 + 3 × 4 equals 14 (and not 20) when combining + − × ÷ together.',
      detailedExplanation:
        'When one math puzzle mixes +, −, ×, and ÷, everyone around the world follows one priority rule—BODMAS (or PEMDAS): 1. Brackets (), 2. Orders/Powers, 3. Division & Multiplication (left to right), and 4. Addition & Subtraction (left to right). So in 2 + 3 × 4, multiply 3 × 4 = 12 first, then add 2 = 14!',
      narrationScript:
        'When different operations appear in the same equation, BODMAS keeps everyone getting the same answer. Solve Brackets first, then Multiply and Divide from left to right, and finish with Addition and Subtraction!',
      subtitleSentences: [
        'When different operations appear in the same equation, BODMAS keeps everyone getting the same answer.',
        'Solve Brackets first, then Multiply and Divide from left to right, and finish with Addition and Subtraction!',
      ],
      keyConcepts: ['Brackets First ()', 'Multiply/Divide Before Add/Subtract', 'Left-to-Right Ties'],
      terminology: [
        { term: 'BODMAS / PEMDAS', definition: 'Global rule ordering Brackets, Orders/Exponents, Division/Multiplication, Addition/Subtraction.' },
      ],
      realWorldExample: 'Shopping for 1 ₹20 bag plus 3 ₹10 pens costs 20 + 3 × 10 = ₹50—not 23 × 10 = ₹230!',
      storyAnalogy: {
        storyTitle: 'Traffic Priority at a Busy Intersection',
        narrative:
          'Imagine Brackets are emergency VIPs passing first, Multiply/Divide are express buses next, and Add/Subtract wait neatly in the regular lane so math never crashes!',
      },
      knowledgeCheck: {
        question: 'Using BODMAS, what is the true value of 2 + 3 × 4?',
        options: ['14 (multiply 3 × 4 = 12 first, then add 2)', '20', '9'],
        correctIndex: 0,
        explanation: 'Multiplication comes before addition: 3 × 4 = 12, then 2 + 12 = 14.',
      },
      visualType: '2d',
      templateId: 'arithmetic-visual-2d',
      animationInstructions: 'Show the 4 priority tiers of BODMAS: Brackets, Orders, Divide/Multiply, Add/Subtract.',
      visualData: {
        formula: 'BODMAS · 2 + 3 × 4 = 14',
        nodes: [
          { id: 'bod-1', label: '1. Brackets ()', sublabel: 'VIP groups first', role: 'input', description: 'Always solve inside parentheses first.' },
          { id: 'bod-2', label: '2. Orders (x²)', sublabel: 'Powers & roots', role: 'storage', description: 'Evaluate squares and exponents next.' },
          { id: 'bod-3', label: '3. ÷ and ×', sublabel: 'Left to right', role: 'core', description: 'Division and multiplication share equal priority left-to-right.' },
          { id: 'bod-4', label: '4. + and −', sublabel: 'Final left to right', role: 'output', description: 'Addition and subtraction wrap up the final total.' },
        ],
      },
    },
  ],
};
