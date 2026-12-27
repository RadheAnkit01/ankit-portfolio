/**
 * Centralized profile, navigation, and identity metadata.
 * Positioning: Full Stack Developer | Flutter & Spring Boot.
 */
export const profile = {
  name: "Ankit Raj",
  firstName: "Ankit",
  lastName: "Raj",
  monogram: "AR",
  roleTitle: "Full Stack Developer",
  stackIdentity: "Flutter & Spring Boot",
  tagline: "Full Stack Developer · Flutter & Spring Boot",
  location: "Delhi, India",
  heroHeadlineTop: "Building digital experiences,",
  heroHeadlineBottom: "from interface to infrastructure.",
  heroLead:
    "Full Stack Developer building cross-platform applications, scalable backend systems, and complete database-driven products with Flutter and Spring Boot.",
  heroSub:
    "Hands-on across client interfaces, REST APIs, relational & NoSQL persistence, and Generative AI integration using Google's Gemini API.",
  availabilityLabel: "Open to Internships & Collaborations",
  degreeLabel: "B.Tech CSE · Semester 3 · CGPA 8.35",
  /**
   * Points to the print-ready Resume page (resume.html).
   * Replace with "assets/Ankit_Raj_Resume.pdf" anytime to serve a direct static PDF.
   */
  resumeUrl: "resume.html",
  resumeLabel: "View Resume",
  email: "radheankit.dev@gmail.com",
  githubUrl: "https://github.com/RadheAnkit01",
  linkedinUrl: "https://linkedin.com/in/radheankit01",
  leetcodeUrl: "https://leetcode.com/radheankit",
  /**
   * Curated optimized portraits shown exclusively in the About section carousel.
   * Only these 3 selected images are stored publicly in the repository.
   */
  portraits: [
    {
      src: "assets/optimized/portrait/ankit-01.webp",
      width: 880,
      height: 963,
      alt: "Ankit Raj smiling in a white collared shirt with rolled sleeves",
      caption: "White Oxford · Studio Portrait",
      objectPosition: "center 18%",
    },
    {
      src: "assets/optimized/portrait/ankit-02.webp",
      width: 960,
      height: 1051,
      alt: "Ankit Raj wearing a charcoal overshirt over a black tee with glasses",
      caption: "Charcoal Overshirt · Full Stack Dev",
      objectPosition: "center 18%",
    },
    {
      src: "assets/optimized/portrait/ankit-03.webp",
      width: 920,
      height: 1007,
      alt: "Ankit Raj in a brown wool jacket and cream knit sweater in a thoughtful pose",
      caption: "Casual Study · Window Light",
      objectPosition: "center 18%",
    },
  ],
  about: {
    eyebrow: "02 / DOSSIER",
    heading: "Engineering complete software products—from client UI to backend systems.",
    paragraphs: [
      "I am a Computer Science & Engineering undergraduate at Medhavi Skills University × Physics Wallah Institute of Innovation (2025–2029, CGPA 8.35), based in Delhi, India. My work bridges cross-platform Flutter development, Java Spring Boot backend engineering, and practical Generative AI integration.",
      "Across my projects, I focus on clean architecture, schema-driven JSON rendering with Google's Gemini API, REST API integration, Spring Data JPA/Hibernate, and local & cloud databases—building features from scratch to understand every layer of the stack.",
    ],
    pillars: [
      {
        index: "01",
        title: "Frontend & Mobile",
        description:
          "Cross-platform Flutter & Dart apps paired with HTML, CSS, JavaScript, Thymeleaf, responsive UI composition, and structured state management.",
      },
      {
        index: "02",
        title: "Backend & APIs",
        description:
          "Server-side engineering in Java, Spring Boot, JPA, Hibernate, and REST APIs alongside Firebase and Supabase integrations.",
      },
      {
        index: "03",
        title: "Data, Infra & AI",
        description:
          "PostgreSQL, MongoDB, Redis, MySQL, SQLite, Docker, Git/GitHub, Postman, plus applied LLM integration with Google Gemini API.",
      },
    ],
    specs: [
      { label: "Role", value: "Full Stack Developer" },
      { label: "Primary Stack", value: "Flutter · Spring Boot" },
      { label: "Institution", value: "Medhavi Skills University × PW IOI" },
      { label: "Location & CGPA", value: "Delhi, India · CGPA 8.35" },
    ],
  },
  navigation: [
    { id: "about", label: "About", index: "02" },
    { id: "projects", label: "Projects", index: "03" },
    { id: "skills", label: "Skills", index: "04" },
    { id: "experience", label: "Experience", index: "05" },
    { id: "certifications", label: "Credentials", index: "06" },
    { id: "journey", label: "Journey", index: "07" },
    { id: "contact", label: "Contact", index: "08" },
  ],
};
