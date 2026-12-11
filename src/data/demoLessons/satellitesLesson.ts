import type { Lesson } from '../../types/lesson';

export const satellitesLessonEn: Lesson = {
  id: 'demo-satellites-communicate',
  title: 'How Satellites Communicate',
  topic: 'How Satellites Communicate',
  description:
    'Learn how orbital antennas, RF frequency bands, transponders, and LEO vs. GEO constellations beam data across the planet.',
  category: 'space',
  language: 'en',
  difficulty: 'intermediate',
  durationMinutes: 10,
  learningObjectives: [
    'Compare Low Earth Orbit (LEO) and Geostationary Orbit (GEO).',
    'Understand Uplink and Downlink frequency separation.',
    'Explain how satellite transponders amplify and shift radio signals.',
    'Identify atmospheric attenuation and dish alignment challenges.',
  ],
  introduction:
    'Communication satellites act as high-altitude microwave relays in space. By receiving weak signals from Earth, shifting their frequency, and beaming them back down across wide footprints, satellites link ships, aircraft, and remote villages.',
  realWorldExamples: [
    'High-speed LEO broadband internet in rural regions and airplanes.',
    'Geostationary weather satellites capturing continuous storm imagery.',
    'Emergency SOS satellite messaging on modern smartphones.',
  ],
  summary:
    'Satellite communication balances orbital altitude, latency, antenna gain, and frequency bands to deliver reliable wireless links anywhere under the sky.',
  isDemo: true,
  createdAt: 1765000003000,
  updatedAt: 1765000003000,
  scenes: [
    {
      id: 'sat-s1',
      order: 1,
      title: 'Uplink & Downlink Fundamentals',
      summary: 'Two-way microwave relay between ground stations and orbit.',
      detailedExplanation:
        'A ground station beams a high-power uplink signal toward a satellite dish. The satellite’s transponder amplifies the signal, shifts it to a lower downlink frequency so incoming and outgoing waves do not interfere, and broadcasts it back to Earth.',
      narrationScript:
        'A communication satellite acts as a relay mirror in space. A ground dish sends an uplink beam upward, and the satellite shifts the frequency and amplifies it into a downlink beam back toward Earth.',
      subtitleSentences: [
        'A communication satellite acts as a relay mirror in space.',
        'A ground dish sends an uplink beam upward, and the satellite shifts the frequency and amplifies it into a downlink beam back toward Earth.',
      ],
      keyConcepts: ['Uplink vs Downlink', 'Frequency separation', 'Footprint coverage'],
      terminology: [
        { term: 'Transponder', definition: 'Satellite subsystem that receives, frequency-shifts, and amplifies radio channels.' },
      ],
      realWorldExample: 'TV broadcast satellites receive on 14 GHz (Ku-band) and transmit back down around 12 GHz.',
      visualType: '2d',
      templateId: 'satellite-signal-2d',
      animationInstructions: 'Show uplink and downlink radio beams between ground stations and orbital relay.',
      visualData: {
        nodes: [
          { id: 'sat1', label: 'Relay Satellite', sublabel: 'Transponder', role: 'satellite', x: 400, y: 90 },
          { id: 'gs1', label: 'Uplink Gateway', sublabel: '14 GHz Beam', role: 'receiver', x: 200, y: 345 },
          { id: 'gs2', label: 'User Terminal', sublabel: '12 GHz Downlink', role: 'receiver', x: 600, y: 345 },
        ],
      },
    },
    {
      id: 'sat-s2',
      order: 2,
      title: 'LEO vs. GEO Orbital Geometry',
      summary: 'Interactive 3D orbits comparing low-latency constellations and high relays.',
      detailedExplanation:
        'Geostationary satellites orbit at 35,786 km, matching Earth’s rotation so they appear motionless in the sky—great for TV, but adding ~500 ms round-trip delay. Low Earth Orbit constellations fly at ~550 km for ~30 ms latency, requiring dozens of moving satellites.',
      narrationScript:
        'Orbital altitude changes everything. Geostationary satellites hover thirty-six thousand kilometers up with higher delay, while Low Earth Orbit constellations fly just five hundred kilometers high for fast broadband.',
      subtitleSentences: [
        'Orbital altitude changes everything.',
        'Geostationary satellites hover thirty-six thousand kilometers up with higher delay, while Low Earth Orbit constellations fly just five hundred kilometers high for fast broadband.',
      ],
      keyConcepts: ['LEO ~550 km (~25 ms)', 'GEO 35,786 km (~540 ms)', 'Handover between moving satellites'],
      terminology: [
        { term: 'Geostationary Orbit', definition: 'Equatorial orbit at 35,786 km whose 24-hour period matches Earth’s spin.' },
      ],
      realWorldExample: 'Phased-array roof antennas electronically track fast-moving LEO satellites without motorized gears.',
      visualType: '3d',
      templateId: 'earth-orbit-3d',
      animationInstructions: 'Render 3D multi-plane satellite constellation orbiting Earth.',
      visualData: {
        threeDParams: {
          orbitCount: 5,
          showOrbits: true,
        },
      },
    },
    {
      id: 'sat-s3',
      order: 3,
      title: 'Radio Modulation & Carrier Waves',
      summary: 'Encoding digital bits onto high-frequency electromagnetic waves.',
      detailedExplanation:
        'Digital 1s and 0s cannot fly directly through vacuum as square pulses. Modulators encode bits by shifting the phase and amplitude of a sinusoidal radio carrier (like QPSK or 16-QAM), packing more megabits into narrow spectrum.',
      narrationScript:
        'To send digital data across space, transmitters encode bits onto smooth radio carrier waves by shifting wave phase and amplitude—a process called modulation.',
      subtitleSentences: [
        'To send digital data across space, transmitters encode bits onto smooth radio carrier waves by shifting wave phase and amplitude—a process called modulation.',
      ],
      keyConcepts: ['QPSK & QAM modulation', 'Bandwidth vs Signal-to-Noise', 'Forward Error Correction'],
      terminology: [
        { term: 'Modulation', definition: 'Varying a carrier wave’s amplitude, frequency, or phase to carry digital bits.' },
      ],
      realWorldExample: 'Error-correcting codes let receivers recover clean data even when signals arrive billions of times weaker than a flashlight.',
      visualType: '2d',
      templateId: 'math-process-2d',
      animationInstructions: 'Animate modulated carrier wave carrying digital symbols.',
      visualData: {
        formula: 's(t) = A(t) · cos(2πf_c t + φ(t))',
        nodes: [
          { id: 'bits', label: 'Digital Bits', sublabel: '10110010', role: 'input', x: 165, y: 245 },
          { id: 'mod', label: 'QPSK Modulator', sublabel: 'Phase Shift', role: 'process', x: 400, y: 170 },
          { id: 'rf', label: 'Carrier Wave', sublabel: 'Ku / Ka Band', role: 'output', x: 635, y: 245 },
        ],
      },
    },
    {
      id: 'sat-s4',
      order: 4,
      title: 'Inside the Satellite Transponder',
      summary: 'Low-noise amplification, frequency conversion, and power output.',
      detailedExplanation:
        'Because signals arriving from Earth are extraordinarily faint, the transponder first boosts them using a Low-Noise Amplifier (LNA), shifts frequencies via a mixer, filters out noise, and amplifies the beam with a Traveling Wave Tube Amplifier.',
      narrationScript:
        'Inside the satellite, a low-noise amplifier catches the faint uplink signal, shifts its frequency to prevent feedback, and boosts it for the long journey back to Earth.',
      subtitleSentences: [
        'Inside the satellite, a low-noise amplifier catches the faint uplink signal, shifts its frequency to prevent feedback, and boosts it for the long journey back to Earth.',
      ],
      keyConcepts: ['Low-Noise Amplifier (LNA)', 'Frequency Mixer', 'High-Power Amplifier'],
      terminology: [
        { term: 'Signal-to-Noise Ratio', definition: 'Ratio of desired radio signal power to background thermal noise.' },
      ],
      realWorldExample: 'Solar panels power the transponder amplifiers while batteries take over during Earth eclipses.',
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate signal progressing through LNA, mixer, bandpass filter, and power amplifier.',
      visualData: {
        nodes: [
          { id: 'rx', label: '1. Receive Dish', sublabel: '14 GHz Input', role: 'input' },
          { id: 'lna', label: '2. Low-Noise Amp', sublabel: 'Boost Weak Signal', role: 'process' },
          { id: 'mix', label: '3. Freq Mixer', sublabel: 'Shift to 12 GHz', role: 'core' },
          { id: 'tx', label: '4. Power Amp', sublabel: 'Downlink Beam', role: 'output' },
        ],
      },
    },
    {
      id: 'sat-s5',
      order: 5,
      title: 'Laser Inter-Satellite Links',
      summary: 'Optical space mesh routing packets between satellites.',
      detailedExplanation:
        'Modern constellations connect neighboring satellites using infrared laser beams in vacuum. Because light travels faster in vacuum than in glass fiber, space laser meshes can route transoceanic data with lower latency than subsea cables.',
      narrationScript:
        'Newer satellite fleets use infrared lasers to talk directly to each other in space. Because light travels faster in vacuum than in glass fiber, space laser links can relay data across oceans even faster.',
      subtitleSentences: [
        'Newer satellite fleets use infrared lasers to talk directly to each other in space.',
        'Because light travels faster in vacuum than in glass fiber, space laser links can relay data across oceans even faster.',
      ],
      keyConcepts: ['Optical inter-satellite links', 'Vacuum speed of light', 'Mesh routing in orbit'],
      terminology: [
        { term: 'Free-Space Optics', definition: 'Transmitting high-bandwidth laser data without physical cables.' },
      ],
      realWorldExample: 'Ships in the middle of the Atlantic stay connected by hopping packets across laser-linked satellites to a shore gateway.',
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Animate optical mesh packets hopping between satellites to ground gateway.',
      visualData: {
        nodes: [
          { id: 'ship', label: 'Ocean Vessel', sublabel: 'Terminal', role: 'input', x: 115, y: 245 },
          { id: 's1', label: 'Sat Mesh A', sublabel: 'Laser Link', role: 'core', x: 325, y: 150 },
          { id: 's2', label: 'Sat Mesh B', sublabel: 'Laser Link', role: 'core', x: 525, y: 150 },
          { id: 'shore', label: 'Fiber Gateway', sublabel: 'Internet Core', role: 'output', x: 690, y: 245 },
        ],
      },
    },
    {
      id: 'sat-s6',
      order: 6,
      title: 'Rain Fade & Link Security',
      summary: 'Overcoming weather attenuation and encrypting space links.',
      detailedExplanation:
        'High-frequency Ka-band signals offer huge bandwidth but suffer "rain fade" as raindrops absorb microwaves. Systems adapt modulation dynamically during storms and apply strong AES encryption so satellite broadcasts stay private.',
      narrationScript:
        'Heavy rain can weaken high-frequency satellite beams—an effect known as rain fade. Adaptive coding adjusts data rates automatically during storms while encryption protects every packet.',
      subtitleSentences: [
        'Heavy rain can weaken high-frequency satellite beams—an effect known as rain fade.',
        'Adaptive coding adjusts data rates automatically during storms while encryption protects every packet.',
      ],
      keyConcepts: ['Rain fade attenuation', 'Adaptive Coding & Modulation', 'Link-layer encryption'],
      terminology: [
        { term: 'Rain Fade', definition: 'Absorption and scattering of microwave radio signals by heavy rain or snow.' },
      ],
      realWorldExample: 'Satellite receivers switch from 16-QAM down to robust QPSK during thunderstorms to keep the connection alive.',
      visualType: '2d',
      templateId: 'security-encryption-2d',
      animationInstructions: 'Show encrypted packet validation and adaptive link protection.',
      visualData: {
        nodes: [
          { id: 'data', label: 'Telemetry Data', sublabel: 'Plain Payload', role: 'input', x: 130, y: 225 },
          { id: 'enc', label: 'AES-256 Frame', sublabel: 'Link Security', role: 'security', x: 400, y: 150 },
          { id: 'acm', label: 'Adaptive Coding', sublabel: 'Rain Fade Guard', role: 'core', x: 400, y: 300 },
          { id: 'clean', label: 'Verified Output', sublabel: 'Error-Free', role: 'output', x: 670, y: 225 },
        ],
      },
    },
  ],
};
