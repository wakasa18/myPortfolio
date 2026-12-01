export const profile = {
  name: "Sean Villanueva",
  fullName: "Sean Warren M. Villanueva",
  email: "villanuevasean0918@gmail.com",
  phone: "09472401814",
  phoneHref: "tel:+639472401814",
  location: "Santa Maria, Bulacan, Philippines",
  role: "Junior Web Developer",
  school: "Immaculate Conception I-College of Arts and Technology",
  degree: "Bachelor of Science in Information Systems",
  educationPeriod: "2023–Present",
  expectedGraduation: "May 2027",
  section: "BSIS 4-1",
  yearOfStudy: 4,
  programYears: 4,
  // Short topics shown as chips on the education card. Replace with your actual coursework if you prefer.
  studyFocus: ["Web development", "Database integration", "Debugging"],
  availability: "Open to OJT and junior web developer roles",
  // Set to e.g. "/images/sean.jpg" to show your photo on the education card (with an animated ring).
  // While it is null, the card leads with the degree title instead.
  photoSrc: null as string | null,
  githubHref: "https://github.com/wakasa18",
  resumeHref: "/downloads/Villanueva_Sean_Web-Developer.pdf",
  portfolioHref: "/downloads/Sean_Villanueva_Portfolio.docx",
} as const;

export type ProjectShot = { src: string; alt: string; caption: string };
export type ExtraProject = { name: string; summary: string; technologies: readonly string[]; href?: string; repoHref?: string };

/** Add more projects here. The "More projects" section stays hidden while this list is empty. */
export const extraProjects: readonly ExtraProject[] = [];

export const pharmacyProject = {
  name: "Pharxmaco",
  title: "Development of an Online Point of Sale and Inventory System for Pharxmaco Drugstore with Sales Forecasting",
  period: "2025–Present",
  status: "Ongoing development",
  role: "Web developer · Team project",
  liveHref: "https://silver-fly-191014.hostingersite.com/",
  technologies: ["PHP", "CodeIgniter 4", "MySQL", "HTML", "CSS", "JavaScript", "jQuery/AJAX"],
  /** Real screenshots from the live system. Put the images in /public/screenshots and list them here. */
  screenshots: [] as readonly ProjectShot[],
} as const;
