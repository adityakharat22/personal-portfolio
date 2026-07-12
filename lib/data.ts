import { AboutParagraph, ExperienceItem, StackLayer, WorkItem } from "./types";

export const profile = {
  firstName: "Aditya",
  lastName: "Kharat",
  title: "software developer  · AI engineer",
  tagline:
    " I design systems built to scale, endure and evolve — not just to get by.",
  email: "adityakharat37@gmail.com",
  github: "https://github.com/adityakharat22",
  linkedin: "https://www.linkedin.com/in/aditya-kharat-45206a297/",
  resumeUrl: "/resume_aditya.pdf",
};

export const about: { paragraphs: AboutParagraph[] }={
  paragraphs: [
    {
      parts: [
        { text: "I'm an AI engineer based in " },
        { text: "Pune, India", bold: true },
        {
          text: ", with around two years of experience building  ",
        },
        { text: "AI and " },
        { text: "Machine learning", italic: true },
        {
          text: " and data-driven applications ",
        },
        
    
        { text: "  My focus is on creating practical software that combines intelligent models with scalable backend systems to solve real-world problems. " }
        ,
      ],
    },
    {
      parts: [
        { text: "I've built projects including  " },
        { text: " customer segmentation", underline: true },
        { text: ", insurance cost prediction",  },
        { text: ", movie recommendation systems",},
        { text: ", intelligent pathfinding algorithms", },
        { text: ", LLM-powered text summarization applications.",  },

      ],
    },
    {
      parts: [
        {
          text: "I graduated with a ",
        },
        {
          text: "Bachelor of Engineering in Artificial Intelligence & Data Science",
          bold: true,
        },
        {
          text: " from D. Y. Patil College of Engineering, Pune, after completing my diploma in Computer Technology from K. K. Wagh Polytechnic. My goal is to become a ",
        },
        {
          text: "Data Scientist",
        
        },
        {
          text: " who develops reliable AI systems that create measurable impact.",
        },
      ],
    },

    {
      parts: [
        {
          text: "I believe great AI is built on strong engineering fundamentals rather than hype. I enjoy turning ideas into products, continuously learning new technologies, and writing clean, maintainable code. Every project I build is an opportunity to improve my problem-solving skills and become a better engineer.",
        },
      ],
    },
  ],
};

export const experience: ExperienceItem[] = [
  {
    id: "exp-1",
    period: " Jan 2025 – Feb 2025",
    title: "Data Analysis Intern ",
    organization: "Manasvi Tech Solution Pvt. Ltd",
    organizationUrl: "https://www.manasvi.tech/",
    description:
      "Worked on data collection, preprocessing, analysis, and visualization using Python. Built analytical workflows with Pandas, NumPy, Matplotlib, SQL, Power BI, Tableau, and MySQL to extract insights, create interactive dashboards, and improve data-driven decision making.",
    tags:  [
      "Python",
      "SQL",
      "MySQL",
      "Power BI",
      "Tableau",
      "Matplotlib",
    ],
  },
  {
    id: "exp-2",
    period: "Jun 2022 – Aug 2022",
    title: "Web Developer Intern",
    organization: "SUMAGO INFOTECH Pvt. Ltd.",
    organizationUrl: "https://www.sumagoinfotech.com/",
    description:
      "Developed a responsive full-stack web application using HTML, CSS, JavaScript, PHP, Bootstrap, and SQL. Implemented dynamic user interfaces, integrated backend functionality, collaborated with the development team, and contributed to debugging, testing, and performance improvements.",
    tags: [
      "HTML",
      "CSS",
      "JavaScript",
      "PHP",
      "Bootstrap",
      "SQL",
    ],
  },
  
];

export const work: WorkItem[] = [
  {
    id: "work-1",
    year: "2025",
    code: "P/01",
    title: "Customer Segmentation · Netflix Dataset",
    description:
      "Built a customer segmentation project using clustering techniques on a Netflix dataset to group users by behavior, engagement, and content preferences. The analysis helps uncover audience patterns and support better business decisions.",
    metricLabel: "Method",
    metricValue: "Clustering · Segmentation",
    tags: ["Python", "Clustering", "K-Means", "Data Analysis"],
  },
  {
    id: "work-2",
    year: "2025",
    code: "P/02",
    title: "Insurance Cost Prediction",
    description:
      "Developed a linear regression model to predict medical insurance charges based on features such as age, BMI, smoking status, and other personal details. The workflow included preprocessing, encoding categorical variables, feature engineering, and model evaluation.",
    metricLabel: "Result",
    metricValue: "~79% R²",
    tags: ["Python", "Linear Regression", "Feature Engineering", "ML"],
  },
  {
    id: "work-3",
    year: "2025",
    code: "P/03",
    title: "LLM-Powered Text Summarization",
    description:
      "Created a Streamlit application that summarizes long text using LangChain and Hugging Face models. The system uses chunking to handle large input and generates clear, concise summaries through an LLM pipeline.",
    metricLabel: "Stack",
    metricValue: "Streamlit · LangChain · Hugging Face",
    tags: ["LangChain", "Hugging Face", "Streamlit", "LLM"],
  },
  {
  id: "work-4",
  year: "2025",
  code: "P/04",
  title: "Personalized Movie Recommendation System",
  description:
    "Built a movie recommendation engine that delivers personalized suggestions using content-based recommendation techniques. Developed an interactive Streamlit interface, processed movie metadata, and generated similar movie recommendations based on user selections.",
  metricLabel: "Features",
  metricValue: "Content-Based · Interactive Web App",
  tags: [
    "Python",
    "Scikit-learn",
    "Streamlit",
    "Content-Based Filtering",
  ],
},
  {
    id: "work-5",
    year: "2025",
    code: "P/05",
    title: "Maze Intelligent Pathfinder",
    description:
      "Implemented an intelligent pathfinding system for randomly generated mazes using DFS, BFS, and A* search. The algorithms were compared based on execution time and path efficiency to study their practical performance.",
    metricLabel: "Algorithms",
    metricValue: "DFS · BFS · A*",
    tags: ["DFS", "BFS", "A*", "Algorithm Design"],
  },
];

export const stack: StackLayer[] = [
  {
    id: "languages",
    index: "L1",
    name: "Programming",
    verb: "build",
    tags: ["Python", "SQL", "TypeScript", "R", "C++"],
  },

  {
    id: "ai-ml",
    index: "L2",
    name: "AI · Machine Learning",
    verb: "train",
    tags: [
      "Scikit-learn",
      "PyTorch",
      "Deep Learning",
      "Computer Vision",
      "NLP",
    ],
  },

    {
    id: "genai",
    index: "L3",
    name: "Generative AI",
    verb: "create",
    tags: [
      "LangChain",
      "Hugging Face",
      "Transformers",
      "LLMs",
      "RAG",
      "Streamlit",
    ],
  },

   {
    id: "backend",
    index: "L4",
    name: "Backend",
    verb: "develop",
    tags: [
      "FastAPI",
      "Flask",
      "REST APIs",
      "Microservices",
    ],
  },

 {
    id: "data",
    index: "L5",
    name: "Data",
    verb: "analyze",
    tags: [
      "MySQL",
      "Power BI",
      "Tableau",
      "Apache Spark",
      "Airflow",
    ],
  },

  {
    id: "cloud",
    index: "L6",
    name: "Cloud",
    verb: "deploy",
    tags: [
      "AWS",
      "EC2",
      "S3",
      "Docker",
      "Kubernetes",
    ],
  },

  {
    id: "tools",
    index: "∞",
    name: "Observability  ",
    verb: "crosses every layer",
    tags: [
      "Git",
      "Docker",
      "Linux",
    ],
    isCrossCutting: true,
  },
];

export const suggestedQuestions: string[] = [
  "Tell me about yourself",
  "Explain your projects",
  "What are your technical skills?",
  "Describe your current role",
  "Why should we hire you?",
];

export const assistantCannedReplies: Record<string, string> = {
  "tell me about yourself":
    "I'm a fullstack software and data engineer based in Bengaluru, with a foundation in infrastructure and MLOps that's uncommon at my level. I design systems meant to scale and endure, using AI as an amplifier while keeping judgment on my side.",
  "explain your projects":
    "I've built projects across streaming data engineering, causal inference, MLOps, and GenAI/RAG. Check the Work section above for details on each one, including tech stack and impact.",
  "what are your technical skills":
    "My core stack spans Python and TypeScript, data infrastructure like PostgreSQL and Kafka, and production tooling like Docker, Kubernetes and Kedro. See the Stack section for the full layered breakdown.",
  "describe your current role":
    "As a Senior Data & AI Engineer at Meridian Analytics, I design retrieval-augmented GenAI applications and the feature pipelines behind them, owning solutions end to end.",
  "why should we hire you":
    "I combine hands-on ML and data engineering with production discipline — I don't just ship models, I ship and monitor the systems around them. That combination maps directly to end-to-end ownership.",
};
