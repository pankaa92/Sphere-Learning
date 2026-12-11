import type { Lesson } from '../../types/lesson';

export const cpuLessonEn: Lesson = {
  id: 'demo-cpu-works',
  title: 'How a CPU Works',
  topic: 'How a CPU Works',
  description:
    'Step inside a silicon microprocessor to see how billions of transistors, logic gates, registers, caches, and the Fetch-Decode-Execute cycle run every program.',
  category: 'cs',
  language: 'en',
  difficulty: 'beginner',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_cpu_silicon_1796990524422.jpg',
  learningObjectives: [
    'Connect microscopic transistors to Boolean logic gates (AND, OR, XOR).',
    'Identify the Control Unit, ALU, Registers, and Cache hierarchy.',
    'Trace the Fetch-Decode-Execute instruction cycle tick by tick.',
    'Understand how pipelining and multi-core designs multiply speed.',
  ],
  introduction:
    'A Central Processing Unit (CPU) is the decision-making engine of every computer and smartphone. At its heart, a CPU simply executes billions of tiny arithmetic, logic, and memory instructions every second.',
  realWorldExamples: [
    'Running operating system kernels, web browsers, and game physics engines.',
    'Clock cycles executing 4+ billion basic steps per second (4 GHz).',
    'Multi-level L1/L2/L3 caches keeping high-speed cores fed with data.',
  ],
  summary:
    'From microscopic silicon switches forming logic gates up to pipelined multi-core architectures, a CPU transforms binary instructions into every digital experience.',
  isDemo: true,
  createdAt: 1765000004000,
  updatedAt: 1765000004000,
  scenes: [
    {
      id: 'cpu-s1',
      order: 1,
      title: 'Transistors & Logic Gates',
      summary: 'How microscopic voltage switches compute binary 1s and 0s.',
      detailedExplanation:
        'Modern CPUs pack tens of billions of FinFET/GAA transistors onto a fingernail-sized silicon die. Each transistor acts as an electronic switch representing 1 (high voltage) or 0 (low voltage). Wired together, they form logic gates like AND, OR, and NOT.',
      narrationScript:
        'Everything inside a CPU begins with microscopic switches called transistors. By combining transistors into logic gates such as AND, OR, and XOR, silicon chips perform true-or-false decisions billions of times per second.',
      subtitleSentences: [
        'Everything inside a CPU begins with microscopic switches called transistors.',
        'By combining transistors into logic gates such as AND, OR, and XOR, silicon chips perform true-or-false decisions billions of times per second.',
      ],
      keyConcepts: ['Binary voltage states (0 and 1)', 'CMOS transistors', 'Boolean logic gates'],
      terminology: [
        { term: 'Transistor', definition: 'Semiconductor switch that controls electric current using a tiny gate voltage.' },
      ],
      realWorldExample: 'Combining just a few XOR and AND gates creates a binary adder capable of adding numbers.',
      visualType: '2d',
      templateId: 'security-encryption-2d',
      animationInstructions: 'Animate binary logic signals passing through gate boundaries.',
      visualData: {
        nodes: [
          { id: 'in-a', label: 'Input Bit A', sublabel: '1 (High V)', role: 'input', x: 130, y: 225 },
          { id: 'and', label: 'AND / XOR Gate', sublabel: 'Boolean Logic', role: 'security', x: 400, y: 150 },
          { id: 'clk', label: 'Clock Pulse', sublabel: '4.2 GHz Sync', role: 'core', x: 400, y: 300 },
          { id: 'sum', label: 'Logic Output', sublabel: 'Binary Result', role: 'output', x: 670, y: 225 },
        ],
      },
    },
    {
      id: 'cpu-s2',
      order: 2,
      title: 'Core CPU Architecture',
      summary: 'Control Unit, ALU, Registers, and System Bus layout.',
      detailedExplanation:
        'Inside a CPU core, the Control Unit directs traffic, Registers hold active numbers in ultra-fast flip-flops, the Arithmetic Logic Unit (ALU) performs math and comparisons, and the Cache buffers instructions from slower main RAM.',
      narrationScript:
        'A CPU core has four vital neighborhoods: the Control Unit orchestrates instructions, Registers hold immediate values, the ALU crunches math, and Cache memory keeps instructions ready without waiting on RAM.',
      subtitleSentences: [
        'A CPU core has four vital neighborhoods: the Control Unit orchestrates instructions, Registers hold immediate values, the ALU crunches math, and Cache memory keeps instructions ready without waiting on RAM.',
      ],
      keyConcepts: ['Control Unit (CU)', 'Arithmetic Logic Unit (ALU)', 'Hardware Registers'],
      terminology: [
        { term: 'Register', definition: 'Tiny, ultra-fast memory slot directly inside the CPU core (accessed in <1 ns).' },
      ],
      realWorldExample: 'A modern 64-bit CPU uses general-purpose registers like RAX and RBX to hold numbers during math.',
      visualType: '2d',
      templateId: 'computer-architecture-2d',
      animationInstructions: 'Show active signals flowing between RAM, Cache, Control Unit, ALU, and Registers.',
      visualData: {
        nodes: [
          { id: 'cu', label: 'Control Unit', sublabel: 'Decoder & Sequencer', role: 'core', x: 220, y: 140 },
          { id: 'alu', label: 'ALU', sublabel: 'Add / Shift / Compare', role: 'process', x: 420, y: 140 },
          { id: 'reg', label: 'Registers', sublabel: '64-bit Slots', role: 'storage', x: 320, y: 265 },
          { id: 'cache', label: 'L1 / L2 Cache', sublabel: 'On-die SRAM', role: 'storage', x: 630, y: 165 },
          { id: 'ram', label: 'Main RAM', sublabel: 'DDR5 Memory', role: 'input', x: 630, y: 345 },
          { id: 'io', label: 'I/O Controller', sublabel: 'PCIe / Display', role: 'output', x: 180, y: 345 },
        ],
      },
    },
    {
      id: 'cpu-s3',
      order: 3,
      title: 'The Fetch-Decode-Execute Cycle',
      summary: 'How the CPU steps through every machine instruction.',
      detailedExplanation:
        'On each clock rhythm, the CPU Fetches the next instruction from the Program Counter address, Decodes its opcode into control signals, Executes the operation inside the ALU, and Writes Back the result to a register.',
      narrationScript:
        'Every software instruction follows the Fetch-Decode-Execute cycle. First the CPU fetches an instruction from memory, decodes what operation it requests, executes it in the ALU, and writes back the result.',
      subtitleSentences: [
        'Every software instruction follows the Fetch-Decode-Execute cycle.',
        'First the CPU fetches an instruction from memory, decodes what operation it requests, executes it in the ALU, and writes back the result.',
      ],
      keyConcepts: ['Program Counter (PC)', 'Instruction Decoder', 'Write-back stage'],
      terminology: [
        { term: 'Opcode', definition: 'Binary code specifying which operation (e.g. ADD, LOAD, JUMP) the CPU must perform.' },
      ],
      realWorldExample: 'Adding two numbers like "a + b" compiles into LOAD, LOAD, ADD, and STORE machine instructions.',
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate instruction moving step-by-step through Fetch, Decode, Execute, and Write-back.',
      visualData: {
        nodes: [
          { id: 'f', label: '1. Fetch', sublabel: 'Read PC Address', role: 'input' },
          { id: 'd', label: '2. Decode', sublabel: 'Parse Opcode', role: 'process' },
          { id: 'e', label: '3. Execute', sublabel: 'Run ALU Math', role: 'core' },
          { id: 'w', label: '4. Write Back', sublabel: 'Update Register', role: 'output' },
        ],
      },
    },
    {
      id: 'cpu-s4',
      order: 4,
      title: 'Memory & Cache Hierarchy',
      summary: 'Why L1, L2, and L3 caches prevent CPU starvation.',
      detailedExplanation:
        'Fetching data from main RAM takes ~60–100 nanoseconds—an eternity for a 4 GHz CPU. To bridge this speed gap, CPUs place tiny, ultra-fast L1, L2, and L3 SRAM caches right on the processor chip to store frequently used data.',
      narrationScript:
        'Main RAM is hundreds of times slower than a CPU core. To keep cores from sitting idle, engineers build L1, L2, and L3 caches directly on the silicon die so hot data is always nearby.',
      subtitleSentences: [
        'Main RAM is hundreds of times slower than a CPU core.',
        'To keep cores from sitting idle, engineers build L1, L2, and L3 caches directly on the silicon die so hot data is always nearby.',
      ],
      keyConcepts: ['Cache hit vs cache miss', 'Spatial & temporal locality', 'SRAM vs DRAM'],
      terminology: [
        { term: 'L1 Cache', definition: 'Smallest (~64 KB) and fastest (~1 ns) per-core memory buffer.' },
      ],
      realWorldExample: 'Looping sequentially through an array achieves >98% L1 cache hits, running vastly faster than random pointer chasing.',
      visualType: '2d',
      templateId: 'computer-architecture-2d',
      animationInstructions: 'Show fast L1 cache hits feeding the core while RAM refills L3 on miss.',
      visualData: {
        nodes: [
          { id: 'core', label: 'CPU Core', sublabel: '0.25 ns Cycle', role: 'core', x: 180, y: 150 },
          { id: 'l1', label: 'L1 Cache', sublabel: '~1 ns · 64 KB', role: 'storage', x: 380, y: 150 },
          { id: 'l2', label: 'L2 / L3 Cache', sublabel: '~4–15 ns · MBs', role: 'storage', x: 580, y: 150 },
          { id: 'dram', label: 'System RAM', sublabel: '~80 ns · GBs', role: 'input', x: 580, y: 340 },
          { id: 'ssd', label: 'NVMe SSD', sublabel: '~50,000 ns · TBs', role: 'output', x: 250, y: 340 },
        ],
        links: [
          { from: 'l1', to: 'core', label: '1 ns' },
          { from: 'l2', to: 'l1', label: 'Refill' },
          { from: 'dram', to: 'l2', label: '80 ns' },
          { from: 'ssd', to: 'dram', label: 'Page' },
        ],
      },
    },
    {
      id: 'cpu-s5',
      order: 5,
      title: 'Instruction Pipelining & Branch Prediction',
      summary: 'Executing overlapping instructions like an assembly line.',
      detailedExplanation:
        'Instead of waiting for one instruction to finish all four stages before starting the next, pipelined CPUs work like a car assembly line: while instruction 1 is executing, instruction 2 is decoding, and instruction 3 is fetching.',
      narrationScript:
        'Modern CPUs do not finish one instruction completely before starting the next. Like a factory assembly line, pipelining overlaps fetching, decoding, and executing multiple instructions at the same time.',
      subtitleSentences: [
        'Modern CPUs do not finish one instruction completely before starting the next.',
        'Like a factory assembly line, pipelining overlaps fetching, decoding, and executing multiple instructions at the same time.',
      ],
      keyConcepts: ['Instruction-level parallelism', 'Branch prediction', 'Pipeline stalls'],
      terminology: [
        { term: 'Branch Predictor', definition: 'Hardware circuit that guesses which path an "if/else" check will take before it finishes.' },
      ],
      realWorldExample: 'Modern CPUs guess loop outcomes correctly over 95% of the time to keep pipelines full.',
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show overlapping assembly-line execution across pipeline stages.',
      visualData: {
        nodes: [
          { id: 'p1', label: 'Stage 1: Fetch', sublabel: 'Instr #4', role: 'input' },
          { id: 'p2', label: 'Stage 2: Decode', sublabel: 'Instr #3', role: 'process' },
          { id: 'p3', label: 'Stage 3: Execute', sublabel: 'Instr #2', role: 'core' },
          { id: 'p4', label: 'Stage 4: Commit', sublabel: 'Instr #1', role: 'output' },
        ],
      },
    },
    {
      id: 'cpu-s6',
      order: 6,
      title: 'Multi-Core Parallelism',
      summary: 'Coordinating multiple independent processor cores on one chip.',
      detailedExplanation:
        'Because pushing clock frequencies beyond 5 GHz generates extreme heat, modern processors place 8, 16, or more independent CPU cores on a single chip, sharing a coherent L3 cache so operating systems can run tasks in parallel.',
      narrationScript:
        'When single-core speeds hit thermal limits, chip designers placed multiple independent cores onto a single die. Today your laptop or phone runs many threads simultaneously across parallel cores.',
      subtitleSentences: [
        'When single-core speeds hit thermal limits, chip designers placed multiple independent cores onto a single die.',
        'Today your laptop or phone runs many threads simultaneously across parallel cores.',
      ],
      keyConcepts: ['Symmetric multiprocessing', 'Shared L3 cache', 'Thermal & power efficiency'],
      terminology: [
        { term: 'Thread', definition: 'An independent sequence of program instructions scheduled onto a CPU core.' },
      ],
      realWorldExample: 'While one core renders video, another core handles audio playback and background networking.',
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show OS scheduler dispatching threads across parallel CPU cores.',
      visualData: {
        nodes: [
          { id: 'os', label: 'OS Scheduler', sublabel: 'Thread Queue', role: 'input', x: 130, y: 230 },
          { id: 'c0', label: 'Core 0 (P-Core)', sublabel: 'Active UI', role: 'core', x: 400, y: 120 },
          { id: 'c1', label: 'Core 1 (P-Core)', sublabel: 'Compiler', role: 'core', x: 400, y: 230 },
          { id: 'c2', label: 'Core 2 (E-Core)', sublabel: 'Background', role: 'process', x: 400, y: 340 },
          { id: 'l3', label: 'Shared L3 Cache', sublabel: 'Coherent Memory', role: 'output', x: 670, y: 230 },
        ],
        links: [
          { from: 'os', to: 'c0', label: 'Thread A' },
          { from: 'os', to: 'c1', label: 'Thread B' },
          { from: 'os', to: 'c2', label: 'Thread C' },
          { from: 'c0', to: 'l3', label: 'Sync' },
          { from: 'c1', to: 'l3', label: 'Sync' },
        ],
      },
    },
  ],
};
