export const portfolioData = {
  siteLabel: "Data Lab",
  identity: {
    name: "Kalpesh Vilas Chaudhari",
    firstName: "Kalpesh",
    lastName: "Chaudhari",
    title: "Aspiring Data Science Professional",
    summary:
      "I am looking for an entry-level opportunity in Python, data science, software or web development, and I like building practical solutions to real-world problems.",
    email: "kalpeshchaudhari839049@gmail.com",
    github: "https://github.com/kalpeshchaudhari839049-netizen",
  },
  navigation: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    eyebrow: "A curious mind, building practical things",
    primaryAction: "View projects",
    secondaryAction: "Contact me",
    meta: "B.TECH / DATA SCIENCE",
    opportunityLabel: "OPEN TO ENTRY-LEVEL OPPORTUNITIES",
    chartLabel: "A visual playground for ideas",
    chartTitle: "Signal / structure / insight",
    chartCaption: "DATA LAB · SCATTER STUDY",
    chartPreviewLabel: "DATA LAB / VISUAL PREVIEW",
    chartFigure: "FIG. 01",
    chartDescription: "IDEAS, IN MANY DIMENSIONS",
    axisLabels: ["FEATURE 01", "FEATURE 02", "FEATURE 03"],
  },
  about: {
    eyebrow: "01 / About",
    title: "Learn by building.",
    description:
      "A computer science student exploring data, software and the web. I enjoy turning a question into a useful, well-made solution.",
    notebookLabel: "PROFILE.ipynb",
    notebookInput: {
      variable: "profile",
      value: '"data science + practical software"',
    },
    notebookOutput: "Curiosity in. Useful things out.",
    notebookRuntime: "Python",
    notebookCell: "CELL / 01",
  },
  skills: {
    eyebrow: "02 / Skills",
    title: "Tools for the work.",
    description:
      "A growing toolkit across programming, web development, data, databases and the tools I use to build.",
    groups: [
      { name: "Programming", items: ["Python", "Java", "JavaScript", "SQL"] },
      { name: "Web", items: ["HTML", "CSS", "React.js", "Bootstrap"] },
      { name: "Data", items: ["Matplotlib", "Power BI"] },
      { name: "Database", items: ["MySQL", "NoSQL", "Supabase"] },
      { name: "Tools", items: ["Git", "GitHub", "VS Code", "Vercel"] },
    ],
  },
  projects: {
    eyebrow: "03 / Projects",
    title: "Made to be useful.",
    description:
      "A couple of practical builds, from managing form responses to exploring personalized fitness.",
    scrollHint: "SCROLL TO EXPLORE",
    githubLabel: "GitHub",
    demoLabel: "Live demo",
    items: [
      {
        name: "FormStacker",
        subtitle: "Multi-Tenant Form Management Platform",
        description:
          "A Google Forms-inspired platform to create, publish and manage forms.",
        features: [
          "Private dashboard for each shop owner",
          "Public form links and QR codes",
          "Customer response management",
          "Excel and PDF export",
        ],
        technologies: [
          "Next.js",
          "React",
          "TypeScript",
          "Tailwind CSS",
          "Python",
          "FastAPI",
          "PostgreSQL",
        ],
        links: { github: null, demo: null },
      },
      {
        name: "IronPulse",
        subtitle: "Fitness and Physical Training Application",
        description:
          "A fitness application focused on personalized recommendations, useful fitness information and progress tracking.",
        features: [
          "Personalized workout recommendations",
          "Fitness information and progress tracking",
          "Interactive dashboard with database integration",
        ],
        technologies: ["Python", "Streamlit", "SQLite"],
        links: {
          github: "https://github.com/Shreyas-4508/Sem_Proj_IronPulse",
          demo: null,
        },
      },
    ],
  },
  education: {
    eyebrow: "04 / Education",
    title: "Learning in progress.",
    description: "The academic foundations behind my work.",
    entries: [
      {
        qualification: "B.Tech Computer Science (Data Science), 2nd year",
        institution: "R. C. Patel Institute of Technology, Shirpur",
        period: "",
      },
      {
        qualification: "12th",
        institution: "Aadrsh Junior College, Kapadne",
        period: "2024–2025",
      },
      {
        qualification: "10th",
        institution: "Nutan Madhyamik Vidyalaya, Kapadne",
        period: "2022–2023",
      },
    ],
  },
  certifications: {
    eyebrow: "05 / Certifications",
    title: "Learning beyond class.",
    items: ["Machine Learning Using Python", "Hackathon Participant"],
  },
  contact: {
    eyebrow: "06 / Contact",
    title: "Let’s make something useful.",
    description:
      "Looking for an entry-level opportunity in Python, data science, software or web development? Get in touch.",
    emailLabel: "Send an email",
    githubLabel: "GitHub profile",
  },
  footer: "Designed around curiosity and practical work.",
} as const;
