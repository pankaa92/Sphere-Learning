import type { Lesson } from '../../types/lesson';

export const aiopsObservabilityLessonEn: Lesson = {
  id: 'demo-aiops-observability',
  title: 'AIOps, Distributed Tracing & Self-Healing Systems',
  topic: 'AIOps, Distributed Tracing & Self-Healing Systems',
  description:
    'Learn how modern cloud teams turn noisy outage alerts into clear root causes using OpenTelemetry traces, anomaly detection, and automated self-healing runbooks.',
  category: 'engineering',
  language: 'en',
  difficulty: 'intermediate',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_cpu_silicon_1796990524422.jpg',
  learningObjectives: [
    'Contrast the three pillars of observability: Metrics, Logs, and Distributed Traces.',
    'Follow a single trace_id across microservices to pinpoint latency spikes.',
    'Understand how AIOps clusters thousands of noisy alerts into one root-cause incident.',
    'Explain safe self-healing automation with circuit breakers and automated rollbacks.',
  ],
  introduction:
    'When a traffic surge hits dozens of microservices at once, traditional monitoring floods engineers with hundreds of disconnected alarms. Observability stitches Metrics, Logs, and Traces together, while AIOps detects subtle anomalies early and triggers safe self-healing recovery.',
  realWorldExamples: [
    'E-commerce checkout surviving Black Friday traffic by auto-scaling pods before queues saturate.',
    'Tracing a 2.4-second API delay directly to one unindexed SQL query inside an inventory service.',
    'Automatically rolling back a bad canary release when p99 error rates cross 2%.',
  ],
  summary:
    'Observability reveals what is happening inside complex distributed systems, and AIOps turns noisy telemetry into fast root-cause discovery and automated recovery.',
  isDemo: true,
  createdAt: 1765000015000,
  updatedAt: 1765000015000,
  scenes: [
    {
      id: 'aiops-s1',
      order: 1,
      title: 'The Alert Storm Problem During Outages',
      summary: 'One failing database triggers cascading timeouts across 40 downstream services.',
      detailedExplanation:
        'In a connected microservice graph, a single slow database lock causes upstream APIs, checkout workers, and mobile gateways to time out simultaneously. Naive threshold monitors fire hundreds of redundant pages, burying the real culprit in noise.',
      narrationScript:
        'When one core database slows down, dozens of upstream services time out together—creating an overwhelming alert storm that hides the actual root cause.',
      subtitleSentences: [
        'When one core database slows down, dozens of upstream services time out together.',
        'That cascading wave triggers hundreds of noisy alerts that hide the real root cause.',
      ],
      keyConcepts: ['Cascading failure', 'Alert fatigue', 'Root vs symptom alerts'],
      terminology: [
        { term: 'Alert Storm', definition: 'Flood of secondary failure alarms caused by a single underlying outage.' },
      ],
      realWorldExample: 'Receiving 180 Slack alerts at 2 AM because one Redis cache node ran out of connections.',
      storyAnalogy: {
        storyTitle: 'One Traffic Light Outage Backing Up Twenty Streets',
        narrative:
          'When one downtown intersection signal fails, drivers honk across twenty blocks. Listening to every horn only creates chaos—you need to spot the single dark intersection.',
      },
      knowledgeCheck: {
        question: 'Why do traditional threshold alerts struggle during microservice outages?',
        options: [
          'One root failure causes cascading timeouts everywhere, drowning engineers in symptom alerts',
          'Alerts cannot run over HTTPS',
          'CPU fans erase log files during spikes',
        ],
        correctIndex: 0,
        explanation:
          'Correlating alerts along service dependency graphs separates the primary root fault from dozens of downstream symptoms.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show cascading failure rippling from an overloaded database back to gateway and checkout.',
      visualData: {
        metrics: [
          { label: 'SYMPTOM ALERTS', value: '142 Fired' },
          { label: 'ROOT FAULT', value: '1 DB Lock' },
          { label: 'P99 LATENCY', value: '4,200 ms' },
          { label: 'NOISE RATIO', value: '99%' },
        ],
        nodes: [
          { id: 'gw', label: 'API Gateway', sublabel: '504 Timeout', role: 'input', x: 120, y: 230 },
          { id: 'ord', label: 'Order Svc', sublabel: 'Waiting...', role: 'process', x: 350, y: 150 },
          { id: 'pay', label: 'Pay Worker', sublabel: 'Retry Queue', role: 'process', x: 350, y: 310 },
          { id: 'db', label: 'Core DB', sublabel: 'Lock Contention', role: 'security', x: 645, y: 230 },
        ],
        links: [
          { from: 'gw', to: 'ord', label: '504' },
          { from: 'gw', to: 'pay', label: 'timeout' },
          { from: 'ord', to: 'db', label: 'blocked' },
          { from: 'pay', to: 'db', label: 'blocked' },
        ],
      },
    },
    {
      id: 'aiops-s2',
      order: 2,
      title: 'Three Pillars: Metrics, Logs & Distributed Traces',
      summary: 'Metrics show what broke, traces show where time went, and logs explain why.',
      detailedExplanation:
        'Metrics track numeric health over time (CPU %, requests/sec, p99 latency). Distributed Traces propagate a unique trace_id across every hop so you see each span’s duration. Structured Logs record exact contextual events bound to that same trace_id.',
      narrationScript:
        'Observability combines three signals: metrics spot trouble fast, distributed traces map every hop along a request, and structured logs capture the exact failure detail.',
      subtitleSentences: [
        'Metrics spot trouble fast, while distributed traces map every hop along a request.',
        'Structured logs attached to the same trace ID reveal the exact root failure.',
      ],
      keyConcepts: ['Metrics (What)', 'Traces (Where)', 'Structured Logs (Why)'],
      terminology: [
        { term: 'OpenTelemetry', definition: 'Open standard SDK & collector protocol for unifying metrics, logs, and traces across services.' },
      ],
      realWorldExample: 'Clicking a slow p99 metric spike directly into a trace waterfall showing a 1.8s DNS lookup span.',
      storyAnalogy: {
        storyTitle: 'Speedometer, GPS Route Replay & Dashcam',
        narrative:
          'A dashboard warning light tells you something is wrong (Metrics), the trip timeline shows which highway exit slowed you down (Trace), and the dashcam shows the exact pothole (Logs).',
      },
      knowledgeCheck: {
        question: 'Which observability signal follows a single user request across multiple microservices with timing per step?',
        options: [
          'A Distributed Trace with a shared trace_id',
          'A static PNG screenshot',
          'An unindexed binary backup',
        ],
        correctIndex: 0,
        explanation:
          'Distributed tracing threads one trace_id through headers across services, turning cross-service delays into a visual waterfall.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show OpenTelemetry Collector gathering Metrics, Traces, and Logs into one correlated timeline.',
      visualData: {
        metrics: [
          { label: 'TRACE ID', value: '9f82-c41a' },
          { label: 'SPANS', value: '6 Hops' },
          { label: 'BOTTLENECK', value: 'SQL Span' },
          { label: 'STANDARD', value: 'OTel' },
        ],
        nodes: [
          { id: 'svc', label: 'You', sublabel: 'Click Checkout', role: 'input' },
          { id: 'otel', label: 'OTel Collector', sublabel: 'trace_id=9f82', role: 'core' },
          { id: 'm', label: 'Metrics/Traces', sublabel: 'Latency Spans', role: 'process' },
          { id: 'log', label: 'Root View', sublabel: 'Correlated', role: 'output' },
        ],
        links: [
          { from: 'svc', to: 'otel', label: 'telemetry' },
          { from: 'otel', to: 'm', label: 'spans' },
          { from: 'm', to: 'log', label: 'pinpoint' },
        ],
      },
    },
    {
      id: 'aiops-s3',
      order: 3,
      title: 'AIOps Anomaly Detection & Alert Correlation',
      summary: 'Machine learning models learn daily baselines and group 100 alerts into 1 actionable incident.',
      detailedExplanation:
        'Static thresholds fail because 10,000 requests/sec is normal at noon and alarming at 3 AM. AIOps baselines seasonality, catches subtle memory leaks before crashes, and groups topology-linked alarms into a single root-cause ticket.',
      narrationScript:
        'Instead of rigid fixed alarms, AIOps learns normal daily traffic rhythms and clusters topology-linked alerts into one clear incident.',
      subtitleSentences: [
        'Instead of rigid fixed alarms, AIOps learns normal daily traffic rhythms.',
        'It groups topology-linked alerts into one clear incident with a ranked root cause.',
      ],
      keyConcepts: ['Dynamic baselining', 'Noise deduplication', 'Topology correlation'],
      terminology: [
        { term: 'Alert Correlation', definition: 'Grouping concurrent alerts that share a common upstream dependency or deployment change.' },
      ],
      realWorldExample: 'Collapsing 140 downstream alerts into "Recent Deploy v4.12 spiked Checkout DB latency".',
      storyAnalogy: {
        storyTitle: 'A Weather Station Knowing Summer vs. Midnight Temperatures',
        narrative:
          '28°C at noon in July is normal, whereas 28°C inside a server room at 3 AM signals cooling failure. Context separates routine busy hours from real anomalies.',
      },
      knowledgeCheck: {
        question: 'How does AIOps alert correlation help on-call engineers recover faster?',
        options: [
          'It groups related symptom alerts onto the likely root change or dependency',
          'It turns off all production logging permanently',
          'It blocks all customer traffic during weekdays',
        ],
        correctIndex: 0,
        explanation:
          'Grouping alerts around shared topology and deploy timestamps slashes Mean Time to Detect (MTTD) and Mean Time to Resolve (MTTR).',
      },
      visualType: '2d',
      templateId: 'computer-architecture-2d',
      animationInstructions: 'Show AIOps Engine ingesting noisy events and recent deploy info to emit 1 correlated root incident.',
      visualData: {
        metrics: [
          { label: 'RAW ALERTS', value: '142' },
          { label: 'CLUSTERED', value: '1 Incident' },
          { label: 'CONFIDENCE', value: '94%' },
          { label: 'NOISE DROP', value: '-99%' },
        ],
        nodes: [
          { id: 'raw', label: '142 Alerts', sublabel: 'Noisy Stream', role: 'input', x: 120, y: 165 },
          { id: 'dep', label: 'Deploy v4.12', sublabel: 'Change Event', role: 'storage', x: 120, y: 300 },
          { id: 'aiops', label: 'AIOps Engine', sublabel: 'Graph + ML', role: 'core', x: 410, y: 230 },
          { id: 'inc', label: 'Root Ticket', sublabel: 'Pool Exhausted', role: 'output', x: 670, y: 230 },
        ],
        links: [
          { from: 'raw', to: 'aiops', label: 'cluster' },
          { from: 'dep', to: 'aiops', label: 'correlate' },
          { from: 'aiops', to: 'inc', label: '1 root' },
        ],
      },
    },
    {
      id: 'aiops-s4',
      order: 4,
      title: 'Circuit Breakers & Automated Self-Healing',
      summary: 'Graceful degradation, automatic pod scaling, and instant canary rollbacks heal systems in seconds.',
      detailedExplanation:
        'Once an incident matches a verified remediation pattern, automated runbooks can drain unhealthy instances, open a Circuit Breaker to serve cached fallbacks, scale worker pools, or roll back a buggy release—all with strict blast-radius guardrails.',
      narrationScript:
        'Self-healing systems pair automated runbooks with circuit breakers—quarantining failing nodes or rolling back faulty releases before users ever notice.',
      subtitleSentences: [
        'Self-healing systems pair automated runbooks with circuit breakers.',
        'Failing nodes are quarantined or rolled back automatically before users notice.',
      ],
      keyConcepts: ['Circuit breaker pattern', 'Auto-remediation runbooks', 'Canary rollback'],
      terminology: [
        { term: 'Circuit Breaker', definition: 'Safety switch that stops calling a failing dependency temporarily so it can recover.' },
      ],
      realWorldExample: 'Serving cached product recommendations when the personalization engine times out, then auto-recovering.',
      storyAnalogy: {
        storyTitle: 'Home Electrical Breakers Preventing House Fires',
        narrative:
          'When an overloaded appliance trips one breaker, power shuts off to that single circuit cleanly instead of melting wires across the whole house.',
      },
      knowledgeCheck: {
        question: 'What does a software Circuit Breaker do when a downstream API keeps failing?',
        options: [
          'Trips open to stop hammering the failing service and returns a safe fallback',
          'Sends 100× more retries simultaneously',
          'Deletes the source repository',
        ],
        correctIndex: 0,
        explanation:
          'Failing fast gives overwhelmed dependencies breathing room to recover while keeping the main user experience responsive.',
      },
      visualType: '2d',
      templateId: 'security-encryption-2d',
      animationInstructions: 'Show Self-Healing Controller tripping Circuit Breaker and rolling back unhealthy Canary.',
      visualData: {
        metrics: [
          { label: 'MTTR', value: '18 sec' },
          { label: 'BREAKER', value: 'Protected' },
          { label: 'ROLLBACK', value: 'Auto v4.11' },
          { label: 'UPTIME', value: '99.99%' },
        ],
        nodes: [
          { id: 'err', label: 'Canary Spike', sublabel: 'Error > 2%', role: 'input', x: 120, y: 230 },
          { id: 'guard', label: 'Runbook Gate', sublabel: 'Verify Policy', role: 'security', x: 350, y: 230 },
          { id: 'heal', label: 'Auto-Rollback', sublabel: 'Restore v4.11', role: 'core', x: 540, y: 150 },
          { id: 'ok', label: 'Healthy SLA', sublabel: '0% Errors', role: 'output', x: 685, y: 255 },
        ],
        links: [
          { from: 'err', to: 'guard', label: 'trigger' },
          { from: 'guard', to: 'heal', label: 'execute' },
          { from: 'heal', to: 'ok', label: 'recovered' },
        ],
      },
    },
    {
      id: 'aiops-s5',
      order: 5,
      title: 'SLOs, Error Budgets & Post-Incident Learning',
      summary: 'Error budgets balance fast feature shipping against rock-solid reliability.',
      detailedExplanation:
        'A Service Level Objective (SLO) sets a clear reliability target—like 99.9% successful requests over 30 days. The remaining 0.1% is your Error Budget: when budget is healthy, ship boldly; when spent, freeze launches and invest in resilience.',
      narrationScript:
        'Service Level Objectives turn reliability into shared math. A healthy error budget means teams can ship features fast; a depleted budget prioritizes stability.',
      subtitleSentences: [
        'Service Level Objectives turn reliability into shared engineering math.',
        'A healthy error budget unlocks fast launches, while a spent budget focuses teams on stability.',
      ],
      keyConcepts: ['SLI vs SLO vs SLA', 'Error Budget math', 'Blameless postmortems'],
      terminology: [
        { term: 'Error Budget', definition: 'Allowable unreliability window (100% − SLO) before feature launches pause for hardening.' },
      ],
      realWorldExample: 'With a 99.9% monthly SLO, teams have ~43 minutes of allowable downtime budget per 30 days.',
      storyAnalogy: {
        storyTitle: 'Monthly Household Speed-vs-Maintenance Budget',
        narrative:
          'You budget both fuel for fast trips and regular tire checks. Once warning tread wears thin, you pause road trips for a quick garage tune-up.',
      },
      knowledgeCheck: {
        question: 'What happens when a team’s Error Budget reaches 0% for the month?',
        options: [
          'Teams pause risky feature launches and prioritize reliability fixes until SLO health recovers',
          'All production servers shut down permanently',
          'Monitoring dashboards delete past metrics',
        ],
        correctIndex: 0,
        explanation:
          'Error budgets align product velocity and reliability engineering around objective customer impact rather than guesswork.',
      },
      visualType: '2d',
      templateId: 'math-process-2d',
      animationInstructions: 'Display SLO and 30-day Error Budget countdown math.',
      visualData: {
        formula: 'Error Budget = 100% − 99.9% SLO = 43.2 min / 30 days',
        metrics: [
          { label: 'TARGET SLO', value: '99.9%' },
          { label: 'MONTH BUDGET', value: '43.2 min' },
          { label: 'SPENT', value: '4.1 min' },
          { label: 'RELEASE GATE', value: 'Open' },
        ],
        stages: [
          { step: '01', title: 'Measure SLI', detail: 'Track good requests ÷ total requests in real time' },
          { step: '02', title: 'Track Burn Rate', detail: 'Alert early only if error burn threatens monthly SLO' },
          { step: '03', title: 'Continuous Tuning', detail: 'Feed postmortem checks back into automated tests' },
        ],
      },
    },
  ],
};
