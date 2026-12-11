import type { Lesson } from '../../types/lesson';

export const gpsLessonEn: Lesson = {
  id: 'demo-gps-works',
  title: 'How GPS Works',
  topic: 'How GPS Works',
  description:
    'Explore how 24+ medium-Earth-orbit satellites, rubidium atomic clocks, and geometric trilateration pinpoint your exact location anywhere on Earth.',
  category: 'space',
  language: 'en',
  difficulty: 'beginner',
  durationMinutes: 10,
  coverImage: '/src/assets/images/hero_orbital_atlas_1796990525381.jpg',
  learningObjectives: [
    'Understand the three segments of GPS: Space, Control, and User.',
    'Visualize how satellites orbit Earth in six inclined orbital planes.',
    'Calculate distance from radio signal travel time and atomic clock precision.',
    'Explain why at least four satellites are needed for 3D trilateration.',
  ],
  introduction:
    'The Global Positioning System (GPS) is a passive satellite navigation network. Your smartphone never transmits a signal back to space—instead, it listens to faint radio timestamps from orbiting satellites and solves geometry in real time.',
  realWorldExamples: [
    'Turn-by-turn smartphone maps and ride-hailing dispatch.',
    'Commercial aviation instrument approaches and maritime ship routing.',
    'Synchronizing cellular 5G towers and national electrical power grids.',
  ],
  summary:
    'By measuring how long speed-of-light radio signals take to travel from at least four synchronized satellites, your GPS receiver solves for latitude, longitude, altitude, and clock offset within meters.',
  isDemo: true,
  createdAt: 1765000000000,
  updatedAt: 1765000000000,
  scenes: [
    {
      id: 'gps-s1',
      order: 1,
      title: 'Introduction to GPS',
      summary: 'Overview of the GPS Space, Control, and User segments.',
      detailedExplanation:
        'GPS relies on a constellation of satellites orbiting 20,200 kilometers above Earth, monitored by ground control stations, and received passively by billions of devices. Unlike cellular networks, GPS is one-way: satellites broadcast continuously and your phone only listens.',
      narrationScript:
        'Welcome to how GPS works. Every time you open a map on your phone, you are listening to a silent radio chorus from space. Orbiting satellites continuously broadcast precise timestamps and orbital positions down toward Earth. Your device never sends a signal back up—it calculates its position purely by measuring arrival times.',
      subtitleSentences: [
        'Welcome to how GPS works.',
        'Every time you open a map on your phone, you are listening to a silent radio chorus from space.',
        'Orbiting satellites continuously broadcast precise timestamps and orbital positions down toward Earth.',
        'Your device never sends a signal back up—it calculates its position purely by measuring arrival times.',
      ],
      keyConcepts: ['One-way passive broadcast', 'Space & Ground Control segments', '20,200 km orbital altitude'],
      terminology: [
        { term: 'MEO (Medium Earth Orbit)', definition: 'Orbital band at ~20,200 km where GPS satellites circle Earth twice daily.' },
        { term: 'Passive Receiver', definition: 'A device that calculates location solely by listening without transmitting.' },
      ],
      realWorldExample: 'An airplane crossing the Pacific Ocean determines its exact coordinates without any ground cell towers.',
      visualType: '2d',
      templateId: 'satellite-signal-2d',
      animationInstructions: 'Show three GPS satellites transmitting radio waves down to a smartphone receiver.',
      visualData: {
        nodes: [
          { id: 'sat-1', label: 'GPS Sat PRN-12', sublabel: '20,200 km MEO', role: 'satellite', x: 170, y: 100, description: 'Broadcasts L1 1575.42 MHz navigation message.' },
          { id: 'sat-2', label: 'GPS Sat PRN-05', sublabel: 'Atomic Clock', role: 'satellite', x: 400, y: 74, description: 'Carries redundant rubidium and cesium atomic clocks.' },
          { id: 'sat-3', label: 'GPS Sat PRN-24', sublabel: 'Ephemeris Data', role: 'satellite', x: 630, y: 100, description: 'Reports exact orbital coordinates updated by ground control.' },
          { id: 'rx', label: 'GPS Receiver', sublabel: 'Smartphone Chip', role: 'receiver', x: 400, y: 345, description: 'Correlates incoming signals to compute distance.' },
        ],
        metrics: [
          { label: 'Orbit Altitude', value: '20,200 km' },
          { label: 'Speed', value: '3.9 km/s' },
        ],
      },
    },
    {
      id: 'gps-s2',
      order: 2,
      title: 'Satellites Orbiting Earth',
      summary: 'Interactive 3D constellation showing orbital planes around Earth.',
      detailedExplanation:
        'At least 24 operational GPS satellites travel in six equally spaced orbital planes inclined at 55 degrees to the equator. This geometry ensures that from almost any open spot on Earth, at least four to eight satellites are above the horizon at all times.',
      narrationScript:
        'Let us look at the GPS constellation in three dimensions. Satellites are arranged in six tilted orbital planes circling Earth every twelve hours. Because the planes are tilted fifty-five degrees, at least four satellites remain visible from almost any location on the planet.',
      subtitleSentences: [
        'Let us look at the GPS constellation in three dimensions.',
        'Satellites are arranged in six tilted orbital planes circling Earth every twelve hours.',
        'Because the planes are tilted fifty-five degrees, at least four satellites remain visible from almost any location on the planet.',
      ],
      keyConcepts: ['6 inclined orbital planes', '11h 58m orbital period', 'Global line-of-sight coverage'],
      terminology: [
        { term: 'Orbital Plane', definition: 'The flat geometric disc in which a satellite circles Earth.' },
        { term: 'Constellation', definition: 'A coordinated network of satellites working together for global coverage.' },
      ],
      realWorldExample: 'Even in deep mountain valleys, multiple orbital planes keep satellites overhead.',
      visualType: '3d',
      templateId: 'earth-orbit-3d',
      animationInstructions: 'Render 3D Earth with 4 inclined orbital rings and composite GPS satellites.',
      visualData: {
        threeDParams: {
          orbitCount: 4,
          showOrbits: true,
          labels: [
            { id: 'sat-1', title: 'GPS Plane A', detail: 'Inclined 55° orbit at 20,200 km altitude.' },
            { id: 'sat-2', title: 'GPS Plane B', detail: 'Continuously broadcasts time and ephemeris data.' },
            { id: 'sat-3', title: 'GPS Plane C', detail: 'Synchronized within nanoseconds of UTC.' },
            { id: 'sat-4', title: 'GPS Plane D', detail: 'Provides 4th signal needed to resolve receiver clock bias.' },
          ],
        },
      },
    },
    {
      id: 'gps-s3',
      order: 3,
      title: 'Satellite Signals & Atomic Clocks',
      summary: 'How speed-of-light travel time turns into distance.',
      detailedExplanation:
        'Radio waves travel at the speed of light—about 299,792 kilometers per second. A tiny timing error of just one microsecond produces a 300-meter position error. That is why every GPS satellite carries ultra-stable atomic clocks, and relativistic time dilation is corrected daily.',
      narrationScript:
        'Every GPS satellite transmits a radio wave containing the exact time the signal left orbit. Because light travels roughly three hundred meters in a single microsecond, timing must be extraordinarily accurate. Satellites use onboard atomic clocks and even adjust for Einstein relativity so timestamps stay exact.',
      subtitleSentences: [
        'Every GPS satellite transmits a radio wave containing the exact time the signal left orbit.',
        'Because light travels roughly three hundred meters in a single microsecond, timing must be extraordinarily accurate.',
        'Satellites use onboard atomic clocks and even adjust for Einstein relativity so timestamps stay exact.',
      ],
      keyConcepts: ['Distance = c × Δt', 'Nanosecond timing precision', 'Relativistic clock correction'],
      terminology: [
        { term: 'Pseudorange', definition: 'Initial distance estimate before correcting receiver clock offset.' },
        { term: 'Time Dilation', definition: 'Clocks in weaker gravity at orbit run ~38 microseconds faster per day than on Earth.' },
      ],
      realWorldExample: 'Without general and special relativity corrections, GPS navigation would drift by 11 km every day.',
      visualType: '2d',
      templateId: 'satellite-signal-2d',
      animationInstructions: 'Animate timestamped radio wave pulses traveling from satellites to receiver.',
      visualData: {
        nodes: [
          { id: 'sat-a', label: 'Atomic Clock', sublabel: 't_sent = 12:00:00.000', role: 'satellite', x: 220, y: 95, description: 'Rubidium clock ticks with nanosecond stability.' },
          { id: 'sat-b', label: 'L1 Carrier Wave', sublabel: 'c = 299,792 km/s', role: 'satellite', x: 580, y: 95, description: 'Takes ~67 milliseconds to reach Earth surface.' },
          { id: 'rx-clock', label: 'Phone Receiver', sublabel: 't_arrived + Δt_bias', role: 'receiver', x: 400, y: 345, description: 'Compares PRN code shift to measure travel duration.' },
        ],
        metrics: [
          { label: 'Signal Travel', value: '~67 ms' },
          { label: '1 μs Error', value: '300 m drift' },
        ],
      },
    },
    {
      id: 'gps-s4',
      order: 4,
      title: 'Position Calculation: Trilateration',
      summary: 'Intersecting distance spheres to pinpoint 3D coordinates.',
      detailedExplanation:
        'Knowing your distance from one satellite places you somewhere on a giant sphere. A second satellite narrows that to a circle, and a third narrows it to two points—one of which is on Earth. A fourth satellite resolves your phone’s own inexpensive quartz clock error.',
      narrationScript:
        'Once your phone measures distances to multiple satellites, it performs geometric trilateration. One satellite defines a sphere of possible locations, two intersect into a circle, and three pinpoint your position on Earth. A fourth satellite solves for your smartphone clock error so all spheres meet at one sharp point.',
      subtitleSentences: [
        'Once your phone measures distances to multiple satellites, it performs geometric trilateration.',
        'One satellite defines a sphere of possible locations, two intersect into a circle, and three pinpoint your position on Earth.',
        'A fourth satellite solves for your smartphone clock error so all spheres meet at one sharp point.',
      ],
      keyConcepts: ['Geometric trilateration', 'Four unknowns: X, Y, Z, and clock bias', 'Intersection of range spheres'],
      terminology: [
        { term: 'Trilateration', definition: 'Determining position by measuring distances from known reference points (unlike triangulation which uses angles).' },
        { term: 'Clock Bias', definition: 'The millisecond offset between a phone’s cheap quartz oscillator and GPS atomic time.' },
      ],
      realWorldExample: 'In urban canyons where skyscrapers block satellites, dropping below 4 satellites degrades accuracy.',
      visualType: '2d',
      templateId: 'math-process-2d',
      animationInstructions: 'Show three intersecting range circles converging on the exact user fix.',
      visualData: {
        formula: 'd_i = c · (t_recv − t_sat_i − Δt_clock)',
        nodes: [
          { id: 'c1', label: 'Sphere 1 (Sat A)', sublabel: '20,410 km', role: 'satellite', x: 295, y: 185, description: 'Narrows position to surface of Sphere 1.' },
          { id: 'c2', label: 'Sphere 2 (Sat B)', sublabel: '21,180 km', role: 'satellite', x: 485, y: 190, description: 'Intersects Sphere 1 along a circular ring.' },
          { id: 'c3', label: 'Sphere 3 (Sat C)', sublabel: '20,890 km', role: 'satellite', x: 390, y: 315, description: 'Narrows intersection down to exact surface point.' },
          { id: 'fix', label: 'User Fix (X,Y,Z)', sublabel: '±3 meters', role: 'output', x: 390, y: 235, description: '4th satellite eliminates clock bias for a crisp fix.' },
        ],
        metrics: [
          { label: 'Min Satellites', value: '4' },
          { label: 'Typical Accuracy', value: '3–5 m' },
        ],
      },
    },
    {
      id: 'gps-s5',
      order: 5,
      title: 'Smartphone Navigation & Assisted GPS',
      summary: 'How phones combine satellite signals, A-GPS, and sensor fusion.',
      detailedExplanation:
        'A cold GPS receiver can take 30 seconds to download orbital maps directly from slow 50-bit-per-second satellite signals. Smartphones speed this up using Assisted GPS (A-GPS), fetching orbital ephemeris over cellular or Wi-Fi and fusing GPS fixes with gyroscopes and accelerometers.',
      narrationScript:
        'Downloading orbital charts straight from satellites takes half a minute. Modern smartphones use Assisted GPS to download satellite positions over cellular data in milliseconds, then blend GPS fixes with internal motion sensors and street maps for smooth navigation.',
      subtitleSentences: [
        'Downloading orbital charts straight from satellites takes half a minute.',
        'Modern smartphones use Assisted GPS to download satellite positions over cellular data in milliseconds, then blend GPS fixes with internal motion sensors and street maps for smooth navigation.',
      ],
      keyConcepts: ['Assisted GPS (A-GPS)', 'IMU sensor fusion', 'Map matching & Kalman filtering'],
      terminology: [
        { term: 'Ephemeris', definition: 'Precise orbital trajectory data predicting where each satellite is located.' },
        { term: 'Kalman Filter', definition: 'Algorithm that blends noisy GPS readings with gyroscope and accelerometer motion.' },
      ],
      realWorldExample: 'When driving into a tunnel, your navigation app keeps moving smoothly using wheel/phone accelerometer data.',
      visualType: '2d',
      templateId: 'network-flow-2d',
      animationInstructions: 'Animate orbital data packets flowing via cellular A-GPS and satellite antenna into the navigation engine.',
      visualData: {
        nodes: [
          { id: 'rf', label: 'GPS RF Antenna', sublabel: 'L1 + L5 Bands', role: 'input', x: 140, y: 155, description: 'Captures weak -130 dBm satellite radio signals.' },
          { id: 'agps', label: 'A-GPS Server', sublabel: 'Fast Ephemeris', role: 'process', x: 140, y: 315, description: 'Delivers satellite orbit tables instantly over 4G/5G.' },
          { id: 'kalman', label: 'Kalman Fusion', sublabel: 'IMU + GNSS', role: 'core', x: 420, y: 235, description: 'Combines satellite pseudorange with gyroscope sensors.' },
          { id: 'map', label: 'Map Renderer', sublabel: 'Route Guidance', role: 'output', x: 670, y: 235, description: 'Snaps coordinates to road network and displays ETA.' },
        ],
        links: [
          { from: 'rf', to: 'kalman', label: 'Pseudorange' },
          { from: 'agps', to: 'kalman', label: 'Almanac' },
          { from: 'kalman', to: 'map', label: 'Lat / Lon' },
        ],
      },
    },
    {
      id: 'gps-s6',
      order: 6,
      title: 'Global GPS Applications',
      summary: 'Interactive 3D Earth showing navigation, timing, and infrastructure use cases.',
      detailedExplanation:
        'Beyond personal navigation, GPS provides a free global timing and positioning utility. Financial exchanges timestamp trades to microseconds, power grids synchronize AC phase across continents, and precision agriculture guides tractors within centimeters.',
      narrationScript:
        'GPS powers far more than road maps. Across our rotating planet, aircraft, cargo ships, emergency responders, and even electrical power grids depend on GPS timing and coordinates every single second.',
      subtitleSentences: [
        'GPS powers far more than road maps.',
        'Across our rotating planet, aircraft, cargo ships, emergency responders, and even electrical power grids depend on GPS timing and coordinates every single second.',
      ],
      keyConcepts: ['Global timing synchronization', 'Aviation & maritime safety', 'Precision agriculture'],
      terminology: [
        { term: 'RTK (Real-Time Kinematic)', definition: 'Differential correction technique achieving centimeter-level surveying accuracy.' },
      ],
      realWorldExample: 'Autonomous farm harvesters steer within 2 cm rows using RTK-enhanced GPS.',
      visualType: '3d',
      templateId: 'earth-rotation-3d',
      animationInstructions: 'Render rotating 3D Earth with surface beacons illustrating global GPS applications.',
      visualData: {
        threeDParams: {
          axialTiltDeg: 23.4,
        },
      },
    },
  ],
};

export const gpsLessonHi: Lesson = {
  ...gpsLessonEn,
  id: 'demo-gps-works-hi',
  title: 'GPS कैसे काम करता है',
  topic: 'GPS कैसे काम करता है',
  language: 'hi',
  description:
    'जानें कि पृथ्वी की कक्षा में घूमते 24+ उपग्रह, परमाणु घड़ियाँ और ज्यामितीय ट्राइलेट्रेशन आपकी सटीक लोकेशन कैसे निकालते हैं।',
  introduction:
    'ग्लोबल पोज़िशनिंग सिस्टम (GPS) एक निष्क्रिय उपग्रह नेविगेशन नेटवर्क है। आपका स्मार्टफोन अंतरिक्ष में कोई सिग्नल नहीं भेजता—वह केवल उपग्रहों से आने वाले रेडियो टाइमस्टैम्प सुनकर आपकी स्थिति की गणना करता है।',
  learningObjectives: [
    'GPS के तीन भागों (स्पेस, कंट्रोल और यूज़र सेगमेंट) को समझना।',
    '3D में देखना कि उपग्रह पृथ्वी की परिक्रमा कैसे करते हैं।',
    'रेडियो सिग्नल के समय से दूरी की गणना करना।',
    'समझना कि सटीक 3D पोज़िशन के लिए कम से कम 4 उपग्रह क्यों चाहिए।',
  ],
  summary:
    'कम से कम चार उपग्रहों से प्रकाश की गति से आने वाले रेडियो सिग्नल के समय को मापकर आपका GPS रिसीवर अक्षांश, देशांतर, ऊंचाई और घड़ी की त्रुटि की गणना करता है।',
  scenes: gpsLessonEn.scenes.map((s, i) => {
    const hiMeta = [
      {
        title: 'GPS का परिचय',
        summary: 'GPS स्पेस, कंट्रोल और यूज़र सेगमेंट का अवलोकन।',
        detailedExplanation:
          'GPS पृथ्वी से 20,200 किमी ऊपर कक्षा में घूमते उपग्रहों पर निर्भर करता है। आपका फोन कोई सिग्नल वापस अंतरिक्ष में नहीं भेजता—वह केवल उपग्रहों द्वारा भेजे गए सटीक समय और स्थिति के रेडियो संदेश प्राप्त करता है।',
        narrationScript:
          'GPS कैसे काम करता है, इस पाठ में आपका स्वागत है। जब भी आप अपने फोन पर मैप खोलते हैं, आपका फोन अंतरिक्ष में घूमते उपग्रहों से आने वाले रेडियो सिग्नल सुनता है। उपग्रह लगातार सटीक समय भेजते हैं और आपका फोन केवल समय के अंतर से अपनी जगह निकालता है।',
      },
      {
        title: 'पृथ्वी की परिक्रमा करते उपग्रह',
        summary: 'पृथ्वी के चारों ओर उपग्रह कक्षाओं का 3D सिमुलेशन।',
        detailedExplanation:
          'कम से कम 24 GPS उपग्रह पृथ्वी के चारों ओर 55 डिग्री झुकी हुई छह कक्षाओं में घूमते हैं। इससे पृथ्वी के लगभग हर हिस्से से हर समय कम से कम 4 से 8 उपग्रह दिखाई देते हैं।',
        narrationScript:
          'आइए इसे 3D में देखें। ये उपग्रह छह झुकी हुई कक्षाओं में हर बारह घंटे में पृथ्वी की एक परिक्रमा पूरी करते हैं, ताकि हर जगह कम से कम चार उपग्रह हमेशा उपलब्ध रहें।',
      },
      {
        title: 'उपग्रह सिग्नल और परमाणु घड़ियाँ',
        summary: 'प्रकाश की गति और नैनोसेकंड समय से दूरी की गणना।',
        detailedExplanation:
          'रेडियो तरंगें प्रकाश की गति से चलती हैं। केवल 1 माइक्रोसेकंड की समय त्रुटि 300 मीटर की गलत लोकेशन दे सकती है। इसलिए हर उपग्रह में अत्यंत सटीक परमाणु घड़ियाँ लगी होती हैं।',
        narrationScript:
          'हर उपग्रह सिग्नल भेजते समय सटीक समय दर्ज करता है। चूंकि प्रकाश एक माइक्रोसेकंड में लगभग तीन सौ मीटर चलता है, इसलिए उपग्रहों में परमाणु घड़ियों का उपयोग किया जाता है।',
      },
      {
        title: 'स्थिति की गणना (ट्राइलेट्रेशन)',
        summary: 'चार उपग्रहों की दूरी के गोलों का प्रतिच्छेदन।',
        detailedExplanation:
          'तीन उपग्रहों से दूरी मापकर पृथ्वी पर एक सटीक बिंदु मिलता है, जबकि चौथा उपग्रह आपके स्मार्टफोन की साधारण घड़ी की त्रुटि को ठीक करने के लिए आवश्यक होता है।',
        narrationScript:
          'एक उपग्रह संभावित स्थिति का एक गोला बनाता है। तीन उपग्रह मिलकर आपकी जगह तय करते हैं और चौथा उपग्रह आपके फोन की घड़ी की त्रुटि को दूर करता है।',
      },
      {
        title: 'स्मार्टफोन नेविगेशन और A-GPS',
        summary: 'मोबाइल नेटवर्क और मोशन सेंसर के साथ GPS का संयोजन।',
        detailedExplanation:
          'आधुनिक फोन Assisted GPS (A-GPS) का उपयोग करके मोबाइल नेटवर्क से उपग्रहों का डेटा तुरंत प्राप्त करते हैं और इसे जाइरोस्कोप व मैप डेटा के साथ जोड़ते हैं।',
        narrationScript:
          'स्मार्टफोन A-GPS की मदद से मोबाइल इंटरनेट से उपग्रहों की जानकारी तुरंत प्राप्त करते हैं और मोशन सेंसर के साथ मिलाकर स्मूथ नेविगेशन दिखाते हैं।',
      },
      {
        title: 'GPS के वैश्विक उपयोग',
        summary: 'विमानन, जहाज़ों, कृषि और पावर ग्रिड में GPS।',
        detailedExplanation:
          'नेविगेशन के अलावा GPS का परमाणु समय दुनिया भर के पावर ग्रिड, दूरसंचार टावरों और वित्तीय नेटवर्क को सिंक्रोनाइज़ रखने में काम आता है।',
        narrationScript:
          'मैप के अलावा हवाई जहाज़, समुद्री जहाज़ और राष्ट्रीय बिजली ग्रिड भी सटीक समय और स्थिति के लिए हर सेकंड GPS पर निर्भर रहते हैं।',
      },
    ][i];

    return {
      ...s,
      title: hiMeta.title,
      summary: hiMeta.summary,
      detailedExplanation: hiMeta.detailedExplanation,
      narrationScript: hiMeta.narrationScript,
      subtitleSentences: hiMeta.narrationScript
        .split(/(?<=[।.!?])\s+/)
        .map((x) => x.trim())
        .filter(Boolean),
    };
  }),
};
