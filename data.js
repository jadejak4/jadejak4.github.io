/* ==========================================================================
   SITE CONTENT — edit this file to update the portfolio.
   Anything in [BRACKETS] is a placeholder or a fact still to confirm.
   Photos: drop files in assets/img/ and set photo.src, e.g. "assets/img/galaxeye.jpg".
   Without a photo, photo.art picks a line illustration from art.js
   (sar, array, charger, battery, car, robot, pcb, pipeline, dash, target).
   photo.credit adds a source line under the image, e.g. "Image: GalaxEye, shared publicly".
   link: { label, url } adds a "See the product" link to a role.
   Recommendations: set rec to { quote, name, title, profile, url } (profile = their LinkedIn, url = the full rec) — or leave null to hide.
   ========================================================================== */

window.SITE = {
  name: "Krishnapal Jadeja",
  initials: "KJ",
  title: "Embedded Firmware Engineer",
  tagline: "Hardware or software? I couldn’t choose. So I write the code where they meet.",
  open: "Open to Summer 2027 internships and Fall 2027 co-ops",
  /* "Currently working on", hidden behind the don't-tell-anyone button in the hero. */
  now: [
    { k: "Neurality", v: "Analysing different models and making the robot more stable." },
    { k: "Dedup + compression pipeline", v: "Pushing it past 500 Mbps. Our best so far is 450 Mbps; the goal from day one was to get closer to gigabit Ethernet." }
  ],
  email: "jadejak4@gmail.com",
  linkedin: "https://www.linkedin.com/in/jadejak4dotc",
  github: "https://github.com/jadejak4",
  resume: "assets/Krishnapal_Jadeja_Resume.pdf",

  /* "How it works" flow diagrams in role panels. Archived (hidden) for now; each role keeps its flow data. */
  showFlow: false,

  /* Timeline range (decimal years). */
  range: { start: 2019.5, end: 2028.5 },

  /* Highlight reel: one card per proud moment; `killer` is the headline; wrap the key figure in *stars* to colour it. role = which timeline entry it opens. */
  stats: [
    { killer: "Developed a *gigabit* data-acquisition pipeline from scratch", why: "It turned GalaxEye’s prototype into its first product.", role: "galaxeye" },
    { killer: "Developed embedded software for *10,000+ devices* across India", why: "The app and firmware behind Tohands’ Smart Calculator.", role: "tohands" },
    { killer: "Designed an electronic beamforming unit: *1° precision*, *4 ms* updates", why: "Fast enough to hold a satellite link from a moving ship.", role: "astrome" }
  ],

  /* lane: "edu" | "work"; kind: "lead" marks leadership roles in the work lane (purple bar).   start/end: decimal years (Jun 2024 ≈ 2024.45) */
  roles: [
    {
      id: "galaxeye", lane: "work", start: 2024.45, end: 2025.78,
      short: "GalaxEye Space", org: "GalaxEye Space", role: "Embedded Firmware Engineer",
      dates: "Jun 2024 – Oct 2025", place: "Bengaluru, India",
      problem: "GalaxEye was building its first hardware product with ideaForge: a radar payload whose prototype couldn’t store data as fast as the radar produced it. The plan was to add a faster SSD, but the real bottleneck was in the software writing the data over PCIe.",
      did: "Wrote a multi-threaded receiver, owned the payload’s software stack end to end (board support, drivers and applications) and led bring-up of its custom Zynq board across hardware revisions.",
      impact: "8× faster data writes kept up with the radar at under 1% data loss, improved image quality and turned the prototype into GalaxEye’s first product.",
      bullets: [
        "Raised PCIe write throughput 8× to keep pace with the SAR data-acquisition pipeline",
        "Ran SAR compression on the board with ARM NEON intrinsics: over 30× for real-time streaming over a limited downlink",
        "Built an automated hardware-in-the-loop test jig on a self-hosted GitHub Actions runner, cutting manual testing time by ~20%",
        "Custom Linux BSP (Petalinux / Yocto) for the Zynq UltraScale+ MPSoC, plus a multi-process userspace app for payload communication"
      ],
      stack: ["Zynq UltraScale+", "Petalinux / Yocto", "C / C++", "PCIe", "ARM NEON", "GitHub Actions HIL"],
      flow: ["Radar receiver", "Data capture", "Storage writes (PCIe)", "Compression", "Onboard Linux", "Downlink"],
      mine: [1, 2, 3, 4],
      photo: { src: null, art: "sar", caption: "Drone-mounted SAR payload (illustration)" },
      /* Photos shown in the right column of the role panel. Click a photo to enlarge it. */
      galleryLabel: "Prototype → product",
      /* steps: show the photos as a numbered top-to-bottom sequence. */
      steps: true,
      gallery: [
        { src: "assets/img/galaxeye-1-prototype.jpg", tag: "Prototype · Aug 2023", caption: "What I inherited: India’s first private aerial SAR, big and heavy.", credit: "GalaxEye on LinkedIn",
          url: "https://www.linkedin.com/posts/first-drone-sar-of-india-built-by-galaxeye-ugcPost-7097924699170471937-ANCJ/" },
        { src: "assets/img/galaxeye-2-board.jpg", tag: "My board · Feb 2025", caption: "I brought it up and wrote its firmware.", credit: "Suyash Singh, GalaxEye CEO, on X",
          url: "https://x.com/thesuyashsingh/status/1895504065377050665" },
        { src: "assets/img/galaxeye-3-product.jpg", tag: "Product · Feb 2025", caption: "Built with ideaForge, shown at Aero India 2025.", credit: "Suyash Singh on X",
          url: "https://x.com/thesuyashsingh/status/1889892142379880722" },
        { src: "assets/img/galaxeye-4-sar-image.jpg", tag: "What it sees · Apr 2025", caption: "A radar image captured by the payload.", credit: "Suyash Singh on X",
          url: "https://x.com/thesuyashsingh/status/1907424569377350051" },
        { src: "assets/img/galaxeye-5-ideaforge.jpg", fit: "contain", tag: "In the catalogue", caption: "A payload option for ideaForge’s NETRA 5 drone.", credit: "ideaForge",
          url: "https://ideaforgetech.com/security-and-surveillance/netra5" }
      ],
      rec: null
    },
    {
      id: "tohands", lane: "work", start: 2025.78, end: 2026.55,
      short: "Tohands", org: "Tohands", role: "Embedded Systems Engineer",
      dates: "Oct 2025 – Jul 2026", place: "India",
      facts: [
        { k: "The product", v: "A smart calculator and app for India’s small and medium-scale retailers: billing, inventory, dues and online payments in one place." }
      ],
      bulletsLabel: "What I did",
      bullets: [
        "Field devices showed erratic battery readings, so I built a C++ polynomial regression model from our testbench data. No current sensor needed",
        "Redesigned over-the-air updates, cutting update size by 85%",
        "Maintained the touchscreen app and firmware across 10,000+ shipped units, fixing crashes",
        "Built analytics and A/B testing to track deployed devices"
      ],
      stack: ["C++", "LVGL", "OTA", "A/B testing", "Analytics"],
      flow: ["Battery voltage", "Adaptive estimator", "Battery %", "Device screen"],
      mine: [1, 2],
      photo: { src: null, art: "battery", caption: "Battery estimation without a current sensor (illustration)" },
      galleryLabel: "The product · click to enlarge",
      gallery: [
        { src: "assets/img/tohands-2-smart-calculator.jpg", wide: true, tall: true, ratio: "5 / 6", tag: "Smart Calculator", caption: "The device whose app and firmware I worked on, here printing a bill.", credit: "Tohands" }
      ],
      rec: {
        quote: "He takes the time to explore different system designs and identify the best solution for a given problem… a great overall engineer who is capable of thinking through complex problems and finding effective solutions.",
        name: "Sharanjeet Singh Mago", title: "My manager at Astrome and Tohands · Embedded Systems & Device Engineering Leader",
        profile: "https://www.linkedin.com/in/sharanjeetsinghmago/",
        url: "https://www.linkedin.com/in/jadejak4dotc/details/recommendations/"
      }
    },
    {
      id: "astrome", lane: "work", start: 2023.6, end: 2024.45,
      short: "Astrome", org: "Astrome Technologies", role: "Embedded Software Development Engineer",
      dates: "Aug 2023 – Jun 2024", place: "Bengaluru, India",
      problem: "Astrome’s GigaSat is a flat-panel satellite antenna for ships and land vehicles. To stay connected while moving, it has to steer its beam electronically and keep it locked on the satellite in real time.",
      did: "Designed the antenna control unit from scratch: the beam-steering algorithm, the drivers for the beamforming chip, and bring-up of the transmit and receive antenna boards.",
      impact: "Delivered a working proof of concept: the beam re-steers every 4 ms to within 1°, inside the 5 ms real-time budget, fast enough to hold a satellite link from a moving ship.",
      bullets: [
        "Simulated beamforming in Python, ported it to C++ and benchmarked it on hardware: 4 ms per iteration, 1° precision",
        "Custom protocol for the beamforming IC; tuned its SPI driver for 15% more throughput",
        "SPI, UART and RTC drivers, ported to ARM Cortex-M4 and M7",
        "Board bring-up of the TX and RX antenna boards with the hardware team"
      ],
      stack: ["Cortex-M4 / M7", "C++", "SPI", "Python", "Board bring-up"],
      flow: ["Motion sensor", "Steering algorithm", "Chip driver", "Beam chip", "Antenna array"],
      mine: [1, 2],
      photo: { src: null, art: "array", caption: "GigaSat on a ship, steering its beam to a satellite (illustration)" },
      galleryLabel: "The product · click to enlarge",
      gallery: [
        { src: "assets/img/astrome-1-gigasat.jpg", wide: true, tag: "GigaSat", caption: "GigaSat, Astrome’s flat-panel satellite terminal for ships and land vehicles. I designed the antenna control unit that steers its beam.", credit: "Astrome Technologies (astrome.co)",
          url: "https://astrome.co/gigasat/" }
      ],
      proof: [
        { tag: "Product", title: "GigaSat: Astrome’s flat-panel satellite antenna for ships and land vehicles", source: "astrome.co", date: "",
          url: "https://astrome.co/gigasat/" }
      ],
      rec: {
        quote: "You can hand him a complex problem, and he will just run with it. He takes total ownership of his work and consistently delivers solid, reliable code.",
        name: "Mohith K Parihar", title: "My direct manager on GigaSat at Astrome · now Space Systems Lead",
        profile: "https://www.linkedin.com/in/mohith-k-parihar/",
        url: "https://www.linkedin.com/in/jadejak4dotc/details/recommendations/"
      }
    },
    {
      id: "statiq", lane: "work", start: 2023.0, end: 2023.55,
      short: "Statiq", org: "Statiq", role: "Embedded Engineer Intern",
      dates: "Jan – Jul 2023", place: "Gurugram, India",
      problem: "Statiq’s EV chargers had to report to one central network over whatever link a site had, so they could be monitored and managed remotely.",
      did: "Wrote ESP32 firmware that connects each charger over GSM, Wi-Fi or Ethernet using the industry protocol (OCPP), and led a Bluetooth app for factory testing.",
      impact: "7,000+ chargers connected to one network, and a Bluetooth tool that cut troubleshooting time on the production line.",
      bullets: [
        "ESP32 firmware connecting 7,000+ EV chargers to a central network",
        "OCPP-compliant data pipeline over GSM, Wi-Fi and Ethernet",
        "Led a Bluetooth mobile app used for QA/QC during charger manufacturing"
      ],
      stack: ["ESP32", "C", "OCPP", "GSM / Wi-Fi / Ethernet", "Bluetooth"],
      flow: ["EV charger", "Charger firmware", "OCPP data link", "Central network"],
      mine: [1, 2],
      photo: { src: null, art: "charger", caption: "Chargers on one network (illustration)" },
      galleryLabel: "In the field · click to enlarge",
      gallery: [
        { src: "assets/img/statiq-1-charger.jpg", wide: true, ratio: "4 / 3", pos: "center 42%", tag: "Gujarat", caption: "A Statiq charger installed in Gujarat. My ESP32 firmware connected chargers like this one to Statiq’s network.", credit: "My photo" }
      ],
      rec: null
    },
    {
      id: "fm", lane: "work", kind: "lead", start: 2020.1, end: 2022.62,
      short: "Formula Student", org: "Formula Manipal", role: "Electronics & Controls Head (2021–22) · Electronics Engineer (2020–22)",
      dates: "Feb 2020 – Aug 2022", place: "Manipal, India",
      /* listFirst: the project list sits above the story box. */
      listFirst: true,
      bulletsLabel: "My projects · led an 11-person electronics team",
      bullets: [
        "CAN data-acquisition system, built from scratch with round-robin scheduling",
        "Telemetry over XBee radios, with a GUI to display the live data",
        "Wiring harness, designed and built to fit the car and its engine control unit",
        "PCBs for power management and the shutdown system: design, prototype, manufacture"
      ],
      facts: [
        { k: "Why it mattered", v: "Competed at Formula Student Germany 2022. Awards include the Ather Energy Software Award (Vehicle Tech) and the Engineering Design Event at Formula Bharat E 2021." }
      ],
      stack: ["STM32", "CAN", "XBee", "Zynq-7000", "MoTeC M400", "Eagle PCB"],
      flow: ["Car sensors", "Sensor nodes", "Car network (CAN)", "Data logger", "Live dashboard"],
      mine: [1, 2, 3, 4],
      photo: { src: null, art: "car", caption: "Car data network (illustration)" },
      galleryLabel: "The team and the car · click to enlarge",
      gallery: [
        { src: "assets/img/fm-1-team.jpg", wide: true, tag: "The team", caption: "My team with our car, FMX-1, and its spec board at competition. I’m the one circled.", credit: "My photo", url: null },
        { src: "assets/img/fm-2-car.jpg", tag: "The car · 2022", caption: "FMX-1, car #296. I led the team that built its electronics, wiring and live data system.", credit: "Formula Manipal on Instagram",
          url: "https://www.instagram.com/formulamanipal/p/ClEMKrCLFL_/" },
        { src: "assets/img/fm-3-hockenheim.jpg", tag: "Hockenheim · 2022", caption: "Rolling FMX-1 out at the Hockenheimring for Formula Student Germany 2022.", credit: "Formula Manipal on Instagram",
          url: "https://www.instagram.com/formulamanipal/p/CjieZlsh1sP/" }
      ],
      rec: null
    },
    {
      id: "ta", lane: "work", kind: "lead", start: 2026.6, end: 2027.0,
      short: "TA", org: "University of Pennsylvania", role: "Teaching Assistant, ESE 5180 · IoT Wireless, Security & Scaling",
      dates: "Aug 2026 – present", place: "Philadelphia, PA",
      facts: [],
      bulletsLabel: "What I did",
      bullets: [
        "Helped the instructor with grading",
        "Migrated the course labs to the ST NUCLEO-WL55JC LoRa board"
      ],
      chipsLabel: "Tech stack",
      stack: ["LoRa", "FUOTA over LoRaWAN", "LoRa handshaking", "Zephyr"],
      flow: [], mine: [],
      galleryLabel: "The class · click to enlarge",
      gallery: [
        { src: "assets/img/penn-4-ese5180-class.jpg", wide: true, ratio: "2000 / 647", tag: "ESE 5180", caption: "The class at pitches and demos.", credit: "Class photo" }
      ],
      rec: null
    },
    {
      id: "penn", lane: "edu", start: 2026.6, end: 2028.4,
      short: "Penn · MSE EE", org: "University of Pennsylvania", role: "MSE, Electrical Engineering",
      dates: "Aug 2026 – May 2028", place: "Philadelphia, PA",
      facts: [
        { k: "GPA", v: "3.67 / 4.0" },
        { k: "Relevant coursework", v: ["Embedded Systems", "Statistics for Data Science", "System-on-Chip Architecture"] }
      ],
      bullets: [], stack: [],
      flow: ["Tilt sensor", "Angle filter", "Balance control", "Motor drivers", "Robot"],
      mine: [1, 2, 3],
      photo: { src: null, art: "robot", caption: "Neurality (illustration)" },
      galleryLabel: "Neurality, my self-balancing robot · click a photo to enlarge",
      gallery: [
        { video: "assets/img/penn-1-neurality.mp4", wide: true, ratio: "16 / 9", tag: "In action", caption: "Neurality holding its balance on its own.", credit: "My video" },
        { src: "assets/img/penn-2-robot-surface.jpg", tag: "Reading the floor", caption: "Its screen shows the surface it detects from motion data alone, here “FLOOR”.", credit: "My photo" },
        { src: "assets/img/penn-3-robot-balancing.jpg", pos: "center 40%", tag: "Balancing", caption: "Upright on two wheels; the screen shows its live tilt angle.", credit: "My photo" }
      ],
      link: { label: "Watch more robot videos (Google Drive)", url: "https://drive.google.com/drive/folders/1gnBGEA0V6vSkBE7Sv3yNeTMO7xw5v6kH" },
      rec: null
    },
    {
      id: "manipal", lane: "edu", start: 2019.5, end: 2023.5,
      short: "Manipal · B.Tech/BS ECE", org: "Manipal Institute of Technology", role: "B.Tech, Electronics & Communication Engineering · Minor, Embedded Systems",
      dates: "Jul 2019 – Jul 2023", place: "Manipal, India",
      facts: [
        { k: "GPA", v: "3.85 / 4.0" },
        { k: "Department rank", v: "28 of 235" },
        { k: "Relevant coursework", v: ["Operating Systems", "Data Structures and Algorithms", "Computer Architecture and Organization", "Real-Time Systems", "Internet of Things"] },
        { k: "Bachelor’s thesis", v: "IoT integration of EV chargers" }
      ],
      galleryLabel: "Back on campus · click to enlarge",
      gallery: [
        { src: "assets/img/manipal-1-guest-lecture.jpg", wide: true, ratio: "4 / 3", tag: "Guest lecture", caption: "A token of gratitude from the head of the ECE department, after my guest lecture on careers in the electronics industry.", credit: "My photo" }
      ],
      rec: null
    }
  ],

  projects: [
    {
      tag: "Penn · ESE 5190", name: "Neurality",
      desc: "A two-wheeled robot that balances itself and recognises the floor it’s on. I wrote the balance control loop and motor drivers in bare-metal C.",
      tech: "STM32 · PID · stepper drivers · TinyML",
      link: null, /* repo goes public later: "https://github.com/upenn-embedded/ese5190f26-final-project-T02Neurality" */
      photo: { src: "assets/img/penn-2-robot-surface.jpg", caption: "Neurality" }
    },
    {
      tag: "Penn · ESE 5320", name: "ARM + FPGA compression pipeline",
      desc: "Sped up a deduplication and compression pipeline across ARM cores and an FPGA. I wrote FastCDC chunking from scratch, SHA hashing with ARM NEON, the dedup table and the thread pool.",
      tech: "FastCDC · NEON SHA · LZW · FPGA · thread pool",
      link: null,
      photo: { src: null, art: "pipeline", caption: "Pipeline" }
    },
    {
      tag: "Formula Manipal", name: "Race-car data acquisition and telemetry system",
      desc: "I brought this up from scratch for our Formula Student car: data acquisition from sensor nodes on a CAN network with round-robin scheduling, a logger, and telemetry over XBee to the first trackside dashboard.",
      tech: "STM32 · CAN · XBee · Zynq-7000",
      link: "https://github.com/jadejak4/Work_at_Formula_Manipal/tree/main",
      /* A project with `shots` gets a full-width card with these side by side (same fields as gallery items). */
      shots: [
        { src: "assets/img/fm-4-telemetry-first.jpg", fit: "contain", tag: "Where it started · 2021–22", caption: "My first dashboard. There was no system to build on, so getting live data off the car came first.", credit: "My screenshot" },
        { src: "assets/img/fm-6-telemetry-today.jpg", fit: "contain", tag: "The team’s version today", caption: "What the team has since made of it: live charts, a GPS track and lap times.", credit: "Formula Manipal", url: "https://www.formulamanipal.com/" },
        { video: "assets/img/fm-5-telemetry-today.mp4", fit: "contain", wide: true, ratio: "726 / 454", tag: "Running live", caption: "The team’s dashboard updating as data comes in. Click for full screen.", credit: "Formula Manipal", url: "https://www.formulamanipal.com/" }
      ]
    }
  ],

  skills: [
    { group: "Languages", items: "C, C++, Python" },
    { group: "Hardware", items: "ARM Cortex-M4 / M7, Cortex-A53 / A9, Zynq UltraScale+, Zynq-7000, STM32, ESP32" },
    { group: "Software & build", items: "Bare-metal, FreeRTOS, Embedded Linux (Yocto / BSP), Git, CMake, BitBake, Vivado, GitHub Actions" },
    { group: "Interfaces", items: "UART, I2C, SPI, CAN, PCIe, Bluetooth, Zigbee, Ethernet, OCPP" },
    { group: "Debug & test", items: "JTAG, GDB, OpenOCD, logic analyzer, oscilloscope, hardware-in-the-loop testing" }
  ]
};
