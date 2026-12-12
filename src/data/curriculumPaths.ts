import type { CategoryId, LessonLanguage } from '../types/lesson';

export interface CurriculumTopicItem {
  id: string;
  titleEn: string;
  titleHi: string;
  demoLessonId?: string;
  aiPromptTopic?: string;
}

export interface CurriculumPath {
  id: string;
  category: CategoryId;
  titleEn: string;
  titleHi: string;
  summaryEn: string;
  summaryHi: string;
  items: CurriculumTopicItem[];
}

export const CURRICULUM_PATHS: CurriculumPath[] = [
  {
    id: 'path-ai-agents',
    category: 'ai',
    titleEn: 'AI Agents, LLMs, RAG & Fine-Tuning',
    titleHi: 'AI एजेंट्स, LLM, RAG और फाइन-ट्यूनिंग',
    summaryEn: 'Transformers, tokenization, embeddings & RAG, ReAct tool loops, Model Context Protocol, and LoRA/QLoRA fine-tuning.',
    summaryHi: 'ट्रांसफॉर्मर, एम्बेडिंग्स व RAG, ReAct लूप, MCP प्रोटोकॉल और LoRA फाइन-ट्यूनिंग।',
    items: [
      {
        id: 't-chatgpt',
        titleEn: 'How ChatGPT & Transformers Work',
        titleHi: 'ChatGPT और ट्रांसफॉर्मर कैसे काम करते हैं',
        demoLessonId: 'demo-chatgpt-works',
      },
      {
        id: 't-rag-embeddings',
        titleEn: 'How Embeddings, Vector Search & RAG Work',
        titleHi: 'एम्बेडिंग्स, वेक्टर सर्च और RAG कैसे काम करते हैं',
        demoLessonId: 'demo-rag-embeddings',
      },
      {
        id: 't-agents-mcp',
        titleEn: 'AI Agents & Model Context Protocol (MCP)',
        titleHi: 'AI एजेंट्स और Model Context Protocol (MCP)',
        demoLessonId: 'demo-ai-agents-mcp',
      },
      {
        id: 't-lora',
        titleEn: 'Fine-Tuning LLMs: LoRA, QLoRA & RLHF',
        titleHi: 'LLM फाइन-ट्यूनिंग: LoRA, QLoRA और RLHF',
        demoLessonId: 'demo-finetuning-lora',
      },
      {
        id: 't-multimodal',
        titleEn: 'Multimodal Vision-Language Models',
        titleHi: 'मल्टीमॉडल विज़न-लैंग्वेज मॉडल',
        aiPromptTopic: 'How Multimodal Vision-Language Models Process Images and Text',
      },
    ],
  },
  {
    id: 'path-system-design',
    category: 'networking',
    titleEn: 'System Design, Databases & Queues',
    titleHi: 'सिस्टम डिज़ाइन, डेटाबेस और मैसेज क्यू',
    summaryEn: 'API gateways, Redis caching, database sharding & CAP Theorem, event-driven queues, and global Internet routing.',
    summaryHi: 'API गेटवे, Redis कैशिंग, डेटाबेस शार्डिंग व CAP थ्योरम, मैसेज क्यू और इंटरनेट रूटिंग।',
    items: [
      {
        id: 't-api-journey',
        titleEn: 'Journey of an API Request & Caching',
        titleHi: 'API रिक्वेस्ट और कैशिंग की यात्रा',
        demoLessonId: 'demo-api-request-journey',
      },
      {
        id: 't-sharding',
        titleEn: 'Database Sharding, Replication & CAP Theorem',
        titleHi: 'डेटाबेस शार्डिंग, रेप्लिकेशन और CAP थ्योरम',
        demoLessonId: 'demo-sharding-cap',
      },
      {
        id: 't-queues',
        titleEn: 'Event-Driven Architecture & Message Queues',
        titleHi: 'इवेंट-ड्रिवन आर्किटेक्चर और मैसेज क्यू',
        demoLessonId: 'demo-event-driven-queues',
      },
      {
        id: 't-internet',
        titleEn: 'DNS, TCP/IP & Subsea Fiber Internet',
        titleHi: 'DNS, TCP/IP और समुद्री फाइबर इंटरनेट',
        demoLessonId: 'demo-internet-works',
      },
    ],
  },
  {
    id: 'path-cloud-devops',
    category: 'digital',
    titleEn: 'Cloud, Containers, DevOps & AIOps',
    titleHi: 'क्लाउड, कंटेनर, DevOps और AIOps',
    summaryEn: 'Containers vs VMs, Kubernetes self-healing, OpenTelemetry observability, AIOps alert correlation, and CI/CD.',
    summaryHi: 'कंटेनर बनाम VM, Kubernetes सेल्फ-हीलिंग, OpenTelemetry ऑब्ज़र्वेबिलिटी और CI/CD पाइपलाइन।',
    items: [
      {
        id: 't-cloud-k8s',
        titleEn: 'Cloud Containers, Kubernetes & CI/CD',
        titleHi: 'क्लाउड कंटेनर, Kubernetes और CI/CD',
        demoLessonId: 'demo-cloud-kubernetes',
      },
      {
        id: 't-observability',
        titleEn: 'AIOps, Distributed Tracing & Self-Healing Systems',
        titleHi: 'AIOps, डिस्ट्रीब्यूटेड ट्रेसिंग और सेल्फ-हीलिंग सिस्टम',
        demoLessonId: 'demo-aiops-observability',
      },
      {
        id: 't-serverless',
        titleEn: 'How Serverless Functions & Edge Workers Run',
        titleHi: 'सर्वरलेस फ़ंक्शन और एज वर्कर्स कैसे चलते हैं',
        aiPromptTopic: 'How Serverless Functions and Edge Computing Work Under the Hood',
      },
    ],
  },
  {
    id: 'path-security',
    category: 'cybersecurity',
    titleEn: 'Cybersecurity, Identity & Zero-Trust',
    titleHi: 'साइबर सुरक्षा, पहचान और ज़ीरो-ट्रस्ट',
    summaryEn: 'Password hashing, MFA, JWT signatures, OAuth 2.0 + PKCE, OpenID Connect, mTLS, and Zero-Trust enforcement.',
    summaryHi: 'पासवर्ड हैशिंग, MFA, JWT हस्ताक्षर, OAuth 2.0 + PKCE, OIDC, mTLS और ज़ीरो-ट्रस्ट सुरक्षा।',
    items: [
      {
        id: 't-auth-jwt',
        titleEn: 'Authentication, MFA & JWT Authorization',
        titleHi: 'ऑथेंटिकेशन, MFA और JWT सुरक्षा',
        demoLessonId: 'demo-auth-jwt-security',
      },
      {
        id: 't-oauth',
        titleEn: 'Zero-Trust Security, OAuth 2.0 & OpenID Connect',
        titleHi: 'ज़ीरो-ट्रस्ट सुरक्षा, OAuth 2.0 और OpenID Connect',
        demoLessonId: 'demo-oauth-zerotrust',
      },
      {
        id: 't-iac-sec',
        titleEn: 'DevSecOps, Secrets Management & Supply-Chain Scans',
        titleHi: 'DevSecOps, सीक्रेट्स प्रबंधन और सप्लाई-चेन सुरक्षा',
        aiPromptTopic: 'How DevSecOps, Secrets Vaults, and Container Supply-Chain Security Work',
      },
    ],
  },
  {
    id: 'path-cs-dsa',
    category: 'cs',
    titleEn: 'Core CS, CPUs, Algorithms & ADLC',
    titleHi: 'कंप्यूटर विज्ञान, CPU, एल्गोरिदम और ADLC',
    summaryEn: 'Silicon transistors, pipelining, Big-O scaling, hash tables, tries, graphs, and AI-native SDLC vs. ADLC engineering.',
    summaryHi: 'ट्रांजिस्टर, CPU पाइपलाइनिंग, Big-O, हैश टेबल, ग्राफ़ और SDLC बनाम ADLC इंजीनियरिंग।',
    items: [
      {
        id: 't-dsa',
        titleEn: 'Data Structures & Algorithms in Action',
        titleHi: 'डेटा स्ट्रक्चर और एल्गोरिदम की कार्यप्रणाली',
        demoLessonId: 'demo-dsa-algorithms',
      },
      {
        id: 't-sdlc-adlc',
        titleEn: 'SDLC vs. ADLC: Engineering AI-Native Software',
        titleHi: 'SDLC बनाम ADLC: AI-नेटिव सॉफ्टवेयर इंजीनियरिंग',
        demoLessonId: 'demo-sdlc-adlc',
      },
      {
        id: 't-cpu',
        titleEn: 'How a Modern Multi-Core CPU Works',
        titleHi: 'आधुनिक मल्टी-कोर CPU कैसे काम करता है',
        demoLessonId: 'demo-cpu-works',
      },
      {
        id: 't-dp',
        titleEn: 'Dynamic Programming & Memoization Visually',
        titleHi: 'डायनामिक प्रोग्रामिंग और मेमोइज़ेशन',
        aiPromptTopic: 'How Dynamic Programming and Memoization Solve Complex Problems',
      },
    ],
  },
  {
    id: 'path-space-physics',
    category: 'space',
    titleEn: 'Space, Satellites & 3D Physics',
    titleHi: 'अंतरिक्ष, उपग्रह और 3D भौतिकी',
    summaryEn: 'Interactive 3D orbits, GPS atomic trilateration, laser links, and curved spacetime physics.',
    summaryHi: 'इंटरैक्टिव 3D कक्षाएँ, GPS परमाणु घड़ियाँ, लेज़र लिंक और स्पेसटाइम भौतिकी।',
    items: [
      {
        id: 't-gps',
        titleEn: 'How GPS Works (2D + 3D Orbits)',
        titleHi: 'GPS कैसे काम करता है (2D + 3D कक्षाएँ)',
        demoLessonId: 'demo-gps-works',
      },
      {
        id: 't-sat',
        titleEn: 'How Satellites Communicate',
        titleHi: 'उपग्रह संवाद कैसे करते हैं',
        demoLessonId: 'demo-satellites-communicate',
      },
      {
        id: 't-grav',
        titleEn: 'How Gravity & Orbits Work (3D)',
        titleHi: 'गुरुत्वाकर्षण और कक्षाएँ कैसे काम करती हैं (3D)',
        demoLessonId: 'demo-gravity-orbits',
      },
    ],
  },
  {
    id: 'path-languages-kids',
    category: 'languages',
    titleEn: 'Languages & Kids Foundations (English + Hindi)',
    titleHi: 'भाषाएँ और बच्चों की नींव (अंग्रेज़ी + हिंदी)',
    summaryEn: 'Complete English and Hindi courses plus playful visual A–Z alphabets and full Hindi Varnamala (अ–ज्ञ) for kids.',
    summaryHi: 'अंग्रेज़ी और हिंदी भाषा के पूर्ण पाठ्यक्रम तथा बच्चों के लिए A–Z और संपूर्ण हिंदी वर्णमाला (अ–ज्ञ)।',
    items: [
      {
        id: 't-eng-course',
        titleEn: 'English Language Complete Course',
        titleHi: 'अंग्रेज़ी भाषा संपूर्ण पाठ्यक्रम',
        demoLessonId: 'demo-english-language-course',
      },
      {
        id: 't-hin-course',
        titleEn: 'Hindi Language Complete Course (हिंदी पाठ्यक्रम)',
        titleHi: 'हिंदी भाषा संपूर्ण पाठ्यक्रम',
        demoLessonId: 'demo-hindi-language-course',
      },
      {
        id: 't-kids-az',
        titleEn: 'A to Z Alphabets for Kids',
        titleHi: 'बच्चों के लिए A से Z अक्षर',
        demoLessonId: 'demo-kids-a-to-z-alphabets',
      },
      {
        id: 't-kids-hi',
        titleEn: 'All Hindi Alphabets for Kids (अ से ज्ञ)',
        titleHi: 'बच्चों के लिए संपूर्ण हिंदी वर्णमाला (अ से ज्ञ)',
        demoLessonId: 'demo-kids-hindi-alphabets',
      },
    ],
  },
  {
    id: 'path-math',
    category: 'math',
    titleEn: 'Essential Mathematics (+ − × ÷)',
    titleHi: 'आधारभूत गणित (+ − × ÷)',
    summaryEn: 'Visual place value, addition, subtraction, multiplication arrays, fair-share division, BODMAS, and deeper math foundations.',
    summaryHi: 'स्थानीय मान, जोड़, घटाना, गुणा, भाग, BODMAS और उन्नत गणित की नींव।',
    items: [
      {
        id: 't-math-ops',
        titleEn: 'How Maths Works: Plus, Minus, Multiply & Divide',
        titleHi: 'गणित कैसे काम करता है: जोड़, घटाना, गुणा और भाग',
        demoLessonId: 'demo-maths-operations',
      },
      {
        id: 't-math-frac',
        titleEn: 'How Fractions, Decimals & Percentages Connect',
        titleHi: 'भिन्न, दशमलव और प्रतिशत कैसे जुड़ते हैं',
        aiPromptTopic: 'How Fractions, Decimals, and Percentages Work Together Visually',
      },
    ],
  },
];

export function localizePathText(en: string, hi: string, lang: LessonLanguage): string {
  return lang === 'hi' ? hi : en;
}
