import type { Lesson } from '../../types/lesson';

export const internetLessonEn: Lesson = {
  id: 'demo-internet-works',
  title: 'How the Internet Works',
  topic: 'How the Internet Works',
  description:
    'Trace a single web request across DNS resolution, TCP/IP packet switching, subsea fiber-optic cables, and TLS encryption.',
  category: 'networking',
  language: 'en',
  difficulty: 'beginner',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_internet_fiber_1796990525010.jpg',
  learningObjectives: [
    'Explain how DNS translates domain names into IP addresses.',
    'Understand how data is broken into IP packets and routed independently.',
    'Follow the TCP handshake and HTTPS encryption layer.',
    'Visualize how undersea fiber-optic cables connect continents.',
  ],
  introduction:
    'The Internet is a global network of independent networks speaking shared open protocols. Every video, message, and webpage is chopped into tiny packets that hop across routers at the speed of light in glass fibers.',
  realWorldExamples: [
    'Loading a website hosted on another continent in under 150 milliseconds.',
    'Resilient routing that automatically bypasses a cut fiber-optic cable.',
    'End-to-end TLS encryption keeping online banking private on public Wi-Fi.',
  ],
  summary:
    'DNS finds the address, TCP guarantees reliable delivery, IP routes packets hop by hop through global fiber networks, and TLS encrypts the payload.',
  isDemo: true,
  createdAt: 1765000002000,
  updatedAt: 1765000002000,
  scenes: [
    {
      id: 'net-s1',
      order: 1,
      title: 'DNS: The Phonebook of the Internet',
      summary: 'Translating human domain names into numeric IP addresses.',
      detailedExplanation:
        'Humans remember names like example.org, while routers forward traffic using numeric IP addresses. When you type a web address, your browser asks a recursive DNS resolver, which walks the DNS hierarchy to return the server’s IP.',
      narrationScript:
        'When you type a website name into your browser, your computer first needs its numeric IP address. A DNS resolver looks up the domain across root and authoritative servers in milliseconds.',
      subtitleSentences: [
        'When you type a website name into your browser, your computer first needs its numeric IP address.',
        'A DNS resolver looks up the domain across root and authoritative servers in milliseconds.',
      ],
      keyConcepts: ['Domain Name System (DNS)', 'IPv4 & IPv6 addresses', 'DNS caching'],
      terminology: [
        { term: 'DNS Resolver', definition: 'Server that queries the DNS hierarchy to find an IP address for a domain.' },
      ],
      realWorldExample: 'Your OS and browser cache DNS answers locally so repeat visits skip the lookup.',
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Animate DNS query packets moving from browser to resolver to authoritative server.',
      visualData: {
        nodes: [
          { id: 'br', label: 'Web Browser', sublabel: 'learnsphere.ai', role: 'input', x: 120, y: 230 },
          { id: 'rec', label: 'DNS Resolver', sublabel: 'ISP / 1.1.1.1', role: 'process', x: 325, y: 230 },
          { id: 'root', label: 'Root & TLD', sublabel: '.ai Registry', role: 'core', x: 520, y: 150 },
          { id: 'auth', label: 'Authoritative', sublabel: '93.184.216.34', role: 'output', x: 685, y: 250 },
        ],
      },
    },
    {
      id: 'net-s2',
      order: 2,
      title: 'Packet Switching & IP Routing',
      summary: 'Splitting files into numbered packets across autonomous networks.',
      detailedExplanation:
        'Rather than reserving one continuous wire for your call or download, the Internet splits every message into small IP packets (~1,500 bytes). Each packet carries source and destination headers and can take different router paths before being reassembled.',
      narrationScript:
        'Instead of reserving a single private line, the Internet slices every file into tiny packets. Each packet travels independently from router to router using BGP routing tables, then gets reassembled in order at the destination.',
      subtitleSentences: [
        'Instead of reserving a single private line, the Internet slices every file into tiny packets.',
        'Each packet travels independently from router to router using BGP routing tables, then gets reassembled in order at the destination.',
      ],
      keyConcepts: ['Packet switching', 'IP headers & TTL', 'Dynamic BGP routing'],
      terminology: [
        { term: 'Packet', definition: 'A small formatted unit of data containing a header and payload.' },
      ],
      realWorldExample: 'If one fiber link goes down, BGP routers automatically steer packets around the failure.',
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show packets routed across core autonomous system routers.',
      visualData: {
        nodes: [
          { id: 'src', label: 'Sender', sublabel: 'Split Packets', role: 'input', x: 110, y: 230 },
          { id: 'r1', label: 'Edge Router', sublabel: 'Hop 1', role: 'process', x: 300, y: 145 },
          { id: 'r2', label: 'BGP Core', sublabel: 'Hop 2', role: 'core', x: 480, y: 310 },
          { id: 'dst', label: 'Receiver', sublabel: 'Reassemble', role: 'output', x: 680, y: 230 },
        ],
        links: [
          { from: 'src', to: 'r1', label: 'PKT #1' },
          { from: 'r1', to: 'r2', label: 'BGP' },
          { from: 'r2', to: 'dst', label: 'PKT #1' },
        ],
      },
    },
    {
      id: 'net-s3',
      order: 3,
      title: 'TCP Handshake & Reliability',
      summary: 'Establishing reliable ordered connections with SYN, SYN-ACK, ACK.',
      detailedExplanation:
        'IP packets can arrive out of order or get dropped during congestion. TCP (Transmission Control Protocol) solves this by numbering every packet, acknowledging receipt, and retransmitting anything lost after a brief three-way handshake.',
      narrationScript:
        'To guarantee no data goes missing, TCP opens each connection with a three-way handshake: SYN, SYN-ACK, and ACK. Every packet is numbered so lost pieces are automatically resent.',
      subtitleSentences: [
        'To guarantee no data goes missing, TCP opens each connection with a three-way handshake: SYN, SYN-ACK, and ACK.',
        'Every packet is numbered so lost pieces are automatically resent.',
      ],
      keyConcepts: ['Three-way handshake', 'Sequence numbers', 'Congestion control'],
      terminology: [
        { term: 'SYN / ACK', definition: 'Control flags used by TCP to synchronize sequence numbers and confirm delivery.' },
      ],
      realWorldExample: 'Downloading software requires TCP so not a single bit of the installer is corrupted.',
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate the 4 steps of reliable TCP handshake and delivery.',
      visualData: {
        nodes: [
          { id: 'syn', label: '1. Client SYN', sublabel: 'Seq = 100', role: 'input' },
          { id: 'synack', label: '2. Server SYN-ACK', sublabel: 'Ack = 101', role: 'process' },
          { id: 'ack', label: '3. Client ACK', sublabel: 'Link Open', role: 'core' },
          { id: 'data', label: '4. Ordered Stream', sublabel: 'Retransmit if lost', role: 'output' },
        ],
      },
    },
    {
      id: 'net-s4',
      order: 4,
      title: 'HTTPS & TLS Encryption',
      summary: 'Securing traffic over public networks with asymmetric and symmetric keys.',
      detailedExplanation:
        'Before sending passwords or private pages, TLS verifies the server’s digital certificate and performs a key exchange. Once established, all HTTP traffic is encrypted with fast symmetric ciphers so intermediaries cannot read or tamper with it.',
      narrationScript:
        'Before any private webpage loads, HTTPS runs a TLS handshake. Your browser verifies the server certificate and agrees on a secret session key so all data stays encrypted across every router.',
      subtitleSentences: [
        'Before any private webpage loads, HTTPS runs a TLS handshake.',
        'Your browser verifies the server certificate and agrees on a secret session key so all data stays encrypted across every router.',
      ],
      keyConcepts: ['Public-key certificates', 'Diffie-Hellman key exchange', 'AEAD symmetric encryption'],
      terminology: [
        { term: 'TLS 1.3', definition: 'Modern cryptographic protocol securing web traffic in a single round trip.' },
      ],
      realWorldExample: 'The padlock icon in your browser indicates an active, verified TLS session.',
      visualType: '2d',
      templateId: 'security-encryption-2d',
      animationInstructions: 'Show plaintext HTTP payload wrapped inside verified TLS encrypted tunnel.',
      visualData: {
        nodes: [
          { id: 'http', label: 'HTTP Request', sublabel: 'GET /lesson', role: 'input', x: 130, y: 225 },
          { id: 'cert', label: 'TLS Certificate', sublabel: 'Verify Identity', role: 'security', x: 400, y: 145 },
          { id: 'aes', label: 'Session Cipher', sublabel: 'AES-256-GCM', role: 'core', x: 400, y: 305 },
          { id: 'safe', label: 'Encrypted Tunnel', sublabel: 'Private Data', role: 'output', x: 670, y: 225 },
        ],
      },
    },
    {
      id: 'net-s5',
      order: 5,
      title: 'Global Subsea Fiber Infrastructure',
      summary: '3D view of continents linked by transoceanic optical cables.',
      detailedExplanation:
        'Over 98% of international Internet traffic travels not through satellites, but through hair-thin glass fiber cables laid along the ocean floor. Laser pulses carry terabits per second across thousands of kilometers.',
      narrationScript:
        'Believe it or not, almost all intercontinental Internet traffic travels under the ocean, not through space. Hundreds of fiber-optic cables carry pulses of laser light between continents around the globe.',
      subtitleSentences: [
        'Believe it or not, almost all intercontinental Internet traffic travels under the ocean, not through space.',
        'Hundreds of fiber-optic cables carry pulses of laser light between continents around the globe.',
      ],
      keyConcepts: ['Total internal reflection', 'Subsea fiber repeaters', 'Global peering hubs'],
      terminology: [
        { term: 'Optical Fiber', definition: 'Ultra-pure glass strand guiding modulated laser light over long distances.' },
      ],
      realWorldExample: 'Subsea cables connect Mumbai, Singapore, Frankfurt, and New York with ~150 ms round-trip latency.',
      visualType: '3d',
      templateId: 'earth-rotation-3d',
      animationInstructions: 'Rotate 3D Earth showing global network beacons across continents.',
      visualData: {
        threeDParams: { axialTiltDeg: 23.4 },
      },
    },
    {
      id: 'net-s6',
      order: 6,
      title: 'CDNs & Edge Caching',
      summary: 'Delivering content from servers close to the user.',
      detailedExplanation:
        'To avoid crossing oceans for every image or video, Content Delivery Networks (CDNs) cache copies of static files at edge servers in hundreds of cities worldwide, slashing latency and backbone congestion.',
      narrationScript:
        'Finally, Content Delivery Networks keep cached copies of websites and videos in nearby cities. Instead of waiting for packets to cross an ocean, your device fetches content from a local edge server in just a few milliseconds.',
      subtitleSentences: [
        'Finally, Content Delivery Networks keep cached copies of websites and videos in nearby cities.',
        'Instead of waiting for packets to cross an ocean, your device fetches content from a local edge server in just a few milliseconds.',
      ],
      keyConcepts: ['Anycast routing', 'Edge caching', 'Origin shielding'],
      terminology: [
        { term: 'CDN Edge Node', definition: 'Local data center serving cached assets close to end users.' },
      ],
      realWorldExample: 'Streaming 4K video smoothly works because the video chunks sit in an edge server in your city.',
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show fast local edge cache hit vs distant origin fetch.',
      visualData: {
        nodes: [
          { id: 'u', label: 'Local User', sublabel: '12 ms RTT', role: 'input', x: 130, y: 230 },
          { id: 'edge', label: 'CDN Edge Node', sublabel: 'Cache Hit!', role: 'output', x: 400, y: 230 },
          { id: 'orig', label: 'Origin Cloud', sublabel: 'Fallback Sync', role: 'storage', x: 660, y: 230 },
        ],
        links: [
          { from: 'u', to: 'edge', label: '12 ms' },
          { from: 'edge', to: 'orig', label: 'Cache Miss' },
        ],
      },
    },
  ],
};
