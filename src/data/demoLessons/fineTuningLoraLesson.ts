import type { Lesson } from '../../types/lesson';

export const fineTuningLoraLessonEn: Lesson = {
  id: 'demo-finetuning-lora',
  title: 'Fine-Tuning LLMs: LoRA, QLoRA & RLHF',
  topic: 'Fine-Tuning LLMs: LoRA, QLoRA & RLHF',
  description:
    'See how base language models adapt to specialized domains using Supervised Fine-Tuning, Low-Rank Adapters (LoRA), 4-bit QLoRA, and RLHF alignment.',
  category: 'ai',
  language: 'en',
  difficulty: 'advanced',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_neural_ai_1796990525514.jpg',
  learningObjectives: [
    'Distinguish Pretraining, Supervised Fine-Tuning (SFT), and Preference Alignment (RLHF/DPO).',
    'Understand how LoRA freezes massive base weights and trains tiny low-rank adapter matrices.',
    'Explain how QLoRA compresses base weights to 4-bit precision to fine-tune on a single GPU.',
    'Choose accurately between Prompt Engineering, RAG, and Fine-Tuning.',
  ],
  introduction:
    'Retraining a 70-billion-parameter model from scratch costs millions of dollars. Parameter-efficient fine-tuning techniques like LoRA and QLoRA let engineers specialize a foundation model’s behavior, formatting, or domain tone in hours using tiny add-on adapter weights.',
  realWorldExamples: [
    'Training a medical coding assistant to emit strict ICD-10 JSON schemas.',
    'Adapting a compact 8B open-weight model to run offline with custom legal terminology.',
    'Aligning assistant tone and refusal boundaries using Direct Preference Optimization (DPO).',
  ],
  summary:
    'LoRA trains lightweight adapter matrices alongside frozen base weights, while RLHF/DPO shapes helpful, safe behavior—making model customization fast and affordable.',
  isDemo: true,
  createdAt: 1765000013000,
  updatedAt: 1765000013000,
  scenes: [
    {
      id: 'lora-s1',
      order: 1,
      title: 'Base Model vs. Supervised Fine-Tuning',
      summary: 'Teaching a general next-token predictor to follow domain instructions and formats.',
      detailedExplanation:
        'A raw pretrained model knows grammar and world knowledge, yet often continues text instead of answering helpfully. Supervised Fine-Tuning (SFT) trains on curated Input → Ideal Output pairs so the model adopts a consistent task format and style.',
      narrationScript:
        'A pretrained base model predicts text continuations. Supervised fine-tuning trains it on curated prompt-and-answer examples so it behaves like a specialist assistant.',
      subtitleSentences: [
        'A pretrained base model predicts text continuations.',
        'Supervised fine-tuning trains it on curated examples so it behaves like a specialist assistant.',
      ],
      keyConcepts: ['Pretrained foundation', 'Instruction pairs', 'Behavioral shaping'],
      terminology: [
        { term: 'SFT', definition: 'Supervised Fine-Tuning on high-quality demonstration pairs of prompts and target responses.' },
      ],
      realWorldExample: 'Fine-tuning on 5,000 SQL-generation pairs so the model emits clean Postgres queries without chatter.',
      storyAnalogy: {
        storyTitle: 'General Medical Graduate Entering Cardiology Residency',
        narrative:
          'A medical graduate already understands anatomy and biology. Residency doesn’t re-teach high school science—it sharpens specialized habits on real cardiac cases.',
      },
      knowledgeCheck: {
        question: 'What is Supervised Fine-Tuning (SFT) primarily best at teaching an LLM?',
        options: [
          'Specialized output style, strict formatting, and consistent domain behavior',
          'Replacing the need for internet cables',
          'Adding real-time stock prices without an API',
        ],
        correctIndex: 0,
        explanation:
          'Fine-tuning excels at teaching style, reasoning patterns, and strict schemas; RAG is usually better for fast-changing facts.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show curated JSONL dataset tuning a Base Model into a Domain Specialist.',
      visualData: {
        metrics: [
          { label: 'TRAINING PAIRS', value: '5,000' },
          { label: 'OBJECTIVE', value: 'SFT Loss' },
          { label: 'BASE PARAMS', value: '8.0 B' },
          { label: 'TARGET', value: 'Specialist' },
        ],
        nodes: [
          { id: 'data', label: 'You', sublabel: '5k Clean Pairs', role: 'input' },
          { id: 'base', label: 'Base Model', sublabel: 'Pretrained', role: 'storage' },
          { id: 'sft', label: 'SFT Trainer', sublabel: 'Loss Gradient', role: 'core' },
          { id: 'spec', label: 'Tuned Model', sublabel: 'Strict Format', role: 'output' },
        ],
        links: [
          { from: 'data', to: 'sft', label: 'examples' },
          { from: 'base', to: 'sft', label: 'weights' },
          { from: 'sft', to: 'spec', label: 'updated' },
        ],
      },
    },
    {
      id: 'lora-s2',
      order: 2,
      title: 'Why Full Fine-Tuning Breaks GPU Memory',
      summary: 'Updating every billion-parameter weight requires huge clusters for gradients and optimizers.',
      detailedExplanation:
        'Full fine-tuning updates 100% of a model’s weights. Storing FP16 weights, gradients, and Adam optimizer states multiplies memory roughly 4×—requiring multiple expensive datacenter GPUs even for modest models.',
      narrationScript:
        'Updating every single weight in a giant neural network demands massive GPU memory for gradients and optimizer states—far beyond a single workstation.',
      subtitleSentences: [
        'Updating every weight in a giant network demands massive GPU memory for gradients and optimizers.',
        'That cost puts full fine-tuning far beyond a single workstation.',
      ],
      keyConcepts: ['Optimizer states', 'Gradient memory overhead', 'VRAM bottleneck'],
      terminology: [
        { term: 'Adam States', definition: 'Momentum and variance tensors stored per trainable parameter during training, multiplying VRAM usage.' },
      ],
      realWorldExample: 'Full-parameter tuning a 70B model can demand over 560 GB of distributed GPU VRAM.',
      storyAnalogy: {
        storyTitle: 'Reprinting an Entire Encyclopedia to Add One Appendix',
        narrative:
          'Changing a few regional definitions doesn’t require throwing away and reprinting all 30 volumes—adding a slim insert booklet achieves the same update.',
      },
      knowledgeCheck: {
        question: 'Why does full fine-tuning require far more VRAM than just running inference?',
        options: [
          'Training must also store gradients and optimizer states for every updated parameter',
          'Inference deletes half the layers',
          'VRAM only works in dark rooms',
        ],
        correctIndex: 0,
        explanation:
          'Backpropagation stores activations, parameter gradients, and Adam optimizer buffers alongside model weights.',
      },
      visualType: '2d',
      templateId: 'computer-architecture-2d',
      animationInstructions: 'Show Weights + Gradients + Optimizer States overflowing GPU VRAM.',
      visualData: {
        metrics: [
          { label: 'TRAINABLE', value: '100%' },
          { label: 'OPTIMIZER', value: 'AdamW' },
          { label: 'VRAM NEEDED', value: '140+ GB' },
          { label: 'BOTTLENECK', value: 'Memory' },
        ],
        nodes: [
          { id: 'w', label: 'Model Weights', sublabel: '16-bit Base', role: 'storage', x: 145, y: 155 },
          { id: 'grad', label: 'Gradients', sublabel: 'Backprop', role: 'process', x: 145, y: 305 },
          { id: 'opt', label: 'Optimizer State', sublabel: '2× Memory', role: 'security', x: 425, y: 230 },
          { id: 'vram', label: 'GPU Cluster', sublabel: 'High Cost', role: 'core', x: 665, y: 230 },
        ],
        links: [
          { from: 'w', to: 'opt', label: 'fp16' },
          { from: 'grad', to: 'opt', label: 'deltas' },
          { from: 'opt', to: 'vram', label: 'overflow' },
        ],
      },
    },
    {
      id: 'lora-s3',
      order: 3,
      title: 'LoRA: Freezing Base Weights with Low-Rank Adapters',
      summary: 'Train two skinny matrices (A and B) totaling <1% of parameters while freezing the giant base.',
      detailedExplanation:
        'Low-Rank Adaptation (LoRA) keeps the massive pretrained matrix W completely frozen—needing zero optimizer states for it—and adds two tiny trainable matrices A × B side by side. Only ~0.5% of parameters update, yet output quality rivals full tuning.',
      narrationScript:
        'LoRA freezes the giant pretrained weights and trains a pair of tiny low-rank adapter matrices beside them—shrinking trainable parameters by over ninety-nine percent.',
      subtitleSentences: [
        'LoRA freezes the giant pretrained weights and trains tiny low-rank adapter matrices beside them.',
        'That shrinks trainable parameters by over ninety-nine percent with near-identical quality.',
      ],
      keyConcepts: ['Frozen backbone', 'Low-rank decomposition', 'Hot-swappable adapters'],
      terminology: [
        { term: 'Rank (r)', definition: 'Inner dimension of LoRA adapter matrices A and B (e.g., r = 16), controlling adapter capacity and size.' },
      ],
      realWorldExample: 'Serving 20 customized customer adapters on top of one shared frozen Llama/Gemma base model.',
      storyAnalogy: {
        storyTitle: 'Snap-On Camera Lenses on One Camera Body',
        narrative:
          'You don’t rebuild the camera sensor for macro, night, or wide photography—you keep the heavy body unchanged and snap on a lightweight specialized lens.',
      },
      knowledgeCheck: {
        question: 'What happens to the original pretrained model weights during LoRA fine-tuning?',
        options: [
          'They stay frozen while only small parallel adapter matrices A and B are trained',
          'They are deleted before training starts',
          'They are converted to audio waveforms',
        ],
        correctIndex: 0,
        explanation:
          'Freezing base weights eliminates their gradient/optimizer memory while tiny adapters capture task adaptation.',
      },
      visualType: '2d',
      templateId: 'math-process-2d',
      animationInstructions: 'Display W_new = W_frozen + (A × B) math pipeline and parameter savings.',
      visualData: {
        formula: 'h = W₀·x + (B · A)·x   |   Rank r = 16   (0.4% Params)',
        metrics: [
          { label: 'RANK r', value: '16' },
          { label: 'TRAINABLE', value: '0.4%' },
          { label: 'ADAPTER SIZE', value: '~42 MB' },
          { label: 'MERGEABLE', value: 'Yes' },
        ],
        stages: [
          { step: '01', title: 'Freeze Base W₀', detail: 'Zero gradients or optimizer buffers for 8B weights' },
          { step: '02', title: 'Train A & B', detail: 'Decompose weight delta into narrow matrices (d×r and r×d)' },
          { step: '03', title: 'Add or Merge', detail: 'Sum W₀ + B·A at inference for zero latency overhead' },
        ],
      },
    },
    {
      id: 'lora-s4',
      order: 4,
      title: 'QLoRA: 4-Bit Quantization on a Single GPU',
      summary: 'Compress frozen base weights into 4-bit NormalFloat while training LoRA adapters in 16-bit.',
      detailedExplanation:
        'QLoRA pushes efficiency further by quantizing the frozen base model into compact 4-bit NormalFloat (NF4) precision inside VRAM, dequantizing tiny blocks on the fly into 16-bit only when computing forward/backward passes through the LoRA adapter.',
      narrationScript:
        'QLoRA shrinks the frozen base model into four-bit precision while training adapters in sixteen-bit, letting developers tune huge models on a single affordable GPU.',
      subtitleSentences: [
        'QLoRA shrinks the frozen base model into four-bit precision while training adapters in sixteen-bit.',
        'Developers can now customize huge models on a single affordable GPU.',
      ],
      keyConcepts: ['NF4 4-bit quantization', 'Paged optimizers', 'Consumer GPU tuning'],
      terminology: [
        { term: 'NF4', definition: '4-bit NormalFloat data type optimized for normally distributed neural network weights.' },
      ],
      realWorldExample: 'Fine-tuning a 14B parameter model comfortably on a single 24 GB workstation GPU.',
      storyAnalogy: {
        storyTitle: 'Vacuum-Packing Winter Coats Until You Need Them',
        narrative:
          'You store heavy coats vacuum-sealed so they fit in one small closet, unpacking only the jacket you wear right now.',
      },
      knowledgeCheck: {
        question: 'How does QLoRA slash GPU memory usage even further than standard LoRA?',
        options: [
          'It stores the frozen base weights in compact 4-bit NF4 format',
          'It drops 75% of the training dataset',
          'It disables matrix multiplication',
        ],
        correctIndex: 0,
        explanation:
          '4-bit NF4 storage cuts base weight memory roughly 4× compared to 16-bit while preserving adapter accuracy.',
      },
      visualType: '2d',
      templateId: 'neural-network-2d',
      animationInstructions: 'Animate 4-bit frozen backbone feeding 16-bit trainable LoRA layers.',
      visualData: {
        metrics: [
          { label: 'BASE PRECISION', value: '4-bit NF4' },
          { label: 'ADAPTER PREC', value: 'BF16' },
          { label: 'VRAM SAVED', value: '~72%' },
          { label: 'HARDWARE', value: '1× GPU' },
        ],
        nodes: [
          { id: 'in', label: 'Tokens', sublabel: 'BF16 Batch', role: 'input', layer: 0 },
          { id: 'nf4', label: 'Frozen Base', sublabel: '4-bit NF4', role: 'storage', layer: 1 },
          { id: 'ab', label: 'LoRA A×B', sublabel: '16-bit Train', role: 'core', layer: 1 },
          { id: 'sum', label: 'Sum Delta', sublabel: 'Merged Act', role: 'process', layer: 2 },
          { id: 'out', label: 'Loss', sublabel: 'Update A,B', role: 'output', layer: 3 },
        ],
      },
    },
    {
      id: 'lora-s5',
      order: 5,
      title: 'RLHF, DPO & Choosing Prompt vs. RAG vs. Tuning',
      summary: 'Align model preferences with human judgment and pick the simplest tool for each job.',
      detailedExplanation:
        'After SFT or LoRA, preference tuning like RLHF or DPO compares Chosen vs. Rejected replies so models stay helpful and concise. In real systems, teams climb a ladder: try Prompting first, add RAG for live facts, and reserve LoRA fine-tuning for style, format, or speed.',
      narrationScript:
        'Preference methods like DPO teach models which responses humans prefer. And in production, start with prompts, add RAG for fresh knowledge, and use fine-tuning for specialized skill and style.',
      subtitleSentences: [
        'Preference methods like DPO teach models which responses humans prefer.',
        'Start with prompts, add RAG for fresh knowledge, and reserve fine-tuning for specialized skill and style.',
      ],
      keyConcepts: ['RLHF & DPO alignment', 'Chosen vs Rejected pairs', 'Prompt → RAG → Tuning ladder'],
      terminology: [
        { term: 'DPO', definition: 'Direct Preference Optimization: aligns an LLM using Chosen/Rejected pairs without a separate reward model.' },
      ],
      realWorldExample: 'Using RAG for current product docs plus a small LoRA model for ultra-fast JSON classification.',
      storyAnalogy: {
        storyTitle: 'Don’t Remodel the Kitchen Just to Cook Tonight’s Soup',
        narrative:
          'First adjust the seasoning (Prompting), then buy fresh groceries (RAG), and only rebuild the stove (Fine-Tuning) when you open a specialized bakery.',
      },
      knowledgeCheck: {
        question: 'When should you pick RAG over Fine-Tuning?',
        options: [
          'When information changes frequently and needs verifiable source citations',
          'When you want to change font colors',
          'When you never want external facts in answers',
        ],
        correctIndex: 0,
        explanation:
          'RAG handles dynamic knowledge and citations cleanly; fine-tuning teaches durable format, tone, or compact edge-model skill.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show Preference Ladder routing from Prompting to RAG Knowledge to LoRA Specialist.',
      visualData: {
        metrics: [
          { label: 'STEP 1', value: 'Prompt' },
          { label: 'STEP 2', value: 'RAG Docs' },
          { label: 'STEP 3', value: 'LoRA + DPO' },
          { label: 'ALIGNMENT', value: 'Preferred' },
        ],
        nodes: [
          { id: 'task', label: 'You', sublabel: 'Define Need', role: 'input', x: 120, y: 230 },
          { id: 'rag', label: 'RAG Layer', sublabel: 'Live Facts', role: 'storage', x: 350, y: 150 },
          { id: 'dpo', label: 'LoRA + DPO', sublabel: 'Style & JSON', role: 'core', x: 350, y: 310 },
          { id: 'prod', label: 'Aligned AI', sublabel: 'Fast + Cited', role: 'output', x: 645, y: 230 },
        ],
        links: [
          { from: 'task', to: 'rag', label: 'fresh facts' },
          { from: 'task', to: 'dpo', label: 'strict skill' },
          { from: 'rag', to: 'prod', label: 'context' },
          { from: 'dpo', to: 'prod', label: 'aligned' },
        ],
      },
    },
  ],
};
