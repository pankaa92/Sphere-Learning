import type { Lesson } from '../../types/lesson';

export const agentsMcpLessonEn: Lesson = {
  id: 'demo-ai-agents-mcp',
  title: 'How AI Agents & Model Context Protocol (MCP) Work',
  topic: 'How AI Agents & Model Context Protocol (MCP) Work',
  description:
    'See how autonomous AI agents move beyond chat using ReAct reasoning loops, tool calling, MCP servers, and persistent vector memory.',
  category: 'ai',
  language: 'en',
  difficulty: 'intermediate',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_neural_ai_1796990525514.jpg',
  learningObjectives: [
    'Distinguish a single-turn LLM prompt from an autonomous Reason-Act-Observe agent loop.',
    'Understand how structured Tool Calling connects models to real databases and APIs.',
    'Explain why Model Context Protocol (MCP) standardizes AI-to-tool integrations.',
    'Compare short-term context windows against long-term vector memory.',
  ],
  introduction:
    'A standard chatbot answers from frozen weights in a single pass. An AI agent turns the LLM into a decision-making controller that plans steps, invokes external tools through open protocols like MCP, inspects observations, and iterates until a goal is solved.',
  realWorldExamples: [
    'A coding agent running tests, reading stack traces, editing files, and re-testing automatically.',
    'A customer support agent looking up live order status via MCP before drafting a reply.',
    'Multi-agent workflows splitting research, verification, and formatting across specialist roles.',
  ],
  summary:
    'AI agents combine LLM reasoning with external tools, standardized MCP servers, and layered memory to act reliably on live systems.',
  isDemo: true,
  createdAt: 1765000006000,
  updatedAt: 1765000006000,
  scenes: [
    {
      id: 'agent-s1',
      order: 1,
      title: 'From Chatbot to Agent: The ReAct Loop',
      summary: 'Turning one-shot text prediction into a Reason → Act → Observe cycle.',
      detailedExplanation:
        'Instead of answering blindly from memory, an AI agent executes a continuous loop: Reason about the goal, choose an Action (tool call), Observe the tool result, and update its plan until the task is complete.',
      narrationScript:
        'A plain chatbot guesses an answer in one step. An AI agent thinks, calls a real tool, inspects the output, and repeats that loop until the job is truly done.',
      subtitleSentences: [
        'A plain chatbot guesses an answer in one step.',
        'An AI agent thinks, calls a real tool, inspects the output, and repeats that loop until the job is truly done.',
      ],
      keyConcepts: ['ReAct loop', 'Autonomous planning', 'Stopping criteria'],
      terminology: [
        { term: 'ReAct Pattern', definition: 'Reasoning + Acting loop where an LLM alternates between thought and tool invocation.' },
      ],
      realWorldExample: 'Checking live flight prices and hotel availability before proposing an itinerary.',
      storyAnalogy: {
        storyTitle: 'A Chef Who Tastes the Soup Before Serving',
        narrative:
          'A chatbot cooks blindfolded and hands you the plate. An agent checks the pantry, stirs, tastes a spoonful, adds salt if needed, and serves only when the flavor is right.',
      },
      knowledgeCheck: {
        question: 'What turns an ordinary LLM into an AI agent?',
        options: [
          'A Reason-Act-Observe loop that lets it invoke tools and adapt to results',
          'Having a larger font in the chat window',
          'Removing all system prompts',
        ],
        correctIndex: 0,
        explanation:
          'Agency comes from iteratively reasoning, taking external actions, and observing real feedback before deciding the next step.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate tokens cycling continuously through Thought, Action, Tool, and Observation.',
      visualData: {
        nodes: [
          { id: 'goal', label: 'User Goal', sublabel: 'Task Input', role: 'input', layer: 0, description: 'Initial objective provided by the user.' },
          { id: 'think', label: 'Reason', sublabel: 'LLM Planner', role: 'core', layer: 1, description: 'Decides whether it needs external data or is ready to answer.' },
          { id: 'act', label: 'Tool Call', sublabel: 'JSON Args', role: 'process', layer: 2, description: 'Emits a structured function request.' },
          { id: 'obs', label: 'Observe', sublabel: 'Live Output', role: 'output', layer: 3, description: 'Feeds real tool output back into the next reasoning step.' },
        ],
        links: [
          { from: 'goal', to: 'think', label: 'Prompt' },
          { from: 'think', to: 'act', label: 'Plan' },
          { from: 'act', to: 'obs', label: 'Result' },
          { from: 'obs', to: 'think', label: 'Iterate', bidirectional: true },
        ],
      },
    },
    {
      id: 'agent-s2',
      order: 2,
      title: 'Structured Tool & Function Calling',
      summary: 'How LLMs emit validated JSON arguments for external APIs.',
      detailedExplanation:
        'Models never execute code directly inside neural weights. Instead, developers supply JSON schemas describing available tools. The model outputs a structured function name and arguments, the host app runs the code safely, and returns the result.',
      narrationScript:
        'An LLM never runs code directly inside its weights. It outputs a clean JSON tool request, and the host application safely executes the function and passes back the answer.',
      subtitleSentences: [
        'An LLM never runs code directly inside its weights.',
        'It outputs a clean JSON tool request, and the host application safely executes the function and passes back the answer.',
      ],
      keyConcepts: ['JSON Schema contracts', 'Host execution sandbox', 'Deterministic validation'],
      terminology: [
        { term: 'Tool Schema', definition: 'Typed JSON specification telling the model a tool’s name, purpose, and parameters.' },
      ],
      realWorldExample: 'A weather agent emitting { "city": "Tokyo", "unit": "celsius" } to query a forecast API.',
      storyAnalogy: {
        storyTitle: 'Writing a Standardized Order Ticket for the Kitchen',
        narrative:
          'Waiters don’t walk behind the grill—they write a structured order slip with table number and dish modifiers, and the kitchen executes it safely.',
      },
      knowledgeCheck: {
        question: 'Who actually executes a tool when an LLM requests a function call?',
        options: [
          'The host runtime / application after validating the JSON arguments',
          'The tokenizer inside the GPU',
          'The user’s browser CSS engine',
        ],
        correctIndex: 0,
        explanation:
          'The model only proposes structured tool arguments; the host application enforces permissions and runs the actual function.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show JSON tool call flowing from LLM to Host Runtime and Weather/DB API.',
      visualData: {
        nodes: [
          { id: 'llm', label: 'LLM Engine', sublabel: 'Selects Tool', role: 'core', x: 130, y: 230 },
          { id: 'host', label: 'Host Runtime', sublabel: 'Validates JSON', role: 'security', x: 350, y: 230 },
          { id: 'db', label: 'Database API', sublabel: 'SQL Query', role: 'storage', x: 610, y: 150 },
          { id: 'search', label: 'Web / Docs', sublabel: 'Live Data', role: 'output', x: 610, y: 310 },
        ],
        links: [
          { from: 'llm', to: 'host', label: 'JSON Call' },
          { from: 'host', to: 'db', label: 'Query' },
          { from: 'host', to: 'search', label: 'Fetch' },
        ],
      },
    },
    {
      id: 'agent-s3',
      order: 3,
      title: 'Model Context Protocol (MCP)',
      summary: 'One universal USB-C style standard connecting AI apps to tools and data.',
      detailedExplanation:
        'Before MCP, every AI app needed custom glue code for every database, repository, or SaaS API (the M×N problem). Model Context Protocol defines a unified client-server protocol exposing Tools, Resources, and Prompts cleanly to any compliant AI host.',
      narrationScript:
        'Just as USB-C lets one laptop plug into monitors, drives, and chargers using one standard, Model Context Protocol gives AI agents one shared bridge to any tool or database.',
      subtitleSentences: [
        'Just as USB-C lets one laptop plug into monitors, drives, and chargers using one standard.',
        'Model Context Protocol gives AI agents one shared bridge to any tool or database.',
      ],
      keyConcepts: ['MCP Host & Client', 'MCP Servers', 'Tools, Resources & Prompts'],
      terminology: [
        { term: 'MCP Server', definition: 'Lightweight service exposing standardized tools and read-only context resources over JSON-RPC.' },
      ],
      realWorldExample: 'Connecting an IDE assistant to GitHub, Postgres, and Slack through standardized MCP servers.',
      storyAnalogy: {
        storyTitle: 'Replacing Dozens of Proprietary Chargers with USB-C',
        narrative:
          'Instead of carrying a separate custom adapter for every phone, camera, and laptop, one universal USB-C connector lets any compliant device plug in immediately.',
      },
      knowledgeCheck: {
        question: 'What integration bottleneck does Model Context Protocol (MCP) solve?',
        options: [
          'Building custom one-off connectors between every AI app and every external data source',
          'Making monitor screens brighter',
          'Converting Python code into assembly',
        ],
        correctIndex: 0,
        explanation:
          'MCP standardizes how clients discover and invoke tools, turning an M×N custom integration problem into a single shared protocol.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show AI Host connecting via MCP Client to GitHub, Postgres, and Docs MCP Servers.',
      visualData: {
        nodes: [
          { id: 'aihost', label: 'AI Host App', sublabel: 'IDE / Agent', role: 'input', x: 115, y: 230 },
          { id: 'mcp', label: 'MCP Bridge', sublabel: 'JSON-RPC', role: 'core', x: 345, y: 230 },
          { id: 'git', label: 'Git MCP', sublabel: 'Repos & PRs', role: 'process', x: 615, y: 120 },
          { id: 'pg', label: 'Postgres MCP', sublabel: 'Schema & SQL', role: 'storage', x: 615, y: 230 },
          { id: 'docs', label: 'Drive MCP', sublabel: 'Resources', role: 'output', x: 615, y: 340 },
        ],
      },
    },
    {
      id: 'agent-s4',
      order: 4,
      title: 'Agent Memory & RAG Retrieval',
      summary: 'Combining fast working context with searchable vector databases.',
      detailedExplanation:
        'An LLM’s context window is expensive working RAM that resets when a session closes. Agents persist long-term knowledge by embedding documents and past lessons into a vector database, retrieving only the most relevant chunks right when needed.',
      narrationScript:
        'Because the context window acts like short-term working memory, agents store long-term knowledge as vectors and fetch only the most relevant facts on demand.',
      subtitleSentences: [
        'Because the context window acts like short-term working memory.',
        'Agents store long-term knowledge as vectors and fetch only the most relevant facts on demand.',
      ],
      keyConcepts: ['Working context window', 'Vector embeddings', 'Retrieval-Augmented Generation (RAG)'],
      terminology: [
        { term: 'Vector Store', definition: 'Database indexing high-dimensional embeddings for fast semantic similarity search.' },
      ],
      realWorldExample: 'An engineering copilot retrieving internal runbooks from 10,000 company pages in 30 milliseconds.',
      storyAnalogy: {
        storyTitle: 'Sticky Notes on Your Desk vs. Filing Cabinet',
        narrative:
          'You keep today’s active notes right on your desk (context window), while thousands of past records sit neatly indexed in a nearby filing cabinet (vector memory).',
      },
      knowledgeCheck: {
        question: 'Why do agents retrieve specific chunks from a vector database instead of pasting every document into the prompt?',
        options: [
          'Context windows are finite and noisy; retrieving top matches keeps reasoning fast, accurate, and affordable',
          'Vector databases can only store numbers under 10',
          'LLMs cannot read more than two sentences',
        ],
        correctIndex: 0,
        explanation:
          'Selective retrieval keeps token costs low and prevents irrelevant text from diluting attention.',
      },
      visualType: '2d',
      templateId: 'computer-architecture-2d',
      animationInstructions: 'Show prompt hitting working context window while semantic search pulls top-K chunks from vector storage.',
      visualData: {
        nodes: [
          { id: 'query', label: 'Agent Query', sublabel: 'Embed Text', role: 'input', x: 120, y: 230 },
          { id: 'ctx', label: 'Context RAM', sublabel: 'Active Window', role: 'core', x: 380, y: 155 },
          { id: 'vec', label: 'Vector Store', sublabel: 'Top-K Match', role: 'storage', x: 380, y: 315 },
          { id: 'ans', label: 'Grounded Reply', sublabel: 'Cited Output', role: 'output', x: 645, y: 230 },
        ],
      },
    },
    {
      id: 'agent-s5',
      order: 5,
      title: 'Multi-Agent Guardrails & Human Approval',
      summary: 'Splitting specialist roles with safety checks before irreversible actions.',
      detailedExplanation:
        'Production agent systems split work across focused specialists—such as a Planner, Executor, and Verifier—and enforce human-in-the-loop checkpoints before deleting records, spending money, or deploying code.',
      narrationScript:
        'Reliable agent architectures pair specialist roles—like planner, builder, and reviewer—with strict guardrails and human approval before risky actions execute.',
      subtitleSentences: [
        'Reliable agent architectures pair specialist roles like planner, builder, and reviewer.',
        'Strict guardrails require human approval before risky actions execute.',
      ],
      keyConcepts: ['Planner-Reviewer separation', 'Least-privilege permissions', 'Human-in-the-loop'],
      terminology: [
        { term: 'Guardrail', definition: 'Policy validation layer checking tool parameters and outputs before side effects occur.' },
      ],
      realWorldExample: 'An agent drafting a database migration and pausing for an engineer to click Approve.',
      storyAnalogy: {
        storyTitle: 'Two Pilots and a Pre-Flight Checklist',
        narrative:
          'Before a plane leaves the gate, one pilot proposes the checklist and the second verifies every switch—important irreversible controls always require a double confirmation.',
      },
      knowledgeCheck: {
        question: 'Why should an AI agent require human-in-the-loop approval before irreversible operations?',
        options: [
          'To prevent prompt injections or reasoning mistakes from causing destructive side effects',
          'Because JSON schemas prohibit clicking buttons',
          'To slow down read-only web searches',
        ],
        correctIndex: 0,
        explanation:
          'Least-privilege permissions plus human confirmation protect databases, payments, and production deployments.',
      },
      visualType: '2d',
      templateId: 'security-encryption-2d',
      animationInstructions: 'Show Planner and Verifier passing an action through a Policy Guardrail and Human Gate.',
      visualData: {
        nodes: [
          { id: 'plan', label: 'Planner Agent', sublabel: 'Drafts Action', role: 'input', x: 120, y: 230 },
          { id: 'guard', label: 'Policy Check', sublabel: 'Least Privilege', role: 'security', x: 350, y: 230 },
          { id: 'human', label: 'Human Gate', sublabel: 'Approve?', role: 'core', x: 540, y: 150 },
          { id: 'exec', label: 'Safe Deploy', sublabel: 'Audit Logged', role: 'output', x: 685, y: 250 },
        ],
      },
    },
  ],
};
