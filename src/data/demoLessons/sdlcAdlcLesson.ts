import type { Lesson } from '../../types/lesson';

export const sdlcAdlcLessonEn: Lesson = {
  id: 'demo-sdlc-adlc',
  title: 'SDLC vs. ADLC: Engineering AI-Native Software',
  topic: 'SDLC vs. ADLC: Engineering AI-Native Software',
  description:
    'Discover how building probabilistic AI agents differs from traditional software engineering—covering golden evals, prompt versioning, guardrails, and shadow rollouts.',
  category: 'cs',
  language: 'en',
  difficulty: 'intermediate',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_neural_ai_1796990525514.jpg',
  learningObjectives: [
    'Contrast deterministic Software Development Life Cycle (SDLC) with probabilistic Agent Development Life Cycle (ADLC).',
    'Understand why unit tests alone cannot catch prompt regressions—and how Evals fill the gap.',
    'Trace versioned prompts, model pinning, and deterministic guardrails.',
    'Apply shadow deployments and production feedback flywheels to improve AI quality safely.',
  ],
  introduction:
    'Traditional code always gives the exact same output for the same input. AI-powered software is probabilistic: tiny edits to a prompt, chunk size, or model version can shift accuracy dramatically. The Agent Development Life Cycle (ADLC) adapts engineering discipline for AI-native apps.',
  realWorldExamples: [
    'Running 250 golden eval test cases in CI before merging a single system-prompt tweak.',
    'Wrapping LLM outputs in Zod schemas and deterministic permission checks before touching a database.',
    'Running a new model silently in shadow mode on 5% of production traffic before switching users over.',
  ],
  summary:
    'ADLC pairs deterministic engineering discipline—versioning, eval gates, strict schemas, and shadow rollouts—with continuous live feedback loops.',
  isDemo: true,
  createdAt: 1765000017000,
  updatedAt: 1765000017000,
  scenes: [
    {
      id: 'adlc-s1',
      order: 1,
      title: 'Deterministic SDLC vs. Probabilistic ADLC',
      summary: 'Code is exact logic; AI agents behave probabilistically across varied wording and tools.',
      detailedExplanation:
        'In classic SDLC, `add(2, 3)` returns `5` forever. In ADLC, users phrase goals thousands of ways, external tools return messy data, and language models sample varied phrasing—so testing shifts from binary pass/fail to measured accuracy distributions.',
      narrationScript:
        'Traditional software is deterministic: identical inputs yield identical outputs. AI agents are probabilistic, meaning the engineering lifecycle must measure quality across realistic variations.',
      subtitleSentences: [
        'Traditional software is deterministic: identical inputs always produce identical outputs.',
        'AI systems are probabilistic, requiring engineering pipelines that measure quality across variation.',
      ],
      keyConcepts: ['Deterministic logic', 'Probabilistic reasoning', 'Non-exact outputs'],
      terminology: [
        { term: 'ADLC', definition: 'Agent Development Life Cycle: iterative workflow for scoping, eval-testing, securing, and monitoring AI software.' },
      ],
      realWorldExample: 'Testing an AI support bot across 200 angry, typo-filled, and multilingual phrasing variants.',
      storyAnalogy: {
        storyTitle: 'Programming a Vending Machine vs. Training a Concierge',
        narrative:
          'Pressing B4 on a vending machine drops pretzels 100% identically. Coaching a hotel concierge requires practice scenarios, etiquette rubrics, and guest feedback.',
      },
      knowledgeCheck: {
        question: 'Why aren’t classic exact-match unit tests enough for AI-powered features?',
        options: [
          'Valid AI responses can vary in wording while still needing to satisfy accuracy, tone, and schema rules',
          'AI systems cannot execute inside browsers',
          'Unit tests only work on Tuesdays',
        ],
        correctIndex: 0,
        explanation:
          'Because natural language outputs vary, ADLC grades structural validity, factual grounding, and task completion via Evals.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Contrast SDLC deterministic path against ADLC iterative Eval loop.',
      visualData: {
        metrics: [
          { label: 'SDLC MODE', value: 'Deterministic' },
          { label: 'ADLC MODE', value: 'Probabilistic' },
          { label: 'TEST GATE', value: 'Golden Evals' },
          { label: 'FEEDBACK', value: 'Continuous' },
        ],
        nodes: [
          { id: 'spec', label: 'You', sublabel: 'Define Goal', role: 'input', x: 120, y: 230 },
          { id: 'prompt', label: 'Prompt + Tools', sublabel: 'Versioned v3', role: 'process', x: 350, y: 150 },
          { id: 'evals', label: 'Eval Suite', sublabel: '250 Cases', role: 'core', x: 350, y: 310 },
          { id: 'live', label: 'Monitored App', sublabel: 'Feedback Loop', role: 'output', x: 645, y: 230 },
        ],
        links: [
          { from: 'spec', to: 'prompt', label: 'design' },
          { from: 'prompt', to: 'evals', label: 'score' },
          { from: 'evals', to: 'live', label: 'pass 94%' },
        ],
      },
    },
    {
      id: 'adlc-s2',
      order: 2,
      title: 'Golden Datasets & Automated Evals in CI',
      summary: 'Measure Accuracy, Groundedness, and Tool Precision before any prompt change ships.',
      detailedExplanation:
        'A Golden Eval Dataset captures real user prompts alongside expected tools, citations, and safety boundaries. On every pull request, CI scores outputs using deterministic schema checks plus calibrated LLM-as-a-Judge rubrics.',
      narrationScript:
        'Before shipping a prompt update, automated eval pipelines score hundreds of golden test cases in CI—catching silent regressions before users see them.',
      subtitleSentences: [
        'Automated eval pipelines run hundreds of golden test cases in CI on every change.',
        'That catches silent prompt regressions and broken tool calls before shipping.',
      ],
      keyConcepts: ['Golden dataset', 'Regression evals', 'LLM-as-a-Judge rubrics'],
      terminology: [
        { term: 'Eval Gate', definition: 'Automated CI benchmark scoring correctness, latency, safety, and schema compliance prior to release.' },
      ],
      realWorldExample: 'Blocking a PR automatically when a system-prompt rewrite drops JSON tool accuracy from 97% to 88%.',
      storyAnalogy: {
        storyTitle: 'Flight Simulator Exams Before Every Plane Upgrade',
        narrative:
          'Autopilot software doesn’t go straight onto passenger flights—every tweak flies through hundreds of storm, crosswind, and engine-out simulator runs first.',
      },
      knowledgeCheck: {
        question: 'What role do "Golden Evals" play in the Agent Development Life Cycle?',
        options: [
          'They catch regressions in accuracy, tool selection, and safety before changes deploy',
          'They paint UI buttons gold',
          'They delete user history after every click',
        ],
        correctIndex: 0,
        explanation:
          'Fixing one edge case in a prompt often breaks two others; golden evals measure net impact objectively.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show Pull Request triggering Golden Eval Runner, Schema Check, and Release Gate.',
      visualData: {
        metrics: [
          { label: 'EVAL CASES', value: '250' },
          { label: 'SCHEMA PASS', value: '100%' },
          { label: 'FAITHFULNESS', value: '95.2%' },
          { label: 'CI GATE', value: 'Approved' },
        ],
        nodes: [
          { id: 'pr', label: 'You', sublabel: 'Edit Prompt v4', role: 'input' },
          { id: 'run', label: 'Eval Runner', sublabel: '250 Prompts', role: 'core' },
          { id: 'judge', label: 'Rubric Check', sublabel: 'Facts + JSON', role: 'security' },
          { id: 'ship', label: 'CI Passed', sublabel: '95.2% Score', role: 'output' },
        ],
        links: [
          { from: 'pr', to: 'run', label: 'commit' },
          { from: 'run', to: 'judge', label: 'grade' },
          { from: 'judge', to: 'ship', label: 'green' },
        ],
      },
    },
    {
      id: 'adlc-s3',
      order: 3,
      title: 'Deterministic Guardrails Around Probabilistic AI',
      summary: 'Wrap unpredictable text generation inside strict code contracts, schemas, and permission checks.',
      detailedExplanation:
        'Great AI-native engineering never trusts raw model output blindly. Deterministic code handles authentication, enforces Zod/JSON schemas, blocks prompt-injection attempts, and caps cost/token budgets before anything touches live state.',
      narrationScript:
        'AI-native apps wrap probabilistic reasoning inside strict deterministic armor—using schema validation, permission gates, and retry budgets in plain code.',
      subtitleSentences: [
        'AI-native apps wrap probabilistic reasoning inside strict deterministic code armor.',
        'Schema validators, permission checks, and rate caps protect real systems.',
      ],
      keyConcepts: ['Schema validation', 'Code-enforced permissions', 'Prompt injection defense'],
      terminology: [
        { term: 'Deterministic Wrapper', definition: 'Traditional code layer validating inputs, permissions, and structured AI outputs safely.' },
      ],
      realWorldExample: 'Rejecting any AI-proposed SQL command that is not a read-only SELECT scoped to the signed-in user.',
      storyAnalogy: {
        storyTitle: 'Track Curbs & Safety Barriers on a Race Circuit',
        narrative:
          'Even the fastest driver needs physical guardrails and speed-limit sensors in the pit lane so mistakes stay harmless.',
      },
      knowledgeCheck: {
        question: 'Where should authorization and data-access permissions be enforced in an AI agent?',
        options: [
          'In deterministic backend application code, never relying solely on prompt instructions',
          'Only inside a polite hint at the bottom of the system prompt',
          'Inside browser CSS styles',
        ],
        correctIndex: 0,
        explanation:
          'Prompts can be manipulated; server-side auth and schema enforcement provide unbreakable security guarantees.',
      },
      visualType: '2d',
      templateId: 'security-encryption-2d',
      animationInstructions: 'Show LLM output passing Zod Schema & RBAC Guardrail before touching Database.',
      visualData: {
        metrics: [
          { label: 'SCHEMA', value: 'Zod Strict' },
          { label: 'AUTH CHECK', value: 'Server RBAC' },
          { label: 'MAX STEPS', value: '6 Loops' },
          { label: 'SAFETY', value: 'Enforced' },
        ],
        nodes: [
          { id: 'ai', label: 'AI Output', sublabel: 'JSON Proposal', role: 'input', x: 120, y: 230 },
          { id: 'zod', label: 'Schema Guard', sublabel: 'Type Validate', role: 'security', x: 350, y: 230 },
          { id: 'rbac', label: 'RBAC Policy', sublabel: 'User Scope', role: 'core', x: 540, y: 150 },
          { id: 'db', label: 'Safe Action', sublabel: 'Committed', role: 'output', x: 685, y: 250 },
        ],
        links: [
          { from: 'ai', to: 'zod', label: 'parse' },
          { from: 'zod', to: 'rbac', label: 'valid' },
          { from: 'rbac', to: 'db', label: 'authorized' },
        ],
      },
    },
    {
      id: 'adlc-s4',
      order: 4,
      title: 'Prompt Versioning, Model Pinning & Cost Latency',
      summary: 'Treat prompts, tool definitions, and model snapshots as immutable versioned artifacts.',
      detailedExplanation:
        'Changing a model alias or prompt string silently breaks production behavior. ADLC teams store prompts in version control, pin exact model versions, route simple queries to fast compact models, and track cost + latency per trace.',
      narrationScript:
        'Prompts and model versions belong in version control just like source code—paired with smart routing so easy tasks run fast and cheap while hard tasks get flagship reasoning.',
      subtitleSentences: [
        'Prompts and model versions belong in version control just like source code.',
        'Model routing sends easy tasks to fast compact models and complex work to flagship models.',
      ],
      keyConcepts: ['Prompt registry', 'Model pinning', 'Tiered model routing'],
      terminology: [
        { term: 'Model Routing', definition: 'Directing simple intents to fast low-cost models while escalating complex reasoning to larger models.' },
      ],
      realWorldExample: 'Cutting inference bills by 60% by routing intent classification to a compact Flash model.',
      storyAnalogy: {
        storyTitle: 'Triage Nurse & Specialist Surgeon',
        narrative:
          'You don’t book an open-heart surgeon to check a thermometer. Fast triage routes routine cases swiftly and brings in top specialists when needed.',
      },
      knowledgeCheck: {
        question: 'Why do production AI teams pin specific model versions and store prompts in version control?',
        options: [
          'So behavior is reproducible and any quality shift can be rolled back cleanly in seconds',
          'Because unpinned models refuse to output punctuation',
          'To hide API errors from monitoring tools',
        ],
        correctIndex: 0,
        explanation:
          'Versioned prompts and pinned models make AI releases auditable, testable, and instantly reversible.',
      },
      visualType: '2d',
      templateId: 'computer-architecture-2d',
      animationInstructions: 'Show Router inspecting query complexity and dispatching to Compact Flash vs Flagship Model.',
      visualData: {
        metrics: [
          { label: 'PROMPT VER', value: 'v3.4.1' },
          { label: 'FAST ROUTE', value: '70% Traffic' },
          { label: 'AVG COST', value: '-58%' },
          { label: 'ROLLBACK', value: '1-Click' },
        ],
        nodes: [
          { id: 'in', label: 'Query Router', sublabel: 'Check Intent', role: 'input', x: 120, y: 230 },
          { id: 'reg', label: 'Prompt Reg', sublabel: 'Pinned v3.4', role: 'storage', x: 350, y: 150 },
          { id: 'fast', label: 'Flash Model', sublabel: '120ms · Cheap', role: 'process', x: 350, y: 310 },
          { id: 'pro', label: 'Deep Reason', sublabel: 'Complex Tasks', role: 'core', x: 645, y: 230 },
        ],
        links: [
          { from: 'in', to: 'reg', label: 'template' },
          { from: 'in', to: 'fast', label: 'simple' },
          { from: 'reg', to: 'pro', label: 'complex' },
        ],
      },
    },
    {
      id: 'adlc-s5',
      order: 5,
      title: 'Shadow Rollouts & The Production Feedback Flywheel',
      summary: 'Turn real user thumbs-up/down, edits, and edge failures directly into next week’s golden evals.',
      detailedExplanation:
        'In ADLC, deployment is the beginning of learning. New agent versions first run silently in Shadow Mode alongside production, then graduate via Canary traffic. Real user corrections automatically enter the Golden Eval dataset so every fix stays permanent.',
      narrationScript:
        'Great AI products never stop improving after launch: shadow testing verifies real traffic safely, and user corrections feed right back into next week’s golden eval suite.',
      subtitleSentences: [
        'Shadow testing validates new agents on live traffic without exposing users to risk.',
        'Every real-world failure fixed becomes a permanent test in the golden eval flywheel.',
      ],
      keyConcepts: ['Shadow deployments', 'Canary traffic splits', 'Eval flywheel'],
      terminology: [
        { term: 'Shadow Rollout', definition: 'Replaying live requests asynchronously to a candidate AI version to compare outputs with zero user impact.' },
      ],
      realWorldExample: 'Turning 30 user-flagged support misanswers into 30 permanent regression evals every Friday.',
      storyAnalogy: {
        storyTitle: 'A Chef Keeping a Recipe Notebook of Every Customer Note',
        narrative:
          'Every time a diner sends feedback, it goes straight into the kitchen test notebook—making next month’s menu measurably better than last month’s.',
      },
      knowledgeCheck: {
        question: 'What is the main benefit of a Shadow Rollout before switching users to a new AI agent?',
        options: [
          'You measure real-world latency, cost, and accuracy safely without showing unverified answers to users',
          'Users have to type every prompt twice',
          'It deletes old databases',
        ],
        correctIndex: 0,
        explanation:
          'Shadow mode compares candidate outputs against live baselines silently before any customer sees them.',
      },
      visualType: '2d',
      templateId: 'math-process-2d',
      animationInstructions: 'Show Continuous ADLC Flywheel: Production Logs -> Failure Mining -> Golden Evals -> Canary Deploy.',
      visualData: {
        formula: 'Live Logs → Curate Failures → Golden Evals → Shadow → Canary',
        metrics: [
          { label: 'SHADOW SPLIT', value: '5% Async' },
          { label: 'USER IMPACT', value: 'Zero Risk' },
          { label: 'NEW EVALS/WK', value: '+35 Cases' },
          { label: 'QUALITY TREND', value: '+14% MoM' },
        ],
        stages: [
          { step: '01', title: 'Shadow Compare', detail: 'Run v4 beside v3 silently and score output agreement' },
          { step: '02', title: 'Mine Edge Cases', detail: 'Capture low-score traces & user corrections safely' },
          { step: '03', title: 'Lock in Gains', detail: 'Promote real failures into permanent CI golden tests' },
        ],
      },
    },
  ],
};
