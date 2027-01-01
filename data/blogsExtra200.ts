import type { BlogPost } from "./blogTypes";

// 1. 40 Sri Lankan Cities & Districts — Islandwide Online & Local ICT Classes
const SRI_LANKA_LOCATIONS: { city: string; region: string }[] = [
  { city: "Colombo", region: "Western Province" },
  { city: "Kandy", region: "Central Province" },
  { city: "Jaffna", region: "Northern Province" },
  { city: "Galle", region: "Southern Province" },
  { city: "Matara", region: "Southern Province" },
  { city: "Kurunegala", region: "North Western Province" },
  { city: "Anuradhapura", region: "North Central Province" },
  { city: "Polonnaruwa", region: "North Central Province" },
  { city: "Trincomalee", region: "Eastern Province" },
  { city: "Ampara", region: "Eastern Province" },
  { city: "Kalmunai", region: "Eastern Province" },
  { city: "Vavuniya", region: "Northern Province" },
  { city: "Mannar", region: "Northern Province" },
  { city: "Kilinochchi", region: "Northern Province" },
  { city: "Mullaitivu", region: "Northern Province" },
  { city: "Puttalam", region: "North Western Province" },
  { city: "Chilaw", region: "North Western Province" },
  { city: "Negombo", region: "Western Province" },
  { city: "Gampaha", region: "Western Province" },
  { city: "Kalutara", region: "Western Province" },
  { city: "Ratnapura", region: "Sabaragamuwa Province" },
  { city: "Kegalle", region: "Sabaragamuwa Province" },
  { city: "Badulla", region: "Uva Province" },
  { city: "Bandarawela", region: "Uva Province" },
  { city: "Monaragala", region: "Uva Province" },
  { city: "Hambantota", region: "Southern Province" },
  { city: "Nuwara Eliya", region: "Central Province" },
  { city: "Matale", region: "Central Province" },
  { city: "Dambulla", region: "Central Province" },
  { city: "Kattankudy", region: "Batticaloa District" },
  { city: "Eravur", region: "Batticaloa District" },
  { city: "Valaichchenai", region: "Batticaloa District" },
  { city: "Oddamavadi", region: "Batticaloa District" },
  { city: "Kinniya", region: "Trincomalee District" },
  { city: "Akkaraipattu", region: "Ampara District" },
  { city: "Sammanthurai", region: "Ampara District" },
  { city: "Point Pedro", region: "Jaffna District" },
  { city: "Chavakachcheri", region: "Jaffna District" },
  { city: "Hatton", region: "Nuwara Eliya District" },
  { city: "Nawalapitiya", region: "Kandy District" },
];

const locationBlogs: BlogPost[] = SRI_LANKA_LOCATIONS.map(({ city, region }) => {
  const slugCity = city.toLowerCase().replace(/\s+/g, "-");
  return {
    slug: `online-ict-classes-in-${slugCity}-grades-6-to-13`,
    title: `Best Online ICT Classes in ${city} (${region}) — Grades 6–13`,
    description: `Join live online ICT classes in ${city}, ${region} with Top Bright Academy. Tamil & English medium Grades 6–13, O/L & A/L ICT, HD replays & MCQ exams.`,
    category: "ICT Classes",
    grade: "Grades 6–13",
    readTime: "3 min read",
    publishedAt: "2027-01-01",
    keywords: [
      `ICT classes in ${city}`,
      `online ICT class ${city}`,
      `O/L ICT ${city}`,
      `A/L ICT ${city}`,
      "Top Bright Academy",
    ],
    quickAnswer: `Students in ${city} (${region}) can join Top Bright Academy's live interactive online ICT classes for Grades 6–13 in Tamil and English medium. Taught by Lavanya (BICT Hons, University of Jaffna), every batch includes 24-hour 1080p lesson recordings, auto-marked MCQ exams, and free past papers.`,
    sections: [
      {
        heading: `Why ${city} Students Choose Top Bright Academy`,
        body: `Top Bright Academy brings structured, university-led ICT coaching directly to students in ${city} without travel time.`,
        bullets: [
          `Live interactive classes for Grades 6–9, G.C.E. O/L (Grades 10–11), and G.C.E. A/L (Grades 12–13).`,
          "Dedicated Tamil Medium and English Medium batches aligned with the NIE syllabus.",
          "24/7 Student Portal with HD video replays and instant auto-marked MCQ tests.",
        ],
      },
      {
        heading: "Free Practice Tools & Study Vault Included",
        body: `Even before enrolling, students in ${city} can use our browser-based Number Converter, Logic Gate Simulator, SQL Lab, IPv4 Subnet Calculator, and past paper archive.`,
      },
    ],
    faqs: [
      {
        q: `How do students in ${city} join Top Bright Academy ICT classes?`,
        a: `Register online via our Enroll page (/enroll) or message +94 71 431 6092 on WhatsApp to receive your Student ID and live class link.`,
      },
      {
        q: "Are recorded videos available if I miss a live session?",
        a: "Yes, every live session is uploaded in HD to the Student Portal within 24 hours.",
      },
    ],
    ctaLinks: [
      { label: "Enroll from " + city, href: "/enroll", description: "2027 Junior, O/L & A/L batches open" },
      { label: "Check Weekly Timetable", href: "/timetable", description: "Monday–Saturday class slots" },
      { label: "Try Free ICT Tools", href: "/tools", description: "Practice Binary, Logic Gates & SQL" },
    ],
  };
});

type TopicSeed = {
  slug: string;
  title: string;
  description: string;
  category: BlogPost["category"];
  grade: string;
  keywords: string[];
  quickAnswer: string;
  heading1: string;
  body1: string;
  bullets1: string[];
  heading2: string;
  body2: string;
  faqQ: string;
  faqA: string;
  ctas: BlogPost["ctaLinks"];
};

function buildTopicBlog(t: TopicSeed): BlogPost {
  return {
    slug: t.slug,
    title: t.title,
    description: t.description,
    category: t.category,
    grade: t.grade,
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: t.keywords,
    quickAnswer: t.quickAnswer,
    sections: [
      {
        heading: t.heading1,
        body: t.body1,
        bullets: t.bullets1,
      },
      {
        heading: t.heading2,
        body: t.body2,
      },
    ],
    faqs: [{ q: t.faqQ, a: t.faqA }],
    ctaLinks: t.ctas,
  };
}

// 2. 40 G.C.E. O/L ICT Past Paper & Topic Deep-Dives
const OL_YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];
const olYearBlogs: BlogPost[] = OL_YEARS.map((yr) =>
  buildTopicBlog({
    slug: `ol-ict-${yr}-past-paper-analysis-and-download-sri-lanka`,
    title: `${yr} G.C.E. O/L ICT Past Paper Analysis & Free PDF Download`,
    description: `Download the ${yr} Sri Lankan G.C.E. O/L ICT past paper PDF in Tamil & English medium and review key topics tested in Paper I & II.`,
    category: "O/L ICT",
    grade: "Grades 10–11",
    keywords: [`${yr} O/L ICT past paper`, `O/L ICT ${yr} Tamil`, `O/L ICT ${yr} English`],
    quickAnswer: `The ${yr} G.C.E. O/L ICT past paper tests core NIE Grade 10–11 units including Number Systems, Logic Gates, Spreadsheets, DBMS, Pascal Flowcharts, and HTML. Download the free PDF from Top Bright Academy's Study Vault and practice the concepts interactively.`,
    heading1: `Key Areas Tested in ${yr} O/L ICT`,
    body1: `Reviewing the ${yr} paper helps you spot recurring Paper I MCQ patterns and Paper II structured questions:`,
    bullets1: [
      "Binary, Octal, and Hexadecimal conversions in Paper I.",
      "Logic gate circuit analysis and truth table completion.",
      "Excel formula tracing, Pascal dry-runs, and HTML table markup.",
    ],
    heading2: "Practice Before Checking the Marking Scheme",
    body2: "Attempt Paper I in 60 minutes and Paper II in 120 minutes, then verify your calculations with our free Number Converter and Logic Gate Simulator.",
    faqQ: `Where can I download the ${yr} O/L ICT past paper PDF?`,
    faqA: `Visit Top Bright Academy's Study Vault (/downloads) to download the ${yr} O/L ICT paper for free.`,
    ctas: [
      { label: `Download ${yr} O/L Paper`, href: "/downloads", description: "Free PDF in Study Vault" },
      { label: "Practice O/L MCQ Quiz", href: "/exams", description: "Instant auto-marked practice" },
      { label: "Use O/L Tools Lab", href: "/tools", description: "Number Converter & Logic Gates" },
    ],
  })
);

const OL_TOPICS: [string, string, string, string[]][] = [
  ["ascii-vs-unicode-character-encoding-ol-ict", "ASCII vs Unicode & BCD Character Encoding for O/L ICT", "Learn 7-bit ASCII, Extended ASCII, 16-bit/32-bit Unicode (UTF-8), and Binary Coded Decimal (BCD) for Sri Lankan O/L ICT.", ["ASCII uses 7 bits (128 characters) and represents English letters/digits.", "BCD encodes each decimal digit separately into 4 binary bits.", "Unicode supports global scripts including Tamil (தமிழ்) and Sinhala (සිංහල)."]],
  ["logic-gate-ic-numbers-7400-7408-7432-ol-ict", "Logic Gate IC Pin Numbers (7400, 7402, 7404, 7408, 7432, 7486) for ICT", "Memorize the 74-series TTL Integrated Circuit (IC) numbers for AND, OR, NOT, NAND, NOR, and XOR gates in O/L & A/L ICT.", ["7408: Quad 2-input AND gate IC.", "7432: Quad 2-input OR gate IC.", "7404: Hex Inverter (NOT gate) IC.", "7400: Quad 2-input NAND; 7402: NOR; 7486: XOR."]],
  ["pascal-arrays-and-procedures-ol-ict-guide", "Pascal Arrays, Procedures & Functions for G.C.E. O/L ICT", "Understand 1D arrays (`array[1..5] of integer`), indexing, and modular Pascal procedures for O/L ICT Paper II.", ["Declare arrays with fixed index bounds like `marks: array[1..10] of integer;`.", "Use `for i := 1 to 10 do` loops to read and sum array elements.", "Procedures perform tasks without returning a value; Functions return a typed result."]],
  ["html-ordered-unordered-definition-lists-ol-ict", "HTML Lists (`<ul>`, `<ol>`, `<dl>`) & Nesting for O/L ICT", "Master unordered bullet lists, ordered numbered lists (`type='A'`, `start='3'`), and description lists for O/L ICT.", ["`<ul>` creates bulleted lists; `<ol>` creates numbered/lettered lists.", "Use `type=\"a\"`, `type=\"I\"`, and `start=\"5\"` attributes on `<ol>`.", "Nested lists must be placed inside the parent `<li>...</li>` tag."]],
  ["html-forms-input-types-and-tables-ol-ict", "HTML Forms, Input Types & Table `colspan`/`rowspan` for O/L ICT", "Learn `<form>`, `<input type='text|radio|checkbox|submit'>`, `<select>`, and complex HTML table merging for O/L ICT.", ["`name` attribute must match across radio buttons so only one can be selected.", "`colspan` merges cells across columns; `rowspan` merges cells down rows.", "`<th>` renders bold, centered header cells."]],
  ["dbms-queries-forms-and-reports-ol-ict", "DBMS Tables, Queries, Forms & Reports Explained for O/L ICT", "Compare the 4 main database objects—Tables, Queries, Forms, and Reports—in MS Access / LibreOffice Base for O/L ICT.", ["Tables store raw records in rows and fields.", "Queries filter, sort, and calculate data dynamically.", "Forms provide a user-friendly data entry screen; Reports format printable summaries."]],
  ["spreadsheet-charts-bar-pie-line-ol-ict", "Spreadsheet Charts (Bar, Column, Line, Pie) & Uses for O/L ICT", "Know when to choose Column, Bar, Line, Pie, or Scatter charts in spreadsheet questions for O/L ICT.", ["Pie Chart: Best for showing percentage shares of a single whole (100%).", "Line Chart: Best for showing trends over continuous time.", "Column/Bar Chart: Best for comparing values across distinct categories."]],
  ["spreadsheet-conditional-formatting-and-sorting-ol-ict", "Spreadsheet Sorting, Filtering & Conditional Formatting (O/L ICT)", "Learn ascending/descending sorting, auto-filters, and conditional formatting rules for O/L ICT exams.", ["Sorting rearranges rows by one or more key columns.", "Filtering temporarily hides rows that do not meet criteria.", "Conditional formatting highlights cells automatically based on rules (e.g., marks < 40)."]],
  ["computer-generations-1st-to-5th-ict-guide", "5 Generations of Computers (Vacuum Tubes to AI) for ICT Exams", "Compare 1st to 5th computer generations by core technology, speed, size, and examples for Junior & O/L ICT.", ["1st Gen: Vacuum Tubes (ENIAC, UNIVAC).", "2nd Gen: Transistors; 3rd Gen: Integrated Circuits (ICs).", "4th Gen: Microprocessors (VLSI); 5th Gen: AI & ULSI."]],
  ["computer-classification-supercomputer-mainframe-micro", "Types of Computers: Supercomputer, Mainframe, Mini & Microcomputer", "Learn the differences between Supercomputers, Mainframes, Minicomputers, and Microcomputers for Sri Lankan ICT exams.", ["Supercomputers: Fastest systems for weather forecasting & scientific simulation.", "Mainframes: High-reliability enterprise servers for banks and airlines.", "Microcomputers: Desktops, laptops, tablets, and smartphones."]],
  ["primary-vs-secondary-memory-ram-rom-cache-ssd", "Primary vs Secondary Memory (RAM, ROM, Cache, HDD, SSD) for ICT", "Understand volatile vs non-volatile memory, access speed hierarchy, and storage capacities for O/L & A/L ICT.", ["Registers & Cache (fastest, smallest) → RAM (volatile main memory) → SSD/HDD (non-volatile).", "ROM stores firmware/BIOS permanently.", "SSD uses flash memory with no moving parts, making it faster than magnetic HDDs."]],
  ["optical-magnetic-solid-state-storage-comparison", "Magnetic, Optical & Solid-State Storage Devices Compared (ICT)", "Compare HDD/Magnetic Tape, CD/DVD/Blu-ray, and SSD/USB Flash Drives by capacity, speed, and durability.", ["Magnetic: HDD, Magnetic Tape (sequential access).", "Optical: CD (700MB), DVD (4.7GB), Blu-ray (25GB+) read by laser.", "Solid-State: NVMe/SATA SSD, SD Card, Pen Drive."]],
  ["input-devices-omr-ocr-micr-barcode-biometric", "Special Input Devices: OMR, OCR, MICR, Barcode & Biometric Scanners", "Master how OMR, OCR, MICR, Barcode Readers, and Biometric Scanners work and where they are used in Sri Lanka.", ["OMR: Reads shaded bubbles on MCQ answer sheets.", "MICR: Reads magnetic ink characters at the bottom of bank cheques.", "OCR: Converts scanned printed text into editable digital text."]],
  ["output-devices-impact-vs-non-impact-printers-plotters", "Impact vs Non-Impact Printers & Plotters for O/L ICT", "Compare Dot Matrix printers with Inkjet, Laser, Thermal printers, and Plotters for Sri Lankan ICT exams.", ["Impact (Dot Matrix): Strikes an ink ribbon; noisy but prints multi-part carbon copies.", "Non-Impact (Laser/Inkjet/Thermal): Quiet, high-DPI output.", "Plotter: Draws large architectural blueprints and engineering CAD plans."]],
  ["network-devices-hub-switch-router-modem-nic-ap", "Network Devices Explained: Hub, Switch, Router, Modem, NIC & AP", "Understand the exact role of Hubs, Switches, Routers, Modems, NICs, and Wireless Access Points in ICT exams.", ["Hub broadcasts packets to all ports; Switch sends frames only to the destination MAC.", "Router connects different networks using IP addresses.", "Modem modulates/demodulates signals for ISP internet access."]],
  ["malware-virus-worm-trojan-ransomware-spyware", "Types of Malware: Virus, Worm, Trojan, Ransomware & Spyware (ICT)", "Distinguish between Computer Viruses, Worms, Trojans, Ransomware, Adware, and Spyware for O/L & A/L ICT.", ["Virus: Attaches to a host file and needs user action to spread.", "Worm: Self-replicates across networks without a host file.", "Trojan Horse: Disguises itself as legitimate software; Ransomware encrypts files for ransom."]],
  ["firewalls-antivirus-backups-and-ups-system-security", "System Security: Firewalls, Antivirus, Backups & UPS for O/L ICT", "Learn how firewalls filter traffic, how UPS protects against power surges, and why 3-2-1 backups matter.", ["Firewall: Monitors and filters incoming/outgoing network traffic.", "UPS (Uninterruptible Power Supply): Provides battery backup during power cuts.", "Regular backups protect against hardware failure and ransomware."]],
  ["e-government-and-ict-in-sri-lanka-g2c-g2b-g2g", "ICT in Society & e-Government (G2C, G2B, G2G, G2E) in Sri Lanka", "Learn e-Government models, e-Learning, Telemedicine, and Smart Agriculture applications for O/L ICT.", ["G2C (Government-to-Citizen): Online birth certificates, exam results, bill payments.", "G2B (Government-to-Business): Online tax filing and business registration.", "e-Learning & LMS platforms expand education islandwide."]],
  ["ergonomics-rsi-cvs-and-green-computing-ol-ict", "Health, Ergonomics (RSI, CVS) & Green Computing for O/L ICT", "Understand Repetitive Strain Injury (RSI), Computer Vision Syndrome (CVS), proper posture, and e-waste recycling.", ["Keep monitor at eye level and follow the 20-20-20 rule to prevent CVS.", "Use ergonomic keyboards/chairs to prevent RSI and back pain.", "Green Computing: Power-saving modes, duplex printing, and safe e-waste disposal."]],
  ["software-licensing-proprietary-open-source-freeware", "Software Licensing: Proprietary, Open Source, Freeware & Shareware", "Compare Proprietary software, FOSS (Free & Open Source), Freeware, and Shareware for Sri Lankan ICT exams.", ["Open Source (Linux, Python, GIMP): Source code is free to view, modify, and share.", "Proprietary (Windows, MS Office): Closed source, requires paid license.", "Freeware: Free to use but closed source; Shareware: Time-limited trial."]],
  ["copyright-plagiarism-and-digital-divide-ict", "Copyright, Plagiarism, Piracy & the Digital Divide in ICT", "Learn legal and ethical ICT concepts tested in O/L & A/L Paper I and II.", ["Copyright protects original digital works; software piracy is illegal.", "Plagiarism is using someone else's work without attribution.", "Digital Divide refers to the gap between those with and without internet/ICT access."]],
  ["flowcharts-sequence-selection-iteration-ol-ict", "Flowchart Control Structures: Sequence, Selection & Iteration (O/L ICT)", "Master the 3 fundamental programming control structures with flowchart examples for O/L ICT.", ["Sequence: Steps execute one after another in order.", "Selection: Branching with `IF-THEN-ELSE` (Diamond decision symbol).", "Iteration (Looping): Repeating steps with `WHILE`, `REPEAT-UNTIL`, or `FOR`."]],
  ["pseudocode-writing-rules-and-dry-run-ol-ict", "Pseudocode Writing Rules & Trace Tables for O/L & A/L ICT", "Write clean, marking-scheme-friendly pseudocode using `INPUT`, `OUTPUT`, `IF...ENDIF`, and `WHILE...ENDWHILE`.", ["Use clear uppercase keywords (`BEGIN`, `INPUT`, `IF`, `THEN`, `ELSE`, `ENDIF`, `END`).", "Indent blocks inside loops and conditions for readability.", "Always trace edge cases (0, negative, equal values) in a trace table."]],
  ["internet-protocols-http-https-ftp-smtp-dns-ol-ict", "Internet Protocols Explained: HTTP, HTTPS, FTP, SMTP, POP3, IMAP & DNS", "Memorize what each Internet protocol does for Sri Lankan O/L & A/L ICT exams.", ["DNS: Translates domain names (topbright.lk) into IP addresses.", "HTTP/HTTPS: Transfers web pages (HTTPS adds TLS encryption).", "SMTP sends email; POP3/IMAP receive email; FTP transfers files."]],
  ["web-browsers-search-engines-and-urls-explained", "URLs, Web Browsers, Search Engines & Hyperlinks for O/L ICT", "Break down URL parts (protocol, domain, path) and how search engines crawl and index the web.", ["URL structure: `https://` (protocol) + `topbright.lk` (domain) + `/tools` (path).", "Browsers render HTML/CSS/JS; Search engines index and rank pages.", "Bookmarks, history, and incognito mode are standard browser features."]],
  ["lan-man-wan-pan-network-types-compared", "Network Types Compared: PAN, LAN, MAN & WAN for O/L ICT", "Compare Personal, Local, Metropolitan, and Wide Area Networks by geographic scope, speed, and ownership.", ["PAN: Bluetooth/hotspot within a few meters.", "LAN: Home, school computer lab, or office building.", "MAN: City-wide network; WAN: Country or global (the Internet)."]],
  ["client-server-vs-peer-to-peer-network-architecture", "Client-Server vs Peer-to-Peer (P2P) Networks for ICT", "Learn the pros and cons of Client-Server and Peer-to-Peer network architectures.", ["Client-Server: Centralized security, backups, and resource management.", "Peer-to-Peer: Easy and cheap for small groups, no dedicated server required."]],
  ["video-and-audio-editing-basics-ol-ict", "Audio & Video Editing Concepts (Sample Rate, Frame Rate, Codecs) for ICT", "Understand FPS, sample rate (Hz), bit depth, trimming, and transitions in multimedia editing.", ["Frame Rate (FPS): 24–60 frames per second for smooth motion.", "Sample Rate: Measured in Hz/kHz (e.g., 44.1 kHz for CD audio).", "Codecs compress and decompress audio/video streams."]],
  ["vector-graphics-tools-nodes-paths-ol-ict", "Vector Graphics Concepts: Paths, Nodes, Fill & Stroke for O/L ICT", "Learn Bezier paths, anchor nodes, fill/stroke properties, and grouping in vector illustration.", ["Vector shapes are defined by mathematical coordinates, not pixels.", "Scaling a vector logo to billboard size keeps edges 100% sharp.", "SVG is the standard vector format for modern websites."]],
  ["ol-ict-paper-1-mcq-50-key-facts-revision", "O/L ICT Paper I: 30 Must-Know Quick Facts Before the Exam", "Rapid-fire revision of the most frequently tested O/L ICT Paper I definitions, units, and shortcuts.", ["1 Byte = 8 Bits; 1 Nibble = 4 Bits; 1 KB = 1024 Bytes (binary).", "AND/OR/NOT/NAND/NOR truth table rules.", "Excel formulas always start with `=`, and SQL strings use single quotes."]],
];

const olTopicBlogs: BlogPost[] = OL_TOPICS.map(([slug, title, description, bullets1]) =>
  buildTopicBlog({
    slug,
    title,
    description,
    category: "O/L ICT",
    grade: "Grades 10–11",
    keywords: [title, "O/L ICT Sri Lanka", "Top Bright Academy"],
    quickAnswer: `${description} Master this unit with Top Bright Academy's syllabus-aligned notes, past papers, and interactive practice tools.`,
    heading1: "Core Exam Concepts to Master",
    body1: "Focus on these high-yield points that appear regularly in Sri Lankan O/L ICT marking schemes:",
    bullets1,
    heading2: "Practice & Verify Your Understanding",
    body2: "Apply what you just revised by solving timed MCQs and checking past paper questions in our Study Vault.",
    faqQ: "Is this topic tested in both Paper I and Paper II of O/L ICT?",
    faqA: "Yes, core O/L ICT units appear in Paper I MCQs and frequently form part of Paper II structured/essay questions.",
    ctas: [
      { label: "Try O/L Practice Quiz", href: "/exams", description: "Auto-marked MCQ practice" },
      { label: "Open Study Vault", href: "/downloads", description: "Download O/L past papers" },
      { label: "Use Interactive ICT Tools", href: "/tools", description: "Binary, Logic Gates & SQL" },
    ],
  })
);

// 3. 50 G.C.E. A/L ICT Deep-Dives (11 Year-by-Year + 39 Micro-Topics)
const AL_YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
const alYearBlogs: BlogPost[] = AL_YEARS.map((yr) =>
  buildTopicBlog({
    slug: `al-ict-${yr}-past-paper-analysis-and-download-sri-lanka`,
    title: `${yr} G.C.E. A/L ICT Past Paper Analysis & Free PDF Download`,
    description: `Download the ${yr} Sri Lankan G.C.E. A/L ICT past paper PDF in Tamil & English medium and review Paper I & II highlights.`,
    category: "A/L ICT",
    grade: "Grades 12–13",
    keywords: [`${yr} A/L ICT past paper`, `A/L ICT ${yr} PDF`, "Sri Lanka A/L ICT"],
    quickAnswer: `The ${yr} G.C.E. A/L ICT examination tests all 13 NIE units across 50 Paper I MCQs and Paper II Structured/Essay questions—highlighting K-Maps, IPv4 Subnetting, ER/Normalization/SQL, and Python. Download the ${yr} PDF free in Top Bright Academy's Study Vault.`,
    heading1: `High-Weightage Sections in ${yr} A/L ICT`,
    body1: `Use the ${yr} paper to benchmark your speed and accuracy on the highest-scoring units:`,
    bullets1: [
      "Unit 3 & 4: Two's Complement, K-Map simplification, and combinational logic.",
      "Unit 6: IPv4 Subnetting, CIDR masks, and OSI/TCP-IP protocol questions.",
      "Unit 8 & 9: Database Normalization (1NF–3NF), SQL queries, and Python trace/coding.",
    ],
    heading2: "Interactive Verification Tools",
    body2: "Verify your manual subnetting, SQL queries, and logic gates using our free browser labs on the Tools page.",
    faqQ: `Where can I download the ${yr} A/L ICT past paper PDF?`,
    faqA: `You can download the ${yr} A/L ICT past paper for free from Top Bright Academy's Study Vault (/downloads).`,
    ctas: [
      { label: `Download ${yr} A/L Paper`, href: "/downloads", description: "Free PDF in Study Vault" },
      { label: "Open A/L Practice Labs", href: "/tools", description: "SQL Lab & IPv4 Calculator" },
      { label: "Read A/L Cheat Sheets", href: "/notes", description: "Python, SQL & Networking" },
    ],
  })
);

const AL_TOPICS: [string, string, string, string[]][] = [
  ["al-ict-python-lists-slicing-and-comprehensions", "Python Lists, Negative Indexing & Slicing for A/L ICT", "Master Python list methods (`append`, `insert`, `pop`, `remove`, `sort`), negative indexing (`-1`), and slicing (`a[1:4]`) for A/L ICT.", ["`a[-1]` returns the last element; `a[1:4]` includes indices 1, 2, 3.", "`append(x)` adds one item at the end; `extend(list)` merges another list.", "Lists are mutable, meaning elements can be modified in place."]],
  ["al-ict-python-tuples-sets-and-dictionaries", "Python Tuples, Sets & Dictionaries for G.C.E. A/L ICT", "Compare Python tuples `()`, sets `{}`, and key-value dictionaries `{'k': v}` with exam trace examples.", ["Tuples `()` are ordered and immutable.", "Sets `{}` store unique, unordered values with fast membership checks.", "Dictionaries store `key: value` pairs accessed via `d[key]` or `d.get(key)`."]],
  ["al-ict-python-sorting-bubble-insertion-selection", "Sorting Algorithms in Python: Bubble, Selection & Insertion Sort (A/L ICT)", "Understand how Bubble Sort, Selection Sort, and Insertion Sort work step-by-step for A/L ICT.", ["Bubble Sort swaps adjacent out-of-order elements across passes.", "Selection Sort finds the minimum element and places it at the front.", "Insertion Sort builds a sorted sublist one item at a time."]],
  ["al-ict-python-searching-linear-vs-binary-search", "Searching Algorithms: Linear Search vs Binary Search in Python (A/L ICT)", "Compare Linear Search and Binary Search by prerequisites, trace steps, and efficiency for A/L ICT.", ["Linear Search works on unsorted lists by checking elements one by one.", "Binary Search requires a SORTED list and halves the search space each step.", "Binary Search is dramatically faster on large datasets."]],
  ["al-ict-sql-create-table-constraints-primary-foreign", "SQL DDL: `CREATE TABLE`, `NOT NULL`, `UNIQUE`, `CHECK` & `FOREIGN KEY`", "Write valid SQL `CREATE TABLE` statements with data types and integrity constraints for A/L ICT Paper II.", ["`PRIMARY KEY` enforces uniqueness and `NOT NULL`.", "`FOREIGN KEY (dept_id) REFERENCES Department(id)` enforces referential integrity.", "`CHECK (marks >= 0 AND marks <= 100)` validates domain values."]],
  ["al-ict-sql-inner-join-left-join-multi-table-queries", "SQL `INNER JOIN`, `LEFT JOIN` & Multi-Table Queries for A/L ICT", "Master joining two or more relational tables in SQL using `INNER JOIN ... ON` and table aliases for A/L ICT.", ["`INNER JOIN` returns only rows with matching keys in both tables.", "`LEFT JOIN` returns all rows from the left table plus matching right-table rows.", "Always qualify ambiguous column names using table aliases (`s.id`)."]],
  ["al-ict-sql-aggregate-functions-count-sum-avg-group-by", "SQL Aggregate Functions (`COUNT`, `SUM`, `AVG`, `MIN`, `MAX`) & `GROUP BY`", "Learn how SQL aggregate functions summarize grouped rows and how `HAVING` filters groups.", ["`COUNT(*)` counts all rows including NULLs; `COUNT(col)` ignores NULLs.", "Every non-aggregated column in `SELECT` must appear in `GROUP BY`.", "Use `HAVING` (not `WHERE`) to filter aggregate conditions."]],
  ["al-ict-sql-subqueries-and-nested-select-statements", "SQL Subqueries & Nested `SELECT` Statements for A/L ICT", "Write nested SQL queries using `IN`, `NOT IN`, and comparison operators for advanced A/L ICT questions.", ["Inner query executes first and passes its result to the outer query.", "Use `IN` when the subquery can return multiple rows.", "Useful for finding records above average (`WHERE salary > (SELECT AVG(salary) ...)`)."]],
  ["al-ict-functional-dependency-and-bcnf-normalization", "Functional Dependencies & Normalization Anomaly Types (A/L ICT)", "Understand Insertion, Update, and Deletion anomalies and how 1NF–3NF eliminate them.", ["Insertion Anomaly: Cannot add data because unrelated data is missing.", "Update Anomaly: Changing one fact requires updating multiple duplicate rows.", "Deletion Anomaly: Deleting one record accidentally erases unrelated facts."]],
  ["al-ict-ipv4-vlsm-variable-length-subnet-masking", "VLSM (Variable Length Subnet Masking) Worked Guide for A/L ICT", "Allocate IPv4 subnets efficiently for departments of different sizes using VLSM in A/L ICT Unit 6.", ["Always sort department host requirements from LARGEST to SMALLEST first.", "Assign the largest block first to prevent overlapping subnet ranges.", "Calculate each subnet's `/CIDR` using `2ʰ - 2 ≥ required hosts`."]],
  ["al-ict-dns-and-dhcp-how-they-work-together", "DNS & DHCP Explained: Dynamic IP Assignment & Name Resolution (A/L ICT)", "Learn the DHCP DORA process (Discover, Offer, Request, Acknowledge) and hierarchical DNS resolution.", ["DHCP automatically assigns IP, Subnet Mask, Default Gateway, and DNS Server.", "DNS resolves human domain names into IPv4/IPv6 addresses.", "DNS uses Root, TLD (`.lk`, `.com`), and Authoritative nameservers."]],
  ["al-ict-arp-mac-address-and-default-gateway-routing", "ARP, MAC Addresses & Default Gateway Packet Forwarding (A/L ICT)", "Understand how ARP maps IP addresses to MAC addresses inside a LAN and when packets go to the Default Gateway.", ["MAC addresses (48-bit hex) identify devices locally at Layer 2.", "ARP broadcasts 'Who has IP X?' to discover the destination MAC address.", "If the destination IP is on a remote subnet, the frame is sent to the Router's MAC."]],
  ["al-ict-nat-port-forwarding-and-ipv6-basics", "NAT (Network Address Translation) & IPv6 Basics for A/L ICT", "Learn why NAT allows private LANs to share a public IPv4 address and how 128-bit IPv6 solves IP exhaustion.", ["NAT translates private LAN IPs (`192.168.x.x`) to a public WAN IP at the router.", "PAT (Port Address Translation) maps multiple LAN devices using port numbers.", "IPv6 uses 128-bit hexadecimal addresses (e.g., `2001:db8::1`)."]],
  ["al-ict-tcp-three-way-handshake-syn-ack", "TCP 3-Way Handshake (SYN, SYN-ACK, ACK) & Flow Control (A/L ICT)", "Understand how TCP establishes reliable connections using SYN, SYN-ACK, ACK, sequence numbers, and acknowledgments.", ["1. Client sends `SYN`; 2. Server replies `SYN-ACK`; 3. Client sends `ACK`.", "Sequence numbers reassemble out-of-order segments.", "Sliding window controls flow so fast senders don't overwhelm slow receivers."]],
  ["al-ict-http-methods-get-post-and-status-codes", "HTTP Request Methods (`GET`, `POST`) & Status Codes (200, 301, 404, 500)", "Master HTTP client-server communication, headers, and status code categories for A/L ICT Unit 10.", ["2xx (200 OK): Success; 3xx (301/302): Redirect.", "4xx (403 Forbidden, 404 Not Found): Client error.", "5xx (500 Internal Server Error): Server error."]],
  ["al-ict-css-box-model-selectors-and-layout", "CSS Box Model, Selectors (ID, Class, Element) & Styling for A/L ICT", "Learn inline, internal, and external CSS, specificity, and margin/border/padding/content box model.", ["ID selector (`#header`) has higher specificity than Class (`.card`) and Element (`p`).", "Box Model order from inside out: Content → Padding → Border → Margin.", "External `.css` files linked via `<link rel=\"stylesheet\">` keep styles reusable."]],
  ["al-ict-javascript-dom-manipulation-and-form-validation", "JavaScript DOM & Client-Side Form Validation for A/L ICT", "Understand `document.getElementById()`, event handlers (`onclick`, `onsubmit`), and input validation in Unit 10.", ["Client-side JS gives instant feedback before sending data to the server.", "Always validate again on the server (PHP) because client JS can be bypassed.", "Use `document.getElementById('id').value` to read form inputs."]],
  ["al-ict-php-sessions-cookies-and-sql-injection-prevention", "PHP Sessions, Cookies & Preventing SQL Injection (A/L ICT)", "Compare browser cookies vs server-side `$_SESSION` and learn why Prepared Statements stop SQL injection.", ["Cookies are stored on the client browser; Sessions store data on the server.", "Always call `session_start()` at the top of PHP pages using `$_SESSION`.", "Prepared statements (`mysqli_prepare`) separate SQL code from user input."]],
  ["al-ict-arduino-pwm-analog-vs-digital-signals", "Arduino PWM (`analogWrite`), ADC & Analog vs Digital Pins (A/L ICT)", "Learn how Arduino reads 10-bit analog sensors (`0–1023`) and simulates analog output using PWM (`0–255`).", ["`analogRead(A0)` returns `0–1023` (10-bit ADC).", "`analogWrite(pin, 0..255)` outputs a Pulse Width Modulation (PWM) signal on `~` pins.", "Digital pins read/write only `HIGH` (5V) or `LOW` (0V)."]],
  ["al-ict-ultrasonic-dht11-ldr-sensors-in-iot", "IoT Sensors Explained: Ultrasonic (HC-SR04), DHT11, LDR & PIR (A/L ICT)", "Know how common Sri Lankan A/L ICT IoT sensors measure distance, temperature, light, and motion.", ["Ultrasonic (HC-SR04): Measures distance using sound wave echo time.", "LDR (Light Dependent Resistor): Resistance decreases as light intensity increases.", "PIR: Detects infrared motion from humans/animals; DHT11: Temperature & humidity."]],
  ["al-ict-universal-gates-nand-nor-circuit-conversion", "Building AND, OR, NOT & XOR Using Only NAND or NOR Gates (A/L ICT)", "Master universal gate conversions using Bubble-pushing and De Morgan's Laws for A/L ICT.", ["Tie inputs of a NAND gate together (`(A·A)' = A'`) to make a NOT gate.", "NAND followed by NOT-NAND gives AND; inverted inputs into NAND gives OR.", "Universal gates reduce manufacturing cost by using a single IC type."]],
  ["al-ict-sr-flip-flop-latch-sequential-circuits", "Combinational vs Sequential Circuits & SR Flip-Flop (A/L ICT)", "Understand how Flip-Flops store 1 bit of memory using clock signals and feedback loops.", ["Combinational circuits depend only on current inputs; Sequential circuits use memory + clock.", "An SR Flip-Flop has Set (`S`), Reset (`R`), and outputs `Q` and `Q'`.", "Avoid `S=1, R=1` in basic SR latches as it causes an invalid/indeterminate state."]],
  ["al-ict-cache-memory-mapping-and-hit-ratio", "Cache Memory (L1, L2, L3), Locality of Reference & Hit Ratio (A/L ICT)", "Learn how CPU Cache speeds up memory access and how to calculate Effective Access Time from Hit Ratio.", ["Temporal Locality: Recently accessed data is likely to be used again soon.", "Spatial Locality: Nearby memory addresses are likely to be accessed next.", "Higher Hit Ratio means fewer slow RAM accesses."]],
  ["al-ict-virtual-memory-paging-tlb-and-thrashing", "Virtual Memory, Paging, Page Faults & Thrashing (A/L ICT Unit 5)", "Understand how the OS maps virtual pages to physical RAM frames and what causes thrashing.", ["A Page Fault occurs when a requested page is not in RAM and must be loaded from disk.", "Excessive page swapping between RAM and disk causes Thrashing (severe slowdown).", "Increasing RAM reduces page faults and thrashing."]],
  ["al-ict-deadlock-conditions-and-prevention-os", "OS Deadlocks: 4 Coffman Conditions & Prevention Strategies (A/L ICT)", "Memorize the 4 necessary conditions for deadlock: Mutual Exclusion, Hold & Wait, No Preemption, Circular Wait.", ["All 4 conditions must hold simultaneously for a deadlock to occur.", "Breaking any one condition (e.g., ordering resources to prevent Circular Wait) prevents deadlock."]],
  ["al-ict-sdlc-waterfall-agile-spiral-prototyping", "SDLC Models Compared: Waterfall, Iterative, Spiral, Prototyping & Agile", "Know when to recommend Waterfall, Prototyping, Rapid Application Development, or Agile in A/L ICT.", ["Waterfall: Sequential phases; best when requirements are fixed and clear.", "Prototyping: Builds a quick mockup to clarify unclear user requirements.", "Agile: Short iterative sprints with continuous customer feedback."]],
  ["al-ict-software-testing-black-box-vs-white-box", "Black-Box vs White-Box Testing & Verification vs Validation (A/L ICT)", "Master software testing levels (Unit, Integration, System, Acceptance) and testing techniques.", ["Black-Box Testing tests functionality without looking at internal source code.", "White-Box Testing inspects internal code paths, branches, and loops.", "Verification: 'Are we building the product right?'; Validation: 'Are we building the right product?'."]],
  ["al-ict-data-vs-information-knowledge-golden-rules", "Data, Information, Knowledge & Quality of Information (A/L ICT Unit 1)", "Review Unit 1 definitions, characteristics of valuable information (accurate, timely, complete, relevant), and GIGO.", ["Data is raw unprocessed facts; Information is processed, meaningful data.", "GIGO (Garbage In, Garbage Out): Poor input data produces unreliable output.", "Information must be timely, accurate, complete, and cost-effective."]],
  ["al-ict-ict-in-healthcare-education-banking-and-transport", "Applications of ICT in Sri Lanka: Banking, Healthcare, Education & Transport", "Real-world Sri Lankan ICT examples for Unit 1 & 2 essays: ATMs, POS, Telemedicine, LMS, and e-Ticketing.", ["Core Banking, ATM, EFTPOS, and online mobile banking.", "Electronic Health Records (EHR) and Telemedicine.", "GPS fleet tracking and automated traffic management."]],
  ["al-ict-logic-gates-sop-and-pos-canonical-forms", "Sum of Products (SOP) vs Product of Sums (POS) in Boolean Algebra", "Learn how to derive SOP from truth table `1` rows (minterms) and POS from `0` rows (maxterms).", ["SOP: OR-ing AND terms (e.g., `A'B + AB'`).", "POS: AND-ing OR terms (e.g., `(A+B)(A'+B')`).", "SOP maps directly to 2-level AND-OR (or NAND-NAND) circuits."]],
  ["al-ict-binary-coded-decimal-bcd-and-ebcdic", "BCD, ASCII, EBCDIC & UTF-8 Encoding Compared for A/L ICT", "Compare how BCD, 7-bit ASCII, 8-bit EBCDIC, and Unicode represent numbers and text.", ["BCD uses 4 bits per decimal digit (0000 to 1001); 1010–1111 are invalid.", "EBCDIC is an 8-bit encoding used on IBM mainframes.", "UTF-8 is variable-length Unicode compatible with ASCII."]],
  ["al-ict-bandwidth-throughput-latency-and-bit-rate", "Bandwidth, Throughput, Latency & Bit Rate Calculations (A/L ICT)", "Solve network transfer time and bit-rate calculation problems accurately in A/L ICT Paper I & II.", ["Transfer Time = File Size (in bits) / Bandwidth (in bits per second).", "Remember: 1 Byte = 8 bits (convert MB to Megabits before dividing by Mbps!).", "Throughput is actual achieved speed; Bandwidth is theoretical maximum."]],
  ["al-ict-guided-media-utp-stp-coaxial-fiber-optic-details", "UTP Cat5e/Cat6, Coaxial & Single/Multi-Mode Fiber Optic Cables (A/L ICT)", "Compare RJ-45 twisted pair, BNC coaxial, and Single-Mode vs Multi-Mode Fiber Optic cables.", ["Single-Mode Fiber uses laser light for long distances (kilometers).", "Multi-Mode Fiber uses LED light for shorter campus/building runs.", "Twisted pair reduces crosstalk by twisting wire pairs together."]],
  ["al-ict-wireless-wifi-standards-bluetooth-nfc-rfid", "Wireless Technologies: Wi-Fi, Bluetooth, NFC, RFID & Satellite (A/L ICT)", "Compare wireless range, frequency, and use cases for RFID, NFC, Bluetooth, Wi-Fi, and WiMAX.", ["RFID: Passive/active tags for library books, toll gates, and inventory.", "NFC: Ultra-short range (<10 cm) for contactless card payments.", "Wi-Fi (IEEE 802.11): Wireless LAN access via Access Points."]],
  ["al-ict-relational-algebra-selection-projection-join", "Relational Database Keys: Super Key, Candidate Key, Primary & Alternate Key", "Distinguish Super Key, Candidate Key, Primary Key, Alternate Key, and Foreign Key in A/L ICT Unit 8.", ["Super Key: Any set of attributes that uniquely identifies a row.", "Candidate Key: Minimal Super Key with no redundant attributes.", "Alternate Key: Candidate Keys not chosen as the Primary Key."]],
  ["al-ict-python-functions-scope-local-vs-global", "Python Functions, Arguments, Return Values & Variable Scope (A/L ICT)", "Understand `def`, parameters vs arguments, `return` vs `print()`, and local vs global scope.", ["`return` sends a value back to the caller; `print()` only displays text.", "Variables created inside a function are local to that function.", "Use `global x` only when modifying a global variable inside a function."]],
  ["al-ict-python-flowcharts-and-pseudocode-conversion", "Converting Flowcharts & Pseudocode to Python Code (A/L ICT)", "Step-by-step patterns for turning A/L ICT Paper II flowcharts and pseudocode into working Python 3.", ["Diamond decision with loop-back arrow → `while` loop.", "Counter-controlled loop → `for i in range(start, stop):`.", "Input/Output parallelogram → `input()` (with `int()`/`float()`) and `print()`."]],
  ["al-ict-feasibility-study-telos-technical-economic", "Feasibility Study Types (TELOS): Technical, Economic, Legal, Operational, Schedule", "Memorize the 5 TELOS feasibility checks performed during SDLC Unit 7.", ["Technical: Do we have the hardware, software, and skills?", "Economic: Do benefits outweigh development and maintenance costs (ROI)?", "Operational: Will staff actually use the new system effectively?"]],
  ["al-ict-paper-2-structured-and-essay-marking-scheme-tips", "How A/L ICT Paper II Is Marked: Examiner Insights for Higher Z-Scores", "Learn how Department of Examinations marking schemes award method marks in A/L ICT Paper II.", ["Always show intermediate steps in Subnetting and Two's Complement.", "Label every axis, gate, and ER cardinality clearly.", "Write clean, properly indented Python and SQL syntax."]],
];

const alTopicBlogs: BlogPost[] = AL_TOPICS.map(([slug, title, description, bullets1]) =>
  buildTopicBlog({
    slug,
    title,
    description,
    category: "A/L ICT",
    grade: "Grades 12–13",
    keywords: [title, "A/L ICT Sri Lanka", "Top Bright Academy"],
    quickAnswer: `${description} Study with Top Bright Academy's A/L ICT notes, interactive browser labs, and past paper archives.`,
    heading1: "Key A/L Exam Takeaways",
    body1: "Keep these exact marking-scheme points in mind for Paper I and Paper II:",
    bullets1,
    heading2: "Practice Live on Top Bright Academy",
    body2: "Test your speed using our interactive SQL Lab, IPv4 Subnet Calculator, Logic Gates Simulator, and unit notes.",
    faqQ: "Does Top Bright Academy cover all 13 A/L ICT units?",
    faqA: "Yes, our 2027 A/L ICT batch covers every NIE unit from Unit 1 to Unit 13 with past paper drills and individual scheduling.",
    ctas: [
      { label: "Open A/L Practice Tools", href: "/tools", description: "SQL Lab & IPv4 Calculator" },
      { label: "Read A/L Study Sheets", href: "/notes", description: "Python, SQL & Networking PDFs" },
      { label: "Join 2027 A/L Intake", href: "/enroll", description: "Flexible A/L scheduling" },
    ],
  })
);

// 4. 40 Junior ICT (Grades 6–9) Unit & Term Test Guides
const JUNIOR_TOPICS: [string, string, string, string, string[]][] = [
  ["grade-6-ict-importance-of-computers-and-applications", "Grade 6 ICT Unit 1: Importance of Computers in Daily Life", "Learn how computers help in schools, hospitals, banks, and homes for Sri Lankan Grade 6 ICT.", "Grade 6", ["Speed, accuracy, diligence, and large storage capacity.", "Used in e-Learning, ATMs, medical scanning, and online shopping."]],
  ["grade-6-ict-computer-system-ipo-cycle-explained", "Grade 6 ICT: Input-Process-Output (IPO) Cycle Explained", "Understand how computers take Input, Process data in the CPU, and produce Output & Storage.", "Grade 6", ["Input: Keyboard, mouse, microphone.", "Process: CPU executes instructions.", "Output: Monitor, printer, speaker; Storage: SSD/HDD."]],
  ["grade-6-ict-safe-use-of-computers-and-posture", "Grade 6 ICT: Computer Lab Safety & Healthy Posture Rules", "Essential computer lab rules, electrical safety, and sitting posture for Grade 6 term tests.", "Grade 6", ["Keep food and drinks away from keyboards and PCs.", "Sit upright with feet flat and screen at eye level.", "Shut down the OS properly instead of switching off the wall plug."]],
  ["grade-6-ict-word-processing-getting-started", "Grade 6 ICT: Word Processing Basics (Formatting, Saving & Printing)", "Learn font styling, alignment, bold/italic/underline, and saving documents for Grade 6 ICT.", "Grade 6", ["Align text Left, Center, Right, or Justify.", "Use `Ctrl+S` frequently to save your work.", "Print Preview checks page layout before printing."]],
  ["grade-6-ict-scratch-sprites-stage-and-motion", "Grade 6 ICT: Getting Started with Scratch Sprites, Stage & Motion", "Build your first Scratch animation using Motion and Looks blocks for Grade 6 ICT.", "Grade 6", ["Sprites are characters/objects; Stage is the background.", "`move 10 steps` and `turn 15 degrees` animate sprites.", "`when green flag clicked` starts the script."]],
  ["grade-6-ict-term-1-term-2-term-3-revision-checklist", "Grade 6 ICT Term 1, Term 2 & Term 3 Revision Checklist", "Complete exam checklist for Grade 6 ICT students in Sri Lanka.", "Grade 6", ["Revise IPO cycle and hardware device categories.", "Practice Word formatting shortcuts and Scratch blocks."]],
  ["grade-7-ict-cpu-alu-cu-and-registers-basics", "Grade 7 ICT: Inside the CPU (ALU, Control Unit & Memory)", "Simple guide to how the Arithmetic Logic Unit (ALU) and Control Unit (CU) work together.", "Grade 7", ["ALU performs math (`+`, `-`, `*`, `/`) and logic (`<`, `>`, `=`).", "Control Unit directs data flow between memory, CPU, and I/O."]],
  ["grade-7-ict-operating-system-and-file-management", "Grade 7 ICT: Operating Systems, Files, Folders & Extensions", "Learn how Windows/Linux organize files into folders and identify common file extensions.", "Grade 7", ["`.docx` (Word), `.xlsx` (Excel), `.pdf` (Document), `.jpg`/`.png` (Image).", "Folders organize related files hierarchically."]],
  ["grade-7-ict-presentation-slides-and-images", "Grade 7 ICT: Creating Presentations with Text, Images & Transitions", "Learn how to design clear presentation slides for Grade 7 ICT practicals and term tests.", "Grade 7", ["Choose clean slide layouts with readable font sizes.", "Insert relevant images and apply subtle slide transitions."]],
  ["grade-7-ict-internet-browsers-and-safe-searching", "Grade 7 ICT: Using Web Browsers & Search Engines Safely", "Understand URLs, search keywords, bookmarks, and safe browsing for Grade 7 ICT.", "Grade 7", ["Use specific keywords in search engines for accurate results.", "Verify website trustworthiness before downloading files."]],
  ["grade-7-ict-scratch-loops-and-sound-blocks", "Grade 7 ICT: Loops (`repeat`, `forever`) & Sound Blocks in Scratch", "Use repetition and sound effects to build interactive Scratch stories in Grade 7 ICT.", "Grade 7", ["`repeat (10)` runs blocks a fixed number of times.", "`forever` keeps running until the Stop button is pressed."]],
  ["grade-7-ict-term-1-term-2-term-3-revision-checklist", "Grade 7 ICT Term 1, Term 2 & Term 3 Revision Checklist", "Complete term test preparation guide for Sri Lankan Grade 7 ICT students.", "Grade 7", ["Review CPU parts, file extensions, and OS basics.", "Play our Hardware Device Sorter game to test yourself."]],
  ["grade-8-ict-binary-number-system-introduction", "Grade 8 ICT: Introduction to Binary Numbers (0s and 1s)", "Step-by-step introduction to why computers use Binary and how to convert small numbers.", "Grade 8", ["Computers use electrical ON (`1`) and OFF (`0`) states.", "Practice 8-bit binary with our Binary Lightbulbs game."]],
  ["grade-8-ict-problem-solving-algorithms-and-flowcharts", "Grade 8 ICT: Algorithms & Flowchart Symbols Explained", "Learn how to break problems into steps and draw Start, Input, Process, Decision, and Stop symbols.", "Grade 8", ["Oval = Start/Stop; Parallelogram = Input/Output.", "Rectangle = Process; Diamond = Decision."]],
  ["grade-8-ict-spreadsheets-cells-rows-columns-formulas", "Grade 8 ICT: Spreadsheets (Rows, Columns, Cell Addresses & `=SUM`)", "Understand cell addresses like `B3`, ranges like `A1:A10`, and basic `=SUM` / `=AVERAGE` formulas.", "Grade 8", ["Columns use letters (A, B, C); Rows use numbers (1, 2, 3).", "Every formula must begin with an equals sign `=`."]],
  ["grade-8-ict-email-etiquette-to-cc-bcc-attachments", "Grade 8 ICT: Email Parts (`To`, `CC`, `BCC`, Subject & Attachments)", "Learn the difference between `CC` and `BCC` and how to write polite academic emails.", "Grade 8", ["`CC` (Carbon Copy) shares recipients publicly; `BCC` hides recipient emails.", "Always include a clear Subject line."]],
  ["grade-8-ict-scratch-variables-and-if-conditions", "Grade 8 ICT: Variables & `if-then` Conditions in Scratch", "Create score counters and collision checks in Scratch for Grade 8 ICT.", "Grade 8", ["Variables store changing values like `Score` or `Timer`.", "`if <touching edge?> then` makes sprites react dynamically."]],
  ["grade-8-ict-term-1-term-2-term-3-revision-checklist", "Grade 8 ICT Term 1, Term 2 & Term 3 Revision Checklist", "Ace Grade 8 ICT term tests with interactive binary, flowchart, and spreadsheet practice.", "Grade 8", ["Play Flowchart Matcher and Binary Lightbulbs on /tools.", "Download Grade 8 term test papers from /downloads."]],
  ["grade-9-ict-computer-specifications-cpu-ram-storage", "Grade 9 ICT: Reading Computer Specifications (GHz, RAM, SSD)", "Learn how to compare laptops and PCs by CPU clock speed (GHz), cores, RAM (GB), and SSD storage.", "Grade 9", ["CPU speed is measured in GHz; RAM capacity in GB.", "SSD storage boots the OS much faster than traditional HDD."]],
  ["grade-9-ict-flowchart-loops-and-dry-run-practice", "Grade 9 ICT: Flowchart Loops & Dry-Run Tracing Exercises", "Practice tracing loops in flowcharts so you are 100% ready for Grade 10 O/L ICT.", "Grade 9", ["Follow arrows carefully when a Decision loops back.", "Write down each variable's value step by step."]],
  ["grade-9-ict-computer-networks-and-internet-basics", "Grade 9 ICT: Computer Networks, Routers, Wi-Fi & IP Addresses", "Understand how devices connect in a home or school LAN and access the Internet.", "Grade 9", ["Switches connect wired PCs in a LAN; Routers connect to the Internet.", "Wi-Fi Access Points allow wireless laptops and phones to join."]],
  ["grade-9-ict-database-tables-fields-and-records-intro", "Grade 9 ICT: Introduction to Databases (Tables, Fields & Records)", "Learn how schools and libraries organize data in database tables before starting O/L ICT.", "Grade 9", ["A Table holds records (rows) and fields (columns).", "A Primary Key uniquely identifies every record."]],
  ["grade-9-ict-digital-citizenship-and-online-privacy", "Grade 9 ICT: Digital Footprint, Online Privacy & Cyberbullying", "Protect your personal data online and practice responsible digital citizenship.", "Grade 9", ["Never share passwords, OTPs, or home addresses publicly.", "Think before posting—digital footprints last."]],
  ["grade-9-ict-term-1-term-2-term-3-revision-checklist", "Grade 9 ICT Term 1, Term 2 & Term 3 Revision Checklist", "Complete Grade 9 ICT revision plan to transition smoothly into G.C.E. O/L ICT.", "Grade 9", ["Master Binary, Flowcharts, and Hardware Categories.", "Try our free MCQ Quizzes on /exams."]],
  ["junior-ict-binary-to-decimal-step-by-step-examples", "Binary to Decimal Conversion: 5 Easy Worked Examples (Grades 6–9)", "Practice converting 4-bit and 8-bit binary numbers to decimal using powers of 2.", "Grades 6–9", ["Write powers of 2 above each bit: 128, 64, 32, 16, 8, 4, 2, 1.", "Add only the powers that have a `1` underneath them."]],
  ["junior-ict-decimal-to-binary-division-by-2-method", "Decimal to Binary Conversion: Division-by-2 Method (Grades 6–9)", "Convert any decimal number to binary by dividing repeatedly by 2 and reading remainders bottom-to-top.", "Grades 6–9", ["Divide the number by 2 and record the remainder (`0` or `1`).", "Repeat until the quotient is `0`, then read remainders from bottom to top."]],
  ["junior-ict-file-sizes-bit-byte-kb-mb-gb-tb", "Data Storage Units Explained: Bit, Byte, KB, MB, GB & TB", "Learn how bits, bytes, kilobytes, megabytes, gigabytes, and terabytes compare for ICT exams.", "Grades 6–11", ["8 Bits = 1 Byte; 1024 Bytes = 1 KB.", "Order: Bit < Nibble < Byte < KB < MB < GB < TB."]],
  ["junior-ict-strong-passwords-and-two-factor-authentication", "How to Create Strong Passwords & Use 2FA (Cyber Safety Guide)", "Learn why `123456` is unsafe and how passphrases + Two-Factor Authentication protect accounts.", "Grades 6–11", ["Use 12+ characters mixing uppercase, lowercase, numbers, and symbols.", "Enable 2FA so a stolen password alone cannot log into your account."]],
  ["junior-ict-recognizing-phishing-emails-and-scam-links", "How to Spot Phishing Emails & Fake WhatsApp Links (ICT Safety)", "Identify urgent fake prize messages, misspelled URLs, and OTP scams in our Cyber Safety unit.", "Grades 6–11", ["Check the sender's actual domain name carefully.", "Never enter passwords on links sent in unsolicited messages."]],
  ["junior-ict-open-source-vs-free-software-for-students", "Free & Open Source Software (FOSS) Every Sri Lankan Student Should Know", "Explore LibreOffice, GIMP, Audacity, Scratch, and Python—all free for ICT students.", "Grades 6–11", ["LibreOffice Writer/Calc/Impress matches the school syllabus.", "Python and Scratch are 100% free to install and learn."]],
  ["junior-ict-keyboard-shortcuts-every-student-should-know", "20 Essential Computer Keyboard Shortcuts for School ICT Students", "Speed up Word, Excel, and browser tasks with standard Windows/Linux keyboard shortcuts.", "Grades 6–11", ["`Ctrl+C/X/V` (Copy/Cut/Paste), `Ctrl+Z/Y` (Undo/Redo).", "`Ctrl+F` (Find), `Ctrl+P` (Print), `Alt+Tab` (Switch windows)."]],
  ["junior-ict-hardware-vs-software-vs-firmware-explained", "Hardware vs Software vs Firmware: Clear Examples for Grades 6–9", "Understand the difference between physical hardware, system/application software, and embedded firmware.", "Grades 6–9", ["Hardware: Physical parts you can touch (CPU, monitor).", "Software: Programs and instructions (Windows, Python).", "Firmware: Permanent software stored in ROM chips."]],
  ["junior-ict-system-software-vs-application-software", "System Software vs Application Software with Examples (Grades 6–11)", "Learn how Operating Systems and Utility programs differ from Word, Excel, and Browsers.", "Grades 6–11", ["System Software: OS, Device Drivers, Antivirus/Disk Utilities.", "Application Software: Word processors, Spreadsheets, Games, Browsers."]],
  ["junior-ict-touchscreen-scanner-webcam-dual-devices", "Dual-Purpose Devices & Sensors: Touchscreens, Headsets & Smartboards", "Why touchscreens and headsets count as both Input and Output devices in ICT exams.", "Grades 6–9", ["Touchscreen displays output AND receives finger touch input.", "Headset outputs audio via speakers AND inputs voice via mic."]],
  ["junior-ict-internet-of-things-smart-home-examples", "Smart Homes & Everyday IoT Examples for Junior ICT Students", "See how smart lights, fitness bands, and automated school bells use sensors and microcontrollers.", "Grades 6–9", ["Sensors detect temperature, light, or motion.", "Microcontrollers decide when to turn on lights or alarms."]],
  ["junior-ict-how-search-engines-work-crawling-indexing", "How Google & AI Search Engines Work (For School ICT Students)", "Simple explanation of web crawlers, indexing, and ranking for curious ICT students.", "Grades 6–11", ["Crawlers follow links across websites to discover pages.", "Search engines index keywords and structured answers to rank helpful pages."]],
  ["junior-ict-cloud-storage-google-drive-onedrive-basics", "Cloud Storage Basics: Backing Up School Projects Safely", "Learn how cloud storage lets you access notes and slides from home or school.", "Grades 6–11", ["Cloud storage saves files on remote servers accessible via the Internet.", "Always keep a backup of important school assignments."]],
  ["junior-ict-ethical-use-of-ai-for-school-homework", "Using AI Tools Ethically for ICT Homework & Exam Revision", "How to use AI as a study tutor without falling into copy-paste plagiarism.", "Grades 6–13", ["Ask AI to explain steps or quiz you—never copy-paste unverified answers.", "Verify ICT syllabus facts against official NIE textbooks."]],
  ["junior-ict-flowchart-odd-even-number-check-example", "Flowchart Example: Checking Whether a Number Is Odd or Even", "Classic Grade 8–10 flowchart problem using the modulo (`MOD` / `%`) operator.", "Grades 8–11", ["Compute `remainder = N MOD 2`.", "If `remainder = 0`, output 'Even'; else output 'Odd'."]],
  ["junior-ict-flowchart-find-largest-of-three-numbers", "Flowchart Example: Finding the Largest of Three Numbers", "Step-by-step decision branching to find the maximum of A, B, and C.", "Grades 8–11", ["Compare `A > B` first, then compare the winner against `C`.", "Trace with sample numbers like `12, 45, 9` to verify."]],
];

const juniorBlogs: BlogPost[] = JUNIOR_TOPICS.map(
  ([slug, title, description, grade, bullets1]) =>
    buildTopicBlog({
      slug,
      title,
      description,
      category: "Junior ICT",
      grade,
      keywords: [title, `${grade} ICT Sri Lanka`, "Top Bright Academy"],
      quickAnswer: `${description} Practice interactively with Top Bright Academy's free Junior ICT games, textbooks, and quizzes.`,
      heading1: "What You Need to Remember",
      body1: "Keep these clear points ready for your school term test:",
      bullets1,
      heading2: "Learn Faster with Interactive Games",
      body2: "Try the Hardware Device Sorter, Binary Lightbulbs, Cyber Safety Quiz, and Flowchart Matcher on our Tools page.",
      faqQ: `Can ${grade} students practice this topic free on topbright.lk?`,
      faqA: "Yes! Our Tools, Study Vault textbooks, and quick MCQ quizzes are free for all students.",
      ctas: [
        { label: "Play Interactive ICT Games", href: "/tools", description: "Device Sorter, Binary & Cyber Safety" },
        { label: "Download NIE Textbooks", href: "/downloads", description: "Free Study Vault PDFs" },
        { label: "Join 2027 Junior Batch", href: "/enroll", description: "Grades 6–9 live classes" },
      ],
    })
);

// 5. 30 Exam Technique, Glossary, Parent & Platform Guides
const STRATEGY_TOPICS: [string, string, string, string, string[]][] = [
  ["tamil-english-ict-glossary-hardware-and-memory", "Bilingual ICT Glossary (English–Tamil): Hardware & Memory Terms", "Essential English and Tamil ICT terms for hardware, CPU, RAM, ROM, and storage devices.", "Grades 6–13", ["Input = உள்ளீடு; Output = வெளியீடு; Storage = சேமிப்பு.", "Processing = செயலாக்கம்; Memory = நினைவகம்."]],
  ["tamil-english-ict-glossary-networking-and-internet", "Bilingual ICT Glossary (English–Tamil): Networking & Internet Terms", "Learn Tamil and English terminology for Networks, IP Addresses, Routers, Bandwidth, and Protocols.", "Grades 6–13", ["Network = வலையமைப்பு; Topology = இடவியல்.", "Server = சேவையகம்; Client = பயனர் கணினி."]],
  ["tamil-english-ict-glossary-databases-and-sql", "Bilingual ICT Glossary (English–Tamil): Database & SQL Terms", "Key Database terms in both English and Tamil for Sri Lankan O/L & A/L ICT students.", "Grades 10–13", ["Primary Key = முதன்மைச் சாவி; Foreign Key = அந்நியச் சாவி.", "Normalization = இயல்பாக்கம்; Table = அட்டவணை."]],
  ["tamil-english-ict-glossary-programming-and-algorithms", "Bilingual ICT Glossary (English–Tamil): Programming & Algorithm Terms", "Master Flowcharts, Variables, Loops, Arrays, and Functions in both English and Tamil.", "Grades 6–13", ["Algorithm = படிமுறை; Flowchart = பாய்வுக்கோட்டுப் படம்.", "Variable = மாறி; Loop = மடக்கு; Array = அணி."]],
  ["tamil-english-ict-glossary-logic-gates-and-boolean", "Bilingual ICT Glossary (English–Tamil): Logic Gates & Boolean Terms", "Learn Logic Gate and Truth Table terms in English and Tamil for O/L & A/L ICT.", "Grades 10–13", ["Logic Gate = தர்க்க வாயில்; Truth Table = மெய் அட்டவணை.", "Boolean Algebra = பூலியன் இயற்கணிதம்."]],
  ["parents-guide-choosing-best-ict-class-in-sri-lanka", "Parents' Guide: How to Choose the Best ICT Class in Sri Lanka", "What parents should check before enrolling in an O/L, A/L, or Junior ICT tuition class.", "Grades 6–13", ["Qualified educator (e.g., BICT Hons) following the official NIE syllabus.", "Recorded replays for missed classes and regular auto-marked assessments.", "Clear fee structure and direct parent/student support."]],
  ["online-vs-physical-ict-classes-which-is-better", "Online vs Physical ICT Classes: Which Is Better for Sri Lankan Students?", "Compare live online ICT classes with physical classroom coaching in Batticaloa.", "Grades 6–13", ["Online saves travel time and includes 24h HD replays.", "Physical in Kallady, Batticaloa offers face-to-face classroom energy.", "Top Bright Academy lets you combine both seamlessly."]],
  ["how-auto-marked-mcq-exams-improve-ict-grades", "Why Auto-Marked Online MCQ Exams Boost O/L & A/L ICT Scores", "Instant feedback turns every mistake into immediate learning before the national exam.", "Grades 6–13", ["Immediate score breakdown shows which unit needs revision.", "Timed practice builds speed for 40-MCQ O/L and 50-MCQ A/L papers."]],
  ["last-30-days-ol-ict-revision-plan-sri-lanka", "Last 30 Days G.C.E. O/L ICT Revision Plan (Week-by-Week)", "4-week final sprint covering Number Systems, Logic Gates, Excel, DBMS, Pascal, HTML, and Past Papers.", "Grades 10–11", ["Week 1: Number Systems & Logic Gates; Week 2: Excel, DBMS & HTML.", "Week 3: Flowcharts & Pascal; Week 4: Full timed past papers."]],
  ["last-30-days-al-ict-revision-plan-sri-lanka", "Last 30 Days G.C.E. A/L ICT Revision Plan (All 13 Units)", "Structured 4-week final revision schedule to maximize your A/L ICT Z-score.", "Grades 12–13", ["Week 1: Units 1–5 (Data, Logic, OS); Week 2: Unit 6 (Subnetting/Networking).", "Week 3: Units 7–9 (ER, Normalization, SQL, Python); Week 4: Units 10–13 + Past Papers."]],
  ["top-10-mistakes-in-ol-ict-paper-2-sri-lanka", "Top 10 Mistakes Students Make in G.C.E. O/L ICT Paper II", "Avoid common mark-losing errors in HTML closing tags, Excel `=`, SQL quotes, and Pascal syntax.", "Grades 10–11", ["Forgetting `=` at the start of Excel formulas.", "Missing closing tags in HTML tables or confusing `colspan` with `rowspan`.", "Not drawing a trace table for Pascal loop questions."]],
  ["top-10-mistakes-in-al-ict-paper-2-sri-lanka", "Top 10 Mistakes Students Make in G.C.E. A/L ICT Paper II", "Stop losing easy marks in K-Maps, IPv4 Subnetting, Normalization, and Python indexing.", "Grades 12–13", ["Forgetting `- 2` when counting usable IPv4 hosts (`2ʰ - 2`).", "Using `00, 01, 10, 11` instead of Gray code `00, 01, 11, 10` on K-Maps.", "Confusing `WHERE` and `HAVING` in SQL `GROUP BY` queries."]],
  ["why-ict-is-a-high-scoring-subject-for-ol-and-al", "Why ICT Is One of the Highest-Scoring Subjects in Sri Lankan O/L & A/L", "Unlike subjective essays, ICT marking schemes reward exact logic, formulas, and code.", "Grades 6–13", ["Objective marking means 90%+ is consistently achievable with practice.", "Builds real-world programming and tech skills for university and careers."]],
  ["career-paths-after-al-ict-sri-lanka-bict-cs-se", "University & Career Paths After G.C.E. A/L ICT in Sri Lanka", "Explore BICT (Hons), Computer Science, Software Engineering, Cybersecurity, and Data Science degrees.", "Grades 12–13", ["Sri Lankan state universities offer BICT (Hons) and CS/SE degrees.", "Strong A/L ICT foundations make first-year university coding effortless."]],
  ["how-to-use-top-bright-study-vault-past-papers", "How to Use Top Bright Academy's Study Vault for Free Past Papers", "Navigate our categorized archive of O/L, A/L, School Term Test papers, and NIE textbooks.", "Grades 6–13", ["Filter by Grade (6–13) and Category (Past Papers, Books, Unit Notes).", "Download PDFs directly with zero sign-up required."]],
  ["how-to-use-top-bright-printable-unit-notes", "How to Print & Revise Using Top Bright Academy's Unit Study Sheets", "Get the most out of our Python, SQL, Networking, and Number Systems study sheets.", "Grades 6–13", ["Open any sheet on /notes and click Print / Save as PDF.", "Keep cheat sheets beside you while solving past papers."]],
  ["top-bright-academy-monday-to-saturday-timetable-guide", "Top Bright Academy Weekly Timetable Guide (Grades 6–13)", "Understand our Monday–Saturday (3:00 PM – 7:00 PM) schedule for Grades 6–11 and custom A/L slots.", "Grades 6–13", ["Grades 6–11 run on fixed weekly slots with online & Batticaloa options.", "A/L (Grades 12–13) and One-to-One times are arranged individually."]],
  ["top-bright-academy-school-term-test-papers-term-1-2-3", "Download School Term Test ICT Papers (Term 1, Term 2 & Term 3)", "Practice provincial and school term test ICT papers to top your class.", "Grades 6–11", ["Organized by Term 1, Term 2, and Term 3 in the Study Vault.", "Great for Grades 6–11 exam confidence."]],
  ["top-bright-academy-python-and-practical-sheets", "Free Python & Practical ICT Study Sheets for Sri Lankan Students", "Hands-on printable reference sheets for Python, SQL, IPv4 Subnetting, and Logic Gates.", "Grades 10–13", ["Concise syntax examples aligned with the NIE syllabus.", "Instant access on /notes and /downloads."]],
  ["how-to-enroll-at-top-bright-academy-step-by-step", "How to Enroll at Top Bright Academy in 3 Simple Steps", "Register for 2027 Junior, O/L, or A/L ICT classes online in under 2 minutes.", "Grades 6–13", ["1. Pick your 2027 batch on /enroll; 2. Choose Online, Physical, Group, or One-to-One.", "3. Receive your Student ID and start learning with portal access."]],
  ["ict-exam-calculator-rules-what-is-allowed-sri-lanka", "Are Calculators Allowed in Sri Lankan O/L & A/L ICT Exams?", "Know Department of Examinations rules and why fast mental binary/hex math matters.", "Grades 10–13", ["Electronic calculators are NOT permitted in G.C.E. O/L or A/L ICT exams.", "Practice powers of 2 and 3-bit/4-bit grouping until it becomes automatic."]],
  ["how-to-draw-neat-logic-circuits-and-er-diagrams", "Exam Presentation Tips: Drawing Neat Logic Circuits, Flowcharts & ER Diagrams", "Clean diagrams help examiners award full marks quickly in Paper II.", "Grades 8–13", ["Use a ruler/pencil for clean lines and label every input/output (`A`, `B`, `Q`).", "Clearly mark `1`, `M`, `N` cardinalities on ER relationships."]],
  ["python-vs-pascal-transition-from-ol-to-al-ict", "Transitioning from O/L Pascal to A/L Python Programming", "See how your Grade 10–11 Pascal skills translate directly into Grade 12–13 Python.", "Grades 11–12", ["`if...then...else` → `if...elif...else:` with indentation instead of `begin/end`.", "`for` and `while` loops work on the exact same logic."]],
  ["common-sql-syntax-errors-and-how-to-fix-them", "5 Common SQL Syntax Errors in ICT Exams & How to Fix Them", "Avoid missing semicolons, wrong quote types, and `GROUP BY` mistakes.", "Grades 10–13", ["Use single quotes `'Colombo'` for text values in SQL `WHERE` clauses.", "Never write `= NULL`; always write `IS NULL` or `IS NOT NULL`."]],
  ["how-to-practice-ipv4-subnetting-without-a-calculator", "Mental Math Tricks for IPv4 Subnetting Without a Calculator", "Memorize the 8 subnet mask octet values (`128, 192, 224, 240, 248, 252, 254, 255`) in 2 minutes.", "Grades 12–13", ["Borrow 1 bit → 128; 2 bits → 192; 3 bits → 224; 4 bits → 240.", "Block size = `256 - mask octet` (e.g., `256 - 224 = 32`)."]],
  ["top-bright-academy-video-library-revision-guide", "Using Top Bright Academy's Curated ICT Video Library for Revision", "Watch recommended ICT tutorials on demand for Grades 6–13.", "Grades 6–13", ["Browse curated tutorials publicly on /videos.", "Enrolled students also get full 1080p live class recordings in the portal."]],
  ["why-choose-bict-hons-graduate-for-ict-tuition", "Why Learning ICT from a BICT (Hons) University Lecturer Makes a Difference", "How academic depth and practical industry understanding help students score higher.", "Grades 6–13", ["Clear explanations of 'why' behind algorithms, networks, and databases.", "Exam-focused coaching rooted in 5+ years of Sri Lankan syllabus experience."]],
  ["weekend-vs-weekday-ict-classes-time-management", "Balancing School, Homework & ICT Tuition: Weekly Study Routine", "A realistic weekly ICT study plan for busy O/L and A/L students.", "Grades 6–13", ["Attend live class + review notes for 20 minutes the next day.", "Solve 15–20 MCQs every weekend using /exams."]],
  ["ict-past-paper-marking-scheme-keywords-to-use", "High-Scoring Keywords Examiners Look For in ICT Structured Answers", "Write concise, technical sentences that match official Sri Lankan marking schemes.", "Grades 10–13", ["Use exact terms: 'volatile', 'referential integrity', 'atomic values', 'full-duplex'.", "Give one concrete example whenever a question asks 'Explain with an example'."]],
  ["top-bright-academy-complete-free-ict-ecosystem", "Everything Free on topbright.lk: Tools, Notes, Quizzes & Past Papers", "A complete tour of every free ICT learning resource available on Top Bright Academy.", "Grades 6–13", ["8 interactive tools & games on /tools.", "Printable unit notes on /notes, free MCQ challenge on /exams, and PDFs on /downloads."]],
];

const strategyBlogs: BlogPost[] = STRATEGY_TOPICS.map(
  ([slug, title, description, grade, bullets1]) =>
    buildTopicBlog({
      slug,
      title,
      description,
      category: "Exam Strategy",
      grade,
      keywords: [title, "Sri Lanka ICT", "Top Bright Academy"],
      quickAnswer: `${description} Explore Top Bright Academy's free tools, notes, quizzes, and 2027 classes.`,
      heading1: "Key Takeaways",
      body1: "Apply these practical steps to improve your ICT exam performance:",
      bullets1,
      heading2: "Put It Into Practice Today",
      body2: "Use our free online tools, printable study sheets, and auto-marked quizzes to turn knowledge into marks.",
      faqQ: "Are Top Bright Academy's tools, notes, and Study Vault free?",
      faqA: "Yes! Our Interactive Tools (/tools), Unit Notes (/notes), Quick MCQ Quiz (/exams), and public Study Vault (/downloads) are free for all students.",
      ctas: [
        { label: "Open Interactive Tools", href: "/tools", description: "Free ICT simulators & games" },
        { label: "Read Unit Notes", href: "/notes", description: "Printable study sheets" },
        { label: "Enroll for 2027", href: "/enroll", description: "Join Online or Batticaloa classes" },
      ],
    })
);

export const blogsExtra200: BlogPost[] = [
  ...locationBlogs,
  ...olYearBlogs,
  ...olTopicBlogs,
  ...alYearBlogs,
  ...alTopicBlogs,
  ...juniorBlogs,
  ...strategyBlogs,
];
