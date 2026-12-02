/** Organisation, research, IT-service and FAQ content sourced from the original site. */

export const about = {
  intro:
    "KC Technology combines innovation, research, and education to empower students, researchers, and professionals. From IT services to research assistance and career-oriented courses, we guide you every step of the way.",
  overview: [
    "KC Technology is a provider of IT training, research guidance, and technology solutions based in Tiruchirappalli, Tamil Nadu. We help students, researchers, and organisations build digital skills and complete research with confidence.",
    "Success in any new endeavour requires expert guidance. Our counsellors inspire young minds and guide them throughout their research journey, led by Mrs. Sumathi Loganathan, a seasoned corporate trainer.",
    "Our team of technical writers and professionals helps you conceptualise, develop, organise, and complete your research on time. We support scholars from fields including Science, Engineering, Business, Medicine, HR, Supply Chain, and more.",
    "From idea initiation to final submission, we review work from every angle with intellectually stimulating and collaborative guidance.",
  ],
  highlights: [
    "Expert support for PhD & research",
    "Industry-relevant IT courses",
    "Skills through projects & internships",
  ],
  mission:
    "To educate budding scholars by offering comprehensive support at every stage, enabling them to achieve excellence and confidence in their academic pursuits.",
  vision:
    "To become the best educational content development organisation in Trichy, delivering top-quality material and serving as a trusted destination for impactful research work.",
  goals:
    "To empower scholars by easing challenges in research, writing, publishing, and knowledge creation.",
  caution:
    "We provide academic guidance and support but do not deliver ready-to-submit papers or final-year projects. All work is original and designed to help students learn, think critically, and gain practical experience.",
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
      title: "Research mentorship",
      text: "Support with topic selection, data analysis, referencing, conclusions, editing, and presentation.",
    },
    {
      title: "Professional development",
      text: "Interview preparation, internships, and career-focused courses that build employability.",
    },
  ],
};

export const whyChoose = [
  { title: "Skilled Academic Mentors", text: "Guidance from qualified instructors and industry professionals.", icon: "GraduationCap" },
  { title: "Career-Focused Courses", text: "Courses designed to build real-world skills and boost employability.", icon: "Briefcase" },
  { title: "Practical Training", text: "Practical learning through projects, case studies, and practice.", icon: "Wrench" },
  { title: "Affordable Learning", text: "Quality education at fees that fit a student's budget.", icon: "Wallet" },
] as const;

export const coreServices = [
  {
    id: "phd",
    title: "PhD Assistance & Research",
    text: "Guidance across synopsis, thesis writing, journal paper preparation, and research projects, with expert staff support throughout your academic journey.",
    href: "/phd-research",
    icon: "Microscope",
  },
  {
    id: "courses",
    title: "Professional Courses",
    text: "In-demand skills in AI, ML, Data Science, Full Stack, Java, Python, and more, with hands-on training for academic and career growth.",
    href: "/courses",
    icon: "BookOpen",
  },
  {
    id: "it",
    title: "IT Services & Projects",
    text: "Website development, software solutions, and college projects – from academic mini-projects to advanced IT solutions for students and companies.",
    href: "/it-services",
    icon: "Code2",
  },
  {
    id: "mechanical",
    title: "Mechanical Engineering Training",
    text: "Training and certification preparation in material testing, metallurgy, NDT, welding inspection, corrosion, API standards and failure analysis.",
    href: "/mechanical-engineering",
    icon: "Cog",
  },
] as const;

export const researchServices = [
  {
    id: "phd-assistance",
    title: "PhD Assistance",
    text: "Guidance from experts to support doctoral candidates in research, topic selection, and project completion.",
    points: ["Research topic selection", "Research planning and methodology guidance", "Mentorship through to completion"],
    icon: "GraduationCap",
  },
  {
    id: "journal-writing",
    title: "Journal Writing",
    text: "Regular documentation of thoughts and research ideas to enhance clarity, creativity, and academic progress.",
    points: ["Structuring research ideas", "Improving clarity and flow", "Referencing and editing support"],
    icon: "PenLine",
  },
  {
    id: "synopsis-thesis-writing",
    title: "Synopsis & Thesis Writing",
    text: "Structured support in developing high-quality theses with strong research, analysis, and originality.",
    points: ["Synopsis structuring", "Data analysis guidance", "Conclusions, editing, and presentation"],
    icon: "FileText",
  },
  {
    id: "journal-paper-publications",
    title: "Journal Paper Publications",
    text: "Assistance in preparing peer-reviewed papers to share research contributions with the academic community, including guidance for Scopus, SCI, and Web of Science indexed journals.",
    points: ["Manuscript preparation", "Journal selection guidance", "Formatting to journal guidelines"],
    icon: "Newspaper",
  },
] as const;

export const researchFields = ["Science", "Engineering", "Business", "Medicine", "HR", "Supply Chain"];

export const itServices = [
  { id: "website-development", title: "Website Development", text: "Professional, modern websites for businesses and individuals, designed around your needs.", icon: "Globe" },
  { id: "software-development", title: "Software Development", text: "Software solutions and custom IT projects tailored to business requirements.", icon: "Cpu" },
  { id: "college-projects", title: "College Projects", text: "Guidance for academic projects that help students learn by building real systems.", icon: "School" },
  { id: "final-year-projects", title: "Final Year Projects", text: "Mentorship for final year academic or industry projects, from idea to presentation.", icon: "Award" },
  { id: "embedded-projects", title: "Embedded Projects", text: "Support for hardware and embedded system projects.", icon: "CircuitBoard" },
  { id: "mini-projects", title: "Mini Projects", text: "Smaller academic projects that build practical, hands-on skills.", icon: "Boxes" },
] as const;

export const faqs = [
  {
    q: "What Mechanical Engineering training do you offer?",
    a: "Material testing and metallurgy, MTC review, manufacturing and heat treatment, NDT (VT, PT, MT, UT, RT, ET), welding inspection, corrosion engineering, API 571/577/580/588/579/510/570/653 programs, PMI using XRF, field hardness testing, in-situ replica metallography and failure & root cause analysis.",
  },
  {
    q: "Is KC Technology an official API training provider?",
    a: "No. Our API courses are training and certification-preparation programs on API standards. API examinations are conducted by the American Petroleum Institute, and eligibility and results depend on API's own requirements.",
  },
  {
    q: "What services does KC Technology provide?",
    a: "We offer IT services (websites, software, and projects), professional training courses, and PhD & research guidance for students, scholars, and businesses.",
  },
  {
    q: "Which courses can I join?",
    a: "Courses include Full Stack Development, AI & Data Science, AI / ML / DL using Python, Cybersecurity, C, C++, Java, Python, .NET & Java Frameworks, MS Office + Tally, Interview Preparation, Final Year Projects, and Internships.",
  },
  {
    q: "Do you provide PhD and research assistance?",
    a: "Yes. Our guidance covers topic selection, synopsis and thesis writing, journal paper preparation, data analysis, referencing, editing, and presentation.",
  },
  {
    q: "Do you guarantee journal publication?",
    a: "No. Publication decisions are made by journals and their reviewers. We help you prepare a strong, original manuscript and choose suitable journals.",
  },
  {
    q: "Can businesses approach KC Technology?",
    a: "Yes. We build professional websites, deliver software solutions, and handle custom IT projects tailored to business needs.",
  },
  {
    q: "Do you help with college and final year projects?",
    a: "Yes. We guide mini, college, embedded, and final year projects. We provide mentorship and do not deliver ready-to-submit projects – the goal is for you to learn.",
  },
  {
    q: "How do I find course fees, duration, and batch timings?",
    a: "Send an enquiry through the contact form or call us – we will share the current details for the course you are interested in.",
  },
  {
    q: "How can I get in touch?",
    a: "Call +91 8637405513 or +91 9962899770, email kctechkctech@gmail.com, or use the enquiry form on the Contact page.",
  },
];

/**
 * Testimonials. The old site's reviews could not be verified (generic
 * institutions such as "Popular University", template avatars), so none are
 * published. Add genuine, consented reviews here and the section appears.
 */
export const testimonials: { quote: string; name: string; role: string }[] = [];
