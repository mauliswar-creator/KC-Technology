/**
 * Blog articles for KC Technology.
 * All content is focused on Training, Education, and Professional Development.
 * Do not add fake company news, testimonials or unverified statistics.
 */

export type BlogCategory =
  | "technical-education"
  | "programming"
  | "career-development"
  | "skill-development"
  | "training-tips";

export type BlogArticle = {
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  categoryLabel: string;
  publishedAt: string; // ISO date string
  readingTime: number; // minutes
  image: string;
  featured?: boolean;
  content: string; // markdown-style body (HTML tags accepted)
};

export const blogCategories: { id: BlogCategory | "all"; label: string }[] = [
  { id: "all", label: "All Articles" },
  { id: "technical-education", label: "Technical Education" },
  { id: "programming", label: "Programming" },
  { id: "career-development", label: "Career Development" },
  { id: "skill-development", label: "Skill Development" },
  { id: "training-tips", label: "Training Tips" },
];

export const blogArticles: BlogArticle[] = [
  {
    slug: "why-full-stack-development-is-a-top-career-choice",
    title: "Why Full Stack Development Is One of Today's Top Career Choices",
    excerpt:
      "Full stack development brings together frontend and backend skills, making developers highly versatile in the modern job market. Here is why it matters and how to get started.",
    category: "technical-education",
    categoryLabel: "Technical Education",
    publishedAt: "2026-11-15",
    readingTime: 5,
    image: "/images/courses/full-stack.webp",
    featured: true,
    content: `
<p>The demand for full stack developers continues to grow as organisations look for professionals who can handle both the visual layer and the server-side logic of web applications.</p>

<h2>What Is Full Stack Development?</h2>
<p>A full stack developer works across the entire web application – from designing the user interface (frontend) to managing databases, servers, and APIs (backend). This end-to-end capability makes full stack developers extremely valuable in startups, agencies, and product companies.</p>

<h2>Key Skills to Learn</h2>
<ul>
  <li><strong>Frontend:</strong> HTML, CSS, JavaScript, and modern frameworks such as React or Vue.</li>
  <li><strong>Backend:</strong> Node.js, Java, Python, or .NET for server-side logic.</li>
  <li><strong>Databases:</strong> SQL (MySQL, PostgreSQL) and NoSQL (MongoDB).</li>
  <li><strong>Version Control:</strong> Git and collaborative workflows.</li>
  <li><strong>Deployment:</strong> Basic cloud hosting, CI/CD pipelines.</li>
</ul>

<h2>Getting Started</h2>
<p>Start by mastering one frontend technology and one backend technology before broadening your skill set. Building small real-world projects – such as a task manager or a blog – accelerates learning far more effectively than passive reading.</p>

<p>Structured training programs can help you progress faster by providing guided exercises, project mentorship, and feedback at each stage of your learning journey.</p>
    `,
  },
  {
    slug: "python-for-beginners-where-to-start",
    title: "Python for Beginners: Where to Start and What to Focus On",
    excerpt:
      "Python is consistently among the most popular programming languages. If you are new to programming, here is a clear roadmap to get you started the right way.",
    category: "programming",
    categoryLabel: "Programming",
    publishedAt: "2026-11-01",
    readingTime: 6,
    image: "/images/courses/python.webp",
    featured: true,
    content: `
<p>Python's readable syntax and wide applicability across web development, data science, automation, and AI make it an excellent first language for beginners.</p>

<h2>Start with the Fundamentals</h2>
<p>Before diving into frameworks or libraries, build a strong foundation in:</p>
<ul>
  <li>Variables, data types, and operators.</li>
  <li>Control flow: if statements, loops.</li>
  <li>Functions and modules.</li>
  <li>File handling and error management.</li>
</ul>

<h2>Move to Intermediate Topics</h2>
<p>Once the basics feel comfortable, explore:</p>
<ul>
  <li>Object-oriented programming (classes and objects).</li>
  <li>Working with libraries such as <code>os</code>, <code>sys</code>, and <code>datetime</code>.</li>
  <li>Reading and writing JSON and CSV files.</li>
  <li>Simple automation scripts.</li>
</ul>

<h2>Choose a Direction</h2>
<p>Python is flexible. Depending on your goals:</p>
<ul>
  <li><strong>Web Development:</strong> Learn Flask or Django.</li>
  <li><strong>Data Science:</strong> Explore NumPy, Pandas, and Matplotlib.</li>
  <li><strong>AI & ML:</strong> Progress to Scikit-learn, TensorFlow, or PyTorch.</li>
</ul>

<p>Consistent daily practice, even thirty minutes a day, produces noticeable progress within a few weeks. Focus on understanding the concepts rather than memorising syntax.</p>
    `,
  },
  {
    slug: "how-to-prepare-for-your-first-technical-interview",
    title: "How to Prepare for Your First Technical Interview",
    excerpt:
      "Technical interviews can feel overwhelming for first-time candidates. Here is a practical preparation strategy to help you approach interviews with confidence.",
    category: "career-development",
    categoryLabel: "Career Development",
    publishedAt: "2026-10-20",
    readingTime: 7,
    image: "/images/courses/interview.webp",
    featured: true,
    content: `
<p>Preparing for a technical interview requires more than just reviewing course notes. Employers look for problem-solving ability, communication skills, and genuine understanding of core concepts.</p>

<h2>Understand the Format</h2>
<p>Most technical interviews include:</p>
<ul>
  <li>Coding challenges (data structures, algorithms).</li>
  <li>Conceptual questions about the technology stack.</li>
  <li>Project or portfolio discussion.</li>
  <li>Behavioural questions assessing teamwork and communication.</li>
</ul>

<h2>Strengthen Core Concepts</h2>
<p>Regardless of the role, revisit these fundamentals:</p>
<ul>
  <li>Arrays, strings, and basic data structures.</li>
  <li>OOP concepts: inheritance, encapsulation, polymorphism.</li>
  <li>Basic database queries (SQL).</li>
  <li>Version control concepts.</li>
</ul>

<h2>Practice Problem Solving</h2>
<p>Solve problems on platforms designed for coding practice. Start with easy problems, focus on understanding the approach before optimising. Time yourself to build comfort working under time pressure.</p>

<h2>Prepare Your Projects</h2>
<p>Be ready to discuss projects you have built. Know the problem it solved, the technologies you chose, the challenges you faced, and how you overcame them. Authenticity matters more than complexity.</p>

<h2>Mock Interviews</h2>
<p>Practice explaining your thought process out loud. Interviewers care how you approach a problem, not just whether you get the right answer. Regular mock interview sessions can significantly build your confidence.</p>
    `,
  },
  {
    slug: "understanding-ai-and-machine-learning-basics",
    title: "Understanding AI and Machine Learning: A Practical Introduction",
    excerpt:
      "Artificial intelligence and machine learning are reshaping industries. This introduction explains the core ideas and helps you understand where to begin learning.",
    category: "technical-education",
    categoryLabel: "Technical Education",
    publishedAt: "2026-10-05",
    readingTime: 6,
    image: "/images/courses/ai-data-science.webp",
    content: `
<p>AI and machine learning have moved from research labs into everyday products. Understanding the fundamentals helps you decide where to focus your learning.</p>

<h2>What Is Artificial Intelligence?</h2>
<p>AI refers to systems that perform tasks that would normally require human intelligence – understanding language, recognising images, making decisions. Machine learning is a subset of AI where systems learn from data rather than being explicitly programmed.</p>

<h2>Key Concepts to Understand First</h2>
<ul>
  <li><strong>Training data:</strong> Models learn from examples.</li>
  <li><strong>Features:</strong> The input variables the model uses to make predictions.</li>
  <li><strong>Labels:</strong> The correct answers used during supervised learning.</li>
  <li><strong>Model evaluation:</strong> Measuring accuracy on data the model has not seen before.</li>
</ul>

<h2>Where to Start</h2>
<p>Begin with a solid foundation in Python, then move into libraries like Scikit-learn for classical ML tasks. For deep learning, explore TensorFlow or PyTorch once you are comfortable with the fundamentals.</p>

<p>Focus on understanding one algorithm deeply before rushing to the next. Practical projects – predicting outcomes with real datasets – accelerate your understanding significantly.</p>
    `,
  },
  {
    slug: "the-importance-of-hands-on-learning-in-technical-education",
    title: "The Importance of Hands-On Learning in Technical Education",
    excerpt:
      "Theory alone is not enough in technology fields. Here is why practical, project-based learning leads to better outcomes for students and professionals.",
    category: "training-tips",
    categoryLabel: "Training Tips",
    publishedAt: "2026-09-18",
    readingTime: 4,
    image: "/images/courses/final-year-projects.webp",
    content: `
<p>Reading about programming or software development gives you awareness. Building things yourself gives you skill. The gap between the two is where most learners get stuck.</p>

<h2>Why Projects Matter</h2>
<p>Projects force you to solve real problems, encounter real errors, and develop genuine troubleshooting skills. They also produce tangible evidence of your ability that theoretical knowledge cannot provide.</p>

<h2>Starting with Small, Real Projects</h2>
<p>Rather than waiting until you feel "ready," start building small things immediately. A calculator, a to-do app, a simple website – these feel modest but they test your understanding of concepts that are easy to gloss over in tutorials.</p>

<h2>Learning from Errors</h2>
<p>Errors during practical work are not setbacks – they are learning opportunities. Working through an error message, understanding why something failed, and finding a solution develops problem-solving instincts that passive reading cannot replicate.</p>

<h2>Guidance During Practical Learning</h2>
<p>Having a mentor or structured training environment during hands-on learning accelerates progress. Getting timely feedback prevents the development of incorrect habits and helps redirect effort toward the most effective learning path.</p>
    `,
  },
  {
    slug: "building-a-career-in-cybersecurity",
    title: "Building a Career in Cybersecurity: What You Need to Know",
    excerpt:
      "Cybersecurity is one of the fastest-growing fields in technology. Here is an overview of the skills, career paths, and learning strategy for aspiring cybersecurity professionals.",
    category: "career-development",
    categoryLabel: "Career Development",
    publishedAt: "2026-09-02",
    readingTime: 5,
    image: "/images/courses/cybersecurity.webp",
    content: `
<p>As organisations become more digital, the need for cybersecurity expertise has grown substantially. The field offers diverse career paths across industries.</p>

<h2>Core Areas of Cybersecurity</h2>
<ul>
  <li><strong>Network security:</strong> Protecting systems and data from network-based threats.</li>
  <li><strong>Application security:</strong> Securing software from vulnerabilities.</li>
  <li><strong>Incident response:</strong> Investigating and recovering from security incidents.</li>
  <li><strong>Security analysis:</strong> Monitoring systems for unusual activity.</li>
</ul>

<h2>Foundational Skills</h2>
<p>Start by understanding networking concepts (TCP/IP, DNS, firewalls), operating system fundamentals (Linux and Windows), and basic cryptography. Programming basics – especially Python – are increasingly important in cybersecurity roles.</p>

<h2>Learning Path</h2>
<p>Many practitioners begin with broad foundational certifications before specialising. Focus on understanding the concepts behind the certification rather than memorising answers. Lab environments and capture-the-flag exercises provide excellent practical experience.</p>

<h2>Staying Current</h2>
<p>Cybersecurity evolves rapidly. Following security research, news, and community resources becomes an ongoing part of a career in this field, not just the beginning.</p>
    `,
  },
];

export const getBlogArticle = (slug: string) =>
  blogArticles.find((a) => a.slug === slug);

export const getFeaturedArticles = () =>
  blogArticles.filter((a) => a.featured).slice(0, 3);
