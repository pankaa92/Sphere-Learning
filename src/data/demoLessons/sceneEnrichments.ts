import type { KnowledgeCheck, Lesson, LessonLanguage, StoryAnalogy } from '../../types/lesson';

interface SceneEnrichment {
  storyAnalogy: StoryAnalogy;
  knowledgeCheck: KnowledgeCheck;
}

const EN_SCENE_ENRICHMENTS: Record<string, SceneEnrichment> = {
  // GPS Lesson
  'gps-s1': {
    storyAnalogy: {
      storyTitle: 'Lighthouses in the Fog',
      narrative:
        'Imagine sailing on a pitch-black ocean. Instead of staring at stars, you listen for synchronized foghorns from lighthouses high above the clouds—your GPS receiver simply listens and times when each signal arrives.',
    },
    knowledgeCheck: {
      question: 'Does your phone send radio signals up to GPS satellites to find your location?',
      options: [
        'No — your phone only listens passively to broadcast satellite signals',
        'Yes — it pings each satellite like a radar dish',
        'Only when cellular data is turned on',
      ],
      correctIndex: 0,
      explanation:
        'GPS receivers are strictly passive listeners. Satellites continuously broadcast their time and position downward to unlimited users.',
    },
  },
  'gps-s2': {
    storyAnalogy: {
      storyTitle: '24 Postal Drones Always in Sight',
      narrative:
        'Think of 24 synchronized skywatchers circling the globe in six crisscrossing lanes, spaced so carefully that no matter which street corner you stand on, at least four are always overhead.',
    },
    knowledgeCheck: {
      question: 'How many GPS satellites must be visible simultaneously for a 3D position + time fix?',
      options: ['At least 2 satellites', 'At least 4 satellites', 'All 24 satellites'],
      correctIndex: 1,
      explanation:
        'Three satellites narrow down X, Y, and Z in space, and the fourth resolves the clock offset in your phone’s inexpensive quartz clock.',
    },
  },
  'gps-s3': {
    storyAnalogy: {
      storyTitle: 'Counting Seconds Between Lightning and Thunder',
      narrative:
        'Just as counting seconds after a lightning flash tells you how far away a storm is, measuring nanosecond delays in radio timestamps tells your phone how far away each satellite is.',
    },
    knowledgeCheck: {
      question: 'Why do GPS satellites carry atomic clocks instead of ordinary wrist-watch quartz clocks?',
      options: [
        'A 1-microsecond error shifts position by ~300 meters at light speed',
        'Quartz clocks stop working in zero gravity',
        'Atomic clocks boost radio transmit power',
      ],
      correctIndex: 0,
      explanation:
        'Radio waves travel ~300,000 km/s (~30 cm per nanosecond), so tiny timing drift translates immediately into huge distance errors.',
    },
  },
  'gps-s4': {
    storyAnalogy: {
      storyTitle: 'Drawing Intersecting Circles on a Map',
      narrative:
        'If a friend says they are 5 km from City Hall, 4 km from the Train Station, and 3 km from the River Bridge, only one exact café sits where all three distance circles meet.',
    },
    knowledgeCheck: {
      question: 'What geometric principle does GPS use to calculate coordinates from distances?',
      options: ['Triangulation by angles', 'Trilateration by intersecting spheres', 'Magnetic compass bearings'],
      correctIndex: 1,
      explanation:
        'GPS measures range (distance) from multiple satellites and finds the intersection point of spheres—known as trilateration.',
    },
  },
  'gps-s5': {
    storyAnalogy: {
      storyTitle: 'Asking a Local Guide Before Checking the Sky',
      narrative:
        'Reading a full satellite schedule from space takes half a minute. Assisted GPS lets nearby cell towers hand your phone the cheat sheet instantly so your blue dot locks in seconds.',
    },
    knowledgeCheck: {
      question: 'How does Assisted GPS (A-GPS) speed up your first map lock?',
      options: [
        'It downloads satellite orbit data (ephemeris) quickly over cellular/Wi-Fi',
        'It replaces satellites entirely with Bluetooth beacons',
        'It accelerates your phone’s clock speed',
      ],
      correctIndex: 0,
      explanation:
        'A-GPS fetches orbital almanac and coarse location over fast mobile data instead of waiting for slow 50 bps satellite broadcasts.',
    },
  },
  'gps-s6': {
    storyAnalogy: {
      storyTitle: 'An Invisible Global Metronome',
      narrative:
        'Beyond maps, GPS acts like a shared orchestral conductor: stock exchanges, power grids, and cargo ships all keep beat to the same atomic nanosecond pulse.',
    },
    knowledgeCheck: {
      question: 'Which critical infrastructure relies on GPS atomic timing even without moving?',
      options: [
        'Telecom 5G towers and electrical power grids',
        'Mechanical wall clocks',
        'Local USB flash drives',
      ],
      correctIndex: 0,
      explanation:
        'Cellular handoffs, power grid phase monitoring, and financial timestamping rely heavily on GPS UTC synchronization.',
    },
  },

  // ChatGPT Lesson
  'gpt-s1': {
    storyAnalogy: {
      storyTitle: 'Turning Sentences into Numbered LEGO Bricks',
      narrative:
        'Before a baker follows a recipe, ingredients are weighed into grams. Before an LLM reads your prompt, text is snapped into numbered sub-word pieces—tokens—so math can operate on language.',
    },
    knowledgeCheck: {
      question: 'What is a token in a large language model?',
      options: [
        'Always one complete sentence',
        'A common word, word piece, or punctuation chunk mapped to an ID number',
        'An encrypted password for the API',
      ],
      correctIndex: 1,
      explanation:
        'Tokenizers break text into frequent chunks (roughly ~3/4 of an English word per token on average) and assign each chunk an integer ID.',
    },
  },
  'gpt-s2': {
    storyAnalogy: {
      storyTitle: 'Placing Every Word on a Giant Meaning Map',
      narrative:
        'Imagine a library where books about coffee, espresso, and cafés sit right next to each other on the shelf, while submarines sit miles away. Embeddings turn words into coordinates on that map.',
    },
    knowledgeCheck: {
      question: 'What do vector embeddings capture for each token?',
      options: [
        'Alphabetical sorting order',
        'Semantic meaning and relationships in multi-dimensional space',
        'Font size and color styling',
      ],
      correctIndex: 1,
      explanation:
        'Embeddings place words with related concepts close together in vector space, enabling models to reason about context and analogy.',
    },
  },
  'gpt-s3': {
    storyAnalogy: {
      storyTitle: 'Spotlight Beams Across a Detective Board',
      narrative:
        'When you read "The trophy didn’t fit in the suitcase because it was too big," your eyes jump back to "trophy" to decode "it." Self-attention does that cross-referencing across every word simultaneously.',
    },
    knowledgeCheck: {
      question: 'What does self-attention allow a Transformer to do?',
      options: [
        'Weigh how strongly each token relates to other tokens in the context window',
        'Delete old tokens to save RAM',
        'Search the live web automatically on every word',
      ],
      correctIndex: 0,
      explanation:
        'Attention computes Query-Key compatibility scores so pronouns, modifiers, and distant clauses stay linked across the prompt.',
    },
  },
  'gpt-s4': {
    storyAnalogy: {
      storyTitle: 'Choosing the Most Fitting Next Word in a Story',
      narrative:
        'Given "She opened the umbrella because it started to...", your mind immediately predicts "rain" with high odds and "piano" near zero. ChatGPT scores the entire vocabulary one token at a time.',
    },
    knowledgeCheck: {
      question: 'How does an autoregressive LLM generate a full paragraph?',
      options: [
        'It retrieves a pre-written paragraph verbatim from a database',
        'It predicts one next token at a time and appends it back into the context',
        'It translates every sentence from binary templates',
      ],
      correctIndex: 1,
      explanation:
        'Each newly sampled token becomes part of the input sequence for predicting the very next token until a stop token appears.',
    },
  },
  'gpt-s5': {
    storyAnalogy: {
      storyTitle: 'Book-Smart Apprentice vs. Trained Tutor',
      narrative:
        'Pre-training reads an entire library so the model knows facts and grammar. RLHF acts like a mentor teaching the apprentice to answer clearly, stay helpful, and avoid unsafe shortcuts.',
    },
    knowledgeCheck: {
      question: 'What is the main goal of RLHF (Reinforcement Learning from Human Feedback)?',
      options: [
        'Make the model’s file size smaller',
        'Align responses to be helpful, honest, and aligned with human preferences',
        'Replace the tokenizer with images',
      ],
      correctIndex: 1,
      explanation:
        'Human preference rankings train a reward model that guides the LLM to produce conversational, accurate, and safe outputs.',
    },
  },
  'gpt-s6': {
    storyAnalogy: {
      storyTitle: 'A Kitchen Prepping Reusable Ingredients (KV Cache)',
      narrative:
        'Instead of re-chopping onions from scratch for every dish, chefs keep prep bowls ready. Inference servers cache Key/Value attention math from earlier tokens so replies stream smoothly.',
    },
    knowledgeCheck: {
      question: 'Why do GPU servers use a KV (Key-Value) cache during inference?',
      options: [
        'To avoid recomputing attention keys and values for earlier tokens on every new word',
        'To store user passwords',
        'To turn off GPU parallel processing',
      ],
      correctIndex: 0,
      explanation:
        'Caching prior attention states speeds up token-by-token generation dramatically, cutting latency per generated word.',
    },
  },

  // Internet Lesson
  'net-s1': {
    storyAnalogy: {
      storyTitle: 'Looking Up a Street Address in a Phonebook',
      narrative:
        'You tell a taxi "Take me to City Bakery," not "Lat 40.71, Lon -74.00." DNS is the internet’s instant directory translating friendly names like learnsphere.ai into numeric IP addresses.',
    },
    knowledgeCheck: {
      question: 'What problem does DNS solve for web browsers?',
      options: [
        'It encrypts passwords inside cookies',
        'It resolves human-readable domain names into numeric IP addresses',
        'It compresses images into smaller files',
      ],
      correctIndex: 1,
      explanation:
        'Routers forward packets using IP addresses, so DNS acts as the lookup service converting names to IPs.',
    },
  },
  'net-s2': {
    storyAnalogy: {
      storyTitle: 'Sending a Book as Numbered Postcards',
      narrative:
        'Instead of shipping a giant fragile crate on one truck, the post office sends 100 numbered postcards on different highways. Even if one road closes, the rest arrive and get sorted back in order.',
    },
    knowledgeCheck: {
      question: 'Why does the Internet split files into small packets instead of holding one dedicated wire?',
      options: [
        'Multiple users can share links efficiently and route around broken connections',
        'Fiber cables can only carry 1,500 bytes per day',
        'Packets make files completely invisible without encryption',
      ],
      correctIndex: 0,
      explanation:
        'Packet switching maximizes shared link utilization and lets routers dynamically detour around congestion or cuts.',
    },
  },
  'net-s3': {
    storyAnalogy: {
      storyTitle: 'The Three-Step Polite Phone Greeting',
      narrative:
        '"Hello, can you hear me?" (SYN) -> "Yes, I hear you, can you hear me?" (SYN-ACK) -> "Great, let’s talk!" (ACK). TCP shakes hands first so no message is dropped unnoticed.',
    },
    knowledgeCheck: {
      question: 'What happens if a TCP packet gets dropped on a busy router?',
      options: [
        'The webpage permanently loses that piece of text',
        'TCP detects the missing sequence number and retransmits the packet',
        'DNS reboots your Wi-Fi router',
      ],
      correctIndex: 1,
      explanation:
        'TCP tracks sequence numbers and acknowledgments, automatically resending any missing segments.',
    },
  },
  'net-s4': {
    storyAnalogy: {
      storyTitle: 'Sealing Every Postcard Inside a Locked Briefcase',
      narrative:
        'Without TLS, anyone along the highway can read your postcards. HTTPS uses a quick TLS handshake to agree on a shared lockbox key so coffee-shop eavesdroppers only see scrambled noise.',
    },
    knowledgeCheck: {
      question: 'What does TLS add to HTTP traffic (creating HTTPS)?',
      options: [
        'Confidentiality (encryption), server identity verification, and tamper detection',
        'Faster Wi-Fi radio frequency',
        'Automatic image resizing',
      ],
      correctIndex: 0,
      explanation:
        'TLS authenticates the server via certificates and encrypts the channel so intermediaries cannot read or alter data.',
    },
  },
  'net-s5': {
    storyAnalogy: {
      storyTitle: 'Glass Light Tunnels Across the Ocean Floor',
      narrative:
        'Ninety-eight percent of intercontinental traffic doesn’t bounce off satellites—it flashes as laser pulses through garden-hose-thick fiber cables resting miles deep on the seabed.',
    },
    knowledgeCheck: {
      question: 'How does most intercontinental internet data travel between continents?',
      options: [
        'Undersea fiber-optic cables carrying pulses of light',
        'Geostationary radio satellites',
        'Underground copper telegraph lines',
      ],
      correctIndex: 0,
      explanation:
        'Subsea fiber-optic cables offer orders of magnitude higher bandwidth and lower latency than satellite links.',
    },
  },
  'net-s6': {
    storyAnalogy: {
      storyTitle: 'Neighborhood Warehouses Closer to Your Door',
      narrative:
        'Instead of shipping every cup of coffee from a single headquarters overseas, a CDN keeps fresh copies stocked in local neighborhood hubs so your request answers in 15 milliseconds.',
    },
    knowledgeCheck: {
      question: 'Why do streaming platforms and websites use a Content Delivery Network (CDN)?',
      options: [
        'To cache content physically close to users, reducing latency and origin load',
        'To increase server travel distance for security',
        'To disable browser caching',
      ],
      correctIndex: 0,
      explanation:
        'Edge servers around the world serve cached static and media assets locally from the nearest Point of Presence.',
    },
  },

  // Satellites Lesson
  'sat-s1': {
    storyAnalogy: {
      storyTitle: 'Passing Notes Across a Stadium Roof',
      narrative:
        'A ground dish beams an uplink signal 36,000 km into space like throwing a ball up to a roof mirror, which bounces the downlink beam across an entire continent below.',
    },
    knowledgeCheck: {
      question: 'Why do uplink and downlink signals use two different radio frequencies?',
      options: [
        'So the satellite’s loud outgoing transmission does not drown out weak incoming signals',
        'Because uplink waves move slower than downlink waves',
        'Only downlink uses electromagnetic waves',
      ],
      correctIndex: 0,
      explanation:
        'Separating uplink and downlink bands prevents self-interference on the satellite’s own antennas.',
    },
  },
  'sat-s2': {
    storyAnalogy: {
      storyTitle: 'A Low-Flying Drone vs. a High Stationary Watchtower',
      narrative:
        'LEO satellites zip low like fast relay runners (~25 ms lag), while a GEO satellite sits way out at 35,786 km matching Earth’s spin so dishes never even need to turn.',
    },
    knowledgeCheck: {
      question: 'Which orbit delivers much lower round-trip internet latency (~25–40 ms)?',
      options: [
        'Low Earth Orbit (LEO, ~550 km)',
        'Geostationary Orbit (GEO, 35,786 km)',
        'Lunar Orbit (384,000 km)',
      ],
      correctIndex: 0,
      explanation:
        'LEO satellites sit ~65x closer to Earth than GEO satellites, drastically reducing signal travel time.',
    },
  },
  'sat-s3': {
    storyAnalogy: {
      storyTitle: 'Sending Messages by Changing Flashlight Brightness & Color',
      narrative:
        'A pure radio wave is just a steady hum. By subtly shifting its phase and amplitude (QAM/PSK), a satellite packs millions of digital 1s and 0s into every second of wave motion.',
    },
    knowledgeCheck: {
      question: 'What does modulation do to a radio carrier wave?',
      options: [
        'Encodes digital bits by varying wave amplitude, frequency, or phase',
        'Turns radio waves into sound inside space',
        'Slows the wave below light speed',
      ],
      correctIndex: 0,
      explanation:
        'Modulation maps patterns of 1s and 0s onto measurable changes in a high-frequency electromagnetic carrier.',
    },
  },
  'sat-s4': {
    storyAnalogy: {
      storyTitle: 'A Mountain Radio Repeater Station',
      narrative:
        'A whisper arrives from Earth after crossing thousands of miles of space. The transponder cleans up static, shifts the channel, boosts power with an amplifier, and beams it home.',
    },
    knowledgeCheck: {
      question: 'What is the primary job of a satellite’s LNA (Low-Noise Amplifier) & transponder?',
      options: [
        'Capture ultra-weak signals, shift frequency, and amplify them for downlink',
        'Generate solar power from moonlight',
        'Steer the satellite’s thrusters',
      ],
      correctIndex: 0,
      explanation:
        'Transponders receive faint uplink signals, translate their frequency band, and amplify them cleanly toward Earth.',
    },
  },
  'sat-s5': {
    storyAnalogy: {
      storyTitle: 'Passing Flashlights Between Rooftops Above the Clouds',
      narrative:
        'Instead of bouncing back down to ground stations over the ocean, LEO satellites flash laser beams directly from neighbor to neighbor through empty vacuum at full light speed.',
    },
    knowledgeCheck: {
      question: 'Why are optical laser links between satellites in space faster than undersea glass fibers over long distances?',
      options: [
        'Light travels faster in vacuum (~300,000 km/s) than inside glass fiber (~200,000 km/s)',
        'Lasers ignore gravity completely',
        'Space lasers never require aiming',
      ],
      correctIndex: 0,
      explanation:
        'Glass has a refractive index ~1.5, slowing light by roughly 30% compared to optical links in vacuum.',
    },
  },
  'sat-s6': {
    storyAnalogy: {
      storyTitle: 'Headlights Shining Through a Heavy Rainstorm',
      narrative:
        'High-frequency Ka-band waves carry huge data rates, yet raindrops scatter them like thick fog—so satellites switch temporarily to tougher modulation until the storm passes.',
    },
    knowledgeCheck: {
      question: 'What happens during "rain fade" in high-frequency satellite links?',
      options: [
        'Raindrops absorb and scatter high-frequency radio energy, reducing signal strength',
        'The satellite drops into a lower orbit',
        'Encryption keys expire prematurely',
      ],
      correctIndex: 0,
      explanation:
        'Water droplets match the wavelength of Ku/Ka-band signals closely enough to attenuate the beam.',
    },
  },

  // CPU Lesson
  'cpu-s1': {
    storyAnalogy: {
      storyTitle: 'Billions of Tiny Light Switches Working Together',
      narrative:
        'A single light switch only says ON or OFF. Wire two switches in series for AND, or flip one for NOT—scale that to billions of microscopic silicon switches and you get a thinking processor.',
    },
    knowledgeCheck: {
      question: 'What is a MOSFET transistor inside a CPU fundamentally acting as?',
      options: [
        'An ultra-fast microscopic electrical switch controlled by voltage',
        'A tiny spinning hard drive',
        'A miniature cooling fan',
      ],
      correctIndex: 0,
      explanation:
        'Modern CPUs pack billions of nanometer-scale MOSFET switches wired into logic gates (AND, OR, NOT, NAND).',
    },
  },
  'cpu-s2': {
    storyAnalogy: {
      storyTitle: 'The Workshop: Workbench, Toolboxes, and Manager',
      narrative:
        'Inside a CPU core, registers are the tiny pockets right on your workbench, the ALU is the power saw doing the math, and the Control Unit is the shop foreman handing out each step.',
    },
    knowledgeCheck: {
      question: 'Which CPU unit performs arithmetic and bitwise comparisons?',
      options: ['ALU (Arithmetic Logic Unit)', 'Power Supply Unit', 'PCIe Network Card'],
      correctIndex: 0,
      explanation:
        'The ALU executes integer math (add, subtract) and logic operations (AND, XOR, compare) on values from registers.',
    },
  },
  'cpu-s3': {
    storyAnalogy: {
      storyTitle: 'A Chef Reading One Recipe Line at a Time',
      narrative:
        'Every heartbeat of the clock: Fetch the next instruction card, Decode what "ADD R1, R2" asks for, and Execute the math—repeating billions of times per second.',
    },
    knowledgeCheck: {
      question: 'What are the three classic stages of the CPU instruction cycle?',
      options: [
        'Fetch -> Decode -> Execute',
        'Compile -> Upload -> Reboot',
        'Download -> Unzip -> Print',
      ],
      correctIndex: 0,
      explanation:
        'The Program Counter fetches the instruction from memory, the decoder interprets the opcode, and execution updates state.',
    },
  },
  'cpu-s4': {
    storyAnalogy: {
      storyTitle: 'Desk Drawer vs. Office Filing Cabinet vs. Warehouse',
      narrative:
        'Grabbing a tool from your pocket (L1 cache) takes 1 step; walking down the hall to RAM takes 200 steps. Caching keeps your hottest data right on the desk.',
    },
    knowledgeCheck: {
      question: 'Why do CPUs have small L1/L2 caches instead of putting 32 GB of SRAM on the die?',
      options: [
        'Ultra-fast SRAM takes far more chip area and power per byte than DRAM',
        'RAM cannot hold binary numbers',
        'Caches only store audio files',
      ],
      correctIndex: 0,
      explanation:
        'SRAM needs ~6 transistors per bit, making it blazing fast (~1 ns) but expensive in silicon area compared to DRAM.',
    },
  },
  'cpu-s5': {
    storyAnalogy: {
      storyTitle: 'An Assembly Line Doing Laundry',
      narrative:
        'You don’t wait for Load 1 to finish folding before putting Load 2 in the washer. Pipelining overlaps Fetch, Decode, and Execute for different instructions simultaneously.',
    },
    knowledgeCheck: {
      question: 'How does instruction pipelining raise CPU throughput?',
      options: [
        'By overlapping different execution stages of consecutive instructions like an assembly line',
        'By skipping half of the instructions in a program',
        'By turning off L1 cache',
      ],
      correctIndex: 0,
      explanation:
        'While instruction #1 is executing, #2 is decoding and #3 is fetching—finishing roughly one instruction per clock cycle.',
    },
  },
  'cpu-s6': {
    storyAnalogy: {
      storyTitle: 'Eight Chefs Cooking Separate Courses Together',
      narrative:
        'Making one chef run twice as fast hits a heat wall. Instead, modern chips put 8–16 independent kitchens side-by-side so video encoding, tabs, and audio run cleanly in parallel.',
    },
    knowledgeCheck: {
      question: 'Why did CPU makers shift from endlessly raising GHz clock speeds to adding multiple cores?',
      options: [
        'Higher clock speeds caused severe power and heat walls, while multiple cores scale parallel work',
        'Single cores cannot execute addition',
        'Clock speeds hit the speed of sound',
      ],
      correctIndex: 0,
      explanation:
        'Dynamic power scales steeply with frequency/voltage, so parallel multi-core designs deliver higher performance per watt.',
    },
  },

  // Gravity & Orbits Lesson
  'grav-s1': {
    storyAnalogy: {
      storyTitle: 'A Heavy Bowling Ball on a Stretched Trampoline',
      narrative:
        'Place a bowling ball in the middle of a trampoline and roll a marble past it. Nothing pulls the marble with an invisible rope—the curved fabric naturally bends its path.',
    },
    knowledgeCheck: {
      question: 'According to General Relativity, what causes planetary orbits?',
      options: [
        'Massive objects curve spacetime, and orbiting bodies follow straight geodesics through curved geometry',
        'Magnetic north poles pulling planets sideways',
        'Solar wind pushing planets inward',
      ],
      correctIndex: 0,
      explanation:
        'Mass and energy bend the geometry of spacetime; planets travel inertial paths along that curvature.',
    },
  },
  'grav-s2': {
    storyAnalogy: {
      storyTitle: 'Throwing a Ball So Fast It Misses the Ground',
      narrative:
        'Drop an apple and it hits the grass. Fire a cannonball fast enough sideways and as it falls downward, Earth’s surface curves away beneath it at the exact same rate—that’s an orbit!',
    },
    knowledgeCheck: {
      question: 'Why do astronauts aboard the International Space Station float in weightlessness?',
      options: [
        'Both the astronauts and the station are in continuous free-fall around Earth',
        'Earth’s gravity drops to zero at 400 km altitude',
        'Space stations spin up artificial anti-gravity coils',
      ],
      correctIndex: 0,
      explanation:
        'At ISS altitude (~400 km), Earth’s gravity is still ~89% as strong as at the surface; astronauts float because they fall together with the station.',
    },
  },
  'grav-s3': {
    storyAnalogy: {
      storyTitle: 'A Giant Merry-Go-Round Where Inner Horses Lap Outer Horses',
      narrative:
        'Close to the Sun, Mercury sprints around in 88 days just to avoid falling inward. Out in the cold suburbs, Neptune glides lazily over 165 years.',
    },
    knowledgeCheck: {
      question: 'What did Kepler’s Third Law reveal about planetary speed and orbital distance?',
      options: [
        'Planets closer to the Sun move faster and take much shorter years to complete an orbit',
        'All planets complete one orbit in 365 days',
        'Outer planets move fastest because their orbits are longer',
      ],
      correctIndex: 0,
      explanation:
        'Gravitational pull weakens with distance squared, so inner planets require higher orbital speed to stay balanced.',
    },
  },
  'grav-s4': {
    storyAnalogy: {
      storyTitle: 'Shared Toy Rules at Cosmic vs. Microscopic Scales',
      narrative:
        'Planets stay bound by gravity across millions of kilometers, while atoms hold hands via shared electrical forces at billionths of a meter—different forces, yet both create structured equilibrium.',
    },
    knowledgeCheck: {
      question: 'Which fundamental force holds molecules like H₂O and CO₂ together?',
      options: [
        'The electromagnetic force (shared electron bonds)',
        'Gravitational attraction between hydrogen nuclei',
        'Centrifugal force from Earth’s rotation',
      ],
      correctIndex: 0,
      explanation:
        'At atomic scales, electrostatic attraction between electrons and nuclei is over 10^36 times stronger than gravity.',
    },
  },
  'grav-s5': {
    storyAnalogy: {
      storyTitle: 'Stepping Onto a Moving Escalator at Just the Right Moment',
      narrative:
        'To reach Mars cheaply, rockets don’t aim straight at it—they fire one crisp burst to ride a gentle elliptical bridge (Hohmann transfer) arriving right where Mars will be months later.',
    },
    knowledgeCheck: {
      question: 'Why do spacecraft use a two-burn Hohmann transfer orbit instead of flying in a straight line?',
      options: [
        'It minimizes fuel required by letting Sun gravity carry the spacecraft along an efficient ellipse',
        'Rockets cannot steer in a vacuum',
        'Straight lines pass through Earth’s core',
      ],
      correctIndex: 0,
      explanation:
        'Fuel mass is hugely expensive in spaceflight; Hohmann ellipses trade flight time for optimal delta-v fuel efficiency.',
    },
  },
};

const HI_GPS_ENRICHMENTS: Record<string, SceneEnrichment> = {
  'gps-s1': {
    storyAnalogy: {
      storyTitle: 'कोहरे में चमकते लाइटहाउस',
      narrative:
        'कल्पना कीजिए आप रात में समुद्र में हैं। आपका फोन अंतरिक्ष में कोई सिग्नल नहीं भेजता—वह केवल ऊपर उड़ते हुए "अंतरिक्ष लाइटहाउस" से आने वाली टाइमिंग तरंगों को चुपचाप सुनता है।',
    },
    knowledgeCheck: {
      question: 'क्या आपका स्मार्टफोन लोकेशन जानने के लिए GPS उपग्रहों को रेडियो सिग्नल भेजता है?',
      options: [
        'नहीं — फोन केवल उपग्रहों से आने वाले सिग्नल को सुनता है',
        'हाँ — वह रडार की तरह उपग्रहों को पिंग करता है',
        'केवल मोबाइल डेटा चालू होने पर',
      ],
      correctIndex: 0,
      explanation: 'GPS रिसीवर केवल सुनने वाले यंत्र हैं; उपग्रह लगातार समय और स्थिति प्रसारित करते हैं।',
    },
  },
  'gps-s2': {
    storyAnalogy: {
      storyTitle: 'आसमान में 24 चौकीदार',
      narrative:
        '24 से अधिक उपग्रह छह अलग-अलग कक्षाओं में इस तरह बंटे हैं कि पृथ्वी के किसी भी कोने से कम से कम 4 उपग्रह हमेशा दिखाई देते हैं।',
    },
    knowledgeCheck: {
      question: 'सटीक 3D स्थान और समय के लिए एक साथ कम से कम कितने उपग्रह ज़रूरी हैं?',
      options: ['कम से कम 2 उपग्रह', 'कम से कम 4 उपग्रह', 'सभी 24 उपग्रह'],
      correctIndex: 1,
      explanation: '3 उपग्रह 3D स्थान तय करते हैं और चौथा उपग्रह फोन की घड़ी की त्रुटि ठीक करता है।',
    },
  },
  'gps-s3': {
    storyAnalogy: {
      storyTitle: 'बिजली और गड़गड़ाहट के बीच के सेकंड गिनना',
      narrative:
        'जैसे बिजली चमकने और गड़गड़ाहट के बीच का समय तूफान की दूरी बताता है, वैसे ही रेडियो सिग्नल के नैनोसेकंड समय के अंतर से उपग्रह की दूरी निकलती है।',
    },
    knowledgeCheck: {
      question: 'GPS उपग्रहों में परमाणु घड़ियाँ (Atomic Clocks) क्यों होती हैं?',
      options: [
        '1 माइक्रोसेकंड की गलती से भी ~300 मीटर की दूरी में अंतर आ जाता है',
        'साधारण घड़ियाँ अंतरिक्ष में जम जाती हैं',
        'रेडियो सिग्नल की आवाज़ तेज़ करने के लिए',
      ],
      correctIndex: 0,
      explanation: 'प्रकाश की गति से रेडियो तरंगें प्रति नैनोसेकंड लगभग 30 सेमी चलती हैं, इसलिए अत्यधिक सटीकता जरूरी है।',
    },
  },
  'gps-s4': {
    storyAnalogy: {
      storyTitle: 'नक्शे पर तीन गोलों का मिलन बिंदु',
      narrative:
        'यदि कोई स्थान स्टेशन से 3 किमी, पुल से 4 किमी और बाज़ार से 5 किमी दूर है, तो तीनों दूरी के गोले केवल एक ही सटीक बिंदु पर मिलते हैं।',
    },
    knowledgeCheck: {
      question: 'दूरी मापकर सटीक स्थान निकालने की गणितीय विधि क्या कहलाती है?',
      options: ['कोणीय त्रिभुजन', 'ट्राइलेट्रेशन (Trilateration)', 'चुंबकीय दिशा सूचक'],
      correctIndex: 1,
      explanation: 'विभिन्न उपग्रहों से दूरी के गोलों के प्रतिच्छेदन से स्थान निकालना ट्राइलेट्रेशन कहलाता है।',
    },
  },
  'gps-s5': {
    storyAnalogy: {
      storyTitle: 'आसमान से पहले पास के टावर से नक्शा पूछना',
      narrative:
        'उपग्रह से धीमा डेटा आने में 30 सेकंड लग सकते हैं, इसलिए A-GPS पास के मोबाइल टावर से तुरंत कक्षा की जानकारी लेकर सेकंडों में लोकेशन लॉक कर देता है।',
    },
    knowledgeCheck: {
      question: 'Assisted GPS (A-GPS) लोकेशन लॉक को तेज़ कैसे करता है?',
      options: [
        'यह मोबाइल नेटवर्क/Wi-Fi से उपग्रहों की स्थिति का डेटा तुरंत डाउनलोड करता है',
        'यह उपग्रहों की जगह ब्लूटूथ का उपयोग करता है',
        'यह फोन की बैटरी बचाकर सिग्नल बंद कर देता है',
      ],
      correctIndex: 0,
      explanation: 'A-GPS इंटरनेट द्वारा तेज़ी से पंचांग (ephemeris) डेटा प्राप्त कर प्रारंभिक खोज का समय घटाता है।',
    },
  },
  'gps-s6': {
    storyAnalogy: {
      storyTitle: 'पूरी दुनिया की एक साझा अदृश्य घड़ी',
      narrative:
        'नक्शों के अलावा पावर ग्रिड, 5G टावर और बैंक भी एक ही परमाणु समय की धड़कन पर तालमेल बनाए रखने के लिए GPS का उपयोग करते हैं।',
    },
    knowledgeCheck: {
      question: 'बिना यात्रा किए भी कौन-सी महत्वपूर्ण प्रणाली GPS के परमाणु समय पर निर्भर है?',
      options: ['5G टेलीकॉम टावर और बिजली के पावर ग्रिड', 'दीवार की मैकेनिकल घड़ियाँ', 'USB पेन ड्राइव'],
      correctIndex: 0,
      explanation: 'पावर ग्रिड फेज़ सिंक और टेलीकॉम नेटवर्क सिंक्रोनाइज़ेशन सटीक GPS समय पर निर्भर करते हैं।',
    },
  },
};

export function enrichLessonScenes(lesson: Lesson, language?: LessonLanguage): Lesson {
  const targetLang = language ?? lesson.language;
  const enrichedScenes = lesson.scenes.map((scene) => {
    const map = targetLang === 'hi' && lesson.id.startsWith('demo-gps') ? HI_GPS_ENRICHMENTS : EN_SCENE_ENRICHMENTS;
    const enrichment = map[scene.id] ?? EN_SCENE_ENRICHMENTS[scene.id];
    if (!enrichment) return scene;
    return {
      ...scene,
      storyAnalogy: scene.storyAnalogy ?? enrichment.storyAnalogy,
      knowledgeCheck: scene.knowledgeCheck ?? enrichment.knowledgeCheck,
    };
  });

  return {
    ...lesson,
    scenes: enrichedScenes,
  };
}
