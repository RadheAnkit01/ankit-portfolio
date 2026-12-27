/**
 * Certifications and achievements archive.
 * Layout automatically adapts from a wide feature credential plate (1 entry)
 * to a balanced multi-column grid (2+ entries).
 *
 * Schema:
 * {
 *   id: string,
 *   category: "Certification" | "Achievement",
 *   title: string,
 *   org: string,
 *   date: string,
 *   credentialId?: string,
 *   image?: string,       // local preview image path
 *   embedUrl?: string,    // official embeddable iframe URL for modal preview
 *   verifyUrl?: string,   // external validation link
 *   courses?: string[],   // coursework/topics listed on credential
 *   summary?: string
 * }
 */
export const certifications = [
  {
    id: "hackerrank-java-basic",
    category: "Certification",
    title: "Java (Basic)",
    org: "HackerRank",
    date: "Dec 26, 2026",
    credentialId: "F843F508A331",
    embedUrl: "https://www.hackerrank.com/certificates/iframe/f843f508a331",
    verifyUrl: "https://www.hackerrank.com/certificates/f843f508a331",
    courses: ["Java Fundamentals", "OOP & Classes", "Problem Solving"],
    summary:
      "Passed the HackerRank skill certification test for Java (Basic), verifying core Java syntax, object-oriented fundamentals, and algorithmic problem solving.",
  },
  {
    id: "ibm-pw-fsd-beginner",
    category: "Certification",
    title: "Project Based Learning - FSD - Beginner",
    org: "IBM Skills Network × Physics Wallah",
    date: "May 29, 2026",
    image: "assets/optimized/certificates/ibm_certificate.webp",
    verifyUrl:
      "https://physicswallah.skillsnetwork.site/certificates/69cb4873-bd6f-4e87-96ce-106dc1abf017",
    courses: [
      "HTML, CSS, and JavaScript for Beginners",
      "JavaScript Fundamentals",
      "FSD Project 1",
    ],
    summary:
      "Completed all courses in the Project Based Learning – Full Stack Development (Beginner) learning path issued by Physics Wallah and powered by IBM Skills Network.",
  },
];
