import type { Lesson } from '../../types/lesson';

export const apiJourneyLessonEn: Lesson = {
  id: 'demo-api-request-journey',
  title: 'The Journey of an API Request & Caching',
  topic: 'The Journey of an API Request & Caching',
  description:
    'Follow a single user click from mobile app through API Gateway, rate limiting, load balancing, Redis caching, and database persistence.',
  category: 'networking',
  language: 'en',
  difficulty: 'beginner',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_internet_fiber_1796990525010.jpg',
  learningObjectives: [
    'Understand how REST and JSON structure client-server API contracts.',
    'See how API Gateways enforce authentication and rate limits.',
    'Watch how load balancers route around unhealthy backend instances.',
    'Contrast fast in-memory Redis cache hits against slower database queries.',
  ],
  introduction:
    'Every tap on "Place Order" or "Refresh Feed" launches a tightly choreographed relay race across edge gateways, load balancers, caches, and databases—all completing in a fraction of a second.',
  realWorldExamples: [
    'Tapping "Buy Now" in an e-commerce app and seeing order confirmation in 120 ms.',
    'Rate limiting protecting public APIs from accidental retry storms.',
    'Caching product catalogs in Redis so databases handle 10x traffic effortlessly.',
  ],
  summary:
    'API Gateways guard entry, Load Balancers spread traffic across healthy servers, Caches answer hot reads in microseconds, and Databases store durable truth.',
  isDemo: true,
  createdAt: 1765000007000,
  updatedAt: 1765000007000,
  scenes: [
    {
      id: 'api-s1',
      order: 1,
      title: 'One Tap Creates a Structured API Request',
      summary: 'How a client app turns a button click into an HTTP method, path, and JSON body.',
      detailedExplanation:
        'An API (Application Programming Interface) is a strict agreement between client and server. Tapping Buy constructs an HTTP POST request targeting a resource path like /api/orders with JSON payload and authorization headers.',
      narrationScript:
        'When you tap Buy in an app, your phone builds a structured API request—complete with an HTTP verb, endpoint URL, headers, and a clean JSON payload.',
      subtitleSentences: [
        'When you tap Buy in an app, your phone builds a structured API request.',
        'It packs an HTTP verb, endpoint URL, headers, and a clean JSON payload.',
      ],
      keyConcepts: ['REST endpoints', 'HTTP verbs (GET/POST)', 'JSON contracts'],
      terminology: [
        { term: 'HTTP Payload', definition: 'Structured JSON data body sent from the client to create or update a resource.' },
      ],
      realWorldExample: 'POST /api/orders sending { "itemId": "watch-42", "qty": 1 } over HTTPS.',
      storyAnalogy: {
        storyTitle: 'Filling Out a Standardized Order Form at a Counter',
        narrative:
          'Instead of shouting random instructions across a crowded shop, you hand the clerk a printed order slip with exact boxes for Item ID and Quantity.',
      },
      knowledgeCheck: {
        question: 'Which HTTP method is typically used to create a new order resource?',
        options: ['POST', 'HEAD', 'CSS'],
        correctIndex: 0,
        explanation:
          'GET retrieves data safely without side effects, while POST submits new payloads to create resources.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate click event transforming into HTTP Headers, Endpoint Path, and JSON Body.',
      visualData: {
        nodes: [
          { id: 'tap', label: 'User Tap', sublabel: 'Click Buy', role: 'input', layer: 0 },
          { id: 'verb', label: 'HTTP POST', sublabel: '/api/orders', role: 'process', layer: 1 },
          { id: 'json', label: 'JSON Body', sublabel: 'item + qty', role: 'core', layer: 2 },
          { id: 'tls', label: 'HTTPS Send', sublabel: 'Encrypted', role: 'security', layer: 3 },
        ],
      },
    },
    {
      id: 'api-s2',
      order: 2,
      title: 'API Gateway & Rate Limiting',
      summary: 'Inspecting identity tokens and blocking traffic spikes at the front door.',
      detailedExplanation:
        'Before a request touches business servers, an API Gateway checks TLS termination, validates caller tokens, and applies token-bucket rate limits so one buggy client cannot overload the entire platform.',
      narrationScript:
        'At the edge sits the API Gateway. It verifies your token, blocks abusive request floods with rate limits, and forwards valid calls inward.',
      subtitleSentences: [
        'At the edge sits the API Gateway.',
        'It verifies your token, blocks abusive request floods with rate limits, and forwards valid calls inward.',
      ],
      keyConcepts: ['API Gateway', 'Token-bucket rate limit', '429 Too Many Requests'],
      terminology: [
        { term: 'Rate Limiting', definition: 'Capping requests per client per window to preserve availability for everyone.' },
      ],
      realWorldExample: 'Returning HTTP 429 when a script accidentally retries 500 times per second.',
      storyAnalogy: {
        storyTitle: 'The Stadium Turnstile and Ticket Scanner',
        narrative:
          'Before fans reach the stadium concourse, turnstiles verify valid tickets and pace entry so doorways never crush.',
      },
      knowledgeCheck: {
        question: 'What HTTP status code does an API Gateway return when a caller exceeds the rate limit?',
        options: ['429 Too Many Requests', '200 OK', '404 Not Found'],
        correctIndex: 0,
        explanation:
          'Status 429 informs well-behaved clients to slow down and wait using a Retry-After duration.',
      },
      visualType: '2d',
      templateId: 'security-encryption-2d',
      animationInstructions: 'Show incoming requests filtered through Gateway Token Bucket; excess rejected with 429.',
      visualData: {
        nodes: [
          { id: 'client', label: 'Client Apps', sublabel: 'HTTPS Calls', role: 'input', x: 120, y: 230 },
          { id: 'gw', label: 'API Gateway', sublabel: 'Rate Limiter', role: 'security', x: 350, y: 230 },
          { id: 'ok', label: 'Allowed Flow', sublabel: 'Forward', role: 'core', x: 630, y: 155 },
          { id: 'blk', label: 'HTTP 429', sublabel: 'Throttled', role: 'output', x: 630, y: 315 },
        ],
      },
    },
    {
      id: 'api-s3',
      order: 3,
      title: 'Load Balancer & Health Checks',
      summary: 'Spreading requests evenly across healthy app instances.',
      detailedExplanation:
        'A single server cannot serve millions of users alone. A Load Balancer distributes requests across a fleet of identical servers using Round-Robin or Least-Connections, automatically skipping any instance that fails periodic health probes.',
      narrationScript:
        'Behind the gateway, a load balancer spreads traffic across multiple identical servers and automatically routes around any server that fails a health check.',
      subtitleSentences: [
        'Behind the gateway, a load balancer spreads traffic across multiple identical servers.',
        'It automatically routes around any server that fails a health check.',
      ],
      keyConcepts: ['Horizontal scaling', 'Health probes', 'Least-connections routing'],
      terminology: [
        { term: 'Health Check', definition: 'Periodic /health ping confirming a server instance is alive and ready for traffic.' },
      ],
      realWorldExample: 'Deploying an update cleanly without downtime by draining one server at a time.',
      storyAnalogy: {
        storyTitle: 'A Grocery Store Host Guiding Shoppers to Open Lanes',
        narrative:
          'When Lane 3’s register jams, the floor manager immediately directs shoppers to Lanes 1 and 2 so the line keeps flowing smoothly.',
      },
      knowledgeCheck: {
        question: 'How does a Load Balancer avoid sending users to a crashed backend server?',
        options: [
          'It runs frequent health checks and temporarily removes unhealthy servers from rotation',
          'It asks users to pick a server IP manually',
          'It stores the entire website inside DNS',
        ],
        correctIndex: 0,
        explanation:
          'Continuous liveness/readiness checks isolate failed instances within seconds.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Route traffic evenly to App Server 1 and 2 while bypassing offline Server 3.',
      visualData: {
        nodes: [
          { id: 'lb', label: 'Load Balancer', sublabel: 'L7 Proxy', role: 'core', x: 140, y: 230 },
          { id: 's1', label: 'App Node A', sublabel: 'Healthy · 22%', role: 'process', x: 460, y: 120 },
          { id: 's2', label: 'App Node B', sublabel: 'Healthy · 24%', role: 'process', x: 460, y: 240 },
          { id: 's3', label: 'App Node C', sublabel: 'Failed Probe', role: 'security', x: 460, y: 360 },
        ],
        links: [
          { from: 'lb', to: 's1', label: 'Active' },
          { from: 'lb', to: 's2', label: 'Active' },
        ],
      },
    },
    {
      id: 'api-s4',
      order: 4,
      title: 'In-Memory Cache Hit vs. Database Read',
      summary: 'Why RAM caches like Redis cut response times from 40 ms down to <1 ms.',
      detailedExplanation:
        'Reading disk-backed SQL databases repeatedly for popular items wastes I/O. Servers check an in-memory cache like Redis first: a Cache Hit returns instantaneously, while a Cache Miss queries the database and warms the cache for next time.',
      narrationScript:
        'Before querying a disk database, the server checks an in-memory cache like Redis. A cache hit answers in under a millisecond; only misses reach the database.',
      subtitleSentences: [
        'Before querying a disk database, the server checks an in-memory cache like Redis.',
        'A cache hit answers in under a millisecond; only misses reach the database.',
      ],
      keyConcepts: ['Cache-aside pattern', 'TTL expiration', 'Cache hit ratio'],
      terminology: [
        { term: 'Cache Hit', definition: 'Requested value is found immediately in fast RAM without touching disk storage.' },
      ],
      realWorldExample: 'Serving a viral product page to 50,000 shoppers per second from Redis.',
      storyAnalogy: {
        storyTitle: 'Keeping Best-Selling Snacks on the Front Counter',
        narrative:
          'Instead of walking into the basement cold-storage room for every chocolate bar, the cashier keeps the top ten sellers right within arm’s reach.',
      },
      knowledgeCheck: {
        question: 'What happens during a "cache miss" in a cache-aside architecture?',
        options: [
          'The server queries the primary database, returns the data, and stores a copy in the cache with a TTL',
          'The API permanently deletes the record',
          'The user’s browser shuts down',
        ],
        correctIndex: 0,
        explanation:
          'Populating the cache after a miss ensures subsequent requests for the same key get an instant cache hit.',
      },
      visualType: '2d',
      templateId: 'computer-architecture-2d',
      animationInstructions: 'Show App Node checking Redis RAM first (~0.5ms) and falling back to Postgres (~18ms) on miss.',
      visualData: {
        nodes: [
          { id: 'app', label: 'App Server', sublabel: 'Read Request', role: 'input', x: 120, y: 230 },
          { id: 'redis', label: 'Redis Cache', sublabel: 'RAM · 0.5 ms', role: 'core', x: 390, y: 145 },
          { id: 'db', label: 'Primary DB', sublabel: 'Disk · 18 ms', role: 'storage', x: 390, y: 325 },
          { id: 'res', label: 'Fast Reply', sublabel: '200 OK JSON', role: 'output', x: 655, y: 230 },
        ],
      },
    },
    {
      id: 'api-s5',
      order: 5,
      title: 'Status Codes & Observability Traces',
      summary: 'Returning clean responses while logging latency and trace IDs.',
      detailedExplanation:
        'Once the server commits an order or builds a view, it sends back an HTTP status code (201 Created, 400 Bad Request, 500 Server Error) alongside JSON data—and attaches a distributed trace ID so engineers can inspect every hop.',
      narrationScript:
        'Finally, the backend returns an HTTP status code and JSON response while emitting structured trace timings across every service hop.',
      subtitleSentences: [
        'Finally, the backend returns an HTTP status code and JSON response.',
        'Every service hop emits a trace ID so engineers can measure latency end to end.',
      ],
      keyConcepts: ['HTTP status families (2xx/4xx/5xx)', 'Distributed tracing', 'P95 latency'],
      terminology: [
        { term: 'Trace ID', definition: 'Unique correlation identifier attached to one request across all microservices.' },
      ],
      realWorldExample: 'Pinpointing whether slow checkout came from payment gateway latency or a missing SQL index.',
      storyAnalogy: {
        storyTitle: 'A Package Tracking Barcode Scanned at Every Hub',
        narrative:
          'Putting one tracking number on a parcel lets you look up the exact minute it cleared customs, left the sorting warehouse, and reached your porch.',
      },
      knowledgeCheck: {
        question: 'Which HTTP status code group indicates a client-side validation or auth mistake rather than a server crash?',
        options: ['4xx (e.g., 400, 401, 404)', '2xx (e.g., 200, 201)', '5xx (e.g., 500, 503)'],
        correctIndex: 0,
        explanation:
          '2xx signals success, 4xx signals caller/input errors, and 5xx signals unexpected backend failures.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show response returning 201 Created to Client while Telemetry collects Trace Spans.',
      visualData: {
        nodes: [
          { id: 'db', label: 'DB Commit', sublabel: 'Order #904', role: 'storage', layer: 0 },
          { id: 'resp', label: '201 Created', sublabel: 'JSON Response', role: 'output', layer: 1 },
          { id: 'trace', label: 'Trace Span', sublabel: '84 ms Total', role: 'process', layer: 2 },
          { id: 'ui', label: 'Client UI', sublabel: 'Order Confirmed', role: 'core', layer: 3 },
        ],
      },
    },
  ],
};
