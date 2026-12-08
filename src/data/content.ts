/** Organisation, training, service and FAQ content sourced from the original site. */

export const about = {
  intro:
    "KC Technology is a professional training and development organisation based in Tiruchirappalli, Tamil Nadu. We focus on building technical skills and practical knowledge for students, graduates and working professionals.",
  overview: [
    "KC Technology provides IT training, technical education and skill development programs designed to support learners at every stage of their career journey.",
    "Our structured learning programs combine theoretical foundations with hands-on practice, ensuring participants build genuine competence alongside academic knowledge.",
    "We work with students, fresh graduates, and professionals seeking to upgrade their skills in modern technologies including AI, Data Science, Full Stack Development and more.",
    "From guided learning sessions to project mentorship and interview preparation, our focus is on building skills that are genuinely useful in professional environments.",
  ],
  highlights: [
    "Structured technical training programs",
    "Practical, project-based learning",
    "Career-focused skill development",
  ],
  mission:
    "To provide accessible, structured and practical technical training that prepares students and professionals for the demands of modern technology careers.",
  vision:
    "To become a trusted centre for professional training and skill development in Tiruchirappalli, delivering quality education that creates measurable impact for learners.",
  goals:
    "To empower learners by providing clear learning pathways, practical exposure, and professional guidance that bridges the gap between education and career readiness.",
  caution:
    "KC Technology provides training, mentorship and skill development support. We guide learners through structured programs designed to build genuine understanding and practical ability.",
  approach: [
    {
      title: "Guided learning",
      text: "Mentors explain concepts step by step so students understand the why, not just the how.",
    },
    {
      title: "Hands-on practice",
      text: "Practical learning through projects, case studies, and regular practice sessions.",
    },
    {
      title: "Career preparation",
      text: "Interview preparation, project mentorship, and career-focused courses that build employability.",
    },
    {
      title: "Professional development",
      text: "Internships, real-world exposure, and industry-relevant skill training for professional growth.",
    },
  ],
};

export const whyChoose = [
  { title: "Structured Learning Path", text: "Clear, well-sequenced programs that build skills progressively.", icon: "GraduationCap" },
  { title: "Career-Focused Training", text: "Courses designed around real industry requirements and career goals.", icon: "Briefcase" },
  { title: "Practical Experience", text: "Hands-on projects and real-world exercises throughout every program.", icon: "Wrench" },
  { title: "Professional Guidance", text: "Mentorship and support from qualified instructors and industry professionals.", icon: "Users" },
] as const;

export const trainingAreas = [
  {
    id: "ai-data",
    title: "AI & Data Science",
    text: "Explore artificial intelligence, machine learning, deep learning, and data science with structured programs from fundamentals to advanced applications.",
    href: "/courses/ai-data-science",
    icon: "BrainCircuit",
  },
  {
    id: "full-stack",
    title: "Full Stack Development",
    text: "Build complete web applications with training across frontend, backend, databases, and deployment for modern software development roles.",
    href: "/courses/full-stack-development",
    icon: "Code2",
  },
  {
    id: "programming",
    title: "Programming Fundamentals",
    text: "Master core programming skills in Python, Java, C, and C++ through structured exercises and project-based learning.",
    href: "/courses",
    icon: "Terminal",
  },
  {
    id: "career",
    title: "Career Development",
    text: "Interview preparation, internship programs, and final year project guidance designed to support your transition into professional roles.",
    href: "/training-development",
    icon: "Target",
  },
];

export const faqs = [
  {
    q: "What training programs does KC Technology offer?",
    a: "KC Technology offers training in Full Stack Development, AI & Data Science, Python, Java, C/C++, Cybersecurity, MS Office & Tally, Interview Preparation, and Final Year Project guidance. Visit our Courses page for the complete list.",
  },
  {
    q: "Are the programs suitable for complete beginners?",
    a: "Yes. Many of our programs are designed for learners with no prior background. Our instructors begin with fundamentals and progress at a pace that suits the group.",
  },
  {
    q: "How is the training delivered?",
    a: "Training is delivered through structured classroom sessions with hands-on practice, project exercises, and mentorship support. Please contact us for the current mode and schedule.",
  },
  {
    q: "Can I join a program mid-way through?",
    a: "Entry timing depends on where a batch currently is in its curriculum. Contact us to discuss your current skill level and we will advise the best starting point.",
  },
  {
    q: "Does KC Technology provide project guidance for final year students?",
    a: "Yes. We offer mentorship and guidance for final year projects. Contact us to discuss your project requirements and how we can support you.",
  },
  {
    q: "How do I enquire about fees and schedules?",
    a: "Please use the Contact page to send an enquiry, or call or WhatsApp us directly. We will respond with current batch schedules, fee details and program information.",
  },
];

export const testimonials: { name: string; role: string; text: string }[] = [
  // Testimonials will be added when verified reviews are available.
];
