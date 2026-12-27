/**
 * Centralized Skills & Technology Matrix.
 * Single source of truth: every skill cell added to `skills` renders
 * automatically inside the main #skills-container grid and filter bar.
 *
 * Sources strictly verified from:
 *   1. Existing portfolio & coursework
 *   2. Attached resume (Applied Generative AI, JPA, Hibernate, Thymeleaf, Postman)
 *   3. Vizuara YouTube Playlist "Building LLMs from Scratch"
 *      (https://youtube.com/playlist?list=PLPTV0NXA_ZSgsLAr8YCgCwhPIJNNtexWu)
 * No React or Next.js claimed.
 */
export const coreTracks = [
  {
    index: "01",
    title: "Frontend & Mobile",
    accent: "accent",
    summary: "Cross-platform mobile apps, responsive UI, and web fundamentals.",
    items: ["Flutter", "Dart", "HTML", "CSS", "JavaScript", "Thymeleaf"],
  },
  {
    index: "02",
    title: "Backend",
    accent: "starlight",
    summary: "Java & Spring Boot services, ORM persistence, and REST APIs.",
    items: ["Java", "Spring Boot", "REST APIs", "JPA", "Hibernate"],
  },
  {
    index: "03",
    title: "Database & Infrastructure",
    accent: "accent",
    summary: "Relational, NoSQL, caching, containers, API testing, and Git.",
    items: ["PostgreSQL", "MongoDB", "Redis", "Docker", "Git / GitHub", "Postman"],
  },
];

export const skillGroups = [
  "All",
  "Frontend & Mobile",
  "Backend & Data",
  "AI & LLM",
  "Infrastructure & Tools",
  "Languages",
];

/**
 * Main Skills Grid cells — add any new skill category here and it renders
 * automatically in #skills-container with filter pills and live counts.
 */
export const skills = [
  {
    id: "backend",
    title: "Backend & Services",
    group: "Backend & Data",
    icon: "assets/optimized/skills/backend.webp",
    items: ["Spring Boot", "JPA", "Hibernate", "REST API", "Firebase", "Supabase"],
  },
  {
    id: "frontend",
    title: "Frontend & Mobile UI",
    group: "Frontend & Mobile",
    icon: "assets/optimized/skills/frontend.webp",
    items: ["Flutter", "Thymeleaf", "HTML", "CSS", "JavaScript", "Responsive UI"],
  },
  {
    id: "database",
    title: "Databases & Storage",
    group: "Backend & Data",
    icon: "assets/optimized/skills/database.webp",
    items: [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "SQLite",
      "MySQL",
      "SharedPreferences",
      "flutter_secure_storage",
    ],
  },
  {
    id: "tools",
    title: "Infrastructure & Tools",
    group: "Infrastructure & Tools",
    icon: "assets/optimized/skills/tools.webp",
    items: [
      "Docker",
      "Git",
      "GitHub",
      "Postman",
      "IntelliJ IDEA",
      "Android Studio",
      "VS Code",
      "iOS Simulator",
      "Android Emulator",
    ],
  },
  {
    id: "programming",
    title: "Programming Languages",
    group: "Languages",
    icon: "assets/optimized/skills/programming.webp",
    items: ["Java", "Dart", "JavaScript", "Python", "C++", "C"],
  },
  {
    id: "statemgmt",
    title: "State Management",
    group: "Frontend & Mobile",
    icon: "assets/optimized/skills/statemgmt.webp",
    items: ["Provider", "Riverpod"],
  },
  {
    id: "flutter-packages",
    title: "Flutter Ecosystem",
    group: "Frontend & Mobile",
    icon: "assets/optimized/skills/flutter.webp",
    items: ["Freezed", "HTTP", "Dio", "Retrofit", "GoRouter"],
  },
  {
    id: "others",
    title: "Architecture & Practices",
    group: "Infrastructure & Tools",
    icon: "assets/optimized/skills/others.webp",
    items: ["Clean Architecture", "MVVM", "API Integration", "Schema Validation"],
  },
  {
    id: "generative-ai",
    title: "Generative AI & Dynamic UI",
    group: "AI & LLM",
    badge: "Applied · Resume",
    accent: "accent",
    iconKey: "sparkles",
    wide: true,
    summary:
      "Integrating Google's Gemini API to convert natural-language prompts into validated JSON schemas and recursively rendered Flutter widgets.",
    items: [
      "Google Gemini API",
      "LLM Integration",
      "Prompt Engineering",
      "Structured JSON Generation",
      "JSON Parsing",
      "Schema Validation",
      "Dynamic UI Generation",
      "Recursive Widget Rendering",
    ],
  },
  {
    id: "llm-foundations",
    title: "LLM Foundations (From Scratch)",
    group: "AI & LLM",
    badge: "Playlist Curriculum",
    accent: "starlight",
    iconKey: "layers",
    wide: true,
    summary:
      "Core transformer mechanics, PyTorch implementation, pre-training, decoding, and fine-tuning covered in Vizuara's \"Building LLMs from Scratch\" series.",
    sourceLabel: "Watch Playlist",
    sourceUrl:
      "https://youtube.com/playlist?list=PLPTV0NXA_ZSgsLAr8YCgCwhPIJNNtexWu&si=s5k3DLBJx22Y_CSG",
    items: [
      "PyTorch",
      "Tokenization",
      "Byte Pair Encoding (BPE)",
      "Embeddings & Positional Encoding",
      "Self-Attention (Q / K / V)",
      "Causal Multi-Head Attention",
      "Transformer Blocks (LayerNorm, GeLU)",
      "GPT Architecture & Pre-training",
      "Decoding (Temperature, Top-k / Top-p)",
      "Classification Fine-Tuning",
      "Instruction Fine-Tuning",
    ],
  },
];

export const areasOfInterest = [
  "Generative Artificial Intelligence",
  "Large Language Models (LLMs)",
  "AI-powered Application Development",
  "Intelligent Automation",
  "Backend Engineering & Software Architecture",
];
