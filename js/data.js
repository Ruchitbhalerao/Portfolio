/* ==========================================================================
   data.js — single source of truth for all site content.
   Verbatim port of the former `src/data/profile.ts`; no content was changed.
   Plain classic script (no ES modules) so the site also runs from file://.
   ========================================================================== */
(function (global) {
  "use strict";

  var TBU = "Information to be updated";

  var professorProfile = {
    name: "Dr. Gouri Ashok Gargate",
    shortName: "Gouri Ashok Gargate",
    title: "Assistant Professor",
    school: "Rajiv Gandhi School of Intellectual Property Law",
    institute: "Indian Institute of Technology Kharagpur",
    tagline:
      "Research at the intersection of Intellectual Property, Law, Management, Technology and Innovation.",
    email: "gouri@rgsoipl.iitkgp.ac.in",
    location: "Kharagpur, West Bengal, India – 721302",
    cvUrl: null, // add a CV PDF link here
    portraitUrl: "./assets/gouri-ashok-gargate.jpg",
    bio: [
      "Dr. Gouri Ashok Gargate is an Assistant Professor at the Rajiv Gandhi School of Intellectual Property Law, Indian Institute of Technology Kharagpur. Her academic and research interests lie at the intersection of Intellectual Property Law, Management, Technology and Innovation.",
      "Her work examines how intellectual assets can be strategically governed, managed and transformed into economic and societal value. Her interdisciplinary profile spans law, IP management and life sciences, together with experience in academia, patent practice, industry and technology commercialization.",
    ],
    lifecycle: [
      "IP identification",
      "IP protection",
      "IP valuation",
      "IP audit",
      "IP portfolio management",
      "Commercialization",
      "Technology transfer",
      "Entrepreneurship",
    ],
    themes: [
      "IP and competition law",
      "Patent pools",
      "Standard Essential Patents (SEPs)",
      "IP and emerging technologies",
      "Artificial Intelligence and IP",
      "Digitalization",
      "Responsible technology governance",
      "Traditional Knowledge",
      "Innovation ecosystems",
    ],
    methodology: ["Legal theory", "Managerial decision-making", "Technological change", "Public policy"],
  };

  var metrics = [
    { value: "22", label: "Publications", source: "IRINS" },
    { value: "75", label: "Scopus citations", source: "Scopus via IRINS" },
    { value: "5", label: "h-index", source: "Scopus via IRINS" },
    { value: "55846303200", label: "Scopus ID", source: "Scopus" },
    { value: "158432", label: "Vidwan ID", source: "Vidwan" },
  ];

  var researchAreas = [
    {
      title: "Intellectual Property Law",
      text: "Legal frameworks governing intellectual property and innovation.",
    },
    {
      title: "IP Management",
      text: "Strategic management of intellectual assets across organizations and innovation ecosystems.",
    },
    {
      title: "IP Audit & Valuation",
      text: "Identifying, evaluating and strategically managing intellectual assets.",
    },
    {
      title: "Technology Transfer & Commercialization",
      text: "How research and technology move from institutions to practical and economic applications.",
    },
    {
      title: "IP & Competition Law",
      text: "The relationship between IP rights, markets, licensing and competition.",
    },
    {
      title: "Patent Pools & SEPs",
      text: "Patent pools, Standard Essential Patents and innovation-oriented licensing structures.",
    },
    {
      title: "Emerging Technologies & IP",
      text: "AI, digitalization, blockchain and other emerging technologies and their IP implications.",
    },
    {
      title: "Traditional Knowledge & IP",
      text: "Documentation, governance, protection and responsible commercialization of Traditional Knowledge, particularly in India.",
    },
    {
      title: "IP Strategy for Startups & MSMEs",
      text: "How startups and smaller enterprises can strategically use intellectual property.",
    },
    {
      title: "AI, Research & Responsible Governance",
      text: "Future-oriented research on AI, IP, research practices and responsible governance.",
    },
  ];

  var ecosystem = [
    "Law",
    "IP",
    "Management",
    "Technology",
    "Innovation",
    "Commercialization",
    "Society",
  ];

  var impactFlow = [
    "Research",
    "IP",
    "Innovation",
    "Technology Transfer",
    "Commercialization",
    "Societal Impact",
  ];

  var agenda = [
    "Strategic IP Governance",
    "Technology Commercialization",
    "AI and Intellectual Property",
    "Research with AI",
    "IP Strategy for Startups and MSMEs",
    "IP–Competition Interfaces",
    "Standard Essential Patents",
    "Sustainable Management of Traditional Knowledge",
  ];

  var publications = [
    {
      title: "Intellectual Property Management in Academic and Research Organizations: The Role of a Laboratory Notebook",
      authors: "Gargate G. A.",
      venue: "Vikalpa",
      volume: "49",
      pages: "45–66",
      year: 2024,
      type: "Journal",
    },
    {
      title: "IP Audit of an Academic Institute – Case Study of Central University and Institute of Excellence in India",
      authors: "Singh P., Rathore H.S., Chhetri N.B., Gargate G.",
      venue: "International Journal of Intellectual Property Management",
      volume: "14",
      pages: "160–181",
      year: 2024,
      type: "Journal",
    },
    {
      title: "Legal Jurisprudence of Solid Waste Management in India: Development Through the Decades",
      authors: "Gargate G. A.",
      venue: "International Journal of Global Environmental Issues",
      volume: "22",
      pages: "268–294",
      year: 2023,
      type: "Journal",
    },
    {
      title: "Patent Pools and Innovation-Based Approach in Global Healthcare Crisis",
      authors: "Gargate G. A.",
      venue: "Journal of World Intellectual Property",
      volume: "26",
      pages: "315–335",
      year: 2023,
      type: "Journal",
    },
    {
      title: "Emerging Technology of Blockchain for Energy Sector",
      authors: "Chowdhury A.R., Vridhi M., Gargate G.A.",
      venue: "Journal of Intellectual Property Rights",
      volume: "27",
      pages: "141–145",
      year: 2022,
      type: "Journal",
    },
    {
      title: "IP Audit: A Case Study of IIT Delhi",
      authors: "Sen P., Gargate G.",
      venue: "Journal of Intellectual Property Rights",
      volume: "27",
      pages: "339–350",
      year: 2022,
      type: "Journal",
    },
    {
      title: "IP Policy Framework – A Tool for IP Policy Development",
      authors: "Gargate G.A., Chowdhury A.R., Jain K.",
      venue: "Journal of Intellectual Property Rights",
      volume: "27",
      pages: "277–284",
      year: 2022,
      type: "Journal",
      doi: "10.56042/jipr.v27i4.53981",
    },
    {
      title: "The Trends in CRISPR Research: A Patent and Literature Study with a Focus on India",
      authors: "Roy Chowdhury A., Gargate G.A.",
      venue: "World Patent Information",
      volume: "65",
      year: 2021,
      type: "Journal",
    },
    {
      title: "Legal Protection, Consolidation and Evaluation of IP in Academic Units",
      authors: "Singh P., Gargate G.",
      venue: "Journal of Intellectual Property Rights",
      volume: "26",
      pages: "69–82",
      year: 2021,
      type: "Journal",
    },
    {
      title: "Intellectual Property Audit of an Organization",
      authors: "Gargate G., Siddiquee Q., Wingkar C.",
      venue: "Journal of World Intellectual Property",
      volume: "22",
      pages: "16–35",
      year: 2019,
      type: "Journal",
    },
    {
      title: "Developing Your Intellectual Property Management System: Self-Assessment and Building Up Using IPM Model",
      authors: "Gargate G.A.",
      venue: "World Patent Information",
      volume: "52",
      year: 2018,
      type: "Journal",
    },
    {
      title: "Comparative Study of Intellectual Property Management Practices – Firm, Industry and National Level",
      authors: "Gargate G.A.",
      venue: "Law Quest",
      volume: "1",
      pages: "76–86",
      year: 2017,
      type: "Journal",
    },
    {
      title: "Role of IP Policy in Innovation and Entrepreneurship Development: Case Study of HEI in India",
      authors: "Gargate G.A.",
      venue: "Udhyog Pragati",
      volume: "37",
      pages: "19–29",
      year: 2013,
      type: "Journal",
    },
    {
      title: "A Framework to Comprehend the Position of Intellectual Property Rights in Complex Organizational Capital",
      authors: "Gargate G.A.",
      venue: "IJIPM",
      volume: "6",
      pages: "201–216",
      year: 2013,
      type: "Journal",
    },
    { title: "IP for Development: The Emerging Paradigm", year: 2014, type: "Book" },
    { title: "A Textbook of Microbiology (Introductory Microbiology)", year: 2013, type: "Book" },
    { title: "IP System", year: 2024, type: "Patent" },
  ];

  var conferences = [
    {
      title: "Re-envisioning Legal Frameworks for Temple Traditional Knowledge: Beyond the Constraints of Intellectual Property Law",
      venue: "IPIRA Conference",
      year: 2025,
    },
    { title: "Role of Indian Temples in Preserving Traditional Ecological and Medicinal Knowledge", year: 2025 },
    { title: "Guardians of Heritage: A Comparative Legal Analysis of Traditional Knowledge Regimes", year: 2025 },
    {
      title: "Codifying Remedies, Silencing Voices? Re-evaluating Traditional Knowledge in Light of Global Public Health",
      venue: "IPIRA Conference",
      year: 2025,
    },
    {
      title: "Role of Technology in the Preservation and Protection of Traditional Knowledge",
      venue: "PICMET",
      year: 2024,
    },
    {
      title: "Patent Pools in the Automobile Industry: A Case Study of Internet of Things",
      venue: "PICMET",
      year: 2024,
    },
    { title: "IOT for Solid Waste Management in India: A Road Towards Sustainability", venue: "PICMET", year: 2024 },
    { title: "IP Evaluation and Technology Transfer", venue: "PICMET", year: 2024 },
    {
      title: "Innovation-based Patent Pool Models in Automobile Industry in the Smart Car Era",
      venue: "IPIRA Conference",
      year: 2023,
    },
    {
      title: "IPR Ecosystem in Developing Countries: A Case Study of an Institute of Eminence",
      venue: "IAMOT",
      year: 2022,
    },
    { title: "Role of Blockchain Technology in Intellectual Property Management", venue: "INDAM", year: 2020 },
    { title: "IP Management and Artificial Intelligence", venue: "MIPS", year: 2020 },
    { title: "Intellectual Property and Entrepreneurship: Indian Experience", venue: "AMRC", year: 2019 },
    {
      title: "Innovation and Intellectual Property Management – Integrative Approach for Competitiveness",
      venue: "IAMOT",
      year: 2018,
    },
  ];

  var books = publications.filter(function (p) {
    return p.type === "Book";
  });

  var educationalPackages = [
    {
      title: "Introduction to IP – For School Teachers Training Program – Marathi, Hindi and English",
      year: 2025,
    },
    { title: "Intellectual Property Disputes – Court Practices and Enforcement", year: 2024 },
    { title: "School Innovation SIATP", year: 2024 },
    { title: "Introduction to IP", year: 2023 },
    { title: "IP Management & Technology Transfer", year: 2023 },
    { title: "Entrepreneurship & IP Strategy", year: 2020 },
    { title: "Roadmap for Patent Creation", year: 2019 },
  ];

  var projects = {
    pi: [
      "Intellectual Property Audit of Academic and Research Institutes",
      "Geomapping, IP Infringement Analysis & Enforcement of Waste Management Technology",
      "IP Audit and Valuation for Mechanical Device",
      "Development of MOOC for SWAYAM",
      "MOOC – Introduction to Intellectual Property – 2024",
      "MOOC – Introduction to Intellectual Property – 2025",
      "Investigating the Effect of Iron Impurity in the Feed Salt for Chlor-Alkali Process in Durgapur Chemicals Limited",
    ],
    coPi: ["KIRAN-IPR Women Scientist Scheme (WOS-C)"],
  };

  var students = [
    { name: "Rishika Seal", area: "Traditional Knowledge & IP" },
    {
      name: "Sherin Priyan",
      area: "Innovation, patent pooling and competition law",
      thesis: "Patent Pools and Interface with IP and Competition Law: A Policy Framework for India",
      year: 2025,
    },
    { name: "Das Piu Sanjib Jayanti", area: "Constitutional Process" },
    { name: "R. Chameli" },
  ];

  var courses = [
    { title: "Roadmap for Patent Creation", platform: "NPTEL / SWAYAM", years: "2019–2026" },
    { title: "Entrepreneurship & IP Strategy", platform: "NPTEL / SWAYAM", years: "2020–2025" },
    {
      title: "IP Management & Technology Transfer",
      platform: "NPTEL / SWAYAM",
      years: "2023–2026",
    },
    {
      title: "Introduction to Intellectual Property",
      platform: "AICTE / SWAYAM",
      years: "2023–2026",
    },
    {
      title: "Intellectual Property Disputes: Court Practices and Enforcement",
      platform: "NPTEL / SWAYAM",
      years: "2024–2025",
    },
  ];

  var awards = [
    "WIPF Powerful Women in IP – India 2021",
    "Successful TIFAC Scientist",
    "External expert – IP – Institution Innovation Council",
    "Y.V. Chandrachud Memorial Prize",
    "M.Sc. Gold Medal",
    "Late Nani A. Palkhivala Memorial Gold Medal",
    "Late Justice M. C. Chagla Gold Medal",
  ];

  var academicProfiles = [
    { label: "Google Scholar", url: "https://scholar.google.com/citations?user=jsken3YAAAAJ&hl=en" },
    { label: "IIT Kharagpur Faculty Profile", url: "https://www.iitkgp.ac.in/department/IP/faculty/ip-gouri" },
    { label: "IRINS", url: "https://iitkgp.irins.org/profile/158432" },
    { label: "Vidwan", url: "https://vidwan.inflibnet.ac.in/profile/158432" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/gouri-gargate-1170a4149/" },
    { label: "Facebook", url: "https://www.facebook.com/gouriiitb" },
    { label: "Twitter", url: "https://twitter.com/gargategouri?lang=en" },
    { label: "Scopus", url: null },
    { label: "ORCID", url: null },
    { label: "ResearchGate", url: null },
  ];

  /* Navigation labels — kept in the original order. */
  var NAV = ["About", "Research", "Publications", "Projects", "Teaching", "Students", "Awards", "Contact"];

  /* Publication type filter tabs. */
  var FILTERS = [
    "All",
    "Journal",
    "Conference",
    "Book",
    "Edited Volume",
    "Educational Package",
    "Patent",
    "Workshop",
    "Other",
  ];

  /* Footer links. */
  var FOOTER_LINKS = [
    ["Research", "research"],
    ["Publications", "publications"],
    ["Teaching", "teaching"],
    ["Students", "students"],
    ["Academic Profiles", "profiles"],
    ["Contact", "contact"],
  ];

  /* --- Integrated from Website.pptx, Website.xlsx, Videos link.docx and
        Testimonials.docx — wording and links kept faithful to the sources. --- */
  var professionalExperience = [
    {
      role: "IP Associate",
      focus: "Patent searching, drafting & prosecution, Trademark, copyright & other types of IP filing, Policy drafting",
      points: [
        "Successfully handled more than 100+ IP projects in various domains such as FMCG, Engineering (Mechanical, Civil, Chemical, Environmental), Medical instruments, Jewellery, Banking & Finance, Education technology, Life sciences, and Agriculture",
        "As Patent agent handled numerous patentability reports, patent drafting, FERs, Oppositions, prosecution.",
        "Drafted policy documents for various private organizations",
        "Conducted IP audit of various MSMEs",
        "The experience is enriching teaching as well as project and consultancy work",
      ],
    },
    {
      role: "Information Scientist",
      focus: "Competitive intelligence, FTOs, Patentability search, white space mapping",
      points: [
        "Supported R&D and innovation centre through independent execution of 150+ patent analytics projects in areas like carbon foot printing, packaging, invisible fibre and so on",
        "As Information scientist, handled numerous IP analytics projects such as competitive intelligence, prior art search, novelty search, technology trend analysis, FTOs and so on",
        "Handled various patent databases such as Thomson innovation, Micropat, Espacenet, USPTO, Questel Orbit, Delphion along with many more free databases",
        "The experience is enriching teaching as well as project and consultancy work",
      ],
    },
    {
      role: "Consultant",
      focus: "IP Clinics, IP management, technology transfer, copyright due diligence",
      points: [
        "Negotiation and execution of contract, successful collaboration with industry, various due diligence projects and several IP clinics",
        "IP clinics help inventor to decide on research rand IP commercialisation roadmap",
        "Technology transfer is very critical and most challenging phase in technology management. There are numerous ways of technology transfer for successful commercialisation",
        "Copyright due diligence or any IP due diligence is mandatory activity before certain decision making or for project execution",
      ],
    },
    {
      role: "Researcher",
      focus: "Journal & Conference publications, Project co-ordination",
      points: [
        "Intellectual property management in academic and research organizations – the role of a laboratory notebook — Based on Experience and implementation of Lab notebook in IIT Bombay",
        "Develop your intellectual property policy- self-assess and build up using IP policy framework — Based on Experience and implementation of policy at IIT Bombay, a few Government projects as well as private organisations",
        "IP audit of an academic institute- case study of central university and institute of excellence — Based on application of IP audit framework to calculate IPR credence of academic institute",
        "The trends in CRISPR research- A patent and literature study with a focus on India — Based on patent analytics study",
        "IPR Ecosystem In Developing Countries: A Case Study of an Institute of Eminence",
        "Intellectual property audit for efficient intellectual property management of an organization",
        "For internships",
      ],
    },
  ];

  var nptelReach =
    "NPTEL (National Programme for Technology Enhanced Learning) is a project funded by the Ministry of Education. From 2019 till date, almost 1,00,000+ participants have benefited from these five free online courses on IP.";

  var nptelCourses = [
    {
      title: "Roadmap for Patent Creation",
      years: "2019, 2020, 2021, 2023, 2024, 2025, 2026",
      text: "20-hour online course that helps learners understand and manage the whole patent life cycle, from idea generation to commercialisation. Includes 40 videos, 8 assignments, 2 live interaction sessions and a final examination. The first run had 1,654 participants, a mix of faculty and students across India.",
      url: "https://onlinecourses.nptel.ac.in/noc23_ge22/preview",
    },
    {
      title: "Entrepreneurship & IP Strategy",
      years: "2020, 2021, 2022, 2023, 2024, 2025",
      text: "20-hour online course that helps learners manage an IP portfolio and build entrepreneurial activity in a competitive business environment. Includes 40 videos, 8 assignments, 2 live interaction sessions and a final examination.",
      url: "https://onlinecourses.nptel.ac.in/noc23_hs144/preview",
    },
    {
      title: "IP Management & Technology Transfer",
      years: "2023, 2024, 2025, 2026",
      text: "20-hour online course that helps MSMEs, academia, research organisations and individuals manage IP for wealth creation. Includes 40 videos, 8 assignments, 2 live interaction sessions and a final examination.",
      url: "https://onlinecourses.nptel.ac.in/noc23_lw01/preview",
    },
    {
      title: "Introduction to IP",
      years: "2023, 2024, 2025, 2026",
      text: "30-hour AICTE/SWAYAM course on “Introduction to Intellectual Property”, developed with inputs from KAPILA committee members. Covers the basics and types of IP, protection, and practical components such as mini-projects, tutorials and online workshops by government officials. Includes 60 videos, 12 assignments, 3 live sessions and a final examination.",
      url: "https://onlinecourses.swayam2.ac.in/aic21_ge20/preview",
    },
    {
      title: "Intellectual Property Disputes: Court Practices and Enforcement",
      years: "2024, 2025",
      text: "20-hour online course that helps businesses, MSMEs, academia, research organisations and individuals understand IP theft, infringement and enforcement of rights through court practices and case analysis.",
      url: "https://onlinecourses.nptel.ac.in/noc24_lw12/preview",
    },
  ];

  var teachingSubjects = [
    "IP management",
    "IP strategy",
    "Patent law & Patent drafting",
    "Patent searching and drafting",
    "Comparative trademark law",
    "Trademark and Industrial design",
    "Entrepreneurship & IP strategy",
    "Technology transfer",
  ];

  var certificateCourses = [
    { code: "IP 101", title: "Basic course on IP – August 2-6, 2021" },
    { code: "IP 102", title: "Trademark and copyright filing" },
    { code: "IP 103", title: "Patent searching, drafting and filing" },
  ];

  var videoLectures = [
    { title: "Roadmap for Patent Creation", url: "https://www.youtube.com/watch?v=EgoHaj4tYQQ&list=PLIFkA2DHhl_qyItJMMu0FO0hg9xhVI3Nq&index=14" },
    { title: "Roadmap for Patent Creation — Lecture", url: "https://www.youtube.com/watch?v=xxRJxKm1vwI&list=PLIFkA2DHhl_qyItJMMu0FO0hg9xhVI3Nq&index=5" },
    { title: "Roadmap for Patent Creation — Live Session 1", url: "https://www.youtube.com/watch?v=GkG3M1EaM70&list=PLIFkA2DHhl_qyItJMMu0FO0hg9xhVI3Nq&index=15" },
    { title: "Patent to Giant Organization", url: "https://www.youtube.com/watch?v=RIeWjnVkKTc&list=PLIFkA2DHhl_qyItJMMu0FO0hg9xhVI3Nq&index=4" },
    { title: "Entrepreneurship & IP Strategy — Course Introduction", url: "https://www.youtube.com/watch?v=9f-ZWcHTznY&list=PLIFkA2DHhl_qyItJMMu0FO0hg9xhVI3Nq&index=10" },
    { title: "What Is Entrepreneurship?", url: "https://www.youtube.com/watch?v=Mpbv6EilARU&list=PLIFkA2DHhl_qyItJMMu0FO0hg9xhVI3Nq&index=12" },
    { title: "Entrepreneurship & IP Strategy — Capsule Revision", url: "https://www.youtube.com/watch?v=4_K592b1DY4&list=PLIFkA2DHhl_qyItJMMu0FO0hg9xhVI3Nq&index=6" },
    { title: "Entrepreneurship & IP Strategy — Live Session 1", url: "https://www.youtube.com/watch?v=kbAU8o5aXMc&list=PLIFkA2DHhl_qyItJMMu0FO0hg9xhVI3Nq&index=17" },
    { title: "Entrepreneurship & IP Strategy — Live Session 2", url: "https://www.youtube.com/watch?v=bnmpyDBOrP0&list=PLIFkA2DHhl_qyItJMMu0FO0hg9xhVI3Nq&index=3" },
    { title: "Entrepreneurship: Incubator and Research Park", url: "https://www.youtube.com/watch?v=ioxlivGLa60&list=PLIFkA2DHhl_qyItJMMu0FO0hg9xhVI3Nq&index=16" },
    { title: "NPTEL Self-Paced Course: Entrepreneurship & IP Strategy", url: "https://www.youtube.com/watch?v=krMjDdKnUUw" },
    { title: "Swayam Prabha Channel 15 — Selected Sessions", url: "https://www.youtube.com/watch?v=EXgC9TLQnnU&t=143s" },
  ];

  var invitedTalkTopics = [
    "Academia & IP",
    "IT organisations & IP",
    "Roadmap to patent creation & IP management",
    "Agriculture & GI : National & International Perspective",
    "Venturing into IP industry: relook through legal lens",
    "Intellectual Property for Young Entrepreneurs",
    "Indian IP laws, Infringement of IPR : Cases of Indian Brands",
    "Synergizing IP and research",
    "How to plan for start-up – legal and ethical issues",
    "IP strategy",
  ];

  var workshops = [
    {
      title: "NPTEL Lab Workshop",
      text: "6 days online workshop on \"IPR -Practical aspects - Patent drafting & filing, Industrial Design, Trademark & Copyright filing\"",
    },
    {
      title: "IP management of academic and research institutes",
      text: "for Faculty members from academic institutes, scientists from research organisations and IP professionals.",
    },
    {
      title: "Fundamentals of IPR",
      text: "7 weekend dedicated workshop on IP awareness. This workshop was intended to provide basic idea of various kinds of IP and its holistic application for research and practice.",
    },
    {
      title: "Patent Drafting and searching",
      text: "Two weekend programme aimed to give hands on training to participants in patent searching and patent drafting",
    },
  ];

  var conferenceOrganisations = [
    {
      title: "IP 101",
      text: "International Conference on IPR : Management of Intellectual property and strategy, MIPS 2014, jointly organized by MHRD, SJMSOM , IIT Bombay and NITIE, Mumbai from 2nd- 5th February 2014",
    },
    {
      title: "MIPS 2012",
      text: "1st International Conference on IPR : Management of Intellectual property and strategy, MIPS 2012, jointly organized by MHRD, SJMSOM , IIT Bombay from 2nd- 5th February 2012",
    },
    {
      title: "IPR Researcher’s Confluence",
      text: "Paradigm of IPR in the Digital Context, jointly organized by MHRD, SJMSOM, IIT Bombay from 11th -12th February 2011",
    },
    {
      title: "IPR Researcher’s Colloquium",
      text: "Spearheading IPR in India: A Research Agenda, jointly organized by MHRD, SJMSOM, IIT Bombay from 22nd - 23rd December 2009.",
    },
  ];

  var testimonials = [
    {
      name: "Harshal Mistri",
      role: "Professor",
      institution: "Saffrony Institute of Technology, S.P.B. Patel Engineering College (SPBPEC)",
      state: "",
      quote: "Thank you Dr. Gouri Gargate ma'am (Professor, Indian Institute of Technology, Kharagpur) for conducting the informative session on IP filing. A well-planned, point-to-point and explanatory presentation cum discussion.",
    },
    {
      name: "Amit Chauhan",
      role: "Others",
      institution: "RRZ,Uttar Pradesh",
      state: "Uttar Pradesh",
      quote: "Very well organized workshop. Prof. Gouri and her TA has done a great job",
    },
    {
      name: "Swaminathan Nagarajan",
      role: "Others",
      institution: "Independent Consultant",
      state: "Tamil Nadu",
      quote: "Excellent quality. Both coverage and depth are exactly what is required for a clear understanding. The topics provided a birds’ eye view of the entire aspects, involved in IP management as well as covered specific aspects of the patent that are required for filing. My sincere thanks to Dr.Gouri mam and Ms Priyadarshini and NPTEL for arranging this. You both have been extremely patient with us.",
    },
    {
      name: "G Shalini",
      role: "Student",
      institution: "Sri Venkateswara University College of Engineering",
      state: "Andhra Pradesh",
      quote: "Very interesting and informative workshop and teaching was amazing",
    },
    {
      name: "Shubham Awasthi",
      role: "Faculty",
      institution: "GEC Banswara",
      state: "Rajasthan",
      quote: "It was very nice experience for me and Prof. gauri maam & TA Priyadarshni handled the whole workshop very nicely in coordination with nptel team.",
    },
    {
      name: "P. Ramanathan",
      role: "Faculty",
      institution: "Academy of Maritime Education and Training Deemed to be University",
      state: "Tamil Nadu",
      quote: "Dr.Gouri Gargate, IITK was very patient enough to clear all the participants doubts. She made the session not only interactive, but also kept us involved till the end of the session, each day. Kudo to Mam and her team. I also thank the nptel team, who have assisted in making such perfect workshop. The postive aspect was that the workshop was limited to 100 participants. But please do conduct such more workshop in future also. The incentive scheme is very attractive.",
    },
    {
      name: "Tushar Bawa",
      role: "Student",
      institution: "University of Delhi",
      state: "Delhi",
      quote: "Workshop was equally good for both people with scientific as well as legal background",
    },
    {
      name: "SANDEEP KUMAR",
      role: "Student",
      institution: "VIPS , GGSIPU, DELHI",
      state: "Delhi",
      quote: "It is encouraging and motivated session . All doubt were clear very nicely",
    },
    {
      name: "Aparajita Biswal",
      role: "Faculty",
      institution: "B H Gardi College of engineering and Technology",
      state: "Gujarat",
      quote: "The workshop is too good. Instructor madam and Teaching assistants are amazing in solving all the queries raised by the participants. Thank you so much.",
    },
    {
      name: "Dr .N.V.Uma Reddy",
      role: "Faculty",
      institution: "AMC Engineering College",
      state: "Karnataka",
      quote: "The resource person is very humble and clarified all our doubts with atmost patience",
    },
    {
      name: "Sudeshna Pramanik",
      role: "Others",
      institution: "Malda College",
      state: "West Bengal",
      quote: "The energy / involvement of Dr. ma’am for entire six days is absolutely remarkable & inspiring.",
    },
    {
      name: "K G KRISHNA",
      role: "Faculty",
      institution: "BITS-Pilani (WILP)",
      state: "Telangana",
      quote: "Prof Gouri Madam patiently shared very practical tips and insights for filing Patents",
    },
    {
      name: "Kajal Landage",
      role: "Others",
      institution: "NA",
      state: "Maharashtra",
      quote: "It was indeed a great experience with a wonderful resource person Respected Gouri Mam who successfully sustained the interest to audiences single handley. First time I saw almost full strength of participants that too in online course. Congratulations to all for successfully completing this course. My sincere thanks to Priyedarshni Mam for every help.",
    },
    {
      name: "Dr.Savita Patil",
      role: "Faculty",
      institution: "AMC ENGINEERING COLLEGE",
      state: "Karnataka",
      quote: "It was wonderful workshop i have learnt from scratch very helpful",
    },
    {
      name: "Dr. A Shyla Suganthi",
      role: "Faculty",
      institution: "Holy Cross College, Nagercoil",
      state: "Tamil Nadu",
      quote: "Big salute to the trainer Dr. Gauri and thanking Ms. Priyatharshini, Ms. Santhiya and the entire team",
    },
    {
      name: "SRIKANT SHEKHAR",
      role: "Student",
      institution: "The Northcap University",
      state: "Bihar",
      quote: "The workshop was beautifully designed and conducted. It was very informative and interesting. Speakers and guest speakers were amazing. Also it was open for discussion it added more beauty to it. I request NPTEL to conduct more such workshops and also for different area like other laws.",
    },
    {
      name: "R. RAFFIK",
      role: "Faculty",
      institution: "Kumaraguru College Of Technology",
      state: "Tamil Nadu",
      quote: "The sessions were really good. Handled very well. Thanks a lot for the resource person & organizers for conducting such a wonderful workshop. Thank you All.",
    },
    {
      name: "Ajit Dash",
      role: "Student",
      institution: "University Of New South Wales, Sydney",
      state: "Andaman & Nicobar",
      quote: "I feel very much fortunate to be one of the enrolled candidate of this course. I believe it will be never ever possible to get this much knowledge in a short period of time and instantly.",
    },
    {
      name: "A Lavanya",
      role: "Faculty",
      institution: "Narayana Dental College And Hospital",
      state: "Andhra Pradesh",
      quote: "Dr Gauri Gargate is an awesome teacher. Her patience in answering the questions was well appreciated.",
    },
    {
      name: "Gaurav Jaiswal",
      role: "Student",
      institution: "Law Centre-2, Faculty Of Law, University Of Delhi",
      state: "Delhi",
      quote: "My workshop experience was fantastic. Hats off for prof. Gouri. She did fabulous job, she was taking each and every doubt & explaining every thing in details. I am so thankful to her and the NPTEL Team. And the participants are also very helpful.",
    },
    {
      name: "Prashant Basavaraj Bhagawati",
      role: "Faculty",
      institution: "Annasaheb Dange College Of Engineering And Technology, Ashta",
      state: "Maharashtra",
      quote: "Over all workshop of IP practical aspects - Patent drafting & filing, Trademark & copyright filing good, well organized and delivered.",
    },
    {
      name: "Dr.V.Selvan",
      role: "Faculty",
      institution: "Kumaraguru College Of Technology, Coimbatore",
      state: "Tamil Nadu",
      quote: "Excellent workshop and the Trainer Dr.Gouri madam has done excellent way of knowledge transfer to all participans and we all were enjoyed the sessions and thanks to Dr.Gouri madam and NPTEL Team .",
    },
    {
      name: "Dr. Savitesh Madhulika Sharma",
      role: "Faculty",
      institution: "Siddartha Institute Of Science And Technology, Puttur",
      state: "Andhra Pradesh",
      quote: "I enjoyed this workshop a lot as it was totally hands-on course. The resource Person answered the queries with lot of patience. The guest speakers covered the latest information.",
    },
    {
      name: "Santosh Pachpute",
      role: "Student",
      institution: "Nutan Maharashtra Institute Of Engineering And Technology",
      state: "Maharashtra",
      quote: "Helpful, informative and really interactive session, as communication to directly experience master",
    },
    {
      name: "SAGAR MUKUNDRAO GAWANDE",
      role: "Faculty",
      institution: "Anantrao Pawar Coe And Research Pune",
      state: "Maharashtra",
      quote: "Thank you madam n your entire team to make this workshop sucessful. Thank you once again. Take care",
    },
    {
      name: "Dr Ajay Pratap",
      role: "Faculty",
      institution: "Amity University Uttar Pradesh, Lucknow",
      state: "Uttar Pradesh",
      quote: "Thanks to Gouri Madam for excellent and easy way of explaining all concepts",
    },
    {
      name: "Bernadette K Madathil",
      role: "Others",
      institution: "Advanced Center For Tissue Engineering, Department Of Biochemistry, University Of Kerala",
      state: "Kerala",
      quote: "Dr. Gauri gargate is a wonderful teacher, whose effort to make the session active is laudable. Her patience is a key factor in making the workshop worthwhile.",
    },
  ];

  global.SITE_DATA = {
    TBU: TBU,
    professorProfile: professorProfile,
    metrics: metrics,
    researchAreas: researchAreas,
    ecosystem: ecosystem,
    impactFlow: impactFlow,
    agenda: agenda,
    publications: publications,
    conferences: conferences,
    books: books,
    educationalPackages: educationalPackages,
    projects: projects,
    students: students,
    courses: courses,
    awards: awards,
    academicProfiles: academicProfiles,
    NAV: NAV,
    FILTERS: FILTERS,
    FOOTER_LINKS: FOOTER_LINKS,
    professionalExperience: professionalExperience,
    nptelReach: nptelReach,
    nptelCourses: nptelCourses,
    teachingSubjects: teachingSubjects,
    certificateCourses: certificateCourses,
    videoLectures: videoLectures,
    invitedTalkTopics: invitedTalkTopics,
    workshops: workshops,
    conferenceOrganisations: conferenceOrganisations,
    testimonials: testimonials,
  };
})(window);
