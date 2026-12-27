/**
 * Featured projects showcase framed around engineering problems and architecture.
 * Only factual technologies and capabilities present in each project are claimed.
 */
export const projects = [
  {
    id: "corona-stats-tracking-app",
    catalogId: "PRJ-01",
    title: "Corona Stats Tracker",
    subtitle: "Decoupled REST API telemetry built with MVVM architecture",
    category: "Architecture & APIs",
    featured: true,
    problem:
      "Fetching global health datasets cleanly while keeping network logic isolated from presentation widgets and giving users immediate feedback during latency.",
    shortDescription:
      "Global COVID-19 statistics tracker consuming live REST API data through MVVM architecture—isolating HTTP fetching and parsing from UI components, paired with percentage pie charts and shimmer skeleton states.",
    description:
      "A country-by-country COVID-19 statistics tracking application powered by live REST API data and structured with MVVM architecture so business logic, networking, and UI remain cleanly decoupled. Visualizes global recovery, active, and mortality ratios through a percentage pie chart and presents shimmer skeleton placeholders while asynchronous requests resolve.",
    engineeringPillars: [
      { label: "Application Architecture", detail: "MVVM separation between HTTP service/model logic and UI views" },
      { label: "API Integration", detail: "Asynchronous REST API fetching with structured loading states" },
      { label: "Client Implementation", detail: "Percentage pie-chart visualization and shimmer skeleton screens" },
    ],
    focusPoints: [
      "Decoupled MVVM layers keeping networking and parsing independent of UI widgets",
      "Global and country-level breakdowns surfaced through percentage pie charts",
      "Shimmer skeleton placeholders smoothing asynchronous API wait states",
    ],
    tech: ["Flutter", "MVVM", "REST API", "HTTP", "Pie Chart", "Shimmer"],
    coverImages: [
      "assets/optimized/corona/corona2.webp",
      "assets/optimized/corona/corona3.webp",
      "assets/optimized/corona/corona1.webp",
    ],
    images: [
      "assets/optimized/corona/corona1.webp",
      "assets/optimized/corona/corona2.webp",
      "assets/optimized/corona/corona3.webp",
      "assets/optimized/corona/corona4.webp",
      "assets/optimized/corona/corona5.webp",
    ],
    github: "https://github.com/RadheAnkit01/Covid19-Tracker",
    live: "",
    buttons: [
      {
        label: "View Source",
        link: "https://github.com/RadheAnkit01/Covid19-Tracker",
        icon: "github",
      },
    ],
  },
  {
    id: "mynotes-flutter",
    catalogId: "PRJ-02",
    title: "MyNotes",
    subtitle: "Offline-first CRUD application backed by relational SQLite storage",
    category: "Database & State",
    featured: true,
    problem:
      "Delivering instant note creation, updates, and deletion with durable on-device persistence and predictable UI synchronization without requiring a remote server.",
    shortDescription:
      "Local-first Flutter notes application implementing full CRUD persistence via SQFlite in the device document directory, wired to reactive UI updates through Provider.",
    description:
      "A Flutter-based Notes application supporting complete create, read, update, and delete workflows persisted locally on-device. Uses Provider to propagate state mutations efficiently across views and SQFlite with Path to manage structured relational records inside the application documents directory.",
    engineeringPillars: [
      { label: "Database Design", detail: "Structured on-device SQLite persistence via SQFlite and Path" },
      { label: "State Architecture", detail: "Reactive Provider state flow keeping list views synchronized after CRUD writes" },
      { label: "Client Implementation", detail: "Fast create, inspect, edit, and delete workflows designed for offline reliability" },
    ],
    focusPoints: [
      "Full CRUD lifecycle (Add, View, Update, Delete) with immediate UI feedback",
      "Predictable reactive state synchronization managed through Provider",
      "Durable local relational storage inside the device application documents directory",
    ],
    tech: ["Flutter", "Dart", "Provider", "SQFlite", "Path"],
    coverImages: [
      "assets/optimized/radhenotes/notes2.webp",
      "assets/optimized/radhenotes/notes3.webp",
      "assets/optimized/radhenotes/notes1.webp",
    ],
    images: [
      "assets/optimized/radhenotes/notes1.webp",
      "assets/optimized/radhenotes/notes2.webp",
      "assets/optimized/radhenotes/notes3.webp",
      "assets/optimized/radhenotes/notes4.webp",
      "assets/optimized/radhenotes/notes5.webp",
    ],
    github: "https://github.com/RadheAnkit01/Notes-using-SQFlite---Database",
    live: "",
    buttons: [
      {
        label: "View Source",
        link: "https://github.com/RadheAnkit01/Notes-using-SQFlite---Database",
        icon: "github",
      },
    ],
  },
  {
    id: "wallpaper-app-flutter",
    catalogId: "PRJ-03",
    title: "Wallpaper App",
    subtitle: "Remote media API client with cross-platform OS permission handling",
    category: "API & Platform",
    featured: true,
    problem:
      "Bridging a high-resolution external media API with differing Android and iOS system capabilities around storage downloads and wallpaper assignment.",
    shortDescription:
      "Cross-platform Flutter client powered by the Pexels Photo API—supporting downloads across both platforms and native Home/Lock Screen wallpaper application on Android.",
    description:
      "A Flutter-based wallpaper application that fetches high-resolution imagery from the Pexels API. Supports downloading wallpapers on both Android and iOS, with full wallpaper assignment on Android (Home Screen, Lock Screen, or both). On iOS, platform restrictions are handled cleanly by scoping the experience to downloads. Focuses on API integration, platform permissions, and real-device testing.",
    engineeringPillars: [
      { label: "API Integration", detail: "Pexels Photo API browsing grid and fullscreen asset retrieval" },
      { label: "Platform Engineering", detail: "Android Home/Lock wallpaper actions and permission handling" },
      { label: "Cross-Platform UX", detail: "Graceful capability scoping for iOS download-only OS constraints" },
    ],
    focusPoints: [
      "High-resolution grid discovery and fullscreen preview via the Pexels Photo API",
      "Android wallpaper assignment for Home Screen, Lock Screen, or both",
      "Consistent iOS experience scoped cleanly within platform restrictions",
    ],
    tech: ["Flutter", "Dart", "Pexels API", "REST API"],
    coverImages: [
      "assets/optimized/wallpaper_flutter/home.webp",
      "assets/optimized/wallpaper_flutter/fullscreen.webp",
      "assets/optimized/wallpaper_flutter/options.webp",
    ],
    images: [
      "assets/optimized/wallpaper_flutter/home.webp",
      "assets/optimized/wallpaper_flutter/fullscreen.webp",
      "assets/optimized/wallpaper_flutter/options.webp",
    ],
    github: "https://github.com/RadheAnkit01/Wallpaper-App-Flutter",
    live: "",
    buttons: [
      {
        label: "View Source",
        link: "https://github.com/RadheAnkit01/Wallpaper-App-Flutter",
        icon: "github",
      },
    ],
  },
  {
    id: "whatsapp-clone-flutter",
    catalogId: "PRJ-04",
    title: "WhatsApp Clone UI",
    subtitle: "End-to-end multi-screen messaging flow engineered from scratch",
    category: "Client Architecture",
    featured: true,
    problem:
      "Structuring a dense multi-stage communication flow—from onboarding and OTP verification screens to tabbed Chats, Status, Calls, and Profile views—without relying on templates or tutorials.",
    shortDescription:
      "Multi-screen Flutter application recreating WhatsApp's onboarding, OTP verification, Chats, Status, Calls, and Profile flows completely from scratch, packaged with an installable Android APK.",
    description:
      "A WhatsApp-inspired mobile application built using Flutter to practice real-world UI architecture and complex navigation design. Recreates the core screen graph including Splash, Welcome, Phone Number Entry, OTP Verification, Home, Chats, Status, Calls, and Profile Info. Written from scratch without external tutorials to strengthen widget composition, responsive layout design, and screen routing, with a packaged Android APK available for testing.",
    engineeringPillars: [
      { label: "Frontend & Mobile UI", detail: "Multi-screen widget composition and responsive layouts written from scratch" },
      { label: "Auth Flow UI", detail: "Structured Splash, Welcome, Phone Entry, and OTP Verification screens" },
      { label: "Packaging & Delivery", detail: "Standalone installable Android APK alongside public source repository" },
    ],
    focusPoints: [
      "Complete navigation graph across onboarding, OTP, Chats, Status, Calls, and Profile",
      "Authored entirely from scratch to build strong Flutter layout and routing fluency",
      "Packaged Android APK build distributed alongside the GitHub repository",
    ],
    tech: ["Flutter", "Dart", "Material UI", "Android APK"],
    coverImages: [
      "assets/optimized/whatsapp/whatsapp6.webp",
      "assets/optimized/whatsapp/whatsapp4.webp",
      "assets/optimized/whatsapp/whatsapp2.webp",
    ],
    images: [
      "assets/optimized/whatsapp/whatsapp1.webp",
      "assets/optimized/whatsapp/whatsapp2.webp",
      "assets/optimized/whatsapp/whatsapp3.webp",
      "assets/optimized/whatsapp/whatsapp4.webp",
      "assets/optimized/whatsapp/whatsapp5.webp",
      "assets/optimized/whatsapp/whatsapp6.webp",
      "assets/optimized/whatsapp/whatsapp7.webp",
      "assets/optimized/whatsapp/whatsapp8.webp",
    ],
    github: "https://github.com/RadheAnkit01/Whatsapp-Clone",
    live: "https://drive.google.com/file/d/1F_NvNTtQ7IlN7z-mrkFKKLvnWSTrJ7ub/view?usp=sharing",
    buttons: [
      {
        label: "View Source",
        link: "https://github.com/RadheAnkit01/Whatsapp-Clone",
        icon: "github",
      },
      {
        label: "Download APK",
        link: "https://drive.google.com/file/d/1F_NvNTtQ7IlN7z-mrkFKKLvnWSTrJ7ub/view?usp=sharing",
        icon: "download",
      },
    ],
  },
];
