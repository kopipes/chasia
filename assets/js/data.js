/* =============================================================
   CHASIA — SITE CONTENT  (structure follows Sitemap_Chasia_Profile_Website.xlsx)
   -------------------------------------------------------------
   This is the ONLY file you need to edit to update the website.

   • SITE        → name, welcome message, portrait, contact, reel video
   • SECTIONS    → the 5 main menu sections (1.0 – 5.0) and their sub-sections
   • ACTIVITIES  → one entry = one page (activity.html?id=…), numbered as in the sitemap

   Adding photos / videos to a page:
     1. Put files in   assets/media/<activity-id>/
     2. Add entries to that activity's `gallery` array:
          { type: "image",   src: "assets/media/<id>/01.jpg", caption: "…" }
          { type: "video",   src: "assets/media/<id>/clip.mp4", poster: "assets/media/<id>/poster.jpg", caption: "…" }
          { type: "youtube", id: "YOUTUBE_VIDEO_ID", caption: "…" }
     3. Optional: `cover: "assets/media/<id>/cover.jpg"` for the card / page header.

   External links (Instagram, YouTube, documents) go in `links`:
          links: [{ label: "View on Instagram", url: "https://…" }]

   `needsInfo: true` shows a small "more details coming soon" note on the page.
   ============================================================= */

window.SITE = {
  name: "Chasia Pulungan",
  firstName: "Chasia",
  tagline: "Curious mind. Caring heart. Courageous spirit.",
  intro:
    "A middle school student in Indonesia who pursues interests in environmental stewardship, community service, and organizational leadership both at and beyond school.",
  // MAIN PAGE — Welcome Message
  welcome: [
    "Thank you for visiting my portfolio page. It covers the key activities I have worked on over the past four years of my young life.",
    "These activities are organized around the topics of academics, service, athletics, arts & music, and personal interests. You’ll find my coursework and achievements, the community projects I care about, the sports I train for, the art and music I make, and the places, books and foods that keep me curious and eager to learn more about life.",
    "I hope what you discover here is useful to better understand what truly drives me.",
  ],
  // Running banner on the home page — adjectives to be provided (empty = section names)
  marquee: [
    "Empathetic", "Curious", "Collaborative", "Imaginative", "Energetic", "Courageous", "Resilient", "Attentive",
    "Patient", "Selfless", "Determined", "Agile", "Perceptive", "Creative", "Thoughtful", "Consistent",
    "Inclusive", "Resourceful", "Kindhearted", "Dedicated", "Ambitious", "Supportive", "Responsible", "Versatile",
    "Caring", "Dependable", "Contemplative", "Trustworthy", "Confident", "Principled", "Independent", "Ethical",
    "Hardworking", "Faithful", "Generous", "Spiritual", "Compassionate", "Approachable", "Respectful", "Committed",
    "Grateful", "Humble", "Genuine", "Loving", "Innovative", "Considerate", "Inquisitive", "Expressive",
    "Cooperative", "Accountable",
  ],
  // Put a photo at assets/img/portrait.jpg and set: portrait: "assets/img/portrait.jpg"
  portrait: "assets/img/portrait.jpg",
  // MAIN PAGE — Video? : e.g. reel: "assets/media/reel/chasia-reel.mp4"  (or a YouTube id: reelYoutube: "…")
  reel: "",
  reelYoutube: "",
  email: "contact.chasia@gmail.com",
  location: "Jakarta, Indonesia",
  school: "ACS Jakarta",
};

/* ---------------- 1.0 – 5.0 MAIN SECTIONS ---------------- */
window.SECTIONS = [
  {
    id: "academics", num: "1.0", name: "Academics", short: "Academics", icon: "cap", c1: "#D24558", c2: "#E36E7D", on: "#FFFFFF", cd: "#B3303F",
    tagline: "Initiative and Learning",
    photo: "assets/media/wsc-2024-global/03.jpg",
    intro: [
      "I have been recognized as a Top Student — performing in the top 10% of my grade — for two years running, earned a perfect score on my core curricular checkpoint, and was selected as a student voice representing the school’s perspectives on global impact issues.",
    ],
    groups: [
      { id: "coursework", num: "1.1", name: "Coursework", icon: "book", intro: "Year-by-year results from Grade 5 to Grade 8." },
      { id: "awards", num: "1.2", name: "Awards", icon: "award", intro: "Academic recognitions from primary school." },
      { id: "debate", num: "1.3", name: "Debate", icon: "mic", intro: "Four seasons of the World Scholar’s Cup — from the Skittles Division to the Global Round." },
      { id: "writing", num: "1.4", name: "Writing", icon: "pen", intro: "Graded writing samples and competition work." },
      { id: "fast-fashion", num: "1.5", name: "Environment: Ethics of Fast Fashion", short: "Ethics of Fast Fashion", icon: "leaf", intro: "A Global Perspectives project that grew into a seminar, a donation drive, a video and school-wide recognition." },
      { id: "entrepreneurship", num: "1.6", name: "Entrepreneurship & Investment", icon: "trend", intro: "Business plans, investment research and pitching." },
    ],
  },
  {
    id: "service", num: "2.0", name: "Service", short: "Service", icon: "heart", c1: "#FDA6AB", c2: "#FFC4C7", on: "#4A1621", cd: "#B83B52",
    tagline: "Leadership and Impact",
    photo: "assets/media/elderly-tech/02.jpg",
    intro: [
      "Service is where my leadership shows most. At school I was elected Vice Captain, led events and projects for the Primary Student Council, and conducted the national anthem in front of more than 700 people.",
      "Outside school I organize environmental awareness in my neighborhood, lead volunteer visits to an elderly care home, and help prepare food and gifts for the community during Ramadhan and on Fridays.",
    ],
    groups: [
      { id: "school", num: "2.1", name: "School", icon: "flag", intro: "Student government and ceremonial leadership." },
      { id: "environment", num: "2.2", name: "Environment", icon: "leaf", intro: "Practical action for a cleaner neighborhood and a greener economy." },
      { id: "elderly", num: "2.3", name: "Elderly Care Home", icon: "users", intro: "Three years of visits — from companionship to teaching technology." },
      { id: "islam", num: "2.4", name: "Islamic Giving", icon: "moon", intro: "Faith-based giving: Ramadhan and Friday blessings." },
    ],
  },
  {
    id: "athletics", num: "3.0", name: "Athletics", short: "Athletics", icon: "ball", c1: "#FAC977", c2: "#FCDCA2", on: "#4A3206", cd: "#8A5A08",
    tagline: "Training and Teamwork",
    photo: "assets/media/total-football-school/02.jpg",
    intro: [
      "Football is my main sport, and I train it four ways: with the ACS Secondary Girls team, on weekends at the French Football Academy (3F) under the French Football Federation, in weekly private coaching, and — before that — at Total Football School (TFS), inspired by Dutch Total Football.",
      "Before football took over, I swam for the ACS Primary team and earned my green belt in taekwondo.",
    ],
    groups: [
      { id: "soccer", num: "3.1", name: "Soccer", icon: "ball", intro: "Four ways I train: the ACS school team, French Football Academy (3F), private coaching and Total Football School (TFS)." },
      { id: "swimming", num: "3.2", name: "Swimming", icon: "waves", intro: "ACS Primary swimming team." },
      { id: "taekwondo", num: "3.3", name: "Taekwondo", icon: "zap", intro: "ACS Primary taekwondo club." },
    ],
  },
  {
    id: "arts", num: "4.0", name: "Arts & Music", short: "Arts & Music", icon: "palette", c1: "#C6E9CB", c2: "#DDF2E0", on: "#1D3B25", cd: "#2F7042",
    tagline: "Reflection and Creativity",
    photo: "assets/media/burning-borneo/02.jpg",
    intro: [
      "I paint on canvas, throw and hand-build pottery, draw with wax in traditional batik tulis, and make music on the piano and in digital software.",
      "Some of my work carries a message: “Paradise Lost” raises awareness and funds for communities affected by forest-fire haze, and “Forget Me Not” is a portrait of family love painted for my grandmother.",
    ],
    groups: [
      { id: "painting", num: "4.1", name: "Painting", icon: "brush", intro: "Acrylic and oil on canvas." },
      { id: "pottery", num: "4.2", name: "Pottery", icon: "cup", intro: "Wheel-thrown and hand-built ceramics." },
      { id: "batik", num: "4.3", name: "“Batik Tulis”", short: "Batik Tulis", icon: "flower", intro: "Hand-drawn batik, the traditional way." },
      { id: "music", num: "4.4", name: "Music", icon: "music", intro: "Piano and digital music production." },
    ],
  },
  {
    id: "interests", num: "5.0", name: "Personal Interests", short: "Personal Interests", icon: "compass", c1: "#61A07D", c2: "#82B899", on: "#0E2A1B", cd: "#34704F",
    tagline: "Travel and Exploration",
    photo: "assets/media/travel-domestic/03.jpg",
    intro: [
      "Away from school, I am happiest exploring — new countries and Indonesian islands, cooking classes, a good book, a great film, and the occasional roller coaster.",
      "These interests feed everything else: travel shapes my Global Perspectives work, cooking builds patience and precision, and reading and films give me ideas to debate and write about.",
    ],
    groups: [
      { id: "travel", num: "5.1", name: "Travel & Nature", icon: "globe", intro: "Abroad and across Indonesia." },
      { id: "cooking", num: "5.2", name: "Cooking", icon: "utensils", intro: "Cooking and baking classes." },
      { id: "reading", num: "5.3", name: "Reading", icon: "book", intro: "Recent reads." },
      { id: "cinema", num: "5.4", name: "Cinema", icon: "film", intro: "Recent watches." },
      { id: "parks", num: "5.5", name: "Amusement Parks", icon: "ticket", intro: "Theme parks and water parks." },
    ],
  },
];

/* ---------------- PAGES ---------------- */
window.ACTIVITIES = [
  /* =========================================================== 1.0 ACADEMICS */
  /* ---- 1.1 Coursework ---- */
  {
    id: "grade-8", num: "1.1.1", section: "academics", group: "coursework",
    title: "Grade 8", org: "ACS Jakarta — Secondary", period: "2026 – 2027 · Present", year: 2026,
    summary: "A grades in Math (84) and English (81) in the first continuous assessment, with a core subject average of 77.6.",
    description: [
      "Grade 8 is my second year of secondary school at ACS Jakarta. In the first Continuous Assessment (CA1) of the year I maintained an A in both Mathematics and English — the two subjects I have kept at the top of my report card since primary school.",
      "My core subject average for CA1 is 77.6. The full report card is available in the gallery below.",
    ],
    highlights: ["Mathematics: A (84)", "English: A (81)", "Core subject average: 77.6 (CA1)"],
    gallery: [],
  },
  {
    id: "grade-7", num: "1.1.2", section: "academics", group: "coursework",
    title: "Grade 7", org: "ACS Jakarta — Secondary", period: "2025 – 2026", year: 2025,
    stat: { value: "80.9", label: "core subject average" },
    summary: "A* and A grades in every subject in my first year of secondary school, with a core subject average of 80.9.",
    description: [
      "Moving up to secondary school brings more subjects, more teachers and higher expectations. I met that step up by earning A* and A grades in every single subject during Grade 7.",
      "I finished the year with a core subject average of 80.9. My Grade 7 report cards are available in the gallery below.",
    ],
    highlights: ["A* and A in all subjects", "Core subject average: 80.9"],
    gallery: [],
  },
  {
    id: "grade-6", num: "1.1.3", section: "academics", group: "coursework",
    title: "Grade 6", org: "ACS Jakarta — Primary", period: "2024 – 2025", year: 2024,
    summary: "My final year of primary school — a Top Student (top 10%) of the grade and a perfect Cambridge Checkpoint.",
    description: [
      "Grade 6 was my final year of primary school, and my strongest yet. I was recognized as a Top Student of the grade — in the top 10% of more than 70 students — was named the Top Student in Global Perspectives, and finished the year with a perfect score on the Cambridge Primary Checkpoint.",
      "My Grade 6 report card is available in the gallery below. The awards from this year each have their own page under Awards.",
    ],
    highlights: ["Top Student — top 10% of 70+ students", "Top Student — Global Perspectives", "Cambridge Primary Checkpoint: 50/50 in all 3 subjects"],
    gallery: [],
  },
  {
    id: "grade-5", num: "1.1.4", section: "academics", group: "coursework",
    title: "Grade 5", org: "ACS Jakarta — Primary", period: "2023 – 2024", year: 2023,
    summary: "The year I was first recognized as a Top Student — in the top 10% of my grade.",
    description: [
      "In Grade 5 I was recognized as a Top Student of the grade — in the top 10% of more than 70 students — a result I would repeat the following year.",
      "My Grade 5 report card is available in the gallery below.",
    ],
    highlights: ["Top Student — top 10% of 70+ students"],
    gallery: [],
  },

  /* ---- 1.2 Awards ---- */
  {
    id: "cambridge-checkpoint", num: "1.2.1", section: "academics", group: "awards",
    title: "Perfect Score on Cambridge Primary Checkpoint", org: "Cambridge Assessment International Education", period: "2024 – 2025", year: 2024,
    stat: { value: "50/50", label: "on all three subjects" },
    summary: "A perfect 50 out of 50 in all three subjects, with Gold for Global Perspectives.",
    description: [
      "The Cambridge Primary Checkpoint is an international assessment taken at the end of primary school by students in Cambridge schools around the world. It assesses English, Mathematics and Science, and gives schools and families an external benchmark of how a student compares internationally.",
      "In May 2025 I scored a perfect 50/50 — rated “Outstanding” — in all three subjects: English, Mathematics and Science. I was also awarded Gold for Global Perspectives, the subject in which I was named Top Student that same year.",
      "My results, certificates and photos — along with the school’s Instagram post celebrating the result — are below.",
    ],
    highlights: ["English: Outstanding (50/50)", "Mathematics: Outstanding (50/50)", "Science: Outstanding (50/50)", "Gold for Global Perspectives"],
    badges: ["Perfect Score", "Gold"],
    links: [{ label: "View the post on Instagram", url: "https://www.instagram.com/p/DMrqszVzM7r/" }],
    gallery: [],
  },
  {
    id: "grade-6-top-student", num: "1.2.2", section: "academics", group: "awards",
    title: "Grade 6 Top Student", org: "ACS Jakarta — Primary", period: "2024 – 2025", year: 2024,
    summary: "Top Student of Grade 6, in the top 10% of more than 70 students.",
    description: [
      "At the end of primary school, I was recognized as one of the Top Students of Grade 6 — placing me in the top 10% of a grade of more than 70 students.",
      "It was the second year running that I earned the award, after being named a Top Student in Grade 5.",
    ],
    highlights: ["Top 10% of 70+ students", "Second consecutive year"],
    badges: ["Top Student"],
    gallery: [],
  },
  {
    id: "grade-6-top-gp", num: "1.2.3", section: "academics", group: "awards",
    title: "Grade 6 Top Student — Global Perspectives", org: "ACS Jakarta — Primary", period: "2024 – 2025", year: 2024,
    summary: "Top Student in Global Perspectives — the subject where I later earned Gold on the Cambridge Checkpoint.",
    description: [
      "Global Perspectives is the Cambridge subject that teaches students to research global issues, weigh different viewpoints, work in teams and reflect on what they learn. I was named Top Student in the subject for Grade 6.",
      "The same skills led to real projects: with the ACS Global Perspectives team I organized a seminar and donation drive on the ethics of fast fashion, and I earned Gold for Global Perspectives on the Cambridge Primary Checkpoint.",
    ],
    highlights: ["Top Student — Global Perspectives", "Gold for GP on Cambridge Checkpoint"],
    badges: ["Top Student"],
    gallery: [],
  },
  {
    id: "grade-5-top-student", num: "1.2.4", section: "academics", group: "awards",
    title: "Grade 5 Top Student", org: "ACS Jakarta — Primary", period: "2023 – 2024", year: 2023,
    summary: "Top Student of Grade 5, in the top 10% of more than 70 students.",
    description: [
      "In Grade 5 I was named one of the Top Students of the grade — in the top 10% of more than 70 students.",
      "I received the Academic Achievement Award (Grade V, Top Student) at the Primary Academic Awards Presentation on 27 August 2024 — the first of two consecutive Top Student awards.",
    ],
    highlights: ["Top 10% of 70+ students"],
    badges: ["Top Student"],
    gallery: [],
  },

  /* ---- 1.3 Debate ---- */
  {
    id: "wsc-2025-regional", num: "1.3.1", section: "academics", group: "debate",
    title: "World Scholar’s Cup — 2025 Regional Round, Jakarta", org: "World Scholar’s Cup · Junior Division", location: "Jakarta, Indonesia", period: "2025 – 2026", year: 2025,
    summary: "Qualified for the Global Round for the second year running, with medals in Debate and Writing.",
    description: [
      "The World Scholar’s Cup is an international academic tournament in which teams of three compete in four events — Team Debate, Collaborative Writing, the Scholar’s Challenge (a multiple-choice test) and the Scholar’s Bowl (a team quiz) — all built around one shared theme that changes every year.",
      "Competing in the Junior Division at the 2025 Jakarta Regional Round, I earned silver and gold medals in Debate, Collaborative Writing and Individual Writing, and qualified for the Global Round for the second consecutive year.",
      "My certificates, photos and qualification letter are below.",
    ],
    highlights: ["Qualified for the Global Round", "Silver and gold medals in Debate, Collaborative and Individual Writing"],
    badges: ["Global Qualifier"],
    gallery: [],
  },
  {
    id: "wsc-2024-global", num: "1.3.2", section: "academics", group: "debate",
    title: "World Scholar’s Cup — 2024 Global Round, Bangkok", org: "World Scholar’s Cup · Junior Division", location: "Bangkok, Thailand", period: "2024", year: 2024,
    stat: { value: "1st", label: "Overall Team, Global Round" },
    summary: "First Place Trophy for Overall Team across all four categories — and a place in the Tournament Final Round at Yale.",
    description: [
      "The Global Rounds bring together the strongest teams from regional rounds around the world. At the Global Round in Bangkok, my teammates and I won the First Place Trophy for Overall Team — the top team result across all four events combined.",
      "The result qualified them for the Tournament Final Round at Yale University in the United States, the final stage of the World Scholar’s Cup season.",
      "Individually, I earned silver and gold medals in Individual Debate, Team Debate and as a Challenge Scholar.",
    ],
    highlights: [
      "First Place Trophy — Overall Team, across all four categories",
      "Qualified for the Tournament Final Round at Yale University, USA",
      "Silver and gold medals in Individual Debate, Team Debate and Challenge Scholar",
    ],
    badges: ["1st Place", "Yale Qualifier"],
    gallery: [],
  },
  {
    id: "wsc-2024-regional", num: "1.3.3", section: "academics", group: "debate",
    title: "World Scholar’s Cup — 2024 Regional Round, Jakarta", org: "World Scholar’s Cup · Junior Division", location: "Jakarta, Indonesia", period: "2024 – 2025", year: 2024,
    summary: "Three team trophies and medals in all four events — the round that earned my first ticket to the Global Round.",
    description: [
      "My first season in the Junior Division started strongly at the Jakarta Regional Round. My team took home three trophies: Third Place in Writing, Fourth Place Overall across all four categories, and Fifth Place in the Scholar’s Challenge.",
      "I also won silver and gold medals in Debate, Writing, the Scholar’s Bowl and the Scholar’s Challenge, and qualified for the Global Round in Bangkok.",
    ],
    highlights: [
      "Third Place Trophy — Writing Team",
      "Fourth Place Trophy — Overall Team, across all four categories",
      "Fifth Place Trophy — Challenge Team",
      "Silver and gold medals in Debate, Writing, Bowl and Challenge Scholar",
    ],
    badges: ["3 Trophies"],
    gallery: [],
  },
  {
    id: "wsc-2023-regional", num: "1.3.4", section: "academics", group: "debate",
    title: "World Scholar’s Cup — 2023 Regional Round, Jakarta", org: "World Scholar’s Cup · Skittles Division", location: "Jakarta, Indonesia", period: "2023 – 2024", year: 2023,
    summary: "My first World Scholar’s Cup: Top School Scholar for ACS Jakarta, with gold in Debate and Subject.",
    description: [
      "The Skittles Division is the World Scholar’s Cup’s division for younger scholars. Competing in my first tournament at the Jakarta Regional Round, I was named Top School Scholar for ACS Jakarta — the highest-scoring student from my school.",
      "I won gold medals in Debate and in a subject event, and a silver medal in Team Debate — the start of a four-season run in the competition.",
    ],
    highlights: ["Top School Scholar — ACS Jakarta", "Gold medals in Debate and Subject", "Silver medal in Team Debate"],
    badges: ["Top School Scholar"],
    gallery: [],
  },

  /* ---- 1.4 Writing ---- */
  {
    id: "writing-grade-8", num: "1.4.1", section: "academics", group: "writing",
    title: "Grade 8 Writing Samples — Graded", org: "ACS Jakarta — Secondary", period: "2026 – 2027", year: 2026,
    summary: "Five graded pieces across English, Geography and History.",
    description: [
      "In Grade 8 my writing reaches beyond English class. This page collects five graded pieces, each shown with my teacher’s marks and feedback.",
      "In English I wrote a narrative and a news report; in Geography, my CA2 written work and test; and in History, my CA1 written assessment.",
    ],
    highlights: ["English — narrative", "English — news report", "Geography — CA2 written work and test", "History — CA1"],
    gallery: [],
  },
  {
    id: "writing-grade-7", num: "1.4.2", section: "academics", group: "writing",
    title: "Grade 7 Writing Sample — Graded", org: "ACS Jakarta — Secondary", period: "2025 – 2026", year: 2025,
    summary: "A graded piece of writing from Grade 7, with teacher feedback.",
    description: [
      "A graded writing assignment from my first year of secondary school, shown with my teacher’s marks and feedback.",
      "Writing is one of the threads that runs through my work — from Collaborative and Individual Writing medals at the World Scholar’s Cup to the scripts and slides behind my community campaigns.",
    ],
    gallery: [],
  },
  {
    id: "writing-grade-6", num: "1.4.3", section: "academics", group: "writing",
    title: "Grade 6 Writing Sample — Graded", org: "ACS Jakarta — Primary", period: "2024 – 2025", year: 2024,
    summary: "A graded piece of writing from my final year of primary school.",
    description: [
      "A graded writing assignment from Grade 6, shown with my teacher’s marks and feedback.",
      "This was the same year my team took Third Place in Writing at the World Scholar’s Cup Jakarta Regional Round.",
    ],
    gallery: [],
  },
  {
    id: "primary-writing-competition", num: "1.4.4", section: "academics", group: "writing",
    title: "Primary Writing Competition", org: "ACS Jakarta — Primary", period: "Primary school", year: null, needsInfo: true,
    summary: "Taking part in the primary school writing competition.",
    description: [
      "I took part in the primary school writing competition at ACS Jakarta. Photos from the competition are below; more details about my entry will be added soon.",
    ],
    gallery: [],
  },

  /* ---- 1.5 Environment: Ethics of Fast Fashion ---- */
  {
    id: "fast-fashion-seminar", num: "1.5.1", section: "academics", group: "fast-fashion",
    title: "Seminar: The Ethics of Fast Fashion", org: "ACS Global Perspectives team", period: "2025", year: 2025,
    stat: { value: "4", label: "steps: seminar → donations → video → recognition" },
    summary: "A seminar explaining the hidden costs of cheap, fast-changing clothes — to people and to the planet.",
    description: [
      "Fast fashion is the business of producing trendy clothes very quickly and very cheaply. It makes clothing affordable, but it also creates huge amounts of textile waste, uses large amounts of water and energy, and often relies on low-paid garment workers.",
      "Together with the ACS Global Perspectives team, I turned this research topic into action, starting with a seminar event on the ethics of fast fashion — what it costs, who pays, and what young people can do differently.",
      "The seminar was the first step of a four-part project: it was followed by a donation drive, a video on social media, and recognition from the school. The poster for the seminar and donation drive is below.",
    ],
    highlights: ["Researched the social and environmental costs of fast fashion", "Seminar event", "First step of a four-part campaign"],
    gallery: [],
  },
  {
    id: "fast-fashion-donation", num: "1.5.2", section: "academics", group: "fast-fashion",
    title: "Donation Drive", org: "ACS Global Perspectives team", period: "2025", year: 2025,
    summary: "Turning awareness into action with a donation drive.",
    description: [
      "After the seminar, the team organized a donation drive to turn awareness into action.",
      "Two classmates and I recorded a video, “Evidence of Action: Seminar and Donation”, documenting the seminar and the donation drive from start to finish. The video and photos are below.",
    ],
    highlights: ["Donation drive", "“Evidence of Action” video documenting the project"],
    gallery: [],
  },
  {
    id: "fast-fashion-video", num: "1.5.3", section: "academics", group: "fast-fashion",
    title: "Raising Awareness on Social Media", org: "YouTube", period: "2025", year: 2025,
    summary: "“Truth Behind Trends: The Ethics of Fast Fashion” — a video to take the message beyond school.",
    description: [
      "To reach people beyond school, the project shared a YouTube video titled “Truth Behind Trends: The Ethics of Fast Fashion”, explaining the issue in a way anyone could share.",
    ],
    highlights: ["YouTube video: “Truth Behind Trends: The Ethics of Fast Fashion”"],
    needsInfo: true,
    gallery: [],
  },
  {
    id: "fast-fashion-recognition", num: "1.5.4", section: "academics", group: "fast-fashion",
    title: "Recognition by ACS", org: "ACS Jakarta", period: "2025", year: 2025,
    summary: "The project was featured by ACS Jakarta on Instagram.",
    description: [
      "ACS Jakarta recognized the Ethics of Fast Fashion project by featuring it on the school’s official Instagram account.",
    ],
    highlights: ["Featured on the ACS Jakarta Instagram"],
    links: [{ label: "Watch the reel on Instagram", url: "https://www.instagram.com/reel/DPD7uUGkofk/" }],
    gallery: [],
  },

  /* ---- 1.6 Entrepreneurship & Investment ---- */
  {
    id: "ac-investment-club", num: "1.6.1", section: "academics", group: "entrepreneurship",
    title: "AC Investment & Entrepreneurship Club", org: "ACS Jakarta · Co-Curricular Activity", period: "2025 – Present", year: 2025,
    role: "Active member · Applying for Treasury role", stat: { value: "6", label: "business & investing projects" },
    summary: "Business plans, investor debates, case competitions and virtual trading — and applying for the club’s Treasury role.",
    description: [
      "In the Entrepreneurship and AC Investment club, I learn how businesses are planned, funded and run — by actually doing it. I am an active member and am applying for the club’s Treasury role.",
      "For the school’s United Nations Day charity fair, I led a team of three to develop a business plan within a fixed budget. I have argued for and against business ideas in a Business Investor Debate, competed in a Business Case Competition, and presented a case study on an insurance company expanding into Southeast Asia.",
      "On the investing side I completed an investment research project, “Big Hero 6”, and use Stockbit to practice virtual trading — learning how markets move without risking real money.",
    ],
    highlights: [
      "Led a team of 3 to build a business plan for the UN Day charity fair",
      "Business Investor Debate",
      "Business Case Competition",
      "Investment Research Project — “Big Hero 6”",
      "Virtual trading on Stockbit",
      "Case study: an insurance company expanding into Southeast Asia",
    ],
    badges: ["Team Lead"],
    gallery: [],
  },
  {
    id: "fintech-camp", num: "1.6.2", section: "academics", group: "entrepreneurship",
    title: "Financial Technology Camp", org: "Sekolah Pelita Harapan Lippo Village · SpeakUp Academy", location: "Lippo Village, Tangerang", period: "2025", year: 2025,
    summary: "“Financial Technology for Young Moguls” — two weeks of fintech and entrepreneurship, ending with a team investment pitch.",
    description: [
      "I completed “SpeakUp Camp: Financial Technology for Young Moguls”, a two-week camp in the Sekolah Pelita Harapan (SPH) Lippo Village Summer Program 2025, run with SpeakUp Academy for students aged 9 to 16. The program focused on how technology is used in business, digital finance and entrepreneurship.",
      "Working in a team of five, I helped develop a business plan and presented it as an Investment Pitch at the end of the camp, and received a Certificate of Completion.",
    ],
    highlights: ["Two-week summer camp", "Technology, digital finance and entrepreneurship", "5-member team Investment Pitch"],
    gallery: [],
  },

  /* =========================================================== 2.0 SERVICE */
  /* ---- 2.1 School ---- */
  {
    id: "vice-captain", num: "2.1.1", section: "service", group: "school",
    title: "Student Government: Primary School Vice Captain", org: "Primary Student Council · ACS Jakarta", period: "Aug – Dec 2024", year: 2024,
    role: "Elected Vice Captain", badges: ["Elected"],
    summary: "Campaigned for School Captain and was elected Vice Captain — stepping in to lead whenever the Captain was away.",
    description: [
      "I ran for School Captain of the primary school, preparing a campaign and speaking to students about what I would do in the role. I was elected School Vice Captain.",
      "As Vice Captain I took on the Captain’s responsibilities whenever the School Captain was absent — delivering public addresses at school events and making announcements to the whole primary school.",
      "My farewell message as Vice School Captain was published in the primary school yearbook, and my service was recognized with a Certificate of Recognition from ACS Jakarta.",
    ],
    highlights: ["Campaigned for School Captain", "Elected School Vice Captain (Aug – Dec 2024)", "Delivered public addresses and announcements", "Message published in the primary yearbook"],
    gallery: [],
  },
  {
    id: "head-of-events", num: "2.1.2", section: "service", group: "school",
    title: "Student Government: Head of Events and Projects", org: "Primary Student Council · ACS Jakarta", period: "Feb – Dec 2024", year: 2024,
    summary: "Planned and organized school events and special activity days with the Student Council.",
    description: [
      "As Head of Events and Projects, I worked with the Primary Student Council Committee to plan and organize school events and special activity days — from the first idea to the day itself.",
    ],
    highlights: ["Planned school events and special activity days", "Worked with the Primary Student Council Committee", "Certificate of Recognition from ACS Jakarta"],
    gallery: [],
  },
  {
    id: "paskibra-conductor", num: "2.1.3", section: "service", group: "school",
    title: "Paskibra: National Songs Conductor", org: "Independence Day Ceremony · ACS Jakarta", period: "2025", year: 2025,
    stat: { value: "700+", label: "audience members" }, badges: ["Paskibra"],
    summary: "Conducted “Indonesia Raya” for 700+ students, parents and teachers, as part of the Independence Day flag-raising troop.",
    description: [
      "Paskibra (Pasukan Pengibar Bendera) is the flag-raising troop at the heart of every Indonesian Independence Day ceremony on 17 August. Members train for weeks to perform precise, perfectly synchronized marching drills.",
      "I was selected for my school’s Paskibra troop, and was given the role of conductor: I led the national anthem “Indonesia Raya” and the national songs for a campus-wide audience of more than 700 primary and secondary students, parents and teachers.",
    ],
    highlights: ["Selected for the Paskibra flag-raising troop", "Conducted “Indonesia Raya” and national songs", "Audience of 700+"],
    gallery: [],
  },

  /* ---- 2.2 Environment ---- */
  {
    id: "waste-sorting", num: "2.2.1", section: "service", group: "environment",
    title: "Waste Sorting Awareness — “Pentingnya Pemilahan Sampah”", org: "Neighborhood community", period: "2026 – Present", year: 2026,
    role: "Organizer", stat: { value: "5", label: "streets of neighbors joined" },
    summary: "Organized a neighborhood event on why — and how — to sort household waste, joined by neighbors from five streets.",
    description: [
      "When household rubbish is all mixed together, recycling and composting become much harder. I organized a neighborhood event called “Pentingnya Pemilahan Sampah” — The Importance of Sorting Waste — to show my neighbors how separating organic waste, recyclables and residual waste at home makes a real difference.",
      "The event was joined by neighbors from five streets. Slides, posters and photos from the event will be shown below.",
    ],
    highlights: ["Organized a neighborhood awareness event", "Joined by neighbors from 5 streets", "Slides and posters on sorting waste at home"],
    gallery: [],
  },
  {
    id: "retail-green-rubric", num: "2.2.2", section: "service", group: "environment",
    title: "Retail Green Rubric", org: "Environment project", period: "2026", year: 2026, needsInfo: true,
    summary: "A project on how shops can be measured — and improved — for their environmental impact, including green store visits.",
    description: [
      "A rubric is a scoring guide. A “green rubric” for retail sets out clear criteria for how environmentally friendly a shop is — for example how it handles packaging, energy and waste.",
      "As part of the project I visited retail stores to see their green practices first-hand. Photos from the store visits are below; more details of the project will be added soon.",
    ],
    gallery: [],
  },
  {
    id: "carbon-credit", num: "2.2.3", section: "service", group: "environment",
    title: "Carbon Credit", org: "Environment program", period: "2026", year: 2026, needsInfo: true,
    summary: "Learning how carbon credits put a price on reducing emissions — including a company visit to Perhutani.",
    description: [
      "A carbon credit represents one tonne of carbon dioxide that has been reduced or removed from the atmosphere. Carbon credits are one of the tools used to fund forest protection and cleaner energy.",
      "The program included a company visit to Perhutani, Indonesia’s state forestry company, which manages large areas of forest on Java. Photos from the visit are below; more details will be added soon.",
    ],
    gallery: [],
  },

  /* ---- 2.3 Elderly Care Home ---- */
  {
    id: "elderly-tech", num: "2.3.1", section: "service", group: "elderly",
    title: "Craft & Music Appreciation; Use of Technology Devices", org: "Dementia care center", period: "2026 – Present", year: 2026,
    role: "Lead Volunteer",
    summary: "Leading regular visits: crafts, music — and teaching residents to use tablets and smartphones to stay in touch with family.",
    description: [
      "As Lead Volunteer, I invite other volunteers and regularly visit a dementia care center. Together we help residents with crafts and music appreciation sessions.",
      "I also teach residents how to use technology: checking the news on a tablet, and using a smartphone to send messages and take calls — so they can stay connected with their friends and family members.",
    ],
    highlights: ["Lead Volunteer — invites and organizes other volunteers", "Crafts and music appreciation", "Teaching tablets and smartphones"],
    gallery: [],
  },
  {
    id: "elderly-holiday", num: "2.3.2", section: "service", group: "elderly",
    title: "Visit to a Senior Home", org: "Senior home · with the Student Council", period: "2025", year: 2025,
    role: "Lead Volunteer",
    summary: "A student council trip to a senior home before the holiday season — helping residents write cards to their families.",
    description: [
      "Before the holiday season, I joined a student council trip to a senior home. I helped residents write cards to their friends and family — so that no one was left out of the season’s greetings.",
    ],
    highlights: ["Student council trip to a senior home", "Holiday card-writing with residents"],
    gallery: [],
  },
  {
    id: "elderly-companionship", num: "2.3.3", section: "service", group: "elderly",
    title: "Companionship", org: "Elderly Care Home · with the Primary Student Council and Social Impact Society Club", period: "2024", year: 2024,
    summary: "My first visits: chatting, singing and playing games with residents.",
    description: [
      "My first visits to the elderly care home were with the Primary Student Council and the Social Impact Society Club. We provided companionship to the residents by chatting, singing together, and playing card and board games.",
      "Those first visits grew into the lead volunteer role I hold today.",
    ],
    highlights: ["Chatting and singing with residents", "Card and board games", "With the Student Council and Social Impact Society Club"],
    gallery: [],
  },

  /* ---- 2.4 Islam ---- */
  {
    id: "ramadhan-iftar", num: "2.4.1", section: "service", group: "islam",
    title: "Annual Ramadhan Blessing — Iftar Meal Box", org: "Community initiative", period: "2026 – Present", year: 2026,
    role: "Coordinator",
    summary: "Preparing iftar meal boxes for breaking the fast, distributed to mosques in several areas.",
    description: [
      "During Ramadhan, Muslims fast from dawn until sunset and break the fast together at iftar. Sharing iftar with others is a cherished act of kindness.",
      "As coordinator, I prepare iftar meal boxes — snacks, drinks and meals for breaking the fast — and distribute them to mosques in a number of areas.",
    ],
    highlights: ["Coordinator", "Iftar meal boxes", "Distributed to mosques in several areas"],
    gallery: [],
  },
  {
    id: "ramadhan-hamper", num: "2.4.2", section: "service", group: "islam",
    title: "Annual Ramadhan Blessing — Hamper", org: "Community initiative", period: "2025", year: 2025,
    role: "Volunteer",
    summary: "Ramadhan hampers with dates, prayer clothes, prayer mats and books.",
    description: [
      "I helped prepare Ramadhan hampers containing dates, prayer clothes, a prayer mat and a book, and distributed them to neighbors, extended family and people in need.",
    ],
    highlights: ["Dates, prayer clothes, prayer mats and books", "For neighbors, family and those in need"],
    gallery: [],
  },
  {
    id: "friday-blessing", num: "2.4.3", section: "service", group: "islam",
    title: "Friday’s Blessing (Jum’at Barokah) — Snack Box", org: "Community initiative", period: "2024", year: 2024,
    role: "Volunteer",
    summary: "Snack boxes for worshippers after Friday midday prayer at the neighborhood mosque.",
    description: [
      "Jum’at Barokah — “blessed Friday” — is a tradition of sharing food and kindness on Fridays. I prepared bags of snacks and drinks and gave them to people who performed the midday Friday prayer at a nearby mosque.",
    ],
    highlights: ["Weekly on Fridays", "Snacks and drinks for worshippers"],
    gallery: [],
  },

  /* =========================================================== 3.0 ATHLETICS */
  {
    id: "acs-football-girls", num: "3.1", section: "athletics", group: "soccer",
    title: "ACS Football Girls", org: "ACS Jakarta · Co-Curricular Activity", period: "Present", year: 2026, role: "Secondary Girls team",
    summary: "Plays for the ACS Secondary Girls football team, with practice twice a week after school.",
    description: [
      "I am a member of the ACS Football Secondary Girls team and train with the team twice a week after school.",
      "Alongside my school team I have weekly one-on-one and small-group private coaching at home or at a nearby park, working on individual skills.",
    ],
    highlights: ["Secondary Girls team", "Practice twice weekly", "Plus weekly private coaching"],
    gallery: [],
  },
  {
    id: "french-football-academy", num: "3.1", section: "athletics", group: "soccer",
    title: "French Football Academy (3F)", org: "3F Soccer Club", period: "Present", year: 2026, role: "Club member",
    summary: "Weekend training at an official soccer school under the French Football Federation.",
    description: [
      "3F is an official soccer training school under the French Football Federation (FFF).",
      "I am a member of the club and train during weekend sessions.",
    ],
    highlights: ["Official training school under the French Football Federation", "Weekend sessions"],
    gallery: [],
  },
  {
    id: "total-football-school", num: "3.1", section: "athletics", group: "soccer",
    title: "Total Football School (TFS)", org: "TFS Soccer Club", period: "2025", year: 2025, role: "Club member",
    summary: "Weekend training at a football school inspired by Dutch Total Football.",
    description: [
      "“Total Football” is the Dutch philosophy in which every player can play in any position and the whole team attacks and defends together. TFS soccer club builds its training around that idea.",
      "I was a member of TFS and trained during weekend sessions.",
    ],
    highlights: ["Dutch Total Football philosophy", "Weekend sessions"],
    gallery: [],
  },
  {
    id: "swimming", num: "3.2", section: "athletics", group: "swimming",
    title: "ACS Primary Swimming Team", org: "ACS Jakarta · Co-Curricular Activity", period: "2025", year: 2025, role: "Team member",
    summary: "Member of the primary swimming team, practicing twice a week after school.",
    description: [
      "I was a member of the ACS Primary swimming team and trained twice a week after school — building the stamina and discipline that carry over into my football.",
    ],
    highlights: ["Primary swimming team", "Training twice weekly"],
    gallery: [],
  },
  {
    id: "taekwondo", num: "3.3", section: "athletics", group: "taekwondo",
    title: "ACS Primary Taekwondo", org: "ACS Jakarta · Co-Curricular Activity", period: "2023 – 2024", year: 2023,
    badges: ["Green Belt"],
    summary: "Trained with the primary taekwondo club and earned my Green Belt.",
    description: [
      "Taekwondo is a Korean martial art known for its kicks, and for its focus on respect, self-control and perseverance. Students progress through colored belts as they master new techniques.",
      "I trained with the ACS Primary taekwondo club and earned my Green Belt.",
    ],
    highlights: ["Earned Green Belt"],
    gallery: [],
  },

  /* =========================================================== 4.0 ARTS & MUSIC */
  /* ---- 4.1 Painting ---- */
  {
    id: "burning-borneo", num: "4.1", section: "arts", group: "painting",
    title: "“Paradise Lost”", org: "Acrylic on canvas", period: "Present", year: 2026,
    summary: "A painting to raise funds and awareness for communities affected by toxic haze from forest fires in Kalimantan.",
    description: [
      "Forest and peatland fires in Kalimantan send thick, toxic haze across the region, harming the health of local communities — especially children and the elderly.",
      "“Paradise Lost” is my acrylic painting of a burning forest, with an orangutan silhouetted against the flames — dedicated to raising awareness of the issue and raising funds for the people affected.",
      "Photos of me painting it in the studio are in the gallery below.",
    ],
    highlights: ["Acrylic on canvas", "A burning Bornean forest and its orangutan", "Awareness and fundraising for haze-affected communities"],
    gallery: [],
  },
  {
    id: "mothers-love", num: "4.1", section: "arts", group: "painting",
    title: "“Forget Me Not”", org: "Oil on canvas", period: "Present", year: 2026,
    summary: "An oil painting of my father and uncle on graduation day, honoring their mother.",
    description: [
      "I painted this oil portrait from a photograph taken on my father’s graduation day. It shows my father and his brother, and the love and gratitude they feel for their mother — my grandmother — who now lives with dementia.",
      "The title is the message: even as memories fade, the love between a mother and her sons is never forgotten.",
    ],
    highlights: ["Oil on canvas", "Interpreted from a family photograph"],
    gallery: [],
  },
  {
    id: "painting-collection", num: "4.1", section: "arts", group: "painting",
    title: "Painting — Collection from the Past", org: "Acrylic on canvas", period: "2024 – 2025", year: 2024,
    summary: "Landscapes and a cherry-blossom waterfall, still life, pop art pet portraits, sunset seascapes and flowers.",
    description: [
      "Before my recent pieces, I explored a wide range of subjects and styles in acrylic: landscapes — including a waterfall framed by cherry blossoms — a still life of oranges, colorful pop-art portraits of pets, sunset seascapes and floral still life.",
    ],
    highlights: ["Landscapes — cherry blossom waterfall", "Oranges still life", "Pop art pet portraits", "Sunset seascapes", "Floral still life"],
    gallery: [],
  },

  /* ---- 4.2 Pottery ---- */
  {
    id: "teapot-cups", num: "4.2", section: "arts", group: "pottery",
    title: "Teapot and Cups", org: "Ceramics · electric and manual wheel", period: "Present", year: 2026,
    summary: "A matching teapot set thrown on the electric and manual wheel.",
    description: [
      "A teapot is one of the hardest things to make on the potter’s wheel: the body, lid, spout and handle are made separately and have to fit together — and pour without dripping.",
      "I threw my teapot and cups using both the electric and the manual wheel.",
    ],
    highlights: ["Electric and manual wheel"],
    gallery: [],
  },
  {
    id: "cookie-platters", num: "4.2", section: "arts", group: "pottery",
    title: "Cookie Platters", org: "Ceramics · slabbing, hand-building and pinching", period: "Present", year: 2026,
    summary: "A crescent-moon cookie platter, a three-sectional server and a snacks platter — slabbed, hand-built and pinched.",
    description: [
      "For my platters I used hand-building techniques: a Crescent Cookies platter made by slabbing — rolling clay into flat sheets and shaping it — and an assorted snacks platter made with hand-building and pinching.",
    ],
    highlights: ["Crescent Moon Cookies platter — slabbing", "Three-sectional server", "Assorted snacks platter — hand-built and pinched"],
    gallery: [],
  },
  {
    id: "keychains-figurines", num: "4.2", section: "arts", group: "pottery",
    title: "Keychains and Figurines", org: "Ceramics · press-molding, carving, hand-building", period: "2024 – Present", year: 2026,
    summary: "Small ceramic pieces: carved keychains and hand-built animal figurines.",
    description: [
      "Small pieces need careful detail. I made ceramic keychains using press-molding and carving, and a series of animal figurines using hand-building and pinching. I have also hand-built ceramic drink stirrers.",
    ],
    highlights: ["Keychains — press-molding and carving", "Animal figurines — hand-built and pinched", "Drink stirrers — hand-built"],
    gallery: [],
  },
  {
    id: "pitcher", num: "4.2", section: "arts", group: "pottery",
    title: "Pitcher", org: "Ceramics · manual wheel", period: "2024 – 2025", year: 2024,
    summary: "A pitcher thrown on the manual wheel.",
    description: [
      "I threw this pitcher on the manual wheel, shaping the spout and attaching the handle by hand.",
    ],
    highlights: ["Manual wheel"],
    gallery: [],
  },
  {
    id: "pottery-collection", num: "4.2", section: "arts", group: "pottery",
    title: "Pottery — Collection from the Past", org: "Ceramics", period: "2024 – 2025", year: 2024,
    summary: "A bowl from Fayoum, decorative pieces, a flower vase and press-molded calligraphy tiles.",
    description: [
      "My earlier ceramic work includes a flower vase thrown on the manual wheel and calligraphy and decorative tiles made with press-molding.",
    ],
    highlights: ["Bowl (Fayoum)", "Decorative pieces", "Flower vase — manual wheel", "Calligraphy and decorative tiles — press-molding"],
    gallery: [],
  },

  /* ---- 4.3 Batik Tulis ---- */
  {
    id: "batik-flowers", num: "4.3", section: "arts", group: "batik",
    title: "Batik Tulis — Flowers", org: "Hand-drawn batik", period: "2023", year: 2023,
    summary: "Flower motifs drawn in hot wax with a canting — the traditional way of making batik.",
    description: [
      "Batik tulis (“written batik”) is the traditional, fully hand-made form of Indonesian batik, recognized by UNESCO as part of the world’s intangible cultural heritage. The design is drawn onto cloth with hot wax using a small copper pen called a canting; the cloth is then dyed, and the wax keeps the drawn lines from taking the color.",
      "I made batik tulis pieces with flower motifs. Photos and videos of the process are below.",
    ],
    highlights: ["Hand-drawn with a canting and hot wax", "Flower motifs"],
    gallery: [],
  },

  /* ---- 4.4 Music ---- */
  {
    id: "digital-music", num: "4.4", section: "arts", group: "music",
    title: "Digital Music", org: "Self-directed", period: "Present", year: 2026,
    summary: "Producing electronic beats and learning digital music software.",
    description: [
      "I develop beats in the electronic music genre and am learning a range of digital music software — building tracks layer by layer, from drums and bass to melody.",
      "Audio samples of my tracks will be added here.",
    ],
    highlights: ["Electronic music beats", "Digital music software"],
    gallery: [],
  },
  {
    id: "piano", num: "4.4", section: "arts", group: "music",
    title: "Piano", org: "The Resonanz Music Studio", period: "2024 – 2025", year: 2024,
    summary: "Weekly private coaching, with recitals at the neighborhood community center.",
    description: [
      "I trained at The Resonanz Music Studio with weekly private coaching, and performed in recitals at the neighborhood community center.",
      "Videos of my playing will be added here.",
    ],
    highlights: ["Weekly private coaching", "Recitals at the community center"],
    gallery: [],
  },

  /* =========================================================== 5.0 INTERESTS */
  {
    id: "travel-international", num: "5.1.1", section: "interests", group: "travel",
    title: "Travel — International", org: "Travel & Nature", period: "", year: null,
    summary: "From Saudi Arabia and Türkiye to Egypt, Australia, Southeast Asia and the United States.",
    description: [
      "Traveling has shown me how differently people live, eat, pray and celebrate — and how much they have in common. It feeds directly into my Global Perspectives work.",
      "Photos from each destination are below.",
    ],
    list: [
      { title: "Saudi Arabia", text: "Makkah · Madinah" }, { title: "Türkiye", text: "Istanbul · Cappadocia" }, { title: "Egypt", text: "Cairo · Luxor · Fayoum" },
      { title: "Australia", text: "Sydney · Brisbane · Great Ocean Road" }, { title: "Singapore", text: "" }, { title: "Thailand", text: "Bangkok · Phuket" },
      { title: "United States", text: "California · Hawaii · New York" },
    ],
    gallery: [],
  },
  {
    id: "travel-domestic", num: "5.1.2", section: "interests", group: "travel",
    title: "Travel — Domestic", org: "Travel & Nature", period: "", year: null,
    summary: "Exploring Indonesia: Bali, Sumatera’s Lake Toba, Bandung, Jogja and beyond.",
    description: [
      "Indonesia has more than 17,000 islands, and I have been exploring them — from the beaches and waterfalls of Bali to Lake Toba and Samosir in North Sumatera, the highlands around Bandung and the hills of Cisarua.",
      "Photos from each destination are below.",
    ],
    list: [
      { title: "Bali", text: "Beaches and waterfalls" }, { title: "Lombok", text: "" }, { title: "Sumatera", text: "Medan · Samosir · Lake Toba" }, { title: "Bandung", text: "and around Bandung" },
      { title: "Sentul", text: "" }, { title: "Cisarua", text: "" }, { title: "Jogja", text: "" },
    ],
    gallery: [],
  },
  {
    id: "cooking", num: "5.2", section: "interests", group: "cooking",
    title: "Cooking", org: "Cooking & baking classes", period: "", year: null,
    summary: "Classes at Maison Bleu and ABC Cooking — and cooking at home.",
    description: [
      "Cooking is chemistry you can eat. I have taken classes at Maison Bleu and ABC Cooking, learning to follow — and then adapt — recipes.",
    ],
    list: [{ title: "Maison Bleu", text: "Cooking class" }, { title: "ABC Cooking", text: "Rocher cake · vol-au-vent" }, { title: "At home", text: "Cooking for the family" }],
    gallery: [],
  },
  {
    id: "reading", num: "5.3", section: "interests", group: "reading",
    title: "Reading", org: "Recent readings", period: "", year: null,
    summary: "Fourteen recent reads — from Holes and Wonder to Things Fall Apart and Their Eyes Were Watching God.",
    description: [
      "I read widely: page-turning mysteries, stories about friendship and growing up, and modern classics from around the world.",
      "My recent shelf mixes favorites from middle school with books usually read much later — Chinua Achebe, Zora Neale Hurston and Joan Didion among them.",
    ],
    list: [
      { title: "A Good Girl’s Guide to Murder", text: "Holly Jackson" }, { title: "Good Girl, Bad Blood", text: "Holly Jackson" },
      { title: "A Heartbreaking Work of Staggering Genius", text: "Dave Eggers" }, { title: "Holes", text: "Louis Sachar" },
      { title: "There’s a Boy in the Girls’ Bathroom", text: "Louis Sachar" }, { title: "Kensuke’s Kingdom", text: "Michael Morpurgo" },
      { title: "Play It as It Lays", text: "Joan Didion" }, { title: "Rebound", text: "Kwame Alexander" }, { title: "Restart", text: "Gordon Korman" },
      { title: "The Bear Came Over the Mountain", text: "Alice Munro" }, { title: "The Boy in the Striped Pyjamas", text: "John Boyne" },
      { title: "Their Eyes Were Watching God", text: "Zora Neale Hurston" }, { title: "Things Fall Apart", text: "Chinua Achebe" }, { title: "Wonder", text: "R. J. Palacio" },
    ],
    gallery: [],
  },
  {
    id: "cinema", num: "5.4", section: "interests", group: "cinema",
    title: "Cinema", org: "Recent watches", period: "", year: null,
    summary: "Ten favourite films — from Interstellar and Dune to Moana and The Devil Wears Prada.",
    description: [
      "Big science-fiction worlds, sharp comedies and animated adventures: these are the films I have enjoyed recently.",
    ],
    list: [
      { title: "Interstellar", text: "" }, { title: "Inception", text: "" }, { title: "Dune: Part One", text: "" }, { title: "Dune: Part Two", text: "" },
      { title: "Project Hail Mary", text: "" }, { title: "10 Things I Hate About You", text: "" }, { title: "The Devil Wears Prada", text: "" },
      { title: "The Devil Wears Prada 2", text: "" }, { title: "Moana", text: "" }, { title: "The Bluey Movie", text: "" },
    ],
    gallery: [],
  },
  {
    id: "amusement-parks", num: "5.5", section: "interests", group: "parks",
    title: "Amusement Parks", org: "Theme parks & water parks", period: "", year: null,
    summary: "Roller coasters, LEGO and water slides in Singapore, the United States and Bandung.",
    description: ["For the thrill of it: theme parks and water parks I have visited."],
    list: [
      { title: "Universal Studios Singapore", text: "" },
      { title: "Six Flags California", text: "" },
      { title: "Six Flags New Jersey", text: "" },
      { title: "Legoland New York", text: "" },
      { title: "Water park — Southbay Shore, California", text: "" },
      { title: "Water park — Wahoo, Bandung", text: "" },
    ],
    gallery: [],
  },
];
