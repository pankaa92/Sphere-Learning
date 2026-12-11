import type { Lesson } from '../../types/lesson';

export const chatgptLessonEn: Lesson = {
  id: 'demo-chatgpt-works',
  title: 'How ChatGPT Works',
  topic: 'How ChatGPT Works',
  description:
    'Discover how Large Language Models turn words into tokens, map meaning in vector space, apply self-attention, and predict the next token.',
  category: 'ai',
  language: 'en',
  difficulty: 'intermediate',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_neural_ai_1796990525514.jpg',
  learningObjectives: [
    'Understand subword tokenization and numerical token IDs.',
    'See how vector embeddings encode semantic meaning.',
    'Visualize Transformer Self-Attention linking context across words.',
    'Explain autoregressive next-token prediction and RLHF alignment.',
  ],
  introduction:
    'Large Language Models like ChatGPT do not store a database of pre-written answers. Instead, they read your prompt as numbers and predict the most contextually coherent next token one step at a time.',
  realWorldExamples: [
    'Code generation, debugging, and technical documentation assistants.',
    'Real-time multilingual translation and reading comprehension.',
    'Summarizing dense research papers and structured data extraction.',
  ],
  summary:
    'By combining subword tokenization, multi-head self-attention across billions of learned parameters, and human-preference alignment, transformers generate fluent, context-aware responses.',
  isDemo: true,
  createdAt: 1765000001000,
  updatedAt: 1765000001000,
  scenes: [
    {
      id: 'gpt-s1',
      order: 1,
      title: 'Tokenization: Text to Numbers',
      summary: 'Splitting sentences into subword tokens and integer IDs.',
      detailedExplanation:
        'Neural networks only understand numbers. Before processing your prompt, a tokenizer splits text into common chunks called subword tokens—roughly 3 to 4 characters per token—and assigns each an integer ID from a fixed vocabulary.',
      narrationScript:
        'Neural networks cannot read letters directly; they operate on numbers. First, a tokenizer breaks your sentence into common subword pieces called tokens and converts each piece into a numerical ID.',
      subtitleSentences: [
        'Neural networks cannot read letters directly; they operate on numbers.',
        'First, a tokenizer breaks your sentence into common subword pieces called tokens and converts each piece into a numerical ID.',
      ],
      keyConcepts: ['Byte-Pair Encoding (BPE)', 'Subword vocabulary', 'Integer Token IDs'],
      terminology: [
        { term: 'Token', definition: 'A word or subword fragment mapped to a numeric index in the model vocabulary.' },
      ],
      realWorldExample: 'Rare words like "unbelievable" split into familiar subwords: "un", "believ", "able".',
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate raw prompt text splitting into subword chunks and token IDs.',
      visualData: {
        nodes: [
          { id: 'raw', label: 'Raw Prompt', sublabel: '"How AI learns"', role: 'input', description: 'Original UTF-8 user text input.' },
          { id: 'bpe', label: 'BPE Tokenizer', sublabel: 'Subword Split', role: 'process', description: 'Splits text into frequent subword units.' },
          { id: 'ids', label: 'Token IDs', sublabel: '[2437, 9552, 23861]', role: 'core', description: 'Lookup indices into a 50k–100k vocabulary table.' },
          { id: 'vec', label: 'Embedding Lookup', sublabel: 'Dense Vectors', role: 'output', description: 'Converts each ID into high-dimensional coordinates.' },
        ],
      },
    },
    {
      id: 'gpt-s2',
      order: 2,
      title: 'Vector Embeddings & Meaning',
      summary: 'Mapping tokens into high-dimensional semantic space.',
      detailedExplanation:
        'Each token ID is mapped to a vector of thousands of numbers called an embedding. Words used in similar contexts cluster near one another, while directions in vector space capture relationships like tense, topic, or analogy.',
      narrationScript:
        'Next, each token ID is turned into a long list of numbers called a vector embedding. In this mathematical space, concepts with related meanings sit close together, allowing the model to compute relationships geometrically.',
      subtitleSentences: [
        'Next, each token ID is turned into a long list of numbers called a vector embedding.',
        'In this mathematical space, concepts with related meanings sit close together, allowing the model to compute relationships geometrically.',
      ],
      keyConcepts: ['High-dimensional vector space', 'Positional encoding', 'Semantic similarity'],
      terminology: [
        { term: 'Embedding', definition: 'A learned dense vector representing a token’s meaning and grammatical traits.' },
      ],
      realWorldExample: 'The vector offset between "king" and "queen" closely mirrors "man" and "woman".',
      visualType: '2d',
      templateId: 'math-process-2d',
      animationInstructions: 'Show semantic vector coordinates and positional wave encoding.',
      visualData: {
        formula: 'v_input = E[token_id] + PE(position)',
        nodes: [
          { id: 'e1', label: 'Token Vector', sublabel: 'd_model = 4096', role: 'input', x: 200, y: 185, description: 'Semantic coordinates of the token.' },
          { id: 'e2', label: 'Position Signal', sublabel: 'RoPE / Sine', role: 'process', x: 400, y: 165, description: 'Encodes exact word order in the sentence.' },
          { id: 'e3', label: 'Combined State', sublabel: 'Context Ready', role: 'output', x: 600, y: 245, description: 'Enters the first Transformer block.' },
        ],
      },
    },
    {
      id: 'gpt-s3',
      order: 3,
      title: 'Transformer Self-Attention',
      summary: 'How words look at each other to resolve context.',
      detailedExplanation:
        'Self-Attention is the core breakthrough of the Transformer architecture. Every token generates a Query, Key, and Value vector so it can weigh how relevant every earlier token is—figuring out, for example, what noun a pronoun like "it" refers to.',
      narrationScript:
        'Inside the Transformer layers, self-attention lets every word inspect all previous words at once. By comparing Query and Key vectors, the model decides which earlier words are most relevant to understanding the current token.',
      subtitleSentences: [
        'Inside the Transformer layers, self-attention lets every word inspect all previous words at once.',
        'By comparing Query and Key vectors, the model decides which earlier words are most relevant to understanding the current token.',
      ],
      keyConcepts: ['Query, Key, Value matrices', 'Multi-head attention', 'Long-range context linking'],
      terminology: [
        { term: 'Self-Attention', definition: 'Mechanism that dynamically weights relationships between all tokens in a sequence.' },
      ],
      realWorldExample: 'In "The trophy didn’t fit in the suitcase because it was too big", attention links "it" strongly to "trophy".',
      visualType: '2d',
      templateId: 'neural-network-2d',
      animationInstructions: 'Pulse Query, Key, and Value activations through attention layers.',
      visualData: {
        nodes: [
          { id: 't1', label: 'Token Embeds', sublabel: 'Input Sequence', layer: 0, role: 'input', description: 'Contextualized token vectors entering attention.' },
          { id: 't2', label: 'Positional Enc', sublabel: 'Order Signal', layer: 0, role: 'input', description: 'Marks sequence positions.' },
          { id: 'q', label: 'Query (Q)', sublabel: 'What I seek', layer: 1, role: 'process', description: 'Projects what context this token needs.' },
          { id: 'k', label: 'Key (K)', sublabel: 'What I offer', layer: 1, role: 'process', description: 'Advertises each token’s relevance.' },
          { id: 'v', label: 'Value (V)', sublabel: 'Content vector', layer: 1, role: 'process', description: 'Carries information to blend.' },
          { id: 'attn', label: 'Attention Heads', sublabel: 'Softmax(QK^T)', layer: 2, role: 'core', description: 'Computes weighted blend of context.' },
          { id: 'mlp', label: 'Feed-Forward MLP', sublabel: 'Knowledge Recall', layer: 2, role: 'process', description: 'Applies nonlinear transformations and stored facts.' },
          { id: 'out', label: 'Hidden State', sublabel: 'To Next Block', layer: 3, role: 'output', description: 'Enriched representation passed upward.' },
        ],
      },
    },
    {
      id: 'gpt-s4',
      order: 4,
      title: 'Next-Token Probability Prediction',
      summary: 'Generating responses one token at a time via Softmax probabilities.',
      detailedExplanation:
        'After passing through dozens of Transformer blocks, the final hidden vector is projected onto the entire vocabulary to assign a probability to every possible next token. The model samples one token, appends it to the prompt, and repeats.',
      narrationScript:
        'At the top of the network, the model scores every word in its vocabulary and picks a likely next token. It then feeds that newly chosen token back into the input to generate the very next word, forming complete sentences step by step.',
      subtitleSentences: [
        'At the top of the network, the model scores every word in its vocabulary and picks a likely next token.',
        'It then feeds that newly chosen token back into the input to generate the very next word, forming complete sentences step by step.',
      ],
      keyConcepts: ['Softmax probability distribution', 'Temperature & sampling', 'Autoregressive loop'],
      terminology: [
        { term: 'Autoregressive', definition: 'Generating output sequentially by feeding each predicted token back as input.' },
      ],
      realWorldExample: 'Streaming replies appear word-by-word on your screen because each token is computed sequentially.',
      visualType: '2d',
      templateId: 'neural-network-2d',
      animationInstructions: 'Show hidden states converging onto ranked token probability outputs.',
      visualData: {
        nodes: [
          { id: 'hs', label: 'Final Layer', sublabel: 'Context Vector', layer: 0, role: 'input' },
          { id: 'proj', label: 'Unembedding', sublabel: 'Vocab Logits', layer: 1, role: 'core' },
          { id: 'soft', label: 'Softmax', sublabel: 'Probabilities', layer: 2, role: 'process' },
          { id: 'p1', label: '"works" (68%)', sublabel: 'Sampled Next', layer: 3, role: 'output', highlight: true },
          { id: 'p2', label: '"runs" (19%)', sublabel: 'Candidate', layer: 3, role: 'process' },
        ],
      },
    },
    {
      id: 'gpt-s5',
      order: 5,
      title: 'Pre-training vs. RLHF Alignment',
      summary: 'How raw internet prediction becomes a helpful assistant.',
      detailedExplanation:
        'Pre-training teaches grammar, reasoning, and world knowledge from massive text corpora. Supervised Fine-Tuning (SFT) and Reinforcement Learning from Human Feedback (RLHF) then align the model to follow instructions safely and helpfully.',
      narrationScript:
        'Pre-training gives the model broad knowledge, but it only learns to complete text. Fine-tuning and reinforcement learning from human feedback teach the assistant how to follow instructions accurately and helpfully.',
      subtitleSentences: [
        'Pre-training gives the model broad knowledge, but it only learns to complete text.',
        'Fine-tuning and reinforcement learning from human feedback teach the assistant how to follow instructions accurately and helpfully.',
      ],
      keyConcepts: ['Self-supervised pre-training', 'Supervised fine-tuning', 'RLHF reward modeling'],
      terminology: [
        { term: 'RLHF', definition: 'Training using human preference rankings to make outputs helpful, honest, and safe.' },
      ],
      realWorldExample: 'Human reviewers compare two candidate answers and reward the clearer, more factual response.',
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate progression from Pre-training to SFT to RLHF.',
      visualData: {
        nodes: [
          { id: 'pt', label: 'Pre-training', sublabel: 'Trillions of tokens', role: 'input' },
          { id: 'sft', label: 'Instruction SFT', sublabel: 'Q&A Demonstrations', role: 'process' },
          { id: 'rm', label: 'Human Feedback', sublabel: 'Preference Ranking', role: 'core' },
          { id: 'aligned', label: 'Aligned Assistant', sublabel: 'Helpful & Safe', role: 'output' },
        ],
      },
    },
    {
      id: 'gpt-s6',
      order: 6,
      title: 'Inference Serving Pipeline',
      summary: 'How your prompt travels to GPU clusters and streams back.',
      detailedExplanation:
        'When you hit Send, your prompt travels over HTTPS to an API gateway, enters a GPU cluster running KV-cache optimizations, and streams generated tokens back via Server-Sent Events in milliseconds.',
      narrationScript:
        'Finally, during real-world inference, your prompt is routed to high-speed GPU accelerators. Using memory caches to avoid recomputing earlier tokens, the cluster streams each generated word back to your screen in real time.',
      subtitleSentences: [
        'Finally, during real-world inference, your prompt is routed to high-speed GPU accelerators.',
        'Using memory caches to avoid recomputing earlier tokens, the cluster streams each generated word back to your screen in real time.',
      ],
      keyConcepts: ['KV Cache optimization', 'GPU tensor parallelism', 'Token streaming (SSE)'],
      terminology: [
        { term: 'KV Cache', definition: 'Storing past Key and Value vectors in GPU VRAM so earlier tokens are not recalculated.' },
      ],
      realWorldExample: 'Low-latency streaming allows you to start reading a response within 300 milliseconds.',
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Animate request packet flowing to GPU cluster and streaming token packets back.',
      visualData: {
        nodes: [
          { id: 'user', label: 'User Browser', sublabel: 'Prompt Input', role: 'input', x: 120, y: 230 },
          { id: 'gw', label: 'API Gateway', sublabel: 'Rate & Safety', role: 'security', x: 330, y: 230 },
          { id: 'gpu', label: 'GPU Cluster', sublabel: 'KV Cache + Weights', role: 'core', x: 540, y: 170 },
          { id: 'stream', label: 'SSE Stream', sublabel: 'Tokens/sec', role: 'output', x: 700, y: 270 },
        ],
        links: [
          { from: 'user', to: 'gw', label: 'HTTPS' },
          { from: 'gw', to: 'gpu', label: 'Batch' },
          { from: 'gpu', to: 'stream', label: 'Tokens' },
        ],
      },
    },
  ],
};
