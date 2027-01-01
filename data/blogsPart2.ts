import type { BlogPost } from "./blogTypes";

export const blogsPart2: BlogPost[] = [
  {
    slug: "al-ict-er-diagrams-cardinality-weak-entities",
    title: "ER Diagrams, Cardinality & Weak Entities for G.C.E. A/L ICT",
    description:
      "Learn Entities, Attributes, Relationships (1:1, 1:M, M:N), Weak Entities, and mapping ER diagrams to relational tables in A/L ICT.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "5 min read",
    publishedAt: "2027-01-01",
    keywords: ["ER diagram A/L ICT", "cardinality 1:M M:N", "weak entity ICT"],
    quickAnswer:
      "An Entity-Relationship (ER) diagram models database structure using Entities (rectangles), Attributes (ovals), and Relationships (diamonds). When mapping to tables, a 1:M relationship places the Primary Key of the '1' side as a Foreign Key in the 'M' side, while an M:N relationship requires a new associative (junction) table.",
    sections: [
      {
        heading: "Mapping Rules for Paper II",
        body: "Always follow these exact conversion rules when turning an ER diagram into relational schemas:",
        bullets: [
          "Multi-valued attribute → Separate table with PK + attribute.",
          "M:N relationship → New table with PKs of both entities as a composite PK.",
          "Weak Entity → Double rectangle, depends on owner entity's PK.",
        ],
      },
    ],
    faqs: [
      {
        q: "How is a derived attribute drawn in an ER diagram?",
        a: "A derived attribute (such as Age derived from Date of Birth) is drawn as a dashed oval.",
      },
    ],
    ctaLinks: [
      { label: "Open SQL Lab", href: "/tools", description: "Practice relational tables live" },
      { label: "Enroll in 2027 A/L Batch", href: "/enroll", description: "Master Unit 8 with Lavanya" },
    ],
  },
  {
    slug: "al-ict-ipv4-subnetting-cidr-complete-guide",
    title: "IPv4 Subnetting & CIDR Calculation Guide for G.C.E. A/L ICT",
    description:
      "Step-by-step IPv4 subnetting, subnet masks, network ID, broadcast address, and usable host range calculations for A/L ICT Unit 6.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "6 min read",
    publishedAt: "2027-01-01",
    keywords: ["IPv4 subnetting A/L ICT", "CIDR calculation", "subnet mask calculator Sri Lanka"],
    quickAnswer:
      "To calculate IPv4 subnets: borrowed bits `n` give `2ⁿ` subnets, and remaining host bits `h` give `2ʰ - 2` usable hosts per subnet (subtracting Network ID and Broadcast Address). Block size in the interesting octet equals `256 - subnet mask octet`.",
    sections: [
      {
        heading: "Fast 4-Step Subnetting Method for Exams",
        body: "Use this method to solve any Paper I or Paper II subnetting question in under 60 seconds:",
        bullets: [
          "1. Find borrowed bits `n` where `2ⁿ ≥ required subnets` (or host bits `h` where `2ʰ - 2 ≥ required hosts`).",
          "2. Compute the new CIDR prefix `/p` and subnet mask.",
          "3. Find Block Size = `256 - mask octet`.",
          "4. List Network ID, First Usable (+1), Last Usable (Broadcast - 1), and Broadcast Address.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is there a free IPv4 Subnet Calculator for A/L ICT practice?",
        a: "Yes! Top Bright Academy's Tools page includes an interactive IPv4 Subnet Calculator showing Network ID, Broadcast, Mask, and Usable Host Range.",
      },
    ],
    ctaLinks: [
      { label: "Use IPv4 Subnet Calculator", href: "/tools", description: "Verify subnetting answers instantly" },
      { label: "Read Networking Cheat Sheet", href: "/notes", description: "Unit 6 IP & Subnetting notes" },
    ],
  },
  {
    slug: "al-ict-osi-model-vs-tcp-ip-layers-explained",
    title: "OSI 7-Layer Model vs TCP/IP Model Explained for A/L ICT",
    description:
      "Compare the 7 layers of the OSI model and 4 layers of TCP/IP, PDUs (bits, frames, packets, segments), and protocols (HTTP, TCP, UDP, IP).",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "5 min read",
    publishedAt: "2027-01-01",
    keywords: ["OSI model A/L ICT", "TCP IP layers", "HTTP DNS TCP UDP IP"],
    quickAnswer:
      "The OSI model has 7 layers (Physical, Data Link, Network, Transport, Session, Presentation, Application), while the practical TCP/IP model has 4 layers (Network Access, Internet, Transport, Application). Routers operate at Layer 3 (Network/IP), and Switches operate at Layer 2 (Data Link/MAC).",
    sections: [
      {
        heading: "Key Protocols & PDUs by Layer",
        body: "Memorize which protocol and Protocol Data Unit (PDU) belongs to each layer:",
        bullets: [
          "Application: HTTP, HTTPS, FTP, SMTP, DNS (Data).",
          "Transport: TCP (reliable, connection-oriented), UDP (fast, connectionless) (Segments).",
          "Network: IP, ICMP, ARP (Packets).",
          "Data Link: Ethernet, MAC addressing (Frames).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the main difference between TCP and UDP?",
        a: "TCP guarantees reliable, ordered delivery with acknowledgments (used for web/email), while UDP is faster with no delivery guarantee (used for live streaming/DNS).",
      },
    ],
    ctaLinks: [
      { label: "Read Networking Notes", href: "/notes", description: "A/L Unit 6 study sheet" },
      { label: "Take ICT MCQ Quiz", href: "/exams", description: "Test networking MCQs" },
    ],
  },
  {
    slug: "al-ict-php-mysql-web-development-guide",
    title: "PHP & MySQL Server-Side Web Development for G.C.E. A/L ICT",
    description:
      "Understand HTML forms (GET vs POST), PHP variables, mysqli_connect, and SQL integration for Sri Lankan G.C.E. A/L ICT Unit 10.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "5 min read",
    publishedAt: "2027-01-01",
    keywords: ["PHP MySQL A/L ICT", "GET vs POST PHP", "A/L ICT Unit 10"],
    quickAnswer:
      "In G.C.E. A/L ICT Unit 10, PHP runs on the web server to process HTML form data (`$_GET` or `$_POST`) and interact with a MySQL database using `mysqli_connect()`, `mysqli_query()`, and `mysqli_fetch_assoc()`.",
    sections: [
      {
        heading: "GET vs POST in HTML Forms",
        body: "Paper I and II frequently ask when to use `GET` vs `POST`:",
        bullets: [
          "`GET`: Appends data to the URL; use for search queries/non-sensitive data.",
          "`POST`: Sends data in the HTTP request body; use for passwords, logins, and database inserts.",
        ],
      },
    ],
    faqs: [
      {
        q: "Why does PHP code not appear when you click 'View Page Source' in a browser?",
        a: "Because PHP is executed on the server before the resulting plain HTML is sent to the user's browser.",
      },
    ],
    ctaLinks: [
      { label: "Practice SQL Queries", href: "/tools", description: "Interactive SQL Lab" },
      { label: "Join 2027 A/L ICT Batch", href: "/enroll", description: "Complete Unit 10 coverage" },
    ],
  },
  {
    slug: "al-ict-iot-arduino-sensors-and-actuators-guide",
    title: "Internet of Things (IoT), Arduino, Sensors & Actuators for A/L ICT",
    description:
      "Master IoT architecture, Arduino microcontrollers, digital vs analog pins, sensors, and actuators for Sri Lankan A/L ICT Unit 11.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["IoT A/L ICT", "Arduino A/L ICT", "sensors and actuators"],
    quickAnswer:
      "The Internet of Things (IoT) connects physical devices embedded with sensors, microcontrollers (like Arduino Uno), and network modules to collect and exchange data. Sensors read environmental input (temperature, light, ultrasonic distance), while actuators perform physical actions (motors, LEDs, relays).",
    sections: [
      {
        heading: "Arduino Sketch Structure",
        body: "Every Arduino C/C++ program has two mandatory functions:",
        bullets: [
          "`void setup()`: Runs once at power-on to configure `pinMode(pin, INPUT/OUTPUT)`.",
          "`void loop()`: Runs continuously to read sensors (`digitalRead`/`analogRead`) and control actuators (`digitalWrite`).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the difference between a microprocessor and a microcontroller?",
        a: "A microcontroller (like Arduino's ATmega328P) integrates CPU, RAM, ROM, and I/O ports on a single chip, whereas a microprocessor requires external memory and I/O chips.",
      },
    ],
    ctaLinks: [
      { label: "Download A/L Past Papers", href: "/downloads", description: "Practice IoT past paper questions" },
      { label: "Enroll in 2027 A/L Class", href: "/enroll", description: "Online & Batticaloa batches" },
    ],
  },
  {
    slug: "al-ict-twos-complement-signed-binary-arithmetic",
    title: "Two's Complement & Signed Binary Arithmetic for G.C.E. A/L ICT",
    description:
      "Learn Sign-Magnitude, One's Complement, Two's Complement, and binary subtraction/overflow for Sri Lankan G.C.E. A/L ICT Unit 3.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "5 min read",
    publishedAt: "2027-01-01",
    keywords: ["two's complement A/L ICT", "signed binary", "binary overflow ICT"],
    quickAnswer:
      "In 8-bit Two's Complement, positive numbers start with `0` (0 to +127) and negative numbers start with `1` (-1 to -128). To find `-N`, invert all bits of `+N` (One's Complement) and add `1`. Subtraction `A - B` is performed as `A + (-B)`.",
    sections: [
      {
        heading: "Fast Trick to Convert Negative Two's Complement",
        body: "Flip every bit to the left of the rightmost `1`, keeping the rightmost `1` and any trailing zeros unchanged.",
      },
    ],
    faqs: [
      {
        q: "What is the range of an 8-bit Two's Complement integer?",
        a: "From -128 (`10000000`) to +127 (`01111111`).",
      },
    ],
    ctaLinks: [
      { label: "Open Number Converter", href: "/tools", description: "Check binary & hex values" },
      { label: "Read Data Representation Notes", href: "/notes", description: "Unit 3 quick reference" },
    ],
  },
  {
    slug: "al-ict-karnaugh-map-kmap-boolean-simplification",
    title: "Karnaugh Maps (K-Maps) & Boolean Algebra Simplification for A/L ICT",
    description:
      "Master SOP, POS, De Morgan's Laws, and 2/3/4-variable Karnaugh Maps (K-Maps) for G.C.E. A/L ICT.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "5 min read",
    publishedAt: "2027-01-01",
    keywords: ["Karnaugh map A/L ICT", "K-map simplification", "De Morgan laws ICT"],
    quickAnswer:
      "A Karnaugh Map (K-Map) simplifies Boolean expressions visually by grouping adjacent `1`s (for Sum of Products) in powers of 2 (1, 2, 4, 8, 16), including wrap-around edges. Larger groups eliminate more variables and produce simpler logic circuits.",
    sections: [
      {
        heading: "Golden Rules for K-Map Grouping",
        body: "Follow these rules to guarantee the minimal SOP expression:",
        bullets: [
          "Gray code ordering on axes: `00, 01, 11, 10` (only 1 bit changes per step).",
          "Groups must be rectangles of size 1, 2, 4, 8, or 16.",
          "Always make groups as large as possible, overlapping only if needed to cover remaining `1`s.",
        ],
      },
    ],
    faqs: [
      {
        q: "What are De Morgan's two laws?",
        a: "`(A · B)' = A' + B'` and `(A + B)' = A' · B'`.",
      },
    ],
    ctaLinks: [
      { label: "Try Logic Gates Simulator", href: "/tools", description: "Verify simplified circuits" },
      { label: "Download A/L Past Papers", href: "/downloads", description: "Practice K-Map past questions" },
    ],
  },
  {
    slug: "al-ict-operating-systems-process-states-scheduling",
    title: "OS Process States, Scheduling & Virtual Memory for A/L ICT",
    description:
      "Understand New, Ready, Running, Blocked, Terminated process states, PCB, paging, and scheduling algorithms in A/L ICT Unit 5.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "5 min read",
    publishedAt: "2027-01-01",
    keywords: ["process states A/L ICT", "OS scheduling", "paging virtual memory"],
    quickAnswer:
      "In A/L ICT Unit 5, a process moves through 5 main states: New → Ready → Running → Blocked/Waiting (for I/O) → Terminated. The OS uses a Process Control Block (PCB) to store each process's state, program counter, and registers during context switching.",
    sections: [
      {
        heading: "Key Scheduling Concepts",
        body: "Know how the CPU shares time among processes:",
        bullets: [
          "Preemptive (e.g., Round Robin with time quantum) vs Non-preemptive (FCFS).",
          "Paging divides virtual memory into fixed-size Pages and physical RAM into Frames.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can a process go directly from Blocked to Running?",
        a: "No. Once I/O completes, a Blocked process moves back to the Ready queue and waits for the CPU scheduler.",
      },
    ],
    ctaLinks: [
      { label: "Take A/L MCQ Practice", href: "/exams", description: "Test Unit 5 OS questions" },
      { label: "Join 2027 A/L Batch", href: "/enroll", description: "All 13 units covered" },
    ],
  },
  {
    slug: "al-ict-e-commerce-business-models-and-security",
    title: "E-Commerce Models (B2B, B2C, C2C) & Digital Security for A/L ICT",
    description:
      "Learn E-Commerce types, payment gateways, SSL/TLS encryption, digital signatures, and public-key cryptography for A/L ICT Unit 12.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["e-commerce A/L ICT", "B2B B2C C2C", "digital signature encryption"],
    quickAnswer:
      "E-Commerce models include B2B (Business-to-Business), B2C (Business-to-Consumer), C2C (Consumer-to-Consumer), and G2C (Government-to-Citizen). Secure transactions rely on HTTPS (TLS/SSL), asymmetric encryption (public/private keys), and digital signatures for authentication and non-repudiation.",
    sections: [
      {
        heading: "Symmetric vs Asymmetric Encryption",
        body: "Know the difference for Paper I MCQs:",
        bullets: [
          "Symmetric: Same secret key encrypts and decrypts (fast, key-sharing challenge).",
          "Asymmetric: Public key encrypts, Private key decrypts (used in HTTPS & digital signatures).",
        ],
      },
    ],
    faqs: [
      {
        q: "Which key is used to create a digital signature?",
        a: "The sender's Private Key signs the message hash, and anyone can verify it using the sender's Public Key.",
      },
    ],
    ctaLinks: [
      { label: "Play Cyber Safety Quiz", href: "/tools", description: "Test digital security instincts" },
      { label: "Read Study Vault PDFs", href: "/downloads", description: "Download A/L past papers" },
    ],
  },
  {
    slug: "al-ict-future-trends-ai-cloud-computing-blockchain",
    title: "Future Trends in ICT: AI, Cloud Computing & Blockchain (A/L ICT Unit 13)",
    description:
      "Overview of Artificial Intelligence, Machine Learning, Cloud Computing (IaaS, PaaS, SaaS), and Blockchain for A/L ICT Unit 13.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["Unit 13 A/L ICT", "IaaS PaaS SaaS", "AI cloud computing ICT"],
    quickAnswer:
      "A/L ICT Unit 13 covers emerging technologies: Cloud Computing service models (IaaS for infrastructure, PaaS for developer platforms, SaaS for ready-to-use apps), Artificial Intelligence & Machine Learning, Big Data (Volume, Velocity, Variety), and decentralized Blockchain ledgers.",
    sections: [
      {
        heading: "Cloud Models at a Glance",
        body: "Remember one real example for each:",
        bullets: [
          "IaaS (Infrastructure): Virtual servers/storage (e.g., AWS EC2).",
          "PaaS (Platform): App hosting & runtimes (e.g., Vercel, Heroku).",
          "SaaS (Software): Browser apps for end users (e.g., Google Docs, Gmail).",
        ],
      },
    ],
    faqs: [
      {
        q: "What are the 3 Vs of Big Data?",
        a: "Volume (massive size), Velocity (high speed of generation), and Variety (structured, semi-structured, and unstructured formats).",
      },
    ],
    ctaLinks: [
      { label: "Download A/L Past Papers", href: "/downloads", description: "2015–2025 A/L papers" },
      { label: "Enroll in 2027 A/L Batch", href: "/enroll", description: "Complete 13-unit coaching" },
    ],
  },
  {
    slug: "al-ict-past-papers-pdf-download-2015-to-2025",
    title: "G.C.E. A/L ICT Past Papers PDF Download (2015–2025 Tamil & English)",
    description:
      "Download free Sri Lankan G.C.E. A/L ICT past papers (2015–2025) in Tamil and English medium from Top Bright Academy's Study Vault.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "3 min read",
    publishedAt: "2027-01-01",
    keywords: ["A/L ICT past papers PDF", "2025 A/L ICT paper", "A/L ICT Tamil English medium"],
    quickAnswer:
      "Top Bright Academy's Study Vault offers free PDF downloads of G.C.E. A/L ICT past papers from 2015 to 2025 in both Tamil and English medium, plus Grade 12 & 13 NIE syllabus textbooks.",
    sections: [
      {
        heading: "Recommended Past Paper Schedule",
        body: "Start unit-by-unit past paper questions right after finishing each unit rather than waiting until the final month.",
      },
    ],
    faqs: [
      {
        q: "Do I need an account to download A/L past papers from the Study Vault?",
        a: "No! Public past papers and NIE textbooks in the Study Vault are free to download without logging in.",
      },
    ],
    ctaLinks: [
      { label: "Open Study Vault", href: "/downloads", description: "Download 2015–2025 A/L PDFs" },
      { label: "Practice A/L Tools", href: "/tools", description: "SQL Lab & IPv4 Calculator" },
    ],
  },
  {
    slug: "al-ict-systems-analysis-dfd-data-flow-diagrams",
    title: "Data Flow Diagrams (DFD) & Context Diagrams for G.C.E. A/L ICT",
    description:
      "Learn External Entities, Processes, Data Stores, Data Flows, Context Diagrams (Level 0), and Level 1 DFDs for A/L ICT Unit 7.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["DFD A/L ICT", "context diagram", "systems analysis Unit 7"],
    quickAnswer:
      "A Data Flow Diagram (DFD) shows how data moves through an information system using 4 symbols: External Entities (squares), Processes (rounded rectangles/circles), Data Stores (open-ended rectangles), and Data Flows (arrows). A Context Diagram shows the entire system as a single Process `0`.",
    sections: [
      {
        heading: "Common DFD Rules That Lose Marks",
        body: "Always check these rules before finalizing your diagram:",
        bullets: [
          "Data cannot flow directly between two External Entities or two Data Stores without a Process.",
          "Every Process must have at least one input flow and one output flow.",
          "Every Data Flow arrow must be labeled with a noun phrase (data), not a verb.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does a Context Diagram include Data Stores?",
        a: "No. A Context Diagram (Level 0) only shows the single system process and External Entities with their input/output data flows.",
      },
    ],
    ctaLinks: [
      { label: "Join 2027 A/L Batch", href: "/enroll", description: "Master Unit 7 diagrams" },
      { label: "Download A/L Past Papers", href: "/downloads", description: "Free PDFs in Study Vault" },
    ],
  },
  {
    slug: "al-ict-computer-architecture-fetch-decode-execute-cycle",
    title: "CPU Architecture & Fetch-Decode-Execute Cycle for A/L ICT",
    description:
      "Understand ALU, Control Unit, Registers (PC, MAR, MDR, IR, ACC), Buses, and the Fetch-Decode-Execute cycle in A/L ICT.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["fetch decode execute cycle", "CPU registers A/L ICT", "MAR MDR PC IR"],
    quickAnswer:
      "In the Von Neumann architecture, the CPU executes instructions via the Fetch-Decode-Execute cycle using the Program Counter (PC), Memory Address Register (MAR), Memory Data Register (MDR), Instruction Register (IR), Control Unit (CU), and Arithmetic Logic Unit (ALU).",
    sections: [
      {
        heading: "3 System Buses",
        body: "Know the directionality of each bus:",
        bullets: [
          "Address Bus: Unidirectional (CPU → RAM) carrying memory addresses.",
          "Data Bus: Bidirectional (CPU ↔ RAM/I/O) carrying instructions/data.",
          "Control Bus: Carries read/write/clock/interrupt signals.",
        ],
      },
    ],
    faqs: [
      {
        q: "Which register holds the address of the NEXT instruction to be fetched?",
        a: "The Program Counter (PC) holds the memory address of the next instruction.",
      },
    ],
    ctaLinks: [
      { label: "Take ICT MCQ Quiz", href: "/exams", description: "Test CPU & hardware MCQs" },
      { label: "Read Unit Notes", href: "/notes", description: "Grades 6–13 revision sheets" },
    ],
  },
  {
    slug: "grade-6-ict-syllabus-guide-sri-lanka",
    title: "Grade 6 ICT Syllabus Guide (Sri Lanka): Topics, Notes & Games",
    description:
      "Complete overview of the Sri Lankan NIE Grade 6 ICT syllabus in Tamil & English medium, plus free interactive games and textbook PDFs.",
    category: "Junior ICT",
    grade: "Grade 6",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["Grade 6 ICT Sri Lanka", "Grade 6 ICT textbook PDF", "Grade 6 ICT class"],
    quickAnswer:
      "The Sri Lankan NIE Grade 6 ICT syllabus introduces students to the Importance of Computers, Computer Components (Input, Output, Storage, CPU), Safe Use of Computers, Word Processing basics, and Visual Programming with Scratch.",
    sections: [
      {
        heading: "How Grade 6 Students Build Strong ICT Habits",
        body: "Starting early in Grade 6 builds confidence for O/L ICT:",
        bullets: [
          "Practice classifying hardware devices with our Device Sorter game.",
          "Download the official Grade 6 NIE ICT textbook from our Study Vault.",
        ],
      },
    ],
    faqs: [
      {
        q: "When is the Grade 6 ICT class at Top Bright Academy?",
        a: "Check our Timetable page for the weekly Grade 6 schedule (Monday–Saturday, 3:00 PM – 7:00 PM slots).",
      },
    ],
    ctaLinks: [
      { label: "Play Junior ICT Games", href: "/tools", description: "Device Sorter & Cyber Safety" },
      { label: "Download Grade 6 Textbook", href: "/downloads", description: "Official NIE PDF" },
      { label: "Enroll for Grade 6", href: "/enroll", description: "2027 Junior ICT batch" },
    ],
  },
  {
    slug: "grade-7-ict-syllabus-guide-sri-lanka",
    title: "Grade 7 ICT Syllabus Guide (Sri Lanka): Hardware, OS & Scratch",
    description:
      "Explore the Sri Lankan NIE Grade 7 ICT syllabus, free textbook downloads, and interactive practice games at Top Bright Academy.",
    category: "Junior ICT",
    grade: "Grade 7",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["Grade 7 ICT Sri Lanka", "Grade 7 ICT textbook PDF", "Grade 7 ICT online class"],
    quickAnswer:
      "The Sri Lankan Grade 7 ICT syllabus covers Central Processing Unit (CPU) basics, Operating Systems & File Management, Word Processing formatting, Presentation software, and logical sequencing with Scratch.",
    sections: [
      {
        heading: "Free Grade 7 Practice Activities",
        body: "Combine textbook reading with interactive games to lock in concepts for term tests.",
      },
    ],
    faqs: [
      {
        q: "Is Grade 7 ICT taught in both Tamil and English medium?",
        a: "Yes, Top Bright Academy offers Grade 7 ICT in both Tamil Medium and English Medium.",
      },
    ],
    ctaLinks: [
      { label: "Play Binary & Device Games", href: "/tools", description: "Interactive Grades 6–9 lab" },
      { label: "Download Grade 7 Textbook", href: "/downloads", description: "Free NIE PDF" },
    ],
  },
  {
    slug: "grade-8-ict-syllabus-flowcharts-binary-guide",
    title: "Grade 8 ICT Syllabus Guide: Flowcharts, Binary & Spreadsheets",
    description:
      "Master Sri Lankan NIE Grade 8 ICT topics including Number Systems, Flowcharts, Spreadsheets, and Safe Internet use.",
    category: "Junior ICT",
    grade: "Grade 8",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["Grade 8 ICT Sri Lanka", "Grade 8 ICT flowcharts", "Grade 8 binary"],
    quickAnswer:
      "Grade 8 ICT in Sri Lanka bridges junior computing to O/L concepts: Binary numbers, Flowchart problem solving, Spreadsheet calculations, and Digital Citizenship.",
    sections: [
      {
        heading: "Interactive Tools Built for Grade 8",
        body: "Grade 8 students can practice Binary Lightbulbs, Flowchart Matcher, and Cyber Safety right on topbright.lk.",
      },
    ],
    faqs: [
      {
        q: "Can Grade 8 students use the Flowchart Matcher game?",
        a: "Yes, the Flowchart Matcher in our Tools lab is specifically designed for Grades 8–11 students.",
      },
    ],
    ctaLinks: [
      { label: "Play Flowchart & Binary Games", href: "/tools", description: "Free interactive practice" },
      { label: "Check Grade 8 Timetable", href: "/timetable", description: "Weekly class slots" },
    ],
  },
  {
    slug: "grade-9-ict-syllabus-preparation-for-ol-ict",
    title: "Grade 9 ICT Syllabus Guide: Preparing Early for G.C.E. O/L ICT",
    description:
      "Discover what is covered in Sri Lankan Grade 9 ICT and how it prepares students for Grade 10 & 11 G.C.E. O/L ICT.",
    category: "Junior ICT",
    grade: "Grade 9",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["Grade 9 ICT Sri Lanka", "Grade 9 ICT textbook PDF", "prepare for O/L ICT"],
    quickAnswer:
      "Grade 9 ICT introduces Computer Specifications, Problem Solving & Algorithms, Logic & Flowcharts, Networking basics, and Database concepts—forming the direct foundation for Grade 10–11 G.C.E. O/L ICT.",
    sections: [
      {
        heading: "Smooth Transition from Grade 9 to O/L",
        body: "Students who master binary, flowcharts, and hardware categories in Grade 9 find Grade 10 ICT effortless.",
      },
    ],
    faqs: [
      {
        q: "Where can I download the Grade 9 ICT textbook PDF?",
        a: "Visit our Study Vault (/downloads) and filter by Grade 9 to download the official NIE textbook.",
      },
    ],
    ctaLinks: [
      { label: "Download Grade 9 Textbook", href: "/downloads", description: "Free NIE PDF" },
      { label: "Enroll for 2027 Batch", href: "/enroll", description: "Junior & O/L pathways" },
    ],
  },
  {
    slug: "binary-lightbulbs-learn-binary-numbers-for-kids",
    title: "Learn Binary Numbers with Lightbulbs (8-Bit Binary Guide for Grades 6–9)",
    description:
      "Understand how 0s and 1s work using ON/OFF lightbulbs and powers of 2 (128, 64, 32, 16, 8, 4, 2, 1) for Junior & O/L ICT.",
    category: "Junior ICT",
    grade: "Grades 6–9",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["learn binary for kids", "binary lightbulbs game", "8-bit binary Sri Lanka"],
    quickAnswer:
      "Binary uses only two digits: `1` (ON) and `0` (OFF). Each position in an 8-bit byte represents a power of 2 from right to left: 1, 2, 4, 8, 16, 32, 64, 128. Add the values of the ON (`1`) bulbs to get the decimal number!",
    sections: [
      {
        heading: "Try It Visually",
        body: "Instead of memorizing tables, toggle the 8 lightbulbs in our Binary Lightbulbs game and watch the decimal total update live.",
      },
    ],
    faqs: [
      {
        q: "What is the largest decimal number you can make with 8 binary bits?",
        a: "255 (when all 8 bits are `11111111`: 128+64+32+16+8+4+2+1 = 255).",
      },
    ],
    ctaLinks: [
      { label: "Play Binary Lightbulbs", href: "/tools", description: "Interactive 8-bit binary game" },
      { label: "Read Number System Notes", href: "/notes", description: "Printable study sheet" },
    ],
  },
  {
    slug: "cyber-safety-and-digital-ethics-for-school-students",
    title: "Cyber Safety, Phishing & Digital Ethics for Sri Lankan ICT Students",
    description:
      "Learn strong passwords, 2FA, phishing detection, plagiarism, and safe social media habits for Grades 6–11 ICT exams.",
    category: "Junior ICT",
    grade: "Grades 6–11",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["cyber safety ICT Sri Lanka", "digital ethics O/L ICT", "phishing malware"],
    quickAnswer:
      "Cyber safety protects students from phishing (fake login links), malware, identity theft, and cyberbullying. Best practices include using strong unique passwords, enabling Two-Factor Authentication (2FA), never sharing OTPs, and citing sources to avoid plagiarism.",
    sections: [
      {
        heading: "Key Cyber Threats in the ICT Syllabus",
        body: "Be able to define and distinguish these terms:",
        bullets: [
          "Phishing: Deceptive emails/messages tricking users into revealing passwords or OTPs.",
          "Malware: Viruses, Worms, Trojans, Ransomware, and Spyware.",
          "Plagiarism: Copying someone else's work without proper citation.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where can students test their cyber safety knowledge?",
        a: "Play our 20-scenario Cyber Safety Quiz on the Tools page for instant feedback.",
      },
    ],
    ctaLinks: [
      { label: "Play Cyber Safety Quiz", href: "/tools", description: "20 real-life scenarios" },
      { label: "Try ICT MCQ Challenge", href: "/exams", description: "Auto-marked practice" },
    ],
  },
  {
    slug: "scratch-programming-basics-for-junior-ict-sri-lanka",
    title: "Scratch Block Programming Basics for Grades 6–9 ICT",
    description:
      "Learn Sprites, Stage, Motion, Loops, Events, and Variables in Scratch for Sri Lankan Junior ICT term tests.",
    category: "Junior ICT",
    grade: "Grades 6–9",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["Scratch programming Grade 6 7 8", "Junior ICT Scratch", "block coding Sri Lanka"],
    quickAnswer:
      "Scratch is a visual block-based programming language used in Sri Lankan Grades 6–9 ICT. Students build animations and games by snapping together Events (`when green flag clicked`), Motion, Looks, Control (`repeat`, `forever`, `if`), and Variables blocks for Sprites on the Stage.",
    sections: [
      {
        heading: "Core Scratch Block Categories",
        body: "Color-coded blocks help students learn programming logic without syntax errors:",
        bullets: [
          "Events (Yellow): Trigger scripts when keys or flags are clicked.",
          "Control (Orange): Loops (`repeat`, `forever`) and conditions (`if-then`).",
          "Sensing (Light Blue): Detect sprite collisions or user input (`ask ... and wait`).",
        ],
      },
    ],
    faqs: [
      {
        q: "How does Scratch prepare students for O/L Pascal and A/L Python?",
        a: "Scratch teaches loops, conditionals, and variables visually, making text-based Pascal and Python much easier later.",
      },
    ],
    ctaLinks: [
      { label: "Join 2027 Junior ICT Batch", href: "/enroll", description: "Grades 6–9 online & Batticaloa" },
      { label: "Play Flowchart Matcher", href: "/tools", description: "Practice logic & algorithms" },
    ],
  },
  {
    slug: "junior-ict-term-test-preparation-tips-grades-6-to-9",
    title: "How to Ace Junior ICT Term Tests (Grades 6, 7, 8 & 9)",
    description:
      "Practical term-test revision checklist for Grades 6–9 ICT students in Sri Lanka: textbooks, hardware sorting, binary, and flowcharts.",
    category: "Junior ICT",
    grade: "Grades 6–9",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["Junior ICT term test", "Grade 6-9 ICT exam tips", "school term test papers ICT"],
    quickAnswer:
      "To score 90%+ in Grades 6–9 ICT term tests, review your NIE textbook chapter summaries, practice hardware classification and binary conversions with interactive games, and solve past provincial term test papers.",
    sections: [
      {
        heading: "3-Day Term Test Revision Plan",
        body: "Keep revision active rather than just reading passively:",
        bullets: [
          "Day 1: Review unit notes and NIE textbook definitions.",
          "Day 2: Play Device Sorter, Binary Lightbulbs, and Flowchart Matcher.",
          "Day 3: Complete an auto-marked MCQ quiz and review mistakes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Does Top Bright Academy provide school term test papers?",
        a: "Yes, our Study Vault (/downloads) includes School Exam Papers organized by Term 1, Term 2, and Term 3.",
      },
    ],
    ctaLinks: [
      { label: "Download Term Test Papers", href: "/downloads", description: "Term 1, 2 & 3 PDFs" },
      { label: "Open Junior ICT Games", href: "/tools", description: "Learn through interactive play" },
    ],
  },
  {
    slug: "free-online-binary-decimal-hex-converter-for-students",
    title: "Free Online Binary, Decimal, Octal & Hex Converter for ICT Students",
    description:
      "Convert Binary, Octal, Decimal, and Hexadecimal numbers instantly with Top Bright Academy's free browser tool built for O/L & A/L ICT.",
    category: "Exam Strategy",
    grade: "Grades 8–13",
    readTime: "3 min read",
    publishedAt: "2027-01-01",
    keywords: ["free binary converter", "decimal to hex converter ICT", "O/L ICT tool"],
    quickAnswer:
      "Top Bright Academy offers a free, instant Number System Converter at topbright.lk/tools. Type any Binary, Octal, Decimal, or Hexadecimal value to see all four bases simultaneously—ideal for checking O/L and A/L ICT homework and past paper answers.",
    sections: [
      {
        heading: "Built Specifically for Sri Lankan ICT Syllabi",
        body: "No ads, no sign-up required—works on mobile phones and laptops.",
      },
    ],
    faqs: [
      {
        q: "Is the Number System Converter free to use?",
        a: "Yes, all interactive tools on topbright.lk/tools are 100% free for every student.",
      },
    ],
    ctaLinks: [
      { label: "Launch Number Converter", href: "/tools", description: "Convert bases instantly" },
      { label: "Read Number System Notes", href: "/notes", description: "Step-by-step formulas" },
    ],
  },
  {
    slug: "free-interactive-logic-gate-simulator-sri-lanka",
    title: "Free Interactive Logic Gate Simulator for O/L & A/L ICT Students",
    description:
      "Test AND, OR, NOT, NAND, NOR, and XOR logic gates with live truth tables in your browser at Top Bright Academy.",
    category: "Exam Strategy",
    grade: "Grades 10–13",
    readTime: "3 min read",
    publishedAt: "2027-01-01",
    keywords: ["logic gate simulator online", "free truth table tool", "O/L A/L ICT logic gates"],
    quickAnswer:
      "Top Bright Academy's free Logic Gate Simulator at topbright.lk/tools lets O/L and A/L ICT students switch between AND, OR, NOT, NAND, NOR, and XOR gates, toggle inputs A and B, and verify complete truth tables in real time.",
    sections: [
      {
        heading: "Why Visual Simulation Helps",
        body: "Seeing the output light up as `0` or `1` when you toggle inputs helps you remember NAND, NOR, and XOR behavior permanently.",
      },
    ],
    faqs: [
      {
        q: "Does the Logic Gate Simulator work on mobile phones?",
        a: "Yes, it is fully responsive on smartphones, tablets, and desktop browsers.",
      },
    ],
    ctaLinks: [
      { label: "Open Logic Gate Simulator", href: "/tools", description: "Test gates & truth tables" },
      { label: "Take ICT MCQ Quiz", href: "/exams", description: "Practice exam questions" },
    ],
  },
  {
    slug: "free-online-sql-practice-lab-for-al-ict",
    title: "Free Online SQL Practice Lab for Sri Lankan A/L & O/L ICT",
    description:
      "Write and run SQL SELECT, WHERE, ORDER BY, and aggregate queries in your browser without installing MySQL—free from Top Bright Academy.",
    category: "Exam Strategy",
    grade: "Grades 10–13",
    readTime: "3 min read",
    publishedAt: "2027-01-01",
    keywords: ["online SQL lab A/L ICT", "practice SQL free", "MySQL simulator Sri Lanka"],
    quickAnswer:
      "Students don't need to install MySQL or XAMPP to practice basic SQL. Top Bright Academy's free SQL Lab at topbright.lk/tools includes pre-loaded sample tables so you can run SELECT, WHERE, and ORDER BY queries directly in your browser.",
    sections: [
      {
        heading: "Practice Real Queries Anytime",
        body: "Test filtering, sorting, and projection queries right from your phone or laptop before your unit exam.",
      },
    ],
    faqs: [
      {
        q: "Is the SQL Lab free for non-enrolled students?",
        a: "Yes, it is publicly available on topbright.lk/tools.",
      },
    ],
    ctaLinks: [
      { label: "Launch SQL Practice Lab", href: "/tools", description: "Run SQL queries in browser" },
      { label: "Read SQL Reference Sheet", href: "/notes", description: "Complete SQL syntax guide" },
    ],
  },
  {
    slug: "free-ipv4-subnet-calculator-for-al-ict-students",
    title: "Free IPv4 Subnet Calculator for G.C.E. A/L ICT Students",
    description:
      "Instantly compute Network ID, Broadcast Address, Subnet Mask, and Usable Host Range for any IPv4 CIDR address.",
    category: "Exam Strategy",
    grade: "Grades 12–13",
    readTime: "3 min read",
    publishedAt: "2027-01-01",
    keywords: ["IPv4 subnet calculator A/L ICT", "CIDR calculator Sri Lanka", "networking tool"],
    quickAnswer:
      "Top Bright Academy's free IPv4 Subnet Calculator at topbright.lk/tools computes the Network Address, Broadcast Address, Subnet Mask, Wildcard Mask, and total Usable Hosts for any IPv4 address and `/CIDR` prefix—perfect for checking A/L ICT Unit 6 exercises.",
    sections: [
      {
        heading: "Double-Check Your Manual Subnetting",
        body: "Solve past paper subnetting questions by hand first, then verify your Network ID and Host Range in one click.",
      },
    ],
    faqs: [
      {
        q: "Does it show usable host count?",
        a: "Yes, it displays the exact first usable IP, last usable IP, and total usable hosts (`2ʰ - 2`).",
      },
    ],
    ctaLinks: [
      { label: "Open IPv4 Subnet Calculator", href: "/tools", description: "Free Unit 6 networking tool" },
      { label: "Read IPv4 Subnetting Notes", href: "/notes", description: "Printable Unit 6 sheet" },
    ],
  },
  {
    slug: "ol-ict-logic-gates-combinational-circuits-half-adder",
    title: "Half Adder & Full Adder Combinational Logic Circuits for A/L ICT",
    description:
      "Learn how Half Adder and Full Adder circuits use XOR and AND gates to add binary bits in Sri Lankan G.C.E. A/L ICT.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["Half Adder A/L ICT", "Full Adder logic circuit", "combinational logic"],
    quickAnswer:
      "A Half Adder adds two 1-bit binary inputs (A, B) using an XOR gate for Sum (`A ⊕ B`) and an AND gate for Carry (`A · B`). A Full Adder adds three inputs (A, B, Carry-in) by combining two Half Adders and an OR gate.",
    sections: [
      {
        heading: "Half Adder Truth Table Summary",
        body: "When A=1 and B=1, Sum is `0` and Carry is `1` (binary `10`).",
      },
    ],
    faqs: [
      {
        q: "Which gate produces the Sum output in a Half Adder?",
        a: "An XOR gate produces the Sum output (`A ⊕ B`).",
      },
    ],
    ctaLinks: [
      { label: "Simulate Logic Gates", href: "/tools", description: "Interactive XOR & AND simulator" },
      { label: "Download A/L Past Papers", href: "/downloads", description: "Practice combinational logic" },
    ],
  },
  {
    slug: "al-ict-python-file-handling-and-recursion-examples",
    title: "Python File Handling & Recursion Examples for G.C.E. A/L ICT",
    description:
      "Master Python `open()`, `read()`, `readlines()`, `write()`, and recursive functions (factorial, Fibonacci) for A/L ICT Paper II.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "5 min read",
    publishedAt: "2027-01-01",
    keywords: ["Python file handling A/L ICT", "Python recursion A/L", "open read write Python"],
    quickAnswer:
      "In A/L ICT Python, `open(filename, mode)` opens files in `'r'` (read), `'w'` (write/overwrite), or `'a'` (append) mode. A recursive function calls itself and must always include a base case to prevent infinite recursion.",
    sections: [
      {
        heading: "File Modes & Methods",
        body: "Know the difference between `read()`, `readline()`, and `readlines()` (which returns a list of lines).",
      },
    ],
    faqs: [
      {
        q: "What happens if you open an existing file in `'w'` mode in Python?",
        a: "It overwrites the existing file content from scratch. Use `'a'` mode to append without erasing.",
      },
    ],
    ctaLinks: [
      { label: "Open Python Cheat Sheet", href: "/notes", description: "Printable A/L Python guide" },
      { label: "Join 2027 A/L Batch", href: "/enroll", description: "Hands-on Python coding" },
    ],
  },
  {
    slug: "ol-ict-word-processing-mail-merge-and-formatting",
    title: "Word Processing & Mail Merge Guide for G.C.E. O/L ICT",
    description:
      "Understand Mail Merge (Main Document + Data Source), page breaks, headers/footers, and formatting shortcuts for O/L ICT.",
    category: "O/L ICT",
    grade: "Grades 6–11",
    readTime: "3 min read",
    publishedAt: "2027-01-01",
    keywords: ["Mail Merge O/L ICT", "word processing O/L ICT", "main document data source"],
    quickAnswer:
      "Mail Merge combines a Main Document (the template letter or certificate) with a Data Source (a table/spreadsheet of names and addresses) using Merge Fields to automatically generate personalized copies for hundreds of recipients.",
    sections: [
      {
        heading: "Essential Keyboard Shortcuts",
        body: "Know `Ctrl+C` (Copy), `Ctrl+X` (Cut), `Ctrl+V` (Paste), `Ctrl+Z` (Undo), `Ctrl+S` (Save), and `Ctrl+B/I/U`.",
      },
    ],
    faqs: [
      {
        q: "What are the two main files required for Mail Merge?",
        a: "The Main Document (template) and the Data Source (recipient list).",
      },
    ],
    ctaLinks: [
      { label: "Take O/L MCQ Quiz", href: "/exams", description: "Practice O/L Paper I MCQs" },
      { label: "Download O/L Past Papers", href: "/downloads", description: "Free PDFs in Study Vault" },
    ],
  },
  {
    slug: "ol-ict-presentation-software-slides-animations-tips",
    title: "Presentation Software: Slide Layouts, Transitions vs Animations (O/L ICT)",
    description:
      "Learn the difference between Slide Transitions and Custom Animations, Slide Master, and presentation design rules for O/L ICT.",
    category: "O/L ICT",
    grade: "Grades 6–11",
    readTime: "3 min read",
    publishedAt: "2027-01-01",
    keywords: ["presentation software O/L ICT", "slide transition vs animation", "Slide Master"],
    quickAnswer:
      "In Presentation Software (PowerPoint/Impress), a Slide Transition is the visual effect when moving from one slide to the next, whereas an Animation applies to individual objects (text, images, charts) inside a slide. Slide Master controls consistent fonts, logos, and backgrounds across all slides.",
    sections: [
      {
        heading: "Best Practices for Slide Design",
        body: "Keep slides concise (6x6 rule), use high-contrast text, and avoid distracting animations.",
      },
    ],
    faqs: [
      {
        q: "Which view shows all slides as small thumbnails for easy reordering?",
        a: "Slide Sorter View.",
      },
    ],
    ctaLinks: [
      { label: "Explore Video Tutorials", href: "/videos", description: "Curated ICT video lessons" },
      { label: "Enroll in 2027 ICT Class", href: "/enroll", description: "Grades 6–13 batches" },
    ],
  },
  {
    slug: "al-ict-ip-addressing-classes-a-b-c-private-vs-public",
    title: "IPv4 Address Classes (A, B, C) & Private IP Ranges for A/L ICT",
    description:
      "Memorize IPv4 Class A, B, C ranges, default subnet masks (/8, /16, /24), and RFC 1918 Private IP addresses for A/L ICT.",
    category: "A/L ICT",
    grade: "Grades 12–13",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["IPv4 classes A B C", "private IP ranges A/L ICT", "default subnet mask"],
    quickAnswer:
      "Class A spans `1.0.0.0–126.255.255.255` (`/8`, mask `255.0.0.0`), Class B spans `128.0.0.0–191.255.255.255` (`/16`, mask `255.255.0.0`), and Class C spans `192.0.0.0–223.255.255.255` (`/24`, mask `255.255.255.0`). `127.0.0.0/8` is reserved for loopback testing (`127.0.0.1`).",
    sections: [
      {
        heading: "Private IP Ranges (RFC 1918)",
        body: "Private IPs are used inside LANs and are not routable on the public Internet:",
        bullets: [
          "Class A Private: `10.0.0.0` – `10.255.255.255`",
          "Class B Private: `172.16.0.0` – `172.31.255.255`",
          "Class C Private: `192.168.0.0` – `192.168.255.255`",
        ],
      },
    ],
    faqs: [
      {
        q: "What is `127.0.0.1` used for?",
        a: "Loopback testing (localhost) to verify that the local device's TCP/IP stack is working.",
      },
    ],
    ctaLinks: [
      { label: "Open IPv4 Subnet Calculator", href: "/tools", description: "Test any IP & CIDR prefix" },
      { label: "Read Networking Notes", href: "/notes", description: "A/L Unit 6 reference sheet" },
    ],
  },
  {
    slug: "ict-mcq-exam-time-management-and-elimination-tricks",
    title: "ICT MCQ Exam Tips: Time Management & Option Elimination Tricks",
    description:
      "Boost your O/L and A/L ICT Paper I MCQ score with smart time pacing, binary/logic shortcuts, and option elimination techniques.",
    category: "Exam Strategy",
    grade: "Grades 6–13",
    readTime: "4 min read",
    publishedAt: "2027-01-01",
    keywords: ["ICT MCQ tips", "O/L A/L Paper I strategy", "option elimination MCQ"],
    quickAnswer:
      "In ICT Paper I, complete all quick conceptual MCQs in the first pass, mark heavy calculation questions (subnetting, K-Maps, Python trace) for the second pass, and use least-significant-bit (LSB) checks on binary/hex MCQs to eliminate wrong options in seconds.",
    sections: [
      {
        heading: "The Odd/Even LSB Shortcut",
        body: "If a decimal number is odd, its binary form MUST end in `1`. That single check often eliminates 2 of the 4 MCQ options immediately.",
      },
    ],
    faqs: [
      {
        q: "Where can I practice timed ICT MCQs online?",
        a: "Try our free instant MCQ challenge on /exams, or log in to the Student Portal for full timed unit exams.",
      },
    ],
    ctaLinks: [
      { label: "Try Instant MCQ Quiz", href: "/exams", description: "Auto-marked practice questions" },
      { label: "Open Practice Tools", href: "/tools", description: "Build calculation speed" },
    ],
  },
  {
    slug: "one-to-one-online-ict-tuition-sri-lanka",
    title: "One-to-One Personalized ICT Coaching Online & in Batticaloa",
    description:
      "Need individual attention for O/L, A/L, or Junior ICT? Book custom One-to-One ICT classes with Lavanya (BICT Hons) at Top Bright Academy.",
    category: "ICT Classes",
    grade: "Grades 6–13",
    readTime: "3 min read",
    publishedAt: "2027-01-01",
    keywords: ["one to one ICT class Sri Lanka", "private ICT tutor Batticaloa", "individual ICT tuition"],
    quickAnswer:
      "Top Bright Academy offers One-to-One personalized ICT sessions both online across Sri Lanka and in person in Batticaloa. Schedules, pace, and revision focus are tailored around the individual student's school timetable and weak units.",
    sections: [
      {
        heading: "Who Benefits Most from One-to-One ICT?",
        body: "Students catching up on missed units, preparing for A/L on a tight schedule, or needing extra coding practice in Python, SQL, or Pascal.",
      },
    ],
    faqs: [
      {
        q: "How do I book a One-to-One ICT class slot?",
        a: "Select 'One-to-One' on our Enroll page or message us directly on WhatsApp (+94 71 431 6092).",
      },
    ],
    ctaLinks: [
      { label: "Request One-to-One Slot", href: "/enroll", description: "Choose One-to-One mode" },
      { label: "Contact via WhatsApp", href: "/contact", description: "Arrange custom times" },
    ],
  },
  {
    slug: "batticaloa-kallady-physical-ict-tuition-center",
    title: "Top Bright Academy Kallady, Batticaloa: Physical ICT Class Center Guide",
    description:
      "Visit Top Bright Academy in Kallady, Batticaloa for physical Grades 6–13 ICT classes in Tamil & English medium. Address, visiting hours & batches.",
    category: "ICT Classes",
    grade: "Grades 6–13",
    readTime: "3 min read",
    publishedAt: "2027-01-01",
    keywords: ["Kallady Batticaloa ICT class", "Top Bright Academy address", "physical ICT class Batticaloa"],
    quickAnswer:
      "Top Bright Academy's physical classroom is located in Kallady, Batticaloa, Eastern Province, Sri Lanka. Parents and students can visit on Saturdays and Sundays (8:00 AM – 6:00 PM) or arrange a weekday appointment via WhatsApp (+94 71 431 6092).",
    sections: [
      {
        heading: "What Students Get at Our Batticaloa Center",
        body: "In-person coding walkthroughs, printed revision sheets, weekly unit assessments, and full access to the online Student Portal.",
      },
    ],
    faqs: [
      {
        q: "Can physical class students also access online video recordings?",
        a: "Yes! Every enrolled student receives Student Portal credentials with 24/7 access to HD lesson recordings and auto-marked MCQ exams.",
      },
    ],
    ctaLinks: [
      { label: "View Location & Contact", href: "/contact", description: "Kallady, Batticaloa details" },
      { label: "Check Weekly Timetable", href: "/timetable", description: "Monday–Saturday class slots" },
    ],
  },
  {
    slug: "ict-study-vault-nie-textbooks-pdf-grades-6-to-13",
    title: "Download Official Sri Lankan NIE ICT Textbooks PDF (Grades 6–13)",
    description:
      "Free PDF downloads of Sri Lankan NIE ICT textbooks for Grades 6, 7, 8, 9, 10, and 11 in Tamil & English medium at Top Bright Academy.",
    category: "Exam Strategy",
    grade: "Grades 6–13",
    readTime: "3 min read",
    publishedAt: "2027-01-01",
    keywords: ["NIE ICT textbook PDF", "Grade 10 11 ICT book download", "Sri Lanka ICT textbooks"],
    quickAnswer:
      "Top Bright Academy's Study Vault (topbright.lk/downloads) hosts free PDF copies of official Sri Lankan NIE ICT textbooks for Grades 6 through 11, alongside G.C.E. O/L and A/L past papers and printable unit notes.",
    sections: [
      {
        heading: "Filter by Grade & Category",
        body: "Use the grade and category filters in the Study Vault to jump straight to your Grade's textbook or past paper.",
      },
    ],
    faqs: [
      {
        q: "Are both Tamil and English medium textbooks available?",
        a: "Yes, our Study Vault includes Tamil Medium textbooks for Grades 6–11 as well as English Medium Grade 11 ICT.",
      },
    ],
    ctaLinks: [
      { label: "Open Study Vault", href: "/downloads", description: "Download NIE textbooks & papers" },
      { label: "Read Printable Unit Notes", href: "/notes", description: "Condensed revision sheets" },
    ],
  },
];
