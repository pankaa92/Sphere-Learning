import type { Lesson } from '../../types/lesson';

export const oauthZeroTrustLessonEn: Lesson = {
  id: 'demo-oauth-zerotrust',
  title: 'Zero-Trust Security, OAuth 2.0 & OpenID Connect',
  topic: 'Zero-Trust Security, OAuth 2.0 & OpenID Connect',
  description:
    'Trace delegated sign-in flows with OAuth 2.0 + PKCE, OpenID Connect ID tokens, mTLS service meshes, and Zero-Trust continuous verification.',
  category: 'cybersecurity',
  language: 'en',
  difficulty: 'intermediate',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_internet_fiber_1796990525010.jpg',
  learningObjectives: [
    'Contrast perimeter "castle-and-moat" trust with Zero-Trust "never trust, always verify".',
    'Walk step-by-step through the OAuth 2.0 Authorization Code + PKCE sign-in flow.',
    'Differentiate OAuth Access Tokens (authorization) from OIDC ID Tokens (identity).',
    'Understand how mutual TLS (mTLS) authenticates internal microservices.',
  ],
  introduction:
    'In modern cloud networks, apps run across public clouds, mobile phones, and remote laptops—there is no single corporate wall left to guard. Zero-Trust treats every request as untrusted until identity, device health, and scoped OAuth/mTLS tokens are verified.',
  realWorldExamples: [
    'Clicking "Sign in with Google" or GitHub without handing your real password to a third-party app.',
    'Microservices proving identity to each other via rotating short-lived mTLS certificates.',
    'Enforcing short-lived 15-minute access tokens alongside least-privilege read/write scopes.',
  ],
  summary:
    'OAuth 2.0 + PKCE delegates scoped access safely, OpenID Connect proves user identity, and Zero-Trust mTLS ensures internal traffic is verified at every hop.',
  isDemo: true,
  createdAt: 1765000016000,
  updatedAt: 1765000016000,
  scenes: [
    {
      id: 'zt-s1',
      order: 1,
      title: 'Castle-and-Moat vs. Zero-Trust Architecture',
      summary: 'Why trusting everything inside the private network fails when attackers breach one node.',
      detailedExplanation:
        'Classic security built a hard outer firewall ("moat") and trusted internal traffic ("castle"). Once malware phished a single laptop inside the VPN, attackers moved laterally across unencrypted internal databases. Zero-Trust verifies every user, device, and request on every hop.',
      narrationScript:
        'Old networks trusted everything inside the firewall. Zero-Trust assumes breaches can happen anywhere and checks identity, encryption, and least privilege on every single request.',
      subtitleSentences: [
        'Old networks trusted everything inside the corporate firewall.',
        'Zero-Trust verifies identity, encryption, and least privilege on every single request.',
      ],
      keyConcepts: ['Never trust, always verify', 'Lateral movement defense', 'Micro-segmentation'],
      terminology: [
        { term: 'Zero-Trust', definition: 'Security model requiring explicit identity and policy verification for every request, inside or outside the network.' },
      ],
      realWorldExample: 'Requiring device compliance + identity token verification even when accessing an internal dashboard from headquarters.',
      storyAnalogy: {
        storyTitle: 'Airport Security Checkpoints vs. Hotel Keycards',
        narrative:
          'Walking through the hotel front lobby doesn’t unlock every guest room. Your keycard opens only your assigned floor and room—and expires at checkout.',
      },
      knowledgeCheck: {
        question: 'What core principle defines Zero-Trust architecture?',
        options: [
          'Never implicitly trust any request—always verify identity, device posture, and scoped permissions',
          'Disable passwords once inside the office Wi-Fi',
          'Store all API secrets in plain text',
        ],
        correctIndex: 0,
        explanation:
          'Zero-Trust removes implicit internal trust so a single compromised endpoint cannot roam freely.',
      },
      visualType: '2d',
      templateId: 'security-encryption-2d',
      animationInstructions: 'Show Policy Engine verifying User Identity, Device Posture, and Scoped Access before reaching Apps.',
      visualData: {
        metrics: [
          { label: 'PRINCIPLE', value: 'Always Verify' },
          { label: 'LATERAL RISK', value: 'Blocked' },
          { label: 'SCOPE', value: 'Least Priv' },
          { label: 'SESSION TTL', value: '15 min' },
        ],
        nodes: [
          { id: 'u', label: 'You', sublabel: 'Verify Request', role: 'input', x: 120, y: 230 },
          { id: 'pep', label: 'Policy Gate', sublabel: 'Id + Device', role: 'security', x: 350, y: 230 },
          { id: 'core', label: 'Policy Engine', sublabel: 'Context Rules', role: 'core', x: 540, y: 150 },
          { id: 'app', label: 'Protected API', sublabel: 'Scoped Data', role: 'output', x: 685, y: 250 },
        ],
        links: [
          { from: 'u', to: 'pep', label: 'token' },
          { from: 'pep', to: 'core', label: 'evaluate' },
          { from: 'core', to: 'app', label: 'allow' },
        ],
      },
    },
    {
      id: 'zt-s2',
      order: 2,
      title: 'OAuth 2.0 Authorization Code + PKCE Flow',
      summary: 'How apps gain scoped API permission without ever seeing your password.',
      detailedExplanation:
        'When an app asks to read your calendar, it redirects you to the Identity Provider with a secret hashed challenge (PKCE). After you sign in and click Allow, the provider returns a one-time Authorization Code, which the app trades plus its PKCE verifier for a token.',
      narrationScript:
        'With OAuth 2.0 and PKCE, you log in directly with your trusted provider. The third-party app receives a cryptographically verified authorization code—never your password.',
      subtitleSentences: [
        'With OAuth 2.0 and PKCE, you sign in directly with your trusted identity provider.',
        'The app trades a one-time verified code for a scoped access token without ever seeing your password.',
      ],
      keyConcepts: ['Authorization Code flow', 'PKCE cryptographic verifier', 'Scoped consent'],
      terminology: [
        { term: 'PKCE', definition: 'Proof Key for Code Exchange: prevents stolen authorization codes from being redeemed by attackers.' },
      ],
      realWorldExample: 'Granting a scheduling tool read-only access to Google Calendar without sharing your Google password.',
      storyAnalogy: {
        storyTitle: 'Valet Parking Key Instead of House Keys',
        narrative:
          'You hand a valet key that starts the car and caps speed—it cannot open your glovebox or unlock your house front door.',
      },
      knowledgeCheck: {
        question: 'Why does modern OAuth 2.0 use PKCE for web and mobile apps?',
        options: [
          'It proves the app exchanging the authorization code is the same one that started the login',
          'It lets apps read your master password in plaintext',
          'It turns JSON into video frames',
        ],
        correctIndex: 0,
        explanation:
          'Even if a redirect code is intercepted, an attacker lacks the original random code_verifier needed to swap it for tokens.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show OAuth redirect, Consent, Code+PKCE exchange, and Scoped Token return.',
      visualData: {
        metrics: [
          { label: 'GRANT TYPE', value: 'Auth Code' },
          { label: 'SECURITY', value: 'PKCE S256' },
          { label: 'PASSWORD SHARED', value: 'Never' },
          { label: 'SCOPE', value: 'calendar.read' },
        ],
        nodes: [
          { id: 'you', label: 'You', sublabel: 'Click Sign In', role: 'input', x: 120, y: 230 },
          { id: 'app', label: 'Client App', sublabel: 'PKCE Hash', role: 'process', x: 350, y: 150 },
          { id: 'idp', label: 'Identity IdP', sublabel: 'Consent Screen', role: 'security', x: 350, y: 310 },
          { id: 'tok', label: 'Access Token', sublabel: 'Scoped Bearer', role: 'output', x: 645, y: 230 },
        ],
        links: [
          { from: 'you', to: 'idp', label: 'approve' },
          { from: 'app', to: 'idp', label: 'code+pkce' },
          { from: 'idp', to: 'tok', label: 'signed' },
        ],
      },
    },
    {
      id: 'zt-s3',
      order: 3,
      title: 'OpenID Connect (OIDC): Identity vs. Access',
      summary: 'OAuth handles "What can I access?", while OIDC adds a signed ID Token answering "Who signed in?".',
      detailedExplanation:
        'Plain OAuth 2.0 was built strictly for API authorization, not user identity. OpenID Connect layers neatly on top by returning a cryptographically signed ID Token (JWT) containing verified claims like sub (user ID), email, and expiration.',
      narrationScript:
        'OAuth grants permission to call an API, while OpenID Connect adds a signed ID token that proves exactly who the user is.',
      subtitleSentences: [
        'OAuth grants permission to call an API with defined scopes.',
        'OpenID Connect layers a signed ID token on top to prove verified user identity.',
      ],
      keyConcepts: ['OIDC ID Token', 'OAuth Access Token', 'Verified claims'],
      terminology: [
        { term: 'OIDC', definition: 'OpenID Connect: identity layer on top of OAuth 2.0 delivering signed user identity claims.' },
      ],
      realWorldExample: 'Receiving an OIDC id_token with verified email and avatar to create a user profile immediately.',
      storyAnalogy: {
        storyTitle: 'Passport vs. Boarding Pass',
        narrative:
          'Your passport proves who you are (OIDC ID Token), while your boarding pass proves which flight gate and seat you are authorized to enter (OAuth Access Token).',
      },
      knowledgeCheck: {
        question: 'Which token proves who the authenticated user is inside an OpenID Connect login?',
        options: [
          'The signed OIDC ID Token',
          'A browser cookie containing raw passwords',
          'A CSS stylesheet',
        ],
        correctIndex: 0,
        explanation:
          'OIDC specifically introduces the signed ID Token containing user identity claims (`sub`, `email`, `iss`).',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show IdP issuing both an ID Token (Who) and Access Token (What permissions).',
      visualData: {
        metrics: [
          { label: 'LAYER', value: 'OIDC + OAuth' },
          { label: 'ID TOKEN', value: 'Who You Are' },
          { label: 'ACCESS TOKEN', value: 'API Scopes' },
          { label: 'SIGNATURE', value: 'RS256' },
        ],
        nodes: [
          { id: 'login', label: 'You', sublabel: 'OIDC Scope', role: 'input' },
          { id: 'idp', label: 'IdP Signer', sublabel: 'Verify JWKS', role: 'security' },
          { id: 'idtok', label: 'ID Token', sublabel: 'sub + email', role: 'core' },
          { id: 'acctok', label: 'Access Token', sublabel: 'read:profile', role: 'output' },
        ],
        links: [
          { from: 'login', to: 'idp', label: 'openid' },
          { from: 'idp', to: 'idtok', label: 'identity' },
          { from: 'idtok', to: 'acctok', label: 'session' },
        ],
      },
    },
    {
      id: 'zt-s4',
      order: 4,
      title: 'Mutual TLS (mTLS): Service-to-Service Trust',
      summary: 'Both server and client verify cryptographic X.509 certificates before exchanging a single byte.',
      detailedExplanation:
        'In regular HTTPS, only the server shows a certificate to your browser. Inside a Zero-Trust cloud mesh, both services verify each other’s short-lived certificates (mutual TLS), encrypting traffic and proving workload identity automatically.',
      narrationScript:
        'In standard HTTPS, only the server proves its identity. With mutual TLS, both microservices exchange and verify short-lived certificates before any data moves.',
      subtitleSentences: [
        'In standard HTTPS, only the server proves its identity.',
        'With mutual TLS, both services verify each other’s certificates before any request runs.',
      ],
      keyConcepts: ['Two-way handshake', 'Short-lived certs', 'Service mesh identity'],
      terminology: [
        { term: 'mTLS', definition: 'Mutual TLS: cryptographic handshake where both client and server authenticate each other via certificates.' },
      ],
      realWorldExample: 'Billing Service refusing connections unless Checkout Service presents a valid 24-hour SPIFFE certificate.',
      storyAnalogy: {
        storyTitle: 'Two Secret Agents Flashing Matching Badges',
        narrative:
          'When two couriers meet at night, showing one badge isn’t enough—both sides verify credentials before opening their locked briefcases.',
      },
      knowledgeCheck: {
        question: 'How does mutual TLS (mTLS) strengthen internal microservice communication?',
        options: [
          'Both caller and receiver verify cryptographic certificates and encrypt every packet',
          'It turns off TLS encryption internally for speed',
          'It shares one static password across all servers forever',
        ],
        correctIndex: 0,
        explanation:
          'mTLS prevents rogue containers or spoofed IP addresses from impersonating trusted internal services.',
      },
      visualType: '2d',
      templateId: 'computer-architecture-2d',
      animationInstructions: 'Show two-way certificate verification between Checkout Pod and Billing Pod.',
      visualData: {
        metrics: [
          { label: 'HANDSHAKE', value: 'Mutual TLS' },
          { label: 'CERT ROTATION', value: 'Every 24h' },
          { label: 'ENCRYPTION', value: 'TLS 1.3' },
          { label: 'IMPERSONATION', value: 'Blocked' },
        ],
        nodes: [
          { id: 'podA', label: 'Checkout Pod', sublabel: 'Cert A', role: 'input', x: 120, y: 230 },
          { id: 'ca', label: 'Mesh CA', sublabel: 'Rotate Keys', role: 'core', x: 380, y: 145 },
          { id: 'verify', label: 'mTLS Tunnel', sublabel: '2-Way Verify', role: 'security', x: 380, y: 310 },
          { id: 'podB', label: 'Billing Pod', sublabel: 'Cert B', role: 'output', x: 645, y: 230 },
        ],
        links: [
          { from: 'ca', to: 'podA', label: 'cert A' },
          { from: 'ca', to: 'podB', label: 'cert B' },
          { from: 'podA', to: 'verify', label: 'tls 1.3' },
          { from: 'verify', to: 'podB', label: 'verified' },
        ],
      },
    },
    {
      id: 'zt-s5',
      order: 5,
      title: 'Token Rotation, Scopes & Continuous Evaluation',
      summary: 'Short-lived tokens, refresh rotation, and real-time revocation keep sessions resilient.',
      detailedExplanation:
        'Stolen long-lived tokens are dangerous. Secure architectures keep access tokens short-lived (5–15 minutes), rotate refresh tokens on every use (detecting replay theft instantly), and check risk signals continuously.',
      narrationScript:
        'Short-lived access tokens limit blast radius, while single-use rotating refresh tokens catch stolen sessions immediately.',
      subtitleSentences: [
        'Short-lived access tokens limit the damage window if a device is compromised.',
        'Single-use rotating refresh tokens immediately spot replay theft and revoke the session.',
      ],
      keyConcepts: ['Short-lived JWTs', 'Refresh token rotation', 'Instant revocation'],
      terminology: [
        { term: 'Refresh Rotation', definition: 'Issuing a brand-new refresh token on each use and invalidating the old one to detect theft.' },
      ],
      realWorldExample: 'Automatically signing out compromised sessions the moment an unusual country IP or token reuse appears.',
      storyAnalogy: {
        storyTitle: 'Single-Use Ticket Stubs That Change Code Each Visit',
        narrative:
          'Every time you enter the theater, your old stub cancels and prints a fresh code—so if someone photocopied yesterday’s ticket, the scanner catches the duplicate instantly.',
      },
      knowledgeCheck: {
        question: 'Why are OAuth access tokens typically kept short-lived (e.g., 15 minutes)?',
        options: [
          'If leaked, a short token expires quickly and forces re-checking policy via refresh rotation',
          'So users must retype passwords every 30 seconds',
          'Because JSON strings cannot survive past midnight',
        ],
        correctIndex: 0,
        explanation:
          'Short access TTLs paired with rotating refresh tokens minimize risk while keeping legitimate users seamlessly signed in.',
      },
      visualType: '2d',
      templateId: 'math-process-2d',
      animationInstructions: 'Show token TTL and refresh rotation replay detection loop.',
      visualData: {
        formula: 'Access TTL = 15m  |  Refresh Use = 1×  |  Reuse → Revoke Tree',
        metrics: [
          { label: 'ACCESS TTL', value: '15 min' },
          { label: 'REFRESH MODE', value: 'Single-Use' },
          { label: 'REPLAY DETECT', value: 'Instant' },
          { label: 'RISK SCORE', value: 'Continuous' },
        ],
        stages: [
          { step: '01', title: 'Short Access Window', detail: 'Bearer JWT expires after 15 minutes automatically' },
          { step: '02', title: 'Rotate on Refresh', detail: 'Old refresh token burns; brand-new pair issues' },
          { step: '03', title: 'Detect Replay', detail: 'Any reuse of a burned token revokes the whole family' },
        ],
      },
    },
  ],
};
