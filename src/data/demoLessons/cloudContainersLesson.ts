import type { Lesson } from '../../types/lesson';

export const cloudContainersLessonEn: Lesson = {
  id: 'demo-cloud-kubernetes',
  title: 'Cloud Computing, Containers & CI/CD Pipelines',
  topic: 'Cloud Computing, Containers & CI/CD Pipelines',
  description:
    'Explore how containers package code predictably, Kubernetes orchestrates self-healing pods, and CI/CD pipelines ship safe releases automatically.',
  category: 'digital',
  language: 'en',
  difficulty: 'intermediate',
  durationMinutes: 10,
  coverImage: '/src/assets/images/lesson_cpu_silicon_1796990524422.jpg',
  learningObjectives: [
    'Compare heavy Virtual Machines against lightweight OS-isolated containers.',
    'See how layered container images eliminate "works on my machine" bugs.',
    'Understand Kubernetes Pods, Services, and automated self-healing loops.',
    'Follow a CI/CD pipeline from Git commit through tests to zero-downtime rollout.',
  ],
  introduction:
    'Modern cloud apps don’t get uploaded manually over FTP. Code is built into immutable containers, tested by automated CI/CD pipelines, and scheduled across cloud clusters that restart crashed workloads automatically.',
  realWorldExamples: [
    'Shipping an identical Node or Python container from a laptop to Azure or AWS in seconds.',
    'Kubernetes automatically replacing a crashed checkout pod before users notice.',
    'Canary deployments rolling a new version to 5% of users before 100% release.',
  ],
  summary:
    'Containers guarantee reproducible environments, orchestrators maintain desired cluster state, and CI/CD automates safe delivery.',
  isDemo: true,
  createdAt: 1765000010000,
  updatedAt: 1765000010000,
  scenes: [
    {
      id: 'cld-s1',
      order: 1,
      title: 'Virtual Machines vs. Containers',
      summary: 'Sharing the host Linux kernel for millisecond startup and dense packing.',
      detailedExplanation:
        'A Virtual Machine emulates full hardware and boots its own entire OS kernel (gigabytes, minutes to boot). A Container packages only the app and its libraries as an isolated process sharing the host kernel, starting in fractions of a second.',
      narrationScript:
        'Virtual machines run a separate guest operating system for every app. Containers share the host kernel safely using namespaces, letting dozens launch in seconds.',
      subtitleSentences: [
        'Virtual machines run a separate guest operating system for every app.',
        'Containers share the host kernel safely using namespaces, letting dozens launch in seconds.',
      ],
      keyConcepts: ['Hypervisor vs Container Runtime', 'Kernel sharing', 'Immutable image layers'],
      terminology: [
        { term: 'Container Image', definition: 'Read-only layered snapshot bundling application code, runtime, and exact dependencies.' },
      ],
      realWorldExample: 'Spinning up 20 serverless container workers cleanly in under two seconds during a burst.',
      storyAnalogy: {
        storyTitle: 'Detached Houses vs. Modern Apartment Studios',
        narrative:
          'Every VM builds its own separate house, plumbing, and foundation. Containers are insulated studios inside one apartment tower sharing the building’s core heating and power.',
      },
      knowledgeCheck: {
        question: 'Why do containers start dramatically faster and use less RAM than traditional Virtual Machines?',
        options: [
          'They share the host OS kernel instead of booting a full separate guest operating system per app',
          'Containers run without any CPU',
          'Containers delete all application libraries',
        ],
        correctIndex: 0,
        explanation:
          'Sharing the host kernel eliminates duplicate OS boot overhead while keeping processes isolated.',
      },
      visualType: '2d',
      templateId: 'computer-architecture-2d',
      animationInstructions: 'Contrast Host Kernel supporting isolated App Containers side by side.',
      visualData: {
        nodes: [
          { id: 'hw', label: 'Cloud Server', sublabel: 'Linux Kernel', role: 'core', x: 130, y: 230 },
          { id: 'c1', label: 'API Container', sublabel: 'Node + Libs', role: 'process', x: 410, y: 125 },
          { id: 'c2', label: 'Worker Pod', sublabel: 'Python + ML', role: 'process', x: 410, y: 235 },
          { id: 'c3', label: 'Cache Pod', sublabel: 'Redis Alpine', role: 'storage', x: 410, y: 345 },
          { id: 'reg', label: 'Image Registry', sublabel: 'Signed Layers', role: 'output', x: 675, y: 230 },
        ],
      },
    },
    {
      id: 'cld-s2',
      order: 2,
      title: 'Kubernetes Self-Healing & Control Loops',
      summary: 'Comparing desired state ("run 3 replicas") against live cluster state.',
      detailedExplanation:
        'Kubernetes constantly watches the cluster in a reconciliation loop. If you declare "3 API replicas" and one node loses power, the scheduler automatically starts a replacement pod on a healthy machine and updates service routing.',
      narrationScript:
        'Kubernetes acts like a smart thermostat for servers: you declare how many replicas you want, and its control loop heals crashed pods automatically.',
      subtitleSentences: [
        'Kubernetes acts like a smart thermostat for servers.',
        'You declare how many replicas you want, and its control loop heals crashed pods automatically.',
      ],
      keyConcepts: ['Declarative desired state', 'Scheduler & Nodes', 'Self-healing reconciliation'],
      terminology: [
        { term: 'Pod', definition: 'Smallest deployable Kubernetes unit wrapping one or more tightly coupled containers.' },
      ],
      realWorldExample: 'A hardware outage on Cloud Node B causes zero user downtime as pods reschedule onto Node C.',
      storyAnalogy: {
        storyTitle: 'A Thermostat Maintaining Room Temperature Automatically',
        narrative:
          'You set 72°F once instead of toggling the heater by hand. Whenever a cold draft hits, the thermostat senses the drift and restores balance automatically.',
      },
      knowledgeCheck: {
        question: 'What happens in Kubernetes when a running Pod crashes while Desired Replicas = 3?',
        options: [
          'The ReplicaSet controller detects 2 != 3 and schedules a fresh replacement Pod automatically',
          'The whole website shuts down until an engineer SSHs in',
          'Desired replicas automatically drops to 0',
        ],
        correctIndex: 0,
        explanation:
          'Declarative control loops continuously reconcile actual cluster state back toward desired state.',
      },
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Show Control Plane monitoring Node 1..3 and rescheduling replacement Pod.',
      visualData: {
        nodes: [
          { id: 'cp', label: 'Control Plane', sublabel: 'Desired: 3 Pods', role: 'core', x: 135, y: 230 },
          { id: 'n1', label: 'Worker Node 1', sublabel: 'Pod A (Healthy)', role: 'process', x: 430, y: 125 },
          { id: 'n2', label: 'Worker Node 2', sublabel: 'Pod B (Healthy)', role: 'process', x: 430, y: 235 },
          { id: 'n3', label: 'Worker Node 3', sublabel: 'New Pod C!', role: 'output', x: 430, y: 345 },
        ],
      },
    },
    {
      id: 'cld-s3',
      order: 3,
      title: 'CI/CD Automated Delivery Pipelines',
      summary: 'From git push through automated tests, security scans, and rolling deploy.',
      detailedExplanation:
        'Continuous Integration (CI) automatically lints, compiles, and tests every commit plus scans containers for vulnerabilities. Continuous Delivery (CD) rolls passing builds onto production gradually—ready to roll back instantly if error rates spike.',
      narrationScript:
        'A CI/CD pipeline turns every code push into an automated quality assembly line: build, test, security scan, and progressive rollout without manual server clicks.',
      subtitleSentences: [
        'A CI/CD pipeline turns every code push into an automated quality assembly line.',
        'Code is built, tested, scanned, and rolled out progressively without manual steps.',
      ],
      keyConcepts: ['CI test gates', 'DevSecOps image scan', 'Rolling & Canary deployments'],
      terminology: [
        { term: 'Canary Release', definition: 'Routing a small slice (e.g., 5%) of live traffic to a new version before full rollout.' },
      ],
      realWorldExample: 'GitHub Actions blocking a merge because unit tests or dependency vulnerability checks failed.',
      storyAnalogy: {
        storyTitle: 'An Automated Car Safety Inspection Line Before Highway Entry',
        narrative:
          'Every vehicle passes brakes, lights, and emissions sensors automatically; only cars passing every check roll onto the highway ramp.',
      },
      knowledgeCheck: {
        question: 'Why do teams use Canary or Blue-Green deployments instead of overwriting all servers at once?',
        options: [
          'They catch bugs on a tiny traffic slice and allow instant rollback with zero downtime',
          'They require deleting the database first',
          'They disable automated tests',
        ],
        correctIndex: 0,
        explanation:
          'Gradual rollouts limit blast radius and verify live health metrics before shifting 100% of users.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate commit moving through Build Image, Automated Tests, Security Scan, and Canary Deploy.',
      visualData: {
        nodes: [
          { id: 'git', label: 'Git Push', sublabel: 'PR Merged', role: 'input', layer: 0 },
          { id: 'test', label: 'CI Build & Test', sublabel: 'All Green', role: 'process', layer: 1 },
          { id: 'scan', label: 'Security Scan', sublabel: '0 High CVEs', role: 'security', layer: 2 },
          { id: 'cd', label: 'Canary Rollout', sublabel: 'Zero Downtime', role: 'output', layer: 3 },
        ],
      },
    },
    {
      id: 'cld-s4',
      order: 4,
      title: 'Infrastructure as Code (IaC) & Observability',
      summary: 'Version-controlling cloud networks alongside logs, metrics, and alerts.',
      detailedExplanation:
        'Instead of clicking through cloud portals by hand, Infrastructure as Code tools (Terraform, Bicep) define networks, databases, and clusters in reproducible text files—paired with metrics and alerts so teams spot anomalies before users complain.',
      narrationScript:
        'Infrastructure as Code stores entire cloud environments in versioned blueprints, while centralized logs and metrics expose bottlenecks in real time.',
      subtitleSentences: [
        'Infrastructure as Code stores entire cloud environments in versioned blueprints.',
        'Centralized logs and metrics expose bottlenecks in real time.',
      ],
      keyConcepts: ['Terraform / IaC blueprints', 'Drift prevention', 'Logs, Metrics & Traces'],
      terminology: [
        { term: 'Infrastructure as Code', definition: 'Managing servers, networks, and databases via declarative configuration files rather than manual clicks.' },
      ],
      realWorldExample: 'Spinning up an identical staging environment for testing in 5 minutes from a single Terraform plan.',
      storyAnalogy: {
        storyTitle: 'Architectural CAD Blueprints Instead of Sketching by Memory',
        narrative:
          'If a builder needs a second identical bridge in another city, working from a versioned CAD blueprint guarantees every beam matches.',
      },
      knowledgeCheck: {
        question: 'What is a key benefit of defining cloud servers with Infrastructure as Code (IaC)?',
        options: [
          'Environments can be reviewed in Git, recreated identically, and kept free of manual drift',
          'Servers run without electricity',
          'Databases no longer need backups',
        ],
        correctIndex: 0,
        explanation:
          'Declarative IaC makes infrastructure repeatable, auditable, and consistent across dev, staging, and production.',
      },
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Show Terraform Plan applying cloud network, DB, and observability dashboard.',
      visualData: {
        nodes: [
          { id: 'iac', label: 'IaC Blueprint', sublabel: 'main.tf', role: 'input', layer: 0 },
          { id: 'plan', label: 'Plan & Diff', sublabel: 'Review Changes', role: 'core', layer: 1 },
          { id: 'cloud', label: 'Cloud Infra', sublabel: 'VPC + Cluster', role: 'process', layer: 2 },
          { id: 'obs', label: 'Observability', sublabel: 'Metrics & Alerts', role: 'output', layer: 3 },
        ],
      },
    },
  ],
};
