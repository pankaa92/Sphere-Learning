import type { Lesson } from '../../types/lesson';

export const dsaAlgorithmsLessonEn: Lesson = {
  id: 'demo-dsa-algorithms',
  title: 'Data Structures & Algorithms in Action',
  topic: 'Data Structures & Algorithms in Action',
  description:
    'Discover how arrays, hash tables, balanced trees, queues, and graph shortest-path algorithms power search, feeds, and GPS routing.',
  category: 'cs',
  language: 'en',
  difficulty: 'intermediate',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_cpu_silicon_1796990524422.jpg',
  learningObjectives: [
    'Understand Big-O growth: why O(1) and O(log n) crush O(n²) at scale.',
    'See how Hash Tables map keys directly to memory slots for instant lookups.',
    'Trace Binary Search and Tries for autocomplete and sorted indexing.',
    'Follow Breadth-First Search & Dijkstra’s algorithm finding shortest routes on graphs.',
  ],
  introduction:
    'Choosing the right data structure turns a 10-second lag into a 0.1-millisecond response. Behind every search box, autocomplete menu, and maps router sits a handful of classic structures and algorithms.',
  realWorldExamples: [
    'Hash maps indexing user sessions and product IDs in O(1) constant time.',
    'Tries powering instant search-bar autocomplete as you type each letter.',
    'Graph algorithms calculating fastest city driving routes across intersections.',
  ],
  summary:
    'Matching data layout to access patterns—arrays, hashes, trees, or graphs—is the core craft behind fast, scalable software.',
  isDemo: true,
  createdAt: 1765000011000,
  updatedAt: 1765000011000,
  scenes: [
    {
      id: 'dsa-s1',
      order: 1,
      title: 'Big-O Scaling & Why Algorithms Matter',
      summary: 'Comparing linear scans against logarithmic halving as inputs grow to millions.',
      detailedExplanation:
        'Scanning 10 million records one-by-one takes 10 million checks (O(n)). Binary Search halves a sorted list every step—finding any item among 10 million entries in at most 24 checks (O(log n)).',
      narrationScript:
        'Big-O notation measures how work grows with data size. Halving a sorted list with Binary Search finds one item out of a million in just twenty steps.',
      subtitleSentences: [
        'Big-O notation measures how work grows with data size.',
        'Halving a sorted list with Binary Search finds one item out of a million in just twenty steps.',
      ],
      keyConcepts: ['Time complexity (Big-O)', 'O(log n) Binary Search', 'Scaling curves'],
      terminology: [
        { term: 'Big-O Notation', definition: 'Upper-bound measure of how runtime or memory grows relative to input size n.' },
      ],
      realWorldExample: 'Database B-Tree indexes locating one customer out of 50 million rows in milliseconds.',
      storyAnalogy: {
        storyTitle: 'Opening a Paper Dictionary to the Middle',
        narrative:
          'You don’t read a dictionary from Page 1 to find "Satellite." You flip to the middle, rule out half the book instantly, and repeat a few times until you land on the exact page.',
      },
      knowledgeCheck: {
        question: 'Roughly how many comparisons does Binary Search need at most to find an item in 1,000,000 sorted items?',
        options: ['About 20 steps (O(log n))', '500,000 steps', '1,000,000 steps'],
        correctIndex: 0,
        explanation:
          '2²⁰ equals 1,048,576, so halving 20 times narrows down over a million sorted elements.',
      },
      visualType: '2d',
      templateId: 'math-process-2d',
      animationInstructions: 'Show O(log n) curve staying flat while O(n) and O(n²) climb steeply.',
      visualData: {
        formula: 'Steps(1M sorted items) = log₂(1,000,000) ≈ 20',
        nodes: [
          { id: 'in', label: 'Sorted 1M List', sublabel: 'Mid Check', role: 'input', x: 130, y: 230 },
          { id: 'half', label: 'Halve Search', sublabel: '500k -> 250k', role: 'core', x: 400, y: 230 },
          { id: 'hit', label: 'Target Found', sublabel: '≤ 20 Steps', role: 'output', x: 665, y: 230 },
        ],
      },
    },
    {
      id: 'dsa-s2',
      order: 2,
      title: 'Hash Tables: Instant O(1) Lookup',
      summary: 'Using a deterministic hash function to jump directly to a bucket.',
      detailedExplanation:
        'A Hash Table feeds a key (like "user_94") into a hash function, producing an array index directly. Even with millions of entries, lookup stays near O(1) constant time, handling rare collisions with chaining or probing.',
      narrationScript:
        'A hash table turns any key directly into a slot number using a hash function—giving near-instant constant-time lookups regardless of table size.',
      subtitleSentences: [
        'A hash table turns any key directly into a slot number using a hash function.',
        'That gives near-instant constant-time lookups regardless of table size.',
      ],
      keyConcepts: ['Hash function', 'Buckets & Collisions', 'O(1) average lookup'],
      terminology: [
        { term: 'Hash Collision', definition: 'When two distinct keys map to the same bucket index and are resolved cleanly inside that slot.' },
      ],
      realWorldExample: 'Python dicts, JavaScript Maps, and Redis key-value stores powering web caches.',
      storyAnalogy: {
        storyTitle: 'Numbered Airport Coat Check Lockers Computed from Your Initials',
        narrative:
          'Instead of checking every hanger down a hallway, the clerk runs a quick formula on your ticket number and walks straight to Locker #42.',
      },
      knowledgeCheck: {
        question: 'What is the average time complexity for looking up a key in a well-sized Hash Table?',
        options: ['O(1) constant time', 'O(n²) quadratic time', 'O(n) always'],
        correctIndex: 0,
        explanation:
          'Hashing jumps directly to the computed bucket index instead of scanning prior elements.',
      },
      visualType: '2d',
      templateId: 'computer-architecture-2d',
      animationInstructions: 'Show Key string entering Hash Function and jumping straight to Bucket #04.',
      visualData: {
        nodes: [
          { id: 'k', label: 'Key: "alex"', sublabel: 'Input String', role: 'input', x: 120, y: 230 },
          { id: 'fn', label: 'Hash(key)', sublabel: 'mod 8 = 4', role: 'core', x: 365, y: 230 },
          { id: 'b3', label: 'Bucket [0..3]', sublabel: 'Skipped', role: 'process', x: 640, y: 135 },
          { id: 'b4', label: 'Bucket [4]', sublabel: 'Direct Hit!', role: 'output', x: 640, y: 265 },
        ],
      },
    },
    {
      id: 'dsa-s3',
      order: 3,
      title: 'Trees & Tries: Prefix Search & Indexes',
      summary: 'How prefix trees power search-bar autocomplete as you type.',
      detailedExplanation:
        'A Trie (prefix tree) stores words character-by-character along branches. Typing "int" walks just three edges down the tree to reveal "internet", "interface", and "integer" immediately without scanning unrelated words.',
      narrationScript:
        'A prefix tree, or Trie, shares common starting letters along branches—so typing three characters immediately narrows millions of words down to matching completions.',
      subtitleSentences: [
        'A prefix tree shares common starting letters along branches.',
        'Typing three characters immediately narrows millions of words down to matching completions.',
      ],
      keyConcepts: ['Prefix sharing', 'Search autocomplete', 'Balanced trees'],
      terminology: [
        { term: 'Trie', definition: 'Tree data structure where each edge represents a character along a stored string prefix.' },
      ],
      realWorldExample: 'Search bar suggestions and IP longest-prefix routing tables inside internet routers.',
      storyAnalogy: {
        storyTitle: 'Signposts at Each Fork in a Trail',
        narrative:
          'Take path "C", then "A", then "T"—every step narrows the trail so you instantly see "cat", "catalog", and "catch" without reading signs in the "Z" valley.',
      },
      knowledgeCheck: {
        question: 'Why are Tries ideal for search-bar autocomplete?',
        options: [
          'Lookup time depends only on the length of the typed prefix, not the total dictionary size',
          'Tries sort numbers alphabetically by font',
          'Tries require O(n²) comparisons per keystroke',
        ],
        correctIndex: 0,
        explanation:
          'Walking k characters takes O(k) steps to land directly at the subtree containing every matching suffix.',
      },
      visualType: '2d',
      templateId: 'neural-network-2d',
      animationInstructions: 'Show prefix characters C -> A -> T branching cleanly into matching words.',
      visualData: {
        nodes: [
          { id: 'root', label: 'Root ""', sublabel: 'Start', role: 'input', layer: 0 },
          { id: 'a', label: 'Node "a"', sublabel: 'Branch', role: 'process', layer: 1 },
          { id: 'p', label: 'Node "ap"', sublabel: 'Prefix', role: 'process', layer: 1 },
          { id: 'api', label: '"api"', sublabel: 'Match 1', role: 'output', layer: 2 },
          { id: 'app', label: '"app"', sublabel: 'Match 2', role: 'output', layer: 2 },
        ],
      },
    },
    {
      id: 'dsa-s4',
      order: 4,
      title: 'Graphs & Shortest-Path Routing',
      summary: 'Finding optimal paths across connected nodes using BFS & Dijkstra.',
      detailedExplanation:
        'Networks, social links, and city roads are Graphs of vertices connected by edges. Breadth-First Search explores hop-by-hop using a Queue, while Dijkstra’s algorithm uses a Priority Queue to guarantee the lowest total travel weight.',
      narrationScript:
        'Graphs model connected worlds—from friends to city streets. Priority-queue algorithms like Dijkstra expand the lowest-cost frontier first to guarantee the shortest path.',
      subtitleSentences: [
        'Graphs model connected worlds from social networks to city streets.',
        'Dijkstra’s algorithm expands the lowest-cost frontier first to guarantee the shortest path.',
      ],
      keyConcepts: ['Vertices & Weighted Edges', 'BFS Queue vs Dijkstra Priority Queue', 'Shortest path'],
      terminology: [
        { term: 'Weighted Graph', definition: 'Network of nodes linked by edges carrying costs such as distance, travel time, or network latency.' },
      ],
      realWorldExample: 'Google Maps recalculating fastest routes around traffic slowdowns.',
      storyAnalogy: {
        storyTitle: 'Water Rippling Outward Across Connected Canals',
        narrative:
          'Pour dye into a canal hub and watch ripples travel fastest along short, wide waterways—the first ripple to reach your destination marks the quickest route.',
      },
      knowledgeCheck: {
        question: 'Which auxiliary data structure helps Dijkstra’s algorithm always expand the closest unvisited node next?',
        options: ['A Priority Queue (Min-Heap)', 'A LIFO Stack', 'An unsorted random bag'],
        correctIndex: 0,
        explanation:
          'A Min-Heap retrieves the frontier vertex with minimum cumulative cost in O(log V) time.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Animate shortest weighted path from Start City through Hub B to Destination.',
      visualData: {
        nodes: [
          { id: 's', label: 'Start Node', sublabel: 'Cost: 0', role: 'input', x: 115, y: 230 },
          { id: 'a', label: 'Junction A', sublabel: 'Weight +4', role: 'process', x: 350, y: 135 },
          { id: 'b', label: 'Junction B', sublabel: 'Weight +2', role: 'core', x: 350, y: 325 },
          { id: 'd', label: 'Goal Node', sublabel: 'Best: 5', role: 'output', x: 660, y: 230 },
        ],
        links: [
          { from: 's', to: 'b', label: '+2 (Best)' },
          { from: 'b', to: 'd', label: '+3 (Total 5)' },
        ],
      },
    },
  ],
};
