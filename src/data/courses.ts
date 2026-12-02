/**
 * Course catalogue. Titles, descriptions and categories come from the
 * original site's course page. No fees, durations, certificates or placement
 * claims are listed because the original site did not publish any – visitors
 * are asked to enquire for those details.
 */
export type CourseCategory = "ai-data" | "programming" | "business" | "professional" | "others";

export const courseCategories: { id: CourseCategory | "all"; label: string }[] = [
  { id: "all", label: "All Categories" },
  { id: "ai-data", label: "AI & Data" },
  { id: "programming", label: "Programming" },
  { id: "business", label: "Business & Finance" },
  { id: "professional", label: "Professional Skills" },
  { id: "others", label: "Others" },
];

export type Course = {
  slug: string;
  title: string;
  short: string;
  categories: CourseCategory[];
  image: string;
  /** Focus areas named in the original course description. */
  focus: string[];
  popular?: boolean;
};

export const courses: Course[] = [
  {
    slug: "full-stack-development",
    title: "Full Stack Development",
    short: "Develop complete web applications with frontend and backend skills in one course.",
    categories: ["programming"],
    image: "/images/courses/full-stack.webp",
    focus: ["Frontend development", "Backend development", "Complete web applications"],
    popular: true,
  },
  {
    slug: "ai-data-science",
    title: "AI & Data Science",
    short: "Explore artificial intelligence and data science fundamentals with hands-on projects.",
    categories: ["ai-data"],
    image: "/images/courses/ai-data-science.webp",
    focus: ["Artificial intelligence fundamentals", "Data science fundamentals", "Hands-on projects"],
    popular: true,
  },
  {
    slug: "cybersecurity",
    title: "Cybersecurity",
    short: "Understand cybersecurity fundamentals, threats, and protection methods to secure digital assets.",
    categories: ["professional"],
    image: "/images/courses/cybersecurity.webp",
    focus: ["Cybersecurity fundamentals", "Common threats", "Protection methods for digital assets"],
    popular: true,
  },
  {
    slug: "c-programming",
    title: "C Programming",
    short: "Understand C programming fundamentals, memory management, and problem-solving techniques efficiently.",
    categories: ["programming"],
    image: "/images/courses/c.webp",
    focus: ["C fundamentals", "Memory management", "Problem-solving techniques"],
  },
  {
    slug: "cpp-programming",
    title: "C++ Programming",
    short: "Learn C++ programming with OOP, STL, and build high-performance applications with efficiency.",
    categories: ["programming"],
    image: "/images/courses/cpp.webp",
    focus: ["Object-oriented programming", "Standard Template Library (STL)", "High-performance applications"],
  },
  {
    slug: "java",
    title: "Java",
    short: "Learn Java programming basics, OOP concepts, and build strong applications with hands-on coding.",
    categories: ["programming"],
    image: "/images/courses/java.webp",
    focus: ["Java basics", "OOP concepts", "Hands-on application coding"],
  },
  {
    slug: "python",
    title: "Python",
    short: "Master Python basics, automation, data handling, and frameworks for versatile development.",
    categories: ["programming"],
    image: "/images/courses/python.webp",
    focus: ["Python basics", "Automation", "Data handling", "Frameworks"],
    popular: true,
  },
  {
    slug: "ms-office-tally",
    title: "MS Office + Tally",
    short: "Manage accounts, GST, payroll, and office tools for productivity and efficiency.",
    categories: ["business"],
    image: "/images/courses/ms-office-tally.webp",
    focus: ["Accounts", "GST", "Payroll", "Office productivity tools"],
  },
  {
    slug: "interview-preparation",
    title: "Interview Preparation",
    short: "Prepare for interviews with skill enhancement, mock interviews, and confidence-building techniques.",
    categories: ["others"],
    image: "/images/courses/interview.webp",
    focus: ["Skill enhancement", "Mock interviews", "Confidence building"],
  },
  {
    slug: "ai-ml-dl-python",
    title: "AI / ML / DL using Python",
    short: "Combine AI, Machine Learning, and Deep Learning using Python with practical projects.",
    categories: ["ai-data", "programming"],
    image: "/images/courses/ai-ml-dl.webp",
    focus: ["Artificial Intelligence", "Machine Learning", "Deep Learning", "Practical Python projects"],
    popular: true,
  },
  {
    slug: "dotnet-java-frameworks",
    title: ".NET & Java Frameworks",
    short: "Learn popular frameworks for .NET and Java to build scalable enterprise applications.",
    categories: ["programming", "others"],
    image: "/images/courses/frameworks.webp",
    focus: [".NET frameworks", "Java frameworks", "Scalable enterprise applications"],
  },
  {
    slug: "final-year-projects",
    title: "Final Year Projects",
    short: "Get guidance and mentorship for your final year academic or industry projects.",
    categories: ["others"],
    image: "/images/courses/final-year-projects.webp",
    focus: ["Project guidance", "Mentorship", "Academic and industry projects"],
    popular: true,
  },
  {
    slug: "internship",
    title: "Internship",
    short: "Gain real-world experience with internships that enhance your professional skills.",
    categories: ["others"],
    image: "/images/courses/internship.webp",
    focus: ["Real-world experience", "Professional skill development"],
  },
];

export const getCourse = (slug: string) => courses.find((c) => c.slug === slug);
export const categoryLabel = (id: CourseCategory) => courseCategories.find((c) => c.id === id)?.label ?? id;
