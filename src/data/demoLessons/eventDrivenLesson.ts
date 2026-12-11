import type { Lesson } from '../../types/lesson';

export const eventDrivenLessonEn: Lesson = {
  id: 'demo-event-driven-queues',
  title: 'Event-Driven Architecture & Message Queues',
  topic: 'Event-Driven Architecture & Message Queues',
  description:
    'Learn how producers, message brokers, competing consumers, backpressure buffers, and dead-letter queues keep systems resilient under heavy spikes.',
  category: 'engineering',
  language: 'en',
  difficulty: 'intermediate',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_internet_fiber_1796990525010.jpg',
  learningObjectives: [
    'Contrast synchronous blocking calls with decoupled asynchronous event queues.',
    'Explain how producers, brokers, and consumer groups buffer sudden traffic bursts.',
    'Understand idempotency, retries, and Dead-Letter Queues (DLQ) for failed messages.',
    'See how autoscaling worker pools clear backlog without dropping user requests.',
  ],
  introduction:
    'When thousands of users upload videos or place orders in the same second, direct synchronous calls collapse like dominoes. Message queues absorb traffic spikes cleanly so background workers process every job reliably at their own pace.',
  realWorldExamples: [
    'Processing video uploads, PDF invoices, and welcome emails in background workers.',
    'Flash-sale checkout systems buffering orders into Kafka or RabbitMQ.',
    'Smart-home and IoT telemetry pipelines ingesting millions of sensor events per minute.',
  ],
  summary:
    'Decoupling producers from consumers through durable queues turns fragile spikes into smooth, fault-tolerant background pipelines.',
  isDemo: true,
  createdAt: 1765000008000,
  updatedAt: 1765000008000,
  scenes: [
    {
      id: 'evt-s1',
      order: 1,
      title: 'Why Synchronous Chains Break Under Load',
      summary: 'How waiting on every downstream step slows users down and cascades failures.',
      detailedExplanation:
        'If an order endpoint waits synchronously for payment, inventory, email delivery, and analytics before replying, the user waits for the slowest service—and if email goes down, checkout fails.',
      narrationScript:
        'When services call each other synchronously in a long chain, one slow email or analytics server stalls the entire checkout screen for every user.',
      subtitleSentences: [
        'When services call each other synchronously in a long chain.',
        'One slow email or analytics server stalls the entire checkout screen for every user.',
      ],
      keyConcepts: ['Tight coupling', 'Cascading timeouts', 'Tail latency'],
      terminology: [
        { term: 'Synchronous Blocking', definition: 'Caller halts and holds open connections until every downstream step finishes.' },
      ],
      realWorldExample: 'Users seeing a 30-second spinner just because a receipt email server hiccuped.',
      storyAnalogy: {
        storyTitle: 'Making Every Café Customer Stand at the Register Until Their Cake Bakes',
        narrative:
          'If a cashier refuses to take the next order until your espresso is steamed and your muffin is toasted, a line stretches out the door within minutes.',
      },
      knowledgeCheck: {
        question: 'What is the biggest danger of chaining 5 synchronous HTTP calls in one user request?',
        options: [
          'If any single downstream service slows down or crashes, the entire user request stalls or fails',
          'HTTP calls cannot send JSON',
          'Memory usage drops to zero',
        ],
        correctIndex: 0,
        explanation:
          'Tight synchronous coupling multiplies failure risk and sums the latency of every dependency.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show sequential synchronous chain stalling at a slow Email Service node.',
      visualData: {
        nodes: [
          { id: 'u', label: 'Checkout API', sublabel: 'Waiting...', role: 'input', layer: 0 },
          { id: 'pay', label: 'Payment', sublabel: '120 ms', role: 'process', layer: 1 },
          { id: 'mail', label: 'Email Server', sublabel: 'Timeout!', role: 'security', layer: 2 },
          { id: 'err', label: 'User Fails', sublabel: '504 Error', role: 'output', layer: 3 },
        ],
      },
    },
    {
      id: 'evt-s2',
      order: 2,
      title: 'Producers, Brokers & Durable Queues',
      summary: 'Publishing an event to a durable buffer so the API replies immediately.',
      detailedExplanation:
        'In event-driven architecture, the Checkout API (Producer) writes an "OrderCreated" message onto a durable Message Queue (like RabbitMQ, SQS, or Kafka) and instantly returns 202 Accepted to the shopper.',
      narrationScript:
        'By placing an OrderCreated event into a durable message queue, the API responds immediately while background consumers handle receipts, inventory, and shipping independently.',
      subtitleSentences: [
        'By placing an OrderCreated event into a durable message queue, the API responds immediately.',
        'Background consumers then handle receipts, inventory, and shipping independently.',
      ],
      keyConcepts: ['Producer-Consumer decoupling', 'Durable disk log', 'Backpressure buffering'],
      terminology: [
        { term: 'Message Broker', definition: 'Middleware that stores published events safely until consumers acknowledge processing.' },
      ],
      realWorldExample: 'Stripe or Shopify accepting webhook bursts and delivering events asynchronously.',
      storyAnalogy: {
        storyTitle: 'Clipping Order Tickets Onto the Café Rail',
        narrative:
          'The barista takes payment in 10 seconds, clips the ticket onto the order rail (the queue), and greets the next guest while kitchen staff pull tickets at steady speed.',
      },
      knowledgeCheck: {
        question: 'What does durable storage inside a message broker guarantee if all worker servers restart?',
        options: [
          'Queued events stay persisted on disk until workers come back and acknowledge them',
          'All messages are deleted automatically every millisecond',
          'Only one producer can exist per country',
        ],
        correctIndex: 0,
        explanation:
          'Durable queues persist messages across restarts so no paid orders or tasks vanish during outages.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show Producer pushing events into Message Queue while 3 decoupled consumers pull work.',
      visualData: {
        nodes: [
          { id: 'prod', label: 'Order Producer', sublabel: 'Fast 202 Ack', role: 'input', x: 115, y: 230 },
          { id: 'q', label: 'Message Queue', sublabel: 'Durable Buffer', role: 'core', x: 365, y: 230 },
          { id: 'w1', label: 'Email Worker', sublabel: 'Send Receipt', role: 'process', x: 640, y: 120 },
          { id: 'w2', label: 'Stock Worker', sublabel: 'Reserve Item', role: 'storage', x: 640, y: 230 },
          { id: 'w3', label: 'Analytics', sublabel: 'Update Metrics', role: 'output', x: 640, y: 340 },
        ],
      },
    },
    {
      id: 'evt-s3',
      order: 3,
      title: 'Competing Consumers & Horizontal Scaling',
      summary: 'Adding extra workers when queue depth rises to drain backlogs fast.',
      detailedExplanation:
        'When a Saturday rush fills the queue, autoscalers spin up more identical workers in a consumer group. Each worker claims and processes distinct messages in parallel without stepping on another worker’s toes.',
      narrationScript:
        'During sudden traffic surges, the queue acts like a shock absorber. Autoscalers spin up additional consumers in parallel to clear the backlog cleanly.',
      subtitleSentences: [
        'During sudden traffic surges, the queue acts like a shock absorber.',
        'Autoscalers spin up additional consumers in parallel to clear the backlog cleanly.',
      ],
      keyConcepts: ['Consumer groups', 'Queue depth metric', 'Horizontal autoscaling'],
      terminology: [
        { term: 'Queue Depth', definition: 'Number of unprocessed messages waiting in the queue—a prime signal for autoscaling.' },
      ],
      realWorldExample: 'Scaling thumbnail-rendering pods from 2 to 40 during a morning upload rush.',
      storyAnalogy: {
        storyTitle: 'Calling Two Extra Baristas Behind the Espresso Bar',
        narrative:
          'When ten mobile orders land at once, extra baristas step in and pull tickets off the same rail simultaneously.',
      },
      knowledgeCheck: {
        question: 'Which metric best signals an autoscaler to add more background queue workers?',
        options: ['Rising queue depth / message lag', 'CPU color temperature', 'Domain name length'],
        correctIndex: 0,
        explanation:
          'Growing queue depth directly shows that producers are publishing faster than current consumers can drain.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show backlog queue fanning out to Worker #1, Worker #2, and Worker #3 in parallel.',
      visualData: {
        nodes: [
          { id: 'qd', label: 'Spike: 4,200 Jobs', sublabel: 'Queue Depth', role: 'input', layer: 0 },
          { id: 'sc', label: 'Autoscaler', sublabel: 'Scale x4 Pods', role: 'core', layer: 1 },
          { id: 'pool', label: 'Worker Pool', sublabel: 'Parallel Pull', role: 'process', layer: 2 },
          { id: 'done', label: 'Lag = 0', sublabel: 'Backlog Clear', role: 'output', layer: 3 },
        ],
      },
    },
    {
      id: 'evt-s4',
      order: 4,
      title: 'Retries, Idempotency & Dead-Letter Queues',
      summary: 'Handling poison messages safely without charging customers twice.',
      detailedExplanation:
        'Because networks sometimes drop acknowledgments, queues deliver "at-least-once"—meaning a worker must be idempotent so processing the same ID twice causes no harm. Messages that fail repeatedly move aside into a Dead-Letter Queue (DLQ) for inspection.',
      narrationScript:
        'Idempotent workers make sure duplicate deliveries never double-charge a card, while poison messages that fail retries move cleanly into a Dead-Letter Queue.',
      subtitleSentences: [
        'Idempotent workers make sure duplicate deliveries never double-charge a card.',
        'Messages that fail all retries move cleanly into a Dead-Letter Queue for inspection.',
      ],
      keyConcepts: ['At-least-once delivery', 'Idempotency keys', 'Dead-Letter Queue (DLQ)'],
      terminology: [
        { term: 'Idempotency', definition: 'Property where applying the same operation multiple times produces the exact same outcome as applying it once.' },
      ],
      realWorldExample: 'Checking an idempotencyKey before charging a card or inserting an invoice row.',
      storyAnalogy: {
        storyTitle: 'Putting a Damaged Parcel on the Inspection Shelf Instead of Stopping the Belt',
        narrative:
          'If one box has an unreadable barcode after three scans, warehouse staff set it on a side table (the DLQ) so the other 10,000 boxes keep moving.',
      },
      knowledgeCheck: {
        question: 'Why are Dead-Letter Queues (DLQs) essential in production message pipelines?',
        options: [
          'They isolate malformed or repeatedly failing messages so they do not block healthy traffic forever',
          'They compress JPEG images',
          'They bypass encryption keys',
        ],
        correctIndex: 0,
        explanation:
          'Without a DLQ, a single bad "poison pill" message can loop endlessly and stall consumer capacity.',
      },
      visualType: '2d',
      templateId: 'security-encryption-2d',
      animationInstructions: 'Show retry loop routing valid acks to Done and 3x failures into the Dead-Letter Queue.',
      visualData: {
        nodes: [
          { id: 'msg', label: 'Event Delivery', sublabel: 'Idempotency Key', role: 'input', x: 120, y: 230 },
          { id: 'try', label: 'Retry Check', sublabel: 'Attempt 1..3', role: 'core', x: 360, y: 230 },
          { id: 'ack', label: 'Ack & Complete', sublabel: 'Success', role: 'output', x: 640, y: 145 },
          { id: 'dlq', label: 'Dead-Letter Q', sublabel: 'Alert & Inspect', role: 'security', x: 640, y: 315 },
        ],
      },
    },
  ],
};
