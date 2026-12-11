import type { Lesson } from '../../types/lesson';

export const gravityLessonEn: Lesson = {
  id: 'demo-gravity-orbits',
  title: 'How Gravity & Orbits Work',
  topic: 'How Gravity & Orbits Work',
  description:
    'Visualize how mass curves spacetime, why satellites stay in continuous free fall, and how planets move across the Solar System.',
  category: 'physics',
  language: 'en',
  difficulty: 'beginner',
  durationMinutes: 10,
  learningObjectives: [
    'Understand gravity as both Newtonian force and Einsteinian spacetime curvature.',
    'See how forward tangential speed keeps satellites in continuous free fall.',
    'Explore Kepler’s orbital motion across the Solar System in 3D.',
    'Connect gravitational attraction to atomic and molecular binding forces.',
  ],
  introduction:
    'Orbits are not places where gravity disappears—at the altitude of the International Space Station, gravity is still nearly 90% as strong as on Earth’s surface! Astronauts float because they and their station are falling around the Earth at 28,000 km/h.',
  realWorldExamples: [
    'Launching rockets sideways at 7.8 km/s to achieve Low Earth Orbit.',
    'Planetary ellipses governed by Kepler’s laws around the Sun.',
    'Gravitational slingshot maneuvers boosting interplanetary spacecraft.',
  ],
  summary:
    'Mass bends the geometry of spacetime, guiding moons, planets, and spacecraft along smooth curved trajectories balanced by their forward momentum.',
  isDemo: true,
  createdAt: 1765000005000,
  updatedAt: 1765000005000,
  scenes: [
    {
      id: 'grav-s1',
      order: 1,
      title: 'Gravity as Curved Spacetime',
      summary: 'Interactive 3D spacetime potential well showing orbital deflection.',
      detailedExplanation:
        'According to Einstein’s General Relativity, massive stars and planets warp the fabric of space and time around them. Smaller bodies moving nearby follow the straightest possible paths—geodesics—which appear to us as curved orbits.',
      narrationScript:
        'Einstein showed that gravity is not just an invisible tether—massive objects actually curve the fabric of spacetime. Orbiting planets follow the natural slope of this curved geometry.',
      subtitleSentences: [
        'Einstein showed that gravity is not just an invisible tether—massive objects actually curve the fabric of spacetime.',
        'Orbiting planets follow the natural slope of this curved geometry.',
      ],
      keyConcepts: ['Spacetime curvature', 'Geodesic paths', 'Inverse-square potential'],
      terminology: [
        { term: 'Potential Well', definition: 'Visual model showing how gravitational attraction deepens near massive bodies.' },
      ],
      realWorldExample: 'Starlight passing near the Sun bends visibly along curved spacetime during solar eclipses.',
      visualType: '3d',
      templateId: 'gravity-simulation-3d',
      animationInstructions: 'Render 3D deformed spacetime mesh with central mass and orbiting body.',
      visualData: {
        threeDParams: {
          massRatio: 1.9,
        },
      },
    },
    {
      id: 'grav-s2',
      order: 2,
      title: 'Newton’s Cannonball & Free Fall',
      summary: 'Why tangential velocity prevents falling objects from hitting the ground.',
      detailedExplanation:
        'If you fire a cannonball faster and faster horizontally, Earth’s surface curves downward beneath it. At roughly 7.8 kilometers per second, the projectile falls at the exact same rate that the planet curves away—creating a stable orbit.',
      narrationScript:
        'An orbit is actually continuous free fall. When a spacecraft travels sideways at nearly eight kilometers per second, Earth’s round surface curves away beneath it just as fast as gravity pulls it down.',
      subtitleSentences: [
        'An orbit is actually continuous free fall.',
        'When a spacecraft travels sideways at nearly eight kilometers per second, Earth’s round surface curves away beneath it just as fast as gravity pulls it down.',
      ],
      keyConcepts: ['Tangential velocity', 'Orbital velocity (~7.8 km/s)', 'Continuous free fall'],
      terminology: [
        { term: 'Escape Velocity', definition: 'Speed (~11.2 km/s from Earth) needed to break completely free of a planet’s gravity.' },
      ],
      realWorldExample: 'Rockets pitch sideways shortly after liftoff—most fuel goes into horizontal speed, not altitude.',
      visualType: '2d',
      templateId: 'math-process-2d',
      animationInstructions: 'Display inverse-square orbital velocity equation and orbital vectors.',
      visualData: {
        formula: 'v_orbit = √(G · M / r)',
        nodes: [
          { id: 'mass', label: 'Central Mass (M)', sublabel: 'Gravity Pull', role: 'core', x: 240, y: 220 },
          { id: 'vel', label: 'Sideways Speed', sublabel: '7.8 km/s LEO', role: 'input', x: 440, y: 155 },
          { id: 'orb', label: 'Closed Orbit', sublabel: 'Balanced Fall', role: 'output', x: 610, y: 245 },
        ],
      },
    },
    {
      id: 'grav-s3',
      order: 3,
      title: 'The Solar System in Motion',
      summary: 'Interactive 3D planetary orbits showing Kepler’s third law.',
      detailedExplanation:
        'Planets closer to the Sun feel stronger gravity and must orbit much faster to avoid falling inward. Mercury races around the Sun in 88 days, while distant Saturn takes nearly 30 Earth years.',
      narrationScript:
        'Across our Solar System, inner planets move rapidly through strong solar gravity, while outer gas giants glide slowly along vast orbital rings.',
      subtitleSentences: [
        'Across our Solar System, inner planets move rapidly through strong solar gravity, while outer gas giants glide slowly along vast orbital rings.',
      ],
      keyConcepts: ['Kepler’s Third Law', 'Heliocentric orbits', 'Orbital period scaling'],
      terminology: [
        { term: 'Astronomical Unit (AU)', definition: 'Average distance between Earth and the Sun (~150 million km).' },
      ],
      realWorldExample: 'Mars takes 687 days per orbit, creating launch windows from Earth every 26 months.',
      visualType: '3d',
      templateId: 'solar-system-3d',
      animationInstructions: 'Render 3D Sun and planets orbiting at realistic relative speeds.',
      visualData: {
        threeDParams: {
          showOrbits: true,
        },
      },
    },
    {
      id: 'grav-s4',
      order: 4,
      title: 'From Planetary Orbits to Atomic Bonds',
      summary: 'Comparing macroscopic gravity with microscopic electromagnetic forces.',
      detailedExplanation:
        'While gravity dominates planets and galaxies, at the scale of atoms electromagnetic attraction binds electrons and builds 3D molecular shapes like water (H2O), showing how nature organizes structure across scales.',
      narrationScript:
        'Gravity sculpts galaxies and solar systems, while at microscopic scales electromagnetic forces bind atoms into three-dimensional molecules like water.',
      subtitleSentences: [
        'Gravity sculpts galaxies and solar systems, while at microscopic scales electromagnetic forces bind atoms into three-dimensional molecules like water.',
      ],
      keyConcepts: ['Fundamental forces across scales', '3D molecular geometry', 'Covalent bonding'],
      terminology: [
        { term: 'Covalent Bond', definition: 'Sharing electron pairs between atoms to form stable 3D molecules.' },
      ],
      realWorldExample: 'The 104.5-degree bent geometry of H2O molecules gives water its life-sustaining polarity.',
      visualType: '3d',
      templateId: 'molecular-structure-3d',
      animationInstructions: 'Render interactive 3D H2O molecular bond geometry.',
      visualData: {
        threeDParams: {
          moleculeFormula: 'H2O',
        },
      },
    },
    {
      id: 'grav-s5',
      order: 5,
      title: 'Orbital Transfers & Deep Space',
      summary: 'How spacecraft climb between orbits using Hohmann transfer ellipses.',
      detailedExplanation:
        'Spacecraft do not steer like airplanes. To climb to a higher orbit, engines fire briefly in the direction of travel to stretch the orbit into an ellipse, then fire again at the highest point to circularize.',
      narrationScript:
        'To move from a low orbit to a higher one, spacecraft fire two precise engine burns called a Hohmann transfer—stretching into an ellipse and then circularizing at the target altitude.',
      subtitleSentences: [
        'To move from a low orbit to a higher one, spacecraft fire two precise engine burns called a Hohmann transfer—stretching into an ellipse and then circularizing at the target altitude.',
      ],
      keyConcepts: ['Hohmann transfer orbit', 'Delta-v budget', 'Apogee & Perigee'],
      terminology: [
        { term: 'Delta-v', definition: 'Total change in velocity available from a spacecraft’s propellant.' },
      ],
      realWorldExample: 'Every Mars mission rides a minimum-energy Hohmann transfer ellipse lasting ~7 months.',
      visualType: '2d',
      templateId: 'process-flow-2d',
      animationInstructions: 'Animate the four orbital transfer burn stages.',
      visualData: {
        nodes: [
          { id: 'leo', label: '1. Parking Orbit', sublabel: 'Circular LEO', role: 'input' },
          { id: 'burn1', label: '2. Prograde Burn', sublabel: 'Enter Ellipse', role: 'process' },
          { id: 'coast', label: '3. Transfer Coast', sublabel: 'Climb to Apogee', role: 'core' },
          { id: 'burn2', label: '4. Circularize', sublabel: 'Target Orbit', role: 'output' },
        ],
      },
    },
  ],
};
