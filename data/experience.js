/**
 * Professional Experience timeline data.
 * Designed to accommodate internships, full-time roles, part-time work,
 * freelance engagements, research, and open-source contributions.
 *
 * No fabricated entries are included. Add new entries to `experiences` below
 * and the timeline UI, filters, and navigation metrics update automatically.
 *
 * Entry schema:
 * {
 *   id: string,
 *   role: string,
 *   organization: string,
 *   type: "Internship" | "Full-Time" | "Part-Time" | "Freelance" | "Open Source" | "Research",
 *   period: string,          // e.g. "May 2027 – Jul 2027"
 *   location: string,        // e.g. "Remote" or city
 *   current?: boolean,       // highlights node with live orbital pulse
 *   summary: string,
 *   highlights: string[],    // concise impact bullet points
 *   skills: string[],
 *   links?: { label: string, url: string }[]
 * }
 */
export const experienceMeta = {
  emptyTitle: "First Professional Orbit — Open for Opportunities",
  emptySummary:
    "Currently focused on B.Tech CSE Semester 3 coursework (including Java Spring Boot, Operating Systems, and Advanced DSA) alongside full-stack and Flutter projects. Actively seeking Full Stack, Backend (Spring Boot), and Flutter internship roles, freelance collaborations, or open-source teams.",
  openRoles: [
    "Full Stack Internship",
    "Spring Boot / Backend",
    "Flutter / Mobile",
    "Freelance",
    "Open Source",
  ],
};

export const experiences = [
  // Example template — uncomment and populate with real experience when ready:
  // {
  //   id: "example-internship",
  //   role: "Full Stack Developer Intern (Flutter & Spring Boot)",
  //   organization: "Company Name",
  //   type: "Internship",
  //   period: "Month YYYY – Month YYYY",
  //   location: "Remote",
  //   current: false,
  //   summary: "Brief factual summary of the role and product scope.",
  //   highlights: [
  //     "Concrete engineering contribution or API/feature shipped.",
  //   ],
  //   skills: ["Flutter", "Spring Boot", "PostgreSQL", "Docker"],
  //   links: [{ label: "Reference", url: "https://example.com" }],
  // },
];
