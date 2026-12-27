/**
 * Education and semester-by-semester academic journey.
 * Updated with verified institution, span, and CGPA from resume.
 */
export const educationMeta = {
  degree: "B.Tech in Computer Science & Engineering",
  major: "Medhavi Skills University × PW Institute of Innovation",
  period: "2025 – 2029",
  cgpa: "8.35",
  status: "Semester 3 · In Progress",
};

export const education = [
  {
    id: "sem-1",
    index: "01",
    date: "Sept 2025 – Jan 2026",
    semester: "Semester 1",
    status: "Completed",
    current: false,
    courses: [
      "C Programming",
      "Computer Organisation & Architecture",
      "Mathematics for Computer Science",
      "HTML, CSS, JS Basic",
      "Business Studies",
      "Communication Skills",
    ],
  },
  {
    id: "sem-2",
    index: "02",
    date: "Feb 2026 – June 2026",
    semester: "Semester 2",
    status: "Completed",
    current: false,
    courses: [
      "OOPs with Java",
      "Data Structures & Algorithm Basic",
      "Maths For Data Science",
      "Database Management System",
      "Advanced Javascript",
      "Advanced English Communication",
    ],
  },
  {
    id: "sem-3",
    index: "03",
    date: "Currently Pursuing",
    semester: "Semester 3",
    status: "In Progress",
    current: true,
    courses: [
      "Operating System",
      "Java Spring Boot",
      "Data Structures & Algorithm Advanced",
      "Python Data Science",
      "Data Visualization using Excel & PowerBI",
      "Essential Language Skills",
    ],
  },
];
