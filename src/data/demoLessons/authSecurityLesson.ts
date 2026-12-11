import type { Lesson } from '../../types/lesson';

export const authSecurityLessonEn: Lesson = {
  id: 'demo-auth-jwt-security',
  title: 'Authentication, MFA & JWT Authorization',
  topic: 'Authentication, MFA & JWT Authorization',
  description:
    'Understand how identity systems verify who you are with MFA, mint signed JWT passes, enforce RBAC permissions, and block forged tokens.',
  category: 'cybersecurity',
  language: 'en',
  difficulty: 'beginner',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_internet_fiber_1796990525010.jpg',
  learningObjectives: [
    'Distinguish Authentication (who you are) from Authorization (what you may do).',
    'Understand why Multi-Factor Authentication (MFA) stops stolen passwords.',
    'Inspect the Header, Payload, and cryptographic Signature of a JSON Web Token (JWT).',
    'Compare 401 Unauthorized vs. 403 Forbidden and short-lived token rotation.',
  ],
  introduction:
    'Every secure bank portal, cloud dashboard, and API relies on two distinct gates: proving your identity (Authentication) and checking your permission badge before opening sensitive vaults (Authorization).',
  realWorldExamples: [
    'Signing into a banking app with password + authenticator TOTP code.',
    'An employee accessing customer view screens while blocked from admin billing deletes (403 Forbidden).',
    'API gateways rejecting expired or tampered JWT bearer tokens with 401 Unauthorized.',
  ],
  summary:
    'Password hashing + MFA verify identity once, signed JWTs carry verifiable claims across services, and RBAC enforces least privilege on every endpoint.',
  isDemo: true,
  createdAt: 1765000009000,
  updatedAt: 1765000009000,
  scenes: [
    {
      id: 'auth-s1',
      order: 1,
      title: 'Authentication vs. Authorization',
      summary: 'Proving who you are first, then checking what rooms your badge opens.',
      detailedExplanation:
        'Authentication (AuthN) validates credentials to confirm a user’s identity. Authorization (AuthZ) evaluates that identity’s roles and permissions on each requested action.',
      narrationScript:
        'Authentication asks who you are, like showing your passport at a building lobby. Authorization asks what you are allowed to touch once you are inside.',
      subtitleSentences: [
        'Authentication asks who you are, like showing your passport at a building lobby.',
        'Authorization asks what you are allowed to touch once you are inside.',
      ],
      keyConcepts: ['AuthN vs AuthZ', '401 Unauthorized', '403 Forbidden'],
      terminology: [
        { term: 'RBAC', definition: 'Role-Based Access Control mapping roles like Viewer or Admin to allowed actions.' },
      ],
      realWorldExample: 'Logging into a workplace app (AuthN) yet seeing "Admin Settings Locked" (AuthZ).',
      storyAnalogy: {
        storyTitle: 'Bank Lobby ID Check vs. Vault Keycard',
        narrative:
          'Showing your driver’s license proves you are Sam (Authentication). Even as Sam, your visitor lanyard opens the café and lounge, not the bank vault (Authorization).',
      },
      knowledgeCheck: {
        question: 'If you are logged in validly as a Viewer and try to delete company billing records, which HTTP status should the server return?',
        options: ['403 Forbidden', '401 Unauthorized', '200 OK'],
        correctIndex: 0,
        explanation:
          '401 means missing or invalid identity; 403 means we know who you are, yet your role lacks permission.',
      },
      visualType: '2d',
      templateId: 'security-encryption-2d',
      animationInstructions: 'Show credentials passing AuthN Gate, then RBAC deciding between Viewer 200 and Admin 403.',
      visualData: {
        nodes: [
          { id: 'usr', label: 'Sam Login', sublabel: 'Credentials', role: 'input', x: 115, y: 230 },
          { id: 'authn', label: 'AuthN Check', sublabel: 'Who are you?', role: 'core', x: 335, y: 230 },
          { id: 'authz', label: 'RBAC Policy', sublabel: 'Role: Viewer', role: 'security', x: 530, y: 150 },
          { id: 'res', label: '403 Denied', sublabel: 'Vault Blocked', role: 'output', x: 690, y: 255 },
        ],
      },
    },
    {
      id: 'auth-s2',
      order: 2,
      title: 'Salted Password Hashing & MFA',
      summary: 'Why servers never store plaintext passwords and add a second factor.',
      detailedExplanation:
        'Secure systems run passwords through slow, salted cryptographic hashes (Argon2 or bcrypt) so leaked databases remain useless. Multi-Factor Authentication pairs something you know (password) with something you have (authenticator code or passkey).',
      narrationScript:
        'Good servers never save your actual password—only a salted one-way hash. Adding Multi-Factor Authentication stops attackers even if a password leaks elsewhere.',
      subtitleSentences: [
        'Good servers never save your actual password—only a salted one-way hash.',
        'Adding Multi-Factor Authentication stops attackers even if a password leaks elsewhere.',
      ],
      keyConcepts: ['One-way salted hash', 'Argon2 / bcrypt', 'TOTP & WebAuthn Passkeys'],
      terminology: [
        { term: 'Salt', definition: 'Unique random bytes mixed into each password before hashing so identical passwords hash differently.' },
      ],
      realWorldExample: 'Approving a sign-in prompt with a 6-digit authenticator code or biometric passkey.',
      storyAnalogy: {
        storyTitle: 'A Double-Lock Safe Requiring Both a PIN and Your Physical Key',
        narrative:
          'Even if a thief peeks over your shoulder and learns your PIN, they still cannot open the safe without the rotating physical key in your pocket.',
      },
      knowledgeCheck: {
        question: 'Why do servers add a unique random "salt" before hashing each user’s password?',
        options: [
          'To defeat precomputed rainbow tables and prevent identical passwords from sharing the same hash',
          'To make passwords shorter to type',
          'To allow admins to decrypt passwords into plain text',
        ],
        correctIndex: 0,
        explanation:
          'Salted one-way hashes cannot be reversed and force attackers to crack every single account individually.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate Password + Random Salt hashing into Argon2 Digest plus 6-digit MFA Verification.',
      visualData: {
        nodes: [
          { id: 'pw', label: 'Password + Salt', sublabel: 'Unique Bytes', role: 'input', layer: 0 },
          { id: 'hash', label: 'Argon2 Hash', sublabel: 'One-Way Digest', role: 'security', layer: 1 },
          { id: 'mfa', label: 'MFA Challenge', sublabel: 'TOTP / Passkey', role: 'core', layer: 2 },
          { id: 'ok', label: 'Verified User', sublabel: 'Session Granted', role: 'output', layer: 3 },
        ],
      },
    },
    {
      id: 'auth-s3',
      order: 3,
      title: 'Inside a Signed JWT (Header.Payload.Signature)',
      summary: 'How cryptographic signatures stop forged bearer passes instantly.',
      detailedExplanation:
        'A JSON Web Token (JWT) has three Base64URL parts separated by dots: Header (algorithm), Payload (claims like sub, role, exp), and Signature. Anyone can decode the payload, yet nobody can alter a single bit without invalidating the server’s signature.',
      narrationScript:
        'A JWT packs header, claims payload, and cryptographic signature into one compact token. If anyone alters the role inside a token, signature verification fails immediately.',
      subtitleSentences: [
        'A JWT packs header, claims payload, and cryptographic signature into one compact token.',
        'If anyone alters the role inside a token, signature verification fails immediately.',
      ],
      keyConcepts: ['Header · Payload · Signature', 'Tamper detection', 'Stateless verification'],
      terminology: [
        { term: 'JWT Signature', definition: 'Cryptographic HMAC or RSA/ECDSA proof created with the issuer’s secret or private key.' },
      ],
      realWorldExample: 'Changing "role": "user" to "admin" in a browser produces an invalid signature rejected with 401.',
      storyAnalogy: {
        storyTitle: 'A Transparent ID Badge Sealed with an Unforgeable Wax Stamp',
        narrative:
          'Everyone at the gate can read the name printed on the badge, yet changing "Guest" to "CEO" cracks the cryptographic hologram seal instantly.',
      },
      knowledgeCheck: {
        question: 'If someone decodes a JWT payload and changes "role": "user" to "role": "admin", what happens?',
        options: [
          'The server recomputes or checks the cryptographic signature, sees the mismatch, and rejects it with 401',
          'The server grants admin access automatically',
          'The browser re-signs it with the server’s secret key',
        ],
        correctIndex: 0,
        explanation:
          'Only the auth server holds the signing key; any edit to Header or Payload breaks the signature.',
      },
      visualType: '2d',
      templateId: 'security-encryption-2d',
      animationInstructions: 'Show Header + Payload signed by Private Key into JWT, with forged token flagged 401.',
      visualData: {
        nodes: [
          { id: 'hdr', label: 'Header + Claims', sublabel: 'sub, role, exp', role: 'input', x: 120, y: 230 },
          { id: 'sig', label: 'Sign w/ Key', sublabel: 'RS256 / HMAC', role: 'security', x: 350, y: 230 },
          { id: 'valid', label: 'Valid JWT', sublabel: 'Access Granted', role: 'core', x: 635, y: 145 },
          { id: 'fake', label: 'Edited Claim', sublabel: '401 Rejected', role: 'output', x: 635, y: 315 },
        ],
      },
    },
    {
      id: 'auth-s4',
      order: 4,
      title: 'Token Expiry & Refresh Rotation',
      summary: 'Keeping access tokens short-lived so stolen sessions expire rapidly.',
      detailedExplanation:
        'Access tokens expire quickly (often 5–15 minutes) because stateless JWTs cannot easily be deleted mid-flight. A secure HttpOnly Refresh Token quietly mints fresh short-lived access tokens while allowing instant server-side revocation.',
      narrationScript:
        'Short-lived access tokens limit exposure if leaked, while rotated refresh tokens stored securely let real users stay signed in seamlessly.',
      subtitleSentences: [
        'Short-lived access tokens limit exposure if leaked.',
        'Rotated refresh tokens stored securely let real users stay signed in seamlessly.',
      ],
      keyConcepts: ['Short exp lifetime', 'HttpOnly refresh cookies', 'Token revocation'],
      terminology: [
        { term: 'Refresh Token Rotation', definition: 'Issuing a brand-new refresh token on each renewal and invalidating the previous one.' },
      ],
      realWorldExample: 'Clicking "Sign out everywhere" revokes active refresh tokens across all phones and laptops.',
      storyAnalogy: {
        storyTitle: 'Daily Wristbands Backed by a Hotel Keycard',
        narrative:
          'Your pool wristband expires every evening (short-lived access token), so even if dropped it soon stops working—and active guests simply swipe their room card to get tomorrow’s band.',
      },
      knowledgeCheck: {
        question: 'Why do security teams keep JWT access tokens short-lived (e.g., 10 minutes)?',
        options: [
          'To shrink the window of damage if an access token is intercepted before it expires',
          'Because JSON strings expire in memory after 10 minutes',
          'To force users to retype passwords every minute',
        ],
        correctIndex: 0,
        explanation:
          'Short expiry combined with revocable refresh tokens balances convenience with rapid revocation.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show 15m Access Token expiring and HttpOnly Refresh Token minting a rotated pair.',
      visualData: {
        nodes: [
          { id: 'app', label: 'Client App', sublabel: '15m Token Exp', role: 'input', x: 120, y: 230 },
          { id: 'auth', label: 'Auth Server', sublabel: 'Check Revoked', role: 'security', x: 365, y: 230 },
          { id: 'newa', label: 'New Access JWT', sublabel: 'Fresh 15m', role: 'core', x: 640, y: 150 },
          { id: 'newr', label: 'Rotated Refresh', sublabel: 'HttpOnly Cookie', role: 'storage', x: 640, y: 315 },
        ],
      },
    },
  ],
};
