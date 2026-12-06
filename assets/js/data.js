/* ============================================================
   DATA.JS — the single source of truth for the whole site.
   Edit this file to update the portfolio AND the CV page.
   No build step: save, refresh, done.
   ============================================================ */

const DATA = {

  profile: {
    name: "Jiaqi Zhao",
    firstName: "Jiaqi",
    role: "Business Information Technology student · University of Twente",
    tagline: "I run an online store that pays my tuition, study a CS × business degree in the Netherlands, and make games on the side.",
    location: "Enschede, Netherlands",
    nationality: "Singaporean",
    email: "givilamer2@gmail.com",
    phone: "+31 6 57237881",
    // Add your handles here when ready — they show up automatically.
    github: null,        // e.g. "https://github.com/yourname"
    linkedin: null,      // e.g. "https://linkedin.com/in/yourname"
    shopee: null         // e.g. link to the QualityBuilds storefront
  },

  hero: {
    // Rotating words under the name. Keep them short.
    words: ["store owner", "student", "game maker", "traveller", "builder"],
    ctas: {
      primary: { label: "See the journey", href: "#journey" },
      secondary: { label: "Export CV", href: "cv.html" }
    }
  },

  stats: [
    { value: "8.0/10", label: "current GPA at UTwente" },
    { value: "5+ yrs", label: "running QualityBuilds" },
    { value: "9", label: "countries worked, studied or travelled through" },
    { value: "3", label: "competitions & awards actually won" }
  ],

  about: [
    "I grew up in Singapore, spent a year at SUTD in an entrepreneurship-tied programme, then took two gap years — volunteering in Vietnam, mountaineering training in the Indian Himalayas, cultural exchanges in Thailand and Indonesia, and a solo backpacking run across Europe to scout universities. I ended up in Enschede.",
    "Somewhere in between I started QualityBuilds, an online computer-parts store that has quietly paid my way through school since 2021. These days I split my time between a hybrid CS-and-business degree, the store, and untitled game prototypes."
  ],

  /* ------------------------------------------------------------
     TIMELINE + MAP EVENTS
     type: education | work | project | travel | award
     coords: [lat, lng] — the map flies here when the event is clicked
     path: optional list of coords, drawn as a route line
     zoom: optional map zoom level for this stop
     highlight: true for the wins — gets an accent style
     ------------------------------------------------------------ */
  timeline: [
    {
      id: "ncc-2018",
      date: "2018",
      dateISO: "2018-06",
      title: "National Coding Championships — Finals",
      type: "award",
      place: "NUS School of Computing, Singapore",
      coords: [1.2966, 103.7764],
      zoom: 14,
      desc: "Won a Python-based programming competition to build the best fighting AI.",
      highlight: true
    },
    {
      id: "qb-start",
      date: "Apr 2021",
      dateISO: "2021-04",
      title: "QualityBuilds goes live",
      type: "work",
      place: "Singapore",
      coords: [1.3150, 103.8495],
      zoom: 11,
      desc: "Started an online store for computer parts and peripherals. It now pays my tuition.",
      span: "Apr 2021 — present"
    },
    {
      id: "fact-th-2021",
      date: "Aug 2021",
      dateISO: "2021-08",
      title: "FACT cultural exchange — Thailand",
      type: "travel",
      place: "Salaya, Thailand",
      coords: [13.8000, 100.3230],
      zoom: 9,
      desc: "FACTAY21 (SSW × MUIC) — my first time representing SUTD abroad."
    },
    {
      id: "sutd",
      date: "Sep 2021",
      dateISO: "2021-09",
      title: "SUTD — STEP programme",
      type: "education",
      place: "Singapore",
      coords: [1.3409, 103.9630],
      zoom: 13,
      desc: "A year in the competitive, scholarship-tied entrepreneurship track (STEP). Left to study overseas instead."
    },
    {
      id: "ggj-2022",
      date: "Jan 2022",
      dateISO: "2022-01",
      title: "Global Game Jam — snowball duel",
      type: "project",
      place: "Singapore",
      coords: [1.3006, 103.7884],
      zoom: 13,
      desc: "48 hours, one very competitive 1v1 snowball game."
    },
    {
      id: "yep-vn",
      date: "Jan 2023",
      dateISO: "2023-01",
      title: "YEP volunteering trip — Vietnam",
      type: "travel",
      place: "Vietnam",
      coords: [10.8231, 106.6297],
      zoom: 6,
      desc: "Youth Expedition Project — community work with a local team."
    },
    {
      id: "manali-2023",
      date: "May 2023",
      dateISO: "2023-05",
      title: "Mountaineering training — Manali",
      type: "travel",
      place: "Himachal Pradesh, India",
      coords: [32.2396, 77.1887],
      zoom: 10,
      desc: "Basic mountaineering course in the Himalayas. Learned to trust a rope."
    },
    {
      id: "fact-id-2023",
      date: "Jul 2023",
      dateISO: "2023-07",
      title: "FACT 2023 — Indonesia",
      type: "travel",
      place: "Indonesia",
      coords: [-6.3011, 106.6527],
      zoom: 8,
      desc: "DTI × UPM FACT 2023 — second cultural exchange, this time in Indonesia."
    },
    {
      id: "europe-2024",
      date: "Apr 2024",
      dateISO: "2024-04",
      title: "Solo backpacking — NL → Norway → Rome → Greece",
      type: "travel",
      place: "Europe",
      coords: [52.2214, 6.8939],
      path: [
        [52.2214, 6.8939],   // Enschede, NL
        [59.9139, 10.7522],  // Oslo, Norway
        [41.9028, 12.4964],  // Rome, Italy
        [37.9838, 23.7275]   // Athens, Greece
      ],
      zoom: 4,
      desc: "Netherlands up to Norway, back down through Rome and Greece — scouting my future universities along the way."
    },
    {
      id: "utwente",
      date: "Sep 2024",
      dateISO: "2024-09",
      title: "University of Twente",
      type: "education",
      place: "Enschede, Netherlands",
      coords: [52.2389, 6.8553],
      zoom: 13,
      desc: "Business Information Technology — a Computer Science & Business Management hybrid degree. Expected graduation late 2027.",
      span: "Sep 2024 — present"
    },
    {
      id: "web-award-2026",
      date: "Apr 2026",
      dateISO: "2026-04",
      title: "Best Student Website Project",
      type: "award",
      place: "University of Twente",
      coords: [52.2389, 6.8553],
      zoom: 14,
      desc: "Best project of the module for a website I built with a team — I ran the Java + Postgres backend and was voted most impactful member.",
      highlight: true
    },
    {
      id: "edubadge-2026",
      date: "Jun 2026",
      dateISO: "2026-06",
      title: "Entrepreneurial Experience Edubadge",
      type: "award",
      place: "University of Twente",
      coords: [52.2389, 6.8553],
      zoom: 14,
      desc: "Awarded for an entrepreneurial mindset — opportunity exploration, business modelling, validation and pitching.",
      highlight: true
    }
  ],

  /* Map config — the two places that anchor the story */
  map: {
    home: { name: "Singapore", coords: [1.3521, 103.8198] },
    base: { name: "Enschede, Netherlands", coords: [52.2214, 6.8939] }
  },

  business: {
    name: "QualityBuilds",
    founded: "Apr 2021",
    status: "Running — physically handled by a 3PL in Singapore while I study",
    oneLiner: "An online store for computer parts and peripherals in Singapore.",
    story: [
      "I started QualityBuilds from my room in 2021 and it grew into a sole-proprietorship that now covers my international tuition fees in the Netherlands.",
      "I've had hands on every part of it: marketing and ad design, keyword and SEO optimisation, accounting, customer service, supplier scouting and negotiation, and packaging until the tape gun became an extension of my hand. Today the physical side is run by a third-party logistics partner in Singapore."
    ],
    stats: [
      { value: "2021", label: "founded" },
      { value: "Solo", label: "founder, end to end" },
      { value: "Tuition", label: "fully self-funded my studies" },
      { value: "3PL", label: "runs in Singapore while I'm in NL" }
    ],
    images: [
      { src: "assets/img/qb-store-1.jpg", alt: "QualityBuilds storefront on Shopee", caption: "The storefront on Shopee" },
      { src: "assets/img/qb-store-2.jpg", alt: "QualityBuilds store page on Shopee", caption: "Store page" },
      { src: "assets/img/qb-product-1.jpg", alt: "A product page on the QualityBuilds store", caption: "A product listing" }
    ]
  },

  projects: [
    {
      name: "Snowball duel",
      meta: "Global Game Jam Singapore · Jan 2022",
      tags: ["Unity", "Game Jam", "48 hours"],
      status: "shipped",
      desc: "A 1v1 snowball-fight game made in one weekend for Global Game Jam Singapore. Two players, one arena, very cold hands.",
      link: null
    },
    {
      name: "Module 4 website project",
      meta: "University of Twente · 2026",
      tags: ["Java", "Tomcat", "Postgres", "Agile"],
      status: "award",
      desc: "A team web application built during my bachelor's 4th module. I led the backend (Java + Postgres); the project won Best Student Website Project and I was named the team's most impactful member.",
      link: null
    },
    {
      name: "Untitled tactics game",
      meta: "In the making",
      tags: ["Godot", "In development"],
      status: "wip",
      desc: "A couple of untitled prototypes in Unity and Godot — tactics-oriented, because that's what I grew up playing. More here when there's something to show.",
      link: null
    }
  ],

  /* The wins — kept factual, no trumpets. */
  awards: [
    {
      title: "Best Student Website Project Award",
      org: "University of Twente",
      date: "Apr 2026",
      desc: "Best project of the module; backend lead and most impactful team member."
    },
    {
      title: "National Coding Championships — Finals",
      org: "NUS School of Computing, Singapore",
      date: "2018",
      desc: "Won a Python-based competition to create the best fighting AI."
    },
    {
      title: "Entrepreneurial Experience Edubadge",
      org: "University of Twente",
      date: "Jun 2026",
      desc: "For demonstrated entrepreneurial mindset — opportunity exploration, business modelling, validation and pitching."
    }
  ],

  /* Certificate scans — shown in the gallery.
     TODO: give each one an honest title (they're your scans, you know them best). */
  certificates: [
    { src: "assets/img/certs/cert-01.jpg", title: "Certificate 01" },
    { src: "assets/img/certs/cert-02.jpg", title: "Certificate 02" },
    { src: "assets/img/certs/cert-03.jpg", title: "Certificate 03" },
    { src: "assets/img/certs/cert-04.jpg", title: "Certificate 04" },
    { src: "assets/img/certs/cert-05.jpg", title: "Certificate 05" },
    { src: "assets/img/certs/cert-06.jpg", title: "Certificate 06" },
    { src: "assets/img/certs/cert-07.jpg", title: "Certificate 07" },
    { src: "assets/img/certs/cert-08.jpg", title: "Certificate 08" },
    { src: "assets/img/certs/cert-09.jpg", title: "Certificate 09" },
    { src: "assets/img/certs/cert-10.jpg", title: "Certificate 10" },
    { src: "assets/img/certs/cert-11.jpg", title: "Certificate 11" },
    { src: "assets/img/certs/cert-12.jpg", title: "Certificate 12" }
  ],

  skills: [
    {
      group: "Web development",
      items: ["Java", "Tomcat", "PostgreSQL", "HTML/CSS", "JavaScript", "Vue.js", "Agile"]
    },
    {
      group: "Game development",
      items: ["Unity", "Godot"]
    },
    {
      group: "E-commerce & retail",
      items: ["Business strategy", "Sourcing", "Negotiation", "Ad design", "SEO & keywords", "Accounting", "Retail logistics", "Cost optimisation"]
    },
    {
      group: "Automation & tooling",
      items: ["Excel / Power Query", "Python scripting", "PowerShell / CMD", "Web scraping", "PC building & repair"]
    }
  ],

  interests: [
    {
      name: "Gaming & game development",
      emoji: "🎮",
      desc: "Tactics-oriented genres — MOBA, RTS, RPG, board games. Immortal (highest rank) in Dota 2. I want to bring that experience into making games."
    },
    {
      name: "Space exploration",
      emoji: "🛰️",
      desc: "The final frontier, especially self-sustainable living quarters for the Moon and Mars."
    },
    {
      name: "Nature",
      emoji: "🌲",
      desc: "Time in nature, ideally with animals around. Interested in renewable energy and conservation."
    },
    {
      name: "Cooking",
      emoji: "🍳",
      desc: "One new recipe a week. The kitchen keeps expanding."
    }
  ],

  languages: [
    { name: "English", level: "Fluent" },
    { name: "Chinese", level: "" },
    { name: "Dutch", level: "A1" }
  ],

  /* ------------------------------------------------------------
     CV PAGE — the standardized, exportable version.
     ------------------------------------------------------------ */
  cv: {
    summary: "Business Information Technology student (current GPA 8.0/10) at the University of Twente, following a Computer Science & Business Management hybrid curriculum. Founder of QualityBuilds, a Singapore-based online store for computer parts and peripherals that has been running since 2021 and pays for my international tuition. Backend-leaning developer (Java, Tomcat, PostgreSQL) with national-level competitive programming experience and game development in Unity/Godot.",
    education: [
      {
        school: "University of Twente",
        degree: "BSc Business Information Technology — Computer Science & Business Management hybrid degree",
        period: "09/2024 – present",
        place: "Enschede, Netherlands",
        notes: "Current GPA 8.0/10 · expected graduation late 2027 · Best Student Website Project Award (module 4)."
      },
      {
        school: "Singapore University of Technology and Design (SUTD)",
        degree: "STEP — scholarship-tied, competitive entrepreneurship programme",
        period: "09/2021 – 09/2022",
        place: "Singapore",
        notes: "One year in the programme, left to study overseas."
      }
    ],
    experience: [
      {
        role: "Founder",
        org: "QualityBuilds",
        period: "04/2021 – present",
        place: "Singapore",
        notes: [
          "Founded and run a sole-proprietorship online store specialising in computer parts and peripherals; it pays for my international tuition fees in the Netherlands.",
          "Hands-on ownership of the entire business: marketing (ad design, keyword & SEO optimisation, social promoting), accounting, customer service, retail logistics, supplier scouting and negotiation, cost optimisation.",
          "Business continues to run, physically managed by a third-party logistics (3PL) partner in Singapore."
        ]
      }
    ],
    projects: [
      {
        name: "Module 4 website project — Best Student Website Project Award",
        meta: "University of Twente · 04/2026",
        notes: "Team web application; led the backend stack (Java + Tomcat + PostgreSQL), awarded best project of the module and voted most impactful team member."
      },
      {
        name: "Global Game Jam Singapore",
        meta: "01/2022 – 02/2022",
        notes: "Built a 1v1 snowball-fight game in a 48-hour jam."
      }
    ],
    awards: [
      { title: "Best Student Website Project Award — University of Twente", date: "04/2026" },
      { title: "Entrepreneurial Experience Edubadge — University of Twente", date: "06/2026" },
      { title: "National Coding Championships, Finals — NUS School of Computing, Singapore (Python fighting-AI competition, won)", date: "2018" }
    ],
    interests: "Game development (Unity/Godot), tactics-oriented gaming (Immortal in Dota 2), space exploration, nature & renewable energy, cooking."
  }
};

/* Freeze it so accidental edits in the console fail loudly in dev. */
Object.freeze(DATA);
if (typeof window !== "undefined") window.DATA = DATA;
