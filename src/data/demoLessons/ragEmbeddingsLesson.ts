import type { Lesson } from '../../types/lesson';

export const ragEmbeddingsLessonEn: Lesson = {
  id: 'demo-rag-embeddings',
  title: 'How Embeddings, Vector Search & RAG Work',
  topic: 'How Embeddings, Vector Search & RAG Work',
  description:
    'Discover how text is converted into semantic vectors, indexed in vector databases, reranked, and grounded into hallucination-free LLM answers.',
  category: 'ai',
  language: 'en',
  difficulty: 'intermediate',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_neural_ai_1796990525514.jpg',
  learningObjectives: [
    'Understand how embeddings map words and paragraphs into high-dimensional meaning coordinates.',
    'Compare keyword search against cosine-similarity semantic vector search.',
    'Trace document chunking, overlap, and vector indexing pipelines.',
    'Explain how Retrieval-Augmented Generation (RAG) reduces hallucinations with live citations.',
  ],
  introduction:
    'Base language models only know what existed before their training cutoff and have no access to private company documents. Retrieval-Augmented Generation (RAG) bridges that gap by translating text into meaning coordinates, searching a vector database in milliseconds, and injecting verified facts right into the model prompt.',
  realWorldExamples: [
    'Enterprise copilots answering policy questions with exact links to internal HR handbooks.',
    'Customer support bots citing up-to-the-minute product release notes instead of guessing.',
    'Medical & legal research assistants retrieving peer-reviewed clauses before summarizing.',
  ],
  summary:
    'Embeddings capture semantic meaning as numbers, vector databases retrieve top-matching chunks fast, and RAG grounds LLM answers in verified sources.',
  isDemo: true,
  createdAt: 1765000012000,
  updatedAt: 1765000012000,
  scenes: [
    {
      id: 'rag-s1',
      order: 1,
      title: 'Why Base LLMs Hallucinate Private Facts',
      summary: 'Frozen pretraining weights cannot see private docs or today’s updates.',
      detailedExplanation:
        'A base LLM predicts probable next tokens from patterns compressed during training months earlier. Ask it about your company’s refund policy or yesterday’s outage, and it either refuses or invents plausible-sounding fiction—known as hallucination.',
      narrationScript:
        'A standalone language model relies on frozen memory from training time. Without fresh context, asking about private or recent facts invites confident guesswork.',
      subtitleSentences: [
        'A standalone language model relies on frozen memory from training time.',
        'Without fresh context, asking about private or recent facts invites confident guesswork.',
      ],
      keyConcepts: ['Training cutoff', 'Parametric memory', 'Hallucination risk'],
      terminology: [
        { term: 'Hallucination', definition: 'Fluent, confident model output that is factually unsupported or fabricated.' },
      ],
      realWorldExample: 'Asking a base chatbot for your team’s current on-call rotation without connecting docs.',
      storyAnalogy: {
        storyTitle: 'Taking an Exam Without Opening the Handbook',
        narrative:
          'Even a brilliant student who memorized last year’s textbook cannot know this morning’s updated schedule unless you hand them today’s memo first.',
      },
      knowledgeCheck: {
        question: 'Why does a base LLM struggle with private company policies or today’s news?',
        options: [
          'Its weights were frozen at training time and never saw private documents',
          'It cannot read English sentences longer than five words',
          'GPU memory deletes numbers every Friday',
        ],
        correctIndex: 0,
        explanation:
          'Pretrained weights only encode public patterns seen up to the training cutoff, not private or real-time records.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show a user prompt hitting a standalone LLM with a missing private knowledge gap.',
      visualData: {
        metrics: [
          { label: 'GROUNDING', value: '0 Docs' },
          { label: 'TRAINING CUTOFF', value: 'Frozen' },
          { label: 'HALLUCINATION RISK', value: 'High' },
          { label: 'CITATIONS', value: 'None' },
        ],
        nodes: [
          { id: 'user', label: 'You', sublabel: '2026 policy?', role: 'input', x: 145, y: 225 },
          { id: 'llm', label: 'Base LLM', sublabel: 'Frozen Weights', role: 'core', x: 420, y: 225 },
          { id: 'guess', label: 'Best Guess', sublabel: 'No Citation', role: 'output', x: 665, y: 225 },
        ],
        links: [
          { from: 'user', to: 'llm', label: 'prompt' },
          { from: 'llm', to: 'guess', label: 'unverified' },
        ],
      },
    },
    {
      id: 'rag-s2',
      order: 2,
      title: 'Chunking & Overlap: Preparing Documents',
      summary: 'Splitting long manuals into bite-sized overlapping passages for accurate search.',
      detailedExplanation:
        'Pasting an entire 200-page PDF into one vector blurs its meaning. Ingestion pipelines split documents into 300–600 token chunks with 15% overlap so sentences straddling a boundary never lose context.',
      narrationScript:
        'Before indexing, long manuals are sliced into focused chunks with slight overlap, preserving complete ideas across paragraph boundaries.',
      subtitleSentences: [
        'Before indexing, long manuals are sliced into focused chunks with slight overlap.',
        'That overlap preserves complete ideas across paragraph boundaries.',
      ],
      keyConcepts: ['Document chunking', 'Token window sizing', 'Boundary overlap'],
      terminology: [
        { term: 'Chunk Overlap', definition: 'Shared trailing and leading tokens repeated between adjacent chunks so meaning is not cut in half.' },
      ],
      realWorldExample: 'Splitting an engineering runbook by headings into 400-token chunks with 60-token overlap.',
      storyAnalogy: {
        storyTitle: 'Overlapping Puzzle Tabs',
        narrative:
          'If you cut a panorama photo into overlapping strips instead of razor-clean slices, every strip still shows enough shared edge to recognize the whole scene.',
      },
      knowledgeCheck: {
        question: 'Why do RAG pipelines include overlap between adjacent text chunks?',
        options: [
          'To keep context intact when a sentence or idea crosses a chunk boundary',
          'To double cloud storage invoices intentionally',
          'To encrypt text into binary',
        ],
        correctIndex: 0,
        explanation:
          'Overlap ensures a key condition and its outcome stay linked even if a split falls between two sentences.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate raw PDF document splitting into overlapping indexed chunks.',
      visualData: {
        metrics: [
          { label: 'CHUNK SIZE', value: '400 tok' },
          { label: 'OVERLAP', value: '15%' },
          { label: 'METADATA', value: 'Title+Page' },
          { label: 'STATUS', value: 'Clean Split' },
        ],
        nodes: [
          { id: 'doc', label: 'PDF Manual', sublabel: '200 Pages', role: 'input' },
          { id: 'clean', label: 'Text Parser', sublabel: 'Strip Noise', role: 'process' },
          { id: 'split', label: 'Chunker', sublabel: '400 tok + 15%', role: 'core' },
          { id: 'ready', label: 'Tagged Chunks', sublabel: 'Ready to Embed', role: 'storage' },
        ],
        links: [
          { from: 'doc', to: 'clean', label: 'extract' },
          { from: 'clean', to: 'split', label: 'window' },
          { from: 'split', to: 'ready', label: 'overlap' },
        ],
      },
    },
    {
      id: 'rag-s3',
      order: 3,
      title: 'Embeddings: Turning Meaning Into Coordinates',
      summary: 'An embedding model maps text into a list of numbers where similar ideas sit close together.',
      detailedExplanation:
        'An embedding encoder transforms each chunk into a dense vector (often 768 to 3,072 numbers). Phrases with similar meaning—like "reset password" and "forgot login credentials"—land near each other in vector space even without sharing identical keywords.',
      narrationScript:
        'An embedding model turns sentences into high-dimensional coordinates. Ideas with similar meaning cluster right beside each other, even when worded differently.',
      subtitleSentences: [
        'An embedding model turns sentences into high-dimensional coordinates.',
        'Ideas with similar meaning cluster right beside each other, even when worded differently.',
      ],
      keyConcepts: ['Dense vectors', 'Semantic proximity', 'Cosine similarity'],
      terminology: [
        { term: 'Embedding', definition: 'A fixed-length numeric array representing the semantic meaning of text, code, or images.' },
      ],
      realWorldExample: 'Searching "car repair" and matching a document titled "automobile maintenance guide".',
      storyAnalogy: {
        storyTitle: 'Shelving Library Books by Topic Instead of Alphabet',
        narrative:
          'An alphabetical shelf separates "Dog" from "Puppy". A semantic map places "Dog", "Puppy", and "Canine Care" on the exact same aisle because their meanings belong together.',
      },
      knowledgeCheck: {
        question: 'How does semantic vector search differ from classic exact-keyword search?',
        options: [
          'It matches conceptual meaning even when different synonyms are used',
          'It only searches uppercase words',
          'It sorts files alphabetically by file size',
        ],
        correctIndex: 0,
        explanation:
          'Embeddings encode semantic intent, allowing cosine similarity to match "automobile" with "car" automatically.',
      },
      visualType: '2d',
      templateId: 'math-process-2d',
      animationInstructions: 'Show sentence chunks mapping into vector coordinates and cosine distance comparison.',
      visualData: {
        formula: 'cos(θ) = (A · B) / (‖A‖ × ‖B‖)  →  0.94 Match',
        metrics: [
          { label: 'DIMENSIONS', value: '1,536' },
          { label: 'METRIC', value: 'Cosine' },
          { label: 'SIMILARITY', value: '0.94' },
          { label: 'SEARCH TYPE', value: 'Semantic' },
        ],
        stages: [
          { step: '01', title: 'Encode Text', detail: '"Reset my login" → [0.18, -0.42, 0.91, ...]' },
          { step: '02', title: 'Plot Vector', detail: 'Places vector near "Forgot password steps"' },
          { step: '03', title: 'Measure Angle', detail: 'Small cosine angle yields 0.94 relevance score' },
        ],
      },
    },
    {
      id: 'rag-s4',
      order: 4,
      title: 'Vector Databases & Hybrid Reranking',
      summary: 'HNSW graph indexes find top candidates in milliseconds, then rerankers polish precision.',
      detailedExplanation:
        'Comparing a query against 10 million vectors one by one is too slow. Vector databases use HNSW (Hierarchical Navigable Small World) graphs to hop straight to the nearest neighborhood in milliseconds, optionally blending BM25 keyword matches and a cross-encoder reranker.',
      narrationScript:
        'Vector indexes like HNSW jump straight to the closest neighborhood of millions of vectors in milliseconds, and a reranker promotes the sharpest answer to the top.',
      subtitleSentences: [
        'Vector indexes like HNSW jump straight to the closest neighborhood in milliseconds.',
        'A reranker then promotes the sharpest, most relevant passages to the top.',
      ],
      keyConcepts: ['HNSW approximate nearest neighbor', 'Hybrid BM25 + Vector', 'Cross-encoder reranking'],
      terminology: [
        { term: 'HNSW Index', definition: 'Multi-layer graph structure enabling sub-20ms nearest-neighbor lookup across millions of vectors.' },
      ],
      realWorldExample: 'Combining exact error-code keyword search with vector search to find the top 5 troubleshooting docs.',
      storyAnalogy: {
        storyTitle: 'Express Highway Exit to Local Street',
        narrative:
          'You don’t inspect every house in a country to find a friend. You take the highway to the right city, exit to the right neighborhood, and knock on the nearest doors.',
      },
      knowledgeCheck: {
        question: 'Why do production RAG systems often pair vector search with keyword (BM25) search?',
        options: [
          'Vector search captures synonyms while keyword search nails exact IDs, codes, and names',
          'Because vector databases cannot store dates',
          'To intentionally slow queries down',
        ],
        correctIndex: 0,
        explanation:
          'Hybrid search gets the best of both worlds: semantic understanding plus exact matches for SKU numbers, error codes, and acronyms.',
      },
      visualType: '2d',
      templateId: 'computer-architecture-2d',
      animationInstructions: 'Show query vector scanning HNSW vector DB + BM25 index and flowing into a Reranker.',
      visualData: {
        metrics: [
          { label: 'INDEX', value: 'HNSW' },
          { label: 'CANDIDATES', value: 'Top 25' },
          { label: 'RERANKED', value: 'Top 4' },
          { label: 'QUERY TIME', value: '18 ms' },
        ],
        nodes: [
          { id: 'qvec', label: 'Query Vector', sublabel: '1536 dims', role: 'input', x: 115, y: 225 },
          { id: 'vdb', label: 'Vector Index', sublabel: 'HNSW Graph', role: 'storage', x: 350, y: 150 },
          { id: 'kw', label: 'BM25 Keyword', sublabel: 'Exact Codes', role: 'process', x: 350, y: 305 },
          { id: 'rerank', label: 'Reranker', sublabel: 'Top-4 Context', role: 'core', x: 630, y: 225 },
        ],
        links: [
          { from: 'qvec', to: 'vdb', label: 'semantic' },
          { from: 'qvec', to: 'kw', label: 'lexical' },
          { from: 'vdb', to: 'rerank', label: 'top-25' },
          { from: 'kw', to: 'rerank', label: 'matches' },
        ],
      },
    },
    {
      id: 'rag-s5',
      order: 5,
      title: 'Grounded Generation with Citations',
      summary: 'Injecting top chunks into the prompt lets the LLM synthesize verified, cited answers.',
      detailedExplanation:
        'In the final Generation step, the user’s question and the top 4 retrieved chunks are combined into one structured prompt instructing the model: "Answer strictly from these sources and cite the document title."',
      narrationScript:
        'Finally, the top retrieved passages join your prompt. Guided by real evidence, the model writes a crisp, accurate answer backed by clickable citations.',
      subtitleSentences: [
        'Finally, the top retrieved passages join your prompt.',
        'Guided by real evidence, the model writes a crisp answer backed by clickable citations.',
      ],
      keyConcepts: ['Context augmentation', 'Citation grounding', 'Zero-retraining updates'],
      terminology: [
        { term: 'Grounded Prompt', definition: 'Prompt containing retrieved source passages that constrain the model to factual evidence.' },
      ],
      realWorldExample: 'Updating one paragraph in Notion immediately updates tomorrow’s AI answers without retraining the model.',
      storyAnalogy: {
        storyTitle: 'Open-Book Expert Interview',
        narrative:
          'You hand a sharp analyst the exact four binder pages marked with sticky tabs. They read them on the spot and hand you a concise briefing with page numbers.',
      },
      knowledgeCheck: {
        question: 'What is the biggest operational advantage of RAG when company policies change daily?',
        options: [
          'You only re-index the changed document chunk instead of retraining the entire LLM',
          'Users must memorize vector coordinates',
          'It converts PDFs into 3D graphics',
        ],
        correctIndex: 0,
        explanation:
          'Updating a vector store takes seconds, giving LLMs instant access to fresh knowledge at minimal cost.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show User Question + Top-4 Vector Chunks combining inside LLM to emit Cited Answer.',
      visualData: {
        metrics: [
          { label: 'CHUNKS INJECTED', value: '4' },
          { label: 'CITATIONS', value: 'Verified' },
          { label: 'FRESHNESS', value: 'Real-Time' },
          { label: 'ACCURACY', value: '96.4%' },
        ],
        nodes: [
          { id: 'u', label: 'You', sublabel: 'Parental leave?', role: 'input', x: 120, y: 230 },
          { id: 'vec', label: 'Vector DB', sublabel: 'HR_Policy_p12', role: 'storage', x: 350, y: 145 },
          { id: 'llm', label: 'LLM', sublabel: 'Grounded Prompt', role: 'core', x: 460, y: 270 },
          { id: 'ans', label: 'Cited Reply', sublabel: '[Ref: HR p.12]', role: 'output', x: 680, y: 230 },
        ],
        links: [
          { from: 'u', to: 'vec', label: 'search' },
          { from: 'u', to: 'llm', label: 'question' },
          { from: 'vec', to: 'llm', label: 'top-4' },
          { from: 'llm', to: 'ans', label: 'cited' },
        ],
      },
    },
  ],
};
