import type { Lesson } from '../../types/lesson';

export const shardingCapLessonEn: Lesson = {
  id: 'demo-sharding-cap',
  title: 'Database Sharding, Replication & CAP Theorem',
  topic: 'Database Sharding, Replication & CAP Theorem',
  description:
    'Learn how global databases scale beyond a single server using read replicas, horizontal sharding, consistent hashing, and CAP Theorem trade-offs.',
  category: 'networking',
  language: 'en',
  difficulty: 'intermediate',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_internet_fiber_1796990525010.jpg',
  learningObjectives: [
    'Compare vertical scaling limits with horizontal replication and sharding.',
    'Trace Primary-Replica write/read splitting and replication lag.',
    'Understand how shard keys and consistent hashing distribute millions of rows.',
    'Apply the CAP Theorem to choose between Consistency (CP) and Availability (AP) during network partitions.',
  ],
  introduction:
    'One database machine eventually hits CPU, RAM, and disk limits. High-scale systems stay fast across continents by copying data to read replicas, splitting rows across horizontal shards, and intentionally balancing consistency against availability when links break.',
  realWorldExamples: [
    'Global e-commerce apps routing reads to regional replicas while keeping checkout writes strongly consistent.',
    'Chat platforms sharding messages by workspace_id so one group never slows down another.',
    'Caching clusters using consistent hashing so adding a node barely moves existing keys.',
  ],
  summary:
    'Replication scales reads and resilience, horizontal sharding scales writes and storage, and the CAP Theorem guides clean behavior during network splits.',
  isDemo: true,
  createdAt: 1765000014000,
  updatedAt: 1765000014000,
  scenes: [
    {
      id: 'cap-s1',
      order: 1,
      title: 'Vertical Limits vs. Horizontal Scaling',
      summary: 'Upgrading one giant server hits hardware ceilings and creates a single point of failure.',
      detailedExplanation:
        'Vertical scaling buys bigger CPUs and faster NVMe drives on one machine. Eventually you hit physical hardware limits—and if that single server crashes, the entire service goes dark. Horizontal scaling distributes work across many commodity machines.',
      narrationScript:
        'Buying a bigger single server only goes so far before costs skyrocket and one crash stops everything. Horizontal scaling spreads data across a coordinated fleet.',
      subtitleSentences: [
        'Buying a bigger single server only goes so far before costs skyrocket and one crash stops everything.',
        'Horizontal scaling spreads data across a coordinated fleet of machines.',
      ],
      keyConcepts: ['Vertical scaling ceiling', 'Single point of failure', 'Horizontal fleet'],
      terminology: [
        { term: 'Vertical Scaling', definition: 'Adding more CPU, RAM, or disk to one existing machine ("scaling up").' },
      ],
      realWorldExample: 'Moving from one overloaded 64-core Postgres box to a replicated multi-node cluster.',
      storyAnalogy: {
        storyTitle: 'Hiring Ten Delivery Vans Instead of One Giant Truck',
        narrative:
          'One super-truck gets stuck on narrow streets and breaks down all deliveries at once. Ten vans split routes across town and keep moving even if one has a flat tire.',
      },
      knowledgeCheck: {
        question: 'What is the biggest reliability weakness of relying purely on vertical scaling?',
        options: [
          'A single machine failure takes down the entire database at once',
          'Vertical servers cannot run SQL queries',
          'RAM stops storing integers above 1,000',
        ],
        correctIndex: 0,
        explanation:
          'No matter how large one machine is, it remains a single point of failure and faces hard hardware ceilings.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show traffic splitting across a multi-node horizontal cluster.',
      visualData: {
        metrics: [
          { label: 'TOPOLOGY', value: 'Cluster' },
          { label: 'NODES', value: '3 Active' },
          { label: 'FAILOVER', value: 'Automatic' },
          { label: 'CAPACITY', value: 'Elastic' },
        ],
        nodes: [
          { id: 'app', label: 'You', sublabel: 'App Traffic', role: 'input', x: 120, y: 230 },
          { id: 'router', label: 'DB Proxy', sublabel: 'Split Queries', role: 'core', x: 350, y: 230 },
          { id: 'n1', label: 'Node A', sublabel: 'Region East', role: 'storage', x: 635, y: 125 },
          { id: 'n2', label: 'Node B', sublabel: 'Region West', role: 'storage', x: 635, y: 235 },
          { id: 'n3', label: 'Node C', sublabel: 'Region EU', role: 'storage', x: 635, y: 345 },
        ],
      },
    },
    {
      id: 'cap-s2',
      order: 2,
      title: 'Primary-Replica Replication & Lag',
      summary: 'One Primary handles writes and streams WAL logs to multiple Read Replicas.',
      detailedExplanation:
        'Since most apps read 10× more than they write, Primary-Replica replication routes all Writes (INSERT/UPDATE) to one Primary node, which streams Write-Ahead Log (WAL) changes to nearby Read Replicas serving fast reads.',
      narrationScript:
        'A primary node handles writes and streams change logs to read replicas. Reads scale effortlessly, though asynchronous replicas can trail by a few milliseconds.',
      subtitleSentences: [
        'A primary node handles writes and streams change logs to read replicas.',
        'Reads scale effortlessly, though asynchronous replicas can trail by a few milliseconds.',
      ],
      keyConcepts: ['Write-Ahead Log (WAL)', 'Read/Write splitting', 'Replication lag'],
      terminology: [
        { term: 'Replication Lag', definition: 'Brief delay between a write committing on the Primary and appearing on a Read Replica.' },
      ],
      realWorldExample: 'Showing a user their own freshly posted comment directly from the Primary to hide 20 ms replica lag.',
      storyAnalogy: {
        storyTitle: 'Master Scorekeeper & Bulletin Boards',
        narrative:
          'One referee writes official score updates into the master ledger, while helpers copy updates onto stadium boards so thousands of fans can read them at once.',
      },
      knowledgeCheck: {
        question: 'Why might a user briefly not see their just-saved profile edit if the next page load hits a Read Replica?',
        options: [
          'Asynchronous replication lag between Primary and Replica',
          'SQL tables automatically revert every 5 seconds',
          'CSS cached the database disk',
        ],
        correctIndex: 0,
        explanation:
          'Streaming WAL changes across the network takes milliseconds, creating a brief window of eventual consistency.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show writes flowing to Primary and WAL streaming to Read Replicas.',
      visualData: {
        metrics: [
          { label: 'WRITE NODE', value: 'Primary' },
          { label: 'READ NODES', value: 'Replicas' },
          { label: 'SYNC STREAM', value: 'WAL Log' },
          { label: 'AVG LAG', value: '12 ms' },
        ],
        nodes: [
          { id: 'client', label: 'You', sublabel: 'Save Profile', role: 'input' },
          { id: 'pri', label: 'Primary DB', sublabel: 'All Writes', role: 'core' },
          { id: 'wal', label: 'WAL Stream', sublabel: 'Async Log', role: 'process' },
          { id: 'rep', label: 'Read Replica', sublabel: 'Fast Reads', role: 'storage' },
        ],
        links: [
          { from: 'client', to: 'pri', label: 'UPDATE' },
          { from: 'pri', to: 'wal', label: 'log' },
          { from: 'wal', to: 'rep', label: '12 ms' },
        ],
      },
    },
    {
      id: 'cap-s3',
      order: 3,
      title: 'Horizontal Sharding & Shard Keys',
      summary: 'Partitioning massive tables across independent servers so writes scale too.',
      detailedExplanation:
        'Replicas scale reads, not writes. Sharding splits rows horizontally across independent shards using a Shard Key (like user_id or tenant_id). Picking a skewed key—such as celebrity_id or country—creates hot shards that overload one node.',
      narrationScript:
        'When writes outgrow one server, horizontal sharding splits rows across separate databases using a shard key—keeping every server balanced and fast.',
      subtitleSentences: [
        'When writes outgrow one server, horizontal sharding splits rows across separate databases.',
        'A smart shard key prevents hotspots and keeps every server balanced.',
      ],
      keyConcepts: ['Horizontal partitioning', 'Shard key selection', 'Hotspot avoidance'],
      terminology: [
        { term: 'Shard Key', definition: 'Column or attribute hashed to determine which physical database shard stores a given row.' },
      ],
      realWorldExample: 'Hashing user_id across 16 Postgres shards so writes scale 16× cleanly.',
      storyAnalogy: {
        storyTitle: 'Splitting Check-In Desks by Confirmation Code',
        narrative:
          'Instead of one mile-long airport line, passengers split evenly across 10 desks based on the last digit of their booking code.',
      },
      knowledgeCheck: {
        question: 'What happens if you pick a poor shard key like "country" when 90% of users live in one country?',
        options: [
          'One "hot shard" receives 90% of traffic while other shards sit mostly idle',
          'All queries run 10× faster automatically',
          'Consistent hashing stops working on Mondays',
        ],
        correctIndex: 0,
        explanation:
          'Uneven shard keys create hot partitions; high-cardinality keys like hashed user_id spread load evenly.',
      },
      visualType: '2d',
      templateId: 'computer-architecture-2d',
      animationInstructions: 'Show Shard Router hashing user_id across Shard 0, Shard 1, and Shard 2.',
      visualData: {
        metrics: [
          { label: 'SHARD KEY', value: 'user_id' },
          { label: 'SHARDS', value: '3 Pools' },
          { label: 'WRITE SCALE', value: '3× Linear' },
          { label: 'SKEW', value: 'Balanced' },
        ],
        nodes: [
          { id: 'req', label: 'Write Row', sublabel: 'user_id=842', role: 'input', x: 115, y: 230 },
          { id: 'hash', label: 'Hash Router', sublabel: 'hash % 3', role: 'core', x: 350, y: 230 },
          { id: 's0', label: 'Shard 0', sublabel: 'IDs 000-333', role: 'storage', x: 635, y: 125 },
          { id: 's1', label: 'Shard 1', sublabel: 'IDs 334-666', role: 'storage', x: 635, y: 235 },
          { id: 's2', label: 'Shard 2', sublabel: 'IDs 667-999', role: 'storage', x: 635, y: 345 },
        ],
        links: [
          { from: 'req', to: 'hash', label: 'row' },
          { from: 'hash', to: 's2', label: 'slot 2' },
        ],
      },
    },
    {
      id: 'cap-s4',
      order: 4,
      title: 'Consistent Hashing: Adding Nodes Without Chaos',
      summary: 'A hash ring moves only ~1/N of keys when a new shard joins or leaves.',
      detailedExplanation:
        'Naive modulo routing (hash(key) % N) remaps nearly every key whenever N changes from 3 to 4. Consistent hashing places both servers and keys onto a circular 0–360° hash ring so adding a node shifts only a thin slice from one neighbor.',
      narrationScript:
        'Simple modulo routing reshuffles almost every record when you add a server. Consistent hashing uses a virtual ring so new servers absorb only their fair neighboring slice.',
      subtitleSentences: [
        'Simple modulo routing reshuffles almost every record when a cluster grows.',
        'Consistent hashing arranges nodes on a ring so adding capacity moves only a tiny slice of keys.',
      ],
      keyConcepts: ['Hash ring', 'Virtual nodes', 'Minimal key rebalancing'],
      terminology: [
        { term: 'Consistent Hashing', definition: 'Ring-based hashing scheme minimizing key movement when nodes are added or removed.' },
      ],
      realWorldExample: 'DynamoDB, Cassandra, and Redis Cluster placing virtual nodes around a token ring.',
      storyAnalogy: {
        storyTitle: 'Seating Guests Around a Round Clock Table',
        narrative:
          'When one new friend pulls up a chair between 2 o’clock and 4 o’clock, only guests sitting near 3 o’clock shift over—everyone else stays put.',
      },
      knowledgeCheck: {
        question: 'Why is Consistent Hashing preferred over naive `hash(key) % serverCount` in elastic clusters?',
        options: [
          'Adding or removing a server moves only a small fraction (~1/N) of keys instead of nearly all of them',
          'It encrypts passwords with RSA',
          'It compresses images into PNGs',
        ],
        correctIndex: 0,
        explanation:
          'Minimal remapping prevents cache stampedes and massive shard migrations during autoscaling.',
      },
      visualType: '2d',
      templateId: 'math-process-2d',
      animationInstructions: 'Show modulo chaos vs consistent ring rebalance math.',
      visualData: {
        formula: 'Keys Moved = 1 / (N + 1)  vs  Naive Modulo ≈ 75–90%',
        metrics: [
          { label: 'NAIVE % N', value: '82% Moved' },
          { label: 'HASH RING', value: '20% Moved' },
          { label: 'VNODES', value: '128 / Node' },
          { label: 'REBALANCE', value: 'Smooth' },
        ],
        stages: [
          { step: '01', title: 'Map Nodes on Ring', detail: 'Hash node IPs onto 0…2³² circular token space' },
          { step: '02', title: 'Walk Clockwise', detail: 'Each key belongs to the first node clockwise on the ring' },
          { step: '03', title: 'Add Node 5', detail: 'Only keys between Node 4 and Node 5 migrate cleanly' },
        ],
      },
    },
    {
      id: 'cap-s5',
      order: 5,
      title: 'CAP Theorem: Consistency vs. Availability on Splits',
      summary: 'When a network partition (P) breaks links, choose either strict truth (CP) or always responding (AP).',
      detailedExplanation:
        'Eric Brewer’s CAP Theorem states that during a network partition (P)—when two datacenter nodes cannot talk—a distributed store must pick either Consistency (CP: reject stale writes so bank balances never disagree) or Availability (AP: stay online everywhere and reconcile later).',
      narrationScript:
        'When a cut cable splits a cluster in two, distributed databases face the CAP Theorem choice: block uncertain updates to guarantee strict consistency, or stay available and merge conflicts later.',
      subtitleSentences: [
        'When a cut cable splits a cluster in two, distributed databases face the CAP Theorem choice.',
        'Either block uncertain updates for strict consistency, or stay available and reconcile later.',
      ],
      keyConcepts: ['Network Partition (P)', 'CP Strong Consistency', 'AP High Availability'],
      terminology: [
        { term: 'CAP Theorem', definition: 'In the presence of a network partition, a distributed datastore must choose between Consistency and Availability.' },
      ],
      realWorldExample: 'Bank ledger transfers choose CP; social media "like" counters choose AP.',
      storyAnalogy: {
        storyTitle: 'Two Store Branches When the Phone Line Cuts',
        narrative:
          'Only one concert ticket remains when the phone link between two ticket booths drops. Booth CP pauses sales until synced (no double-selling); Booth AP keeps selling and refunds duplicates later.',
      },
      knowledgeCheck: {
        question: 'Under the CAP Theorem, when a network partition happens between two nodes, what can a system guarantee?',
        options: [
          'Either strict Consistency (CP) or 100% Availability (AP), never both simultaneously',
          'Both infinite speed and zero electricity',
          'Automatic conversion from SQL to HTML',
        ],
        correctIndex: 0,
        explanation:
          'Disconnected nodes cannot stay mutually consistent while both accepting independent writes—so architects consciously pick CP or AP per workload.',
      },
      visualType: '2d',
      templateId: 'security-encryption-2d',
      animationInstructions: 'Show a network partition dividing CP banking gate and AP cache node.',
      visualData: {
        metrics: [
          { label: 'PARTITION (P)', value: 'Link Cut' },
          { label: 'BANK LEDGER', value: 'CP Mode' },
          { label: 'LIKE COUNTER', value: 'AP Mode' },
          { label: 'TRADE-OFF', value: 'Explicit' },
        ],
        nodes: [
          { id: 'split', label: 'Net Partition', sublabel: 'Link Severed', role: 'security', x: 135, y: 230 },
          { id: 'cp', label: 'CP Ledger', sublabel: 'Pause Stale', role: 'core', x: 420, y: 150 },
          { id: 'ap', label: 'AP Feed', sublabel: 'Always Reply', role: 'process', x: 420, y: 310 },
          { id: 'ok', label: 'Safe Policy', sublabel: 'Zero Corruption', role: 'output', x: 675, y: 230 },
        ],
        links: [
          { from: 'split', to: 'cp', label: 'strict' },
          { from: 'split', to: 'ap', label: 'available' },
          { from: 'cp', to: 'ok', label: 'verified' },
          { from: 'ap', to: 'ok', label: 'merged' },
        ],
      },
    },
  ],
};
