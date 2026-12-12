export interface SkillItem {
  name: string;
  logo: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  skills: SkillItem[];
}

export interface ExperienceItem {
  id: number;
  img: string;
  role: string;
  company: string;
  date: string;
  desc: string;
  highlights: string[];
  skills: string[];
}

export interface EducationItem {
  id: number;
  img: string;
  school: string;
  date: string;
  grade: string;
  desc: string;
  degree: string;
}

export interface ProjectItem {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  tags: string[];
  github: string;
  webapp: string;
  liveLabel: string;
  metrics: { label: string; value: string }[];
}

export const PROFILE = {
  name: "Kushagra Singh",
  firstName: "Kushagra",
  lastName: "Singh",
  handle: "kushagrawho",
  roles: [
    "AI Engineer",
    "Data Analyst",
    "Data Scientist",
    "MLOps Engineer",
  ],
  bio: "I am an AI and machine learning engineer focused on building practical models, LLM workflows, and data-driven applications. Skilled in Python, Machine Learning, SQL, and cloud tools, I enjoy turning complex problems into reliable, production-ready systems that deliver real impact.",
  profileImage: "/assets/profile2.png",
  avatar3D: "/assets/avatar-3d-neural.jpg",
  resumeUrl:
    "https://drive.google.com/file/d/101Ez3Yu6NXDfllV6dCUp9OJG6U5TqfHf/view?usp=sharing",
  email: "singhkushagra.work@gmail.com",
  location: "India • Open to Global AI/ML Roles",
  socials: {
    github: "https://github.com/kushagrawho",
    linkedin: "https://linkedin.com/in/kushagra-singh-1b857a30a",
    twitter: "https://x.com/kushagrawho",
    email: "mailto:singhkushagra.work@gmail.com",
  },
  emailjs: {
    serviceId: "service_y0etbuw",
    templateId: "template_2bz3njm",
    publicKey: "Nh3WZfOSSMTEUtHlH",
  },
};

export const SKILLS_INFO: SkillCategory[] = [
  {
    id: "ai-ml",
    title: "AI & ML Stack",
    subtitle: "LLMs, agentic orchestration, deep learning & vision pipelines",
    accent: "from-violet-500/20 via-purple-500/10 to-cyan-500/10",
    skills: [
      { name: "LLM", logo: "/assets/tech_logo/html.png" },
      { name: "Machine Learning", logo: "/assets/tech_logo/css.png" },
      { name: "Deep Learning", logo: "/assets/tech_logo/sass.png" },
      { name: "Agentic AI", logo: "/assets/tech_logo/javascript.png" },
      { name: "RAG", logo: "/assets/tech_logo/reactjs.png" },
      { name: "LangChain", logo: "/assets/tech_logo/angular.png" },
      { name: "LangGraph", logo: "/assets/tech_logo/redux.png" },
      { name: "MCP", logo: "/assets/tech_logo/nextjs.png" },
      { name: "Prompt Engineering", logo: "/assets/tech_logo/tailwindcss.png" },
      { name: "Scikit Learn", logo: "/assets/tech_logo/gsap.png" },
      { name: "Pytorch", logo: "/assets/tech_logo/materialui.png" },
      { name: "Computer Vision", logo: "/assets/tech_logo/bootstrap.png" },
    ],
  },
  {
    id: "cloud-mlops",
    title: "Cloud & Deployment",
    subtitle: "Production APIs, container orchestration, IaC & model observability",
    accent: "from-cyan-500/20 via-sky-500/10 to-indigo-500/10",
    skills: [
      { name: "FastAPI", logo: "/assets/tech_logo/springboot.png" },
      { name: "RestAPI", logo: "/assets/tech_logo/nodejs.png" },
      { name: "Docker", logo: "/assets/tech_logo/express.png" },
      { name: "Kubernetes", logo: "/assets/tech_logo/kubernetes.png" },
      { name: "AWS", logo: "/assets/tech_logo/mongodb.png" },
      { name: "Linux", logo: "/assets/tech_logo/firebase.png" },
      { name: "CI/CD", logo: "/assets/tech_logo/postgre.png" },
      { name: "Terraform", logo: "/assets/tech_logo/terraform.png" },
      { name: "Git", logo: "/assets/tech_logo/git.png" },
      { name: "LangSmith", logo: "/assets/tech_logo/langsmith.png" },
      { name: "MLFlow", logo: "/assets/tech_logo/mlflow.png" },
      { name: "Vercel", logo: "/assets/tech_logo/vercel.png" },
    ],
  },
  {
    id: "languages",
    title: "Languages",
    subtitle: "Systems performance, statistical computing & query engineering",
    accent: "from-fuchsia-500/20 via-purple-500/10 to-rose-500/10",
    skills: [
      { name: "C", logo: "/assets/tech_logo/c.png" },
      { name: "C++", logo: "/assets/tech_logo/cpp.png" },
      { name: "R", logo: "/assets/tech_logo/java.png" },
      { name: "Python", logo: "/assets/tech_logo/python.png" },
      { name: "SQL", logo: "/assets/tech_logo/csharp.png" },
    ],
  },
  {
    id: "data-vector",
    title: "Data & Vector Stores",
    subtitle: "Structured analytics, BI dashboards & semantic embedding retrieval",
    accent: "from-emerald-500/20 via-cyan-500/10 to-violet-500/10",
    skills: [
      { name: "MySQL", logo: "/assets/tech_logo/mysql.png" },
      { name: "Numpy", logo: "/assets/tech_logo/vscode.png" },
      { name: "Pandas", logo: "/assets/tech_logo/postman.png" },
      { name: "Excel", logo: "/assets/tech_logo/mc.png" },
      { name: "PowerBI", logo: "/assets/tech_logo/netlify.png" },
      { name: "VectorDB", logo: "/assets/tech_logo/vectordb.png" },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 0,
    img: "/assets/company_logo/webverse_logo.png",
    role: "Data Analyst Intern",
    company: "Bluestock Fintech",
    date: "Nov 2026 - Present",
    desc: "Developed an end-to-end Nifty 100 Financial Analytics Platform, processing financial data for 92 companies using Python, Pandas, NumPy, and SQLite. Built ETL pipelines with 16 data quality checks, analysed financial ratios, valuation metrics, cash flows, and peer performance. Created interactive Streamlit dashboards, automated financial reports, company screeners, and REST APIs using FastAPI. Applied KMeans clustering to classify companies into 5 financial groups.",
    highlights: [
      "92 Nifty 100 companies processed end-to-end",
      "16 automated ETL data quality validation checks",
      "KMeans clustering into 5 distinct financial cohorts",
      "Production FastAPI REST endpoints & Streamlit analytics",
    ],
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "SQL",
      "SQLite",
      "Excel",
      "Streamlit",
      "Scikit-learn",
      "Machine Learning",
      "FastAPI",
      "Data Analysis",
      "Data Visualization",
      "Financial Analytics",
      "ETL",
    ],
  },
  {
    id: 1,
    img: "/assets/company_logo/agc_logo.png",
    role: "Data Analyst Intern",
    company: "UpToSkills",
    date: "Dec 2025 - Feb 2026",
    desc: "Analysed education platform data, including student enrollments, course engagement, and learning performance to identify trends and generate actionable insights. Used Python, Pandas, NumPy, and SQL for data cleaning, transformation, and exploratory data analysis. Developed interactive dashboards to monitor student participation, course completion, and platform performance, supporting data-driven decisions to improve the learning experience.",
    highlights: [
      "Student enrollment & course engagement funnel analytics",
      "Python + SQL data cleaning & transformation pipelines",
      "Executive Power BI dashboards for course completion KPIs",
    ],
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "SQL",
      "Excel",
      "Power BI",
      "Data Cleaning",
      "Exploratory Data Analysis",
      "Data Visualization",
      "Statistical Analysis",
      "Business Intelligence",
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 0,
    title: "Traffic Volume Prediction",
    category: "Predictive ML & Inference",
    description:
      "An end-to-end Machine Learning web application that predicts traffic volume using historical traffic data, weather conditions, and time-based features. Built with Python, Flask, and XGBoost, the project includes data preprocessing, exploratory data analysis, feature engineering, model training, and evaluation. Deployed on Render with an interactive interface for generating real-time traffic volume predictions.",
    image: "/assets/work_logo/cm.png",
    tags: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "Flask",
      "Machine Learning",
    ],
    github: "https://github.com/kushagrawho/traffic-volume-prediction",
    webapp: "https://traffic-volume-prediction-f0qz.onrender.com/",
    liveLabel: "Live Deployment",
    metrics: [
      { label: "Model", value: "XGBoost" },
      { label: "Serving", value: "Real-Time Flask" },
      { label: "Cloud", value: "Render" },
    ],
  },
  {
    id: 1,
    title: "Heritage AI",
    category: "Deep Learning & Computer Vision",
    description:
      "An AI-powered image restoration web application that uses deep learning to repair damaged photographs through image inpainting. Built with PyTorch and a custom U-Net architecture enhanced with Partial Convolutions and Attention Mechanisms, the project generates crack masks, reconstructs damaged regions, and preserves original undamaged pixels. Developed using Flask and deployed on Render.",
    image: "/assets/work_logo/cs_prep.png",
    tags: [
      "Python",
      "Deep Learning",
      "PyTorch",
      "Computer Vision",
      "U-Net",
      "OpenCV",
      "Flask",
    ],
    github: "https://github.com/kushagrawho/Heritage-AI",
    webapp: "https://image-restoration-using-deeplearning.onrender.com/",
    liveLabel: "Live Restoration App",
    metrics: [
      { label: "Architecture", value: "Attention U-Net" },
      { label: "Framework", value: "PyTorch" },
      { label: "Task", value: "Inpainting" },
    ],
  },
  {
    id: 2,
    title: "Agricultural Runoff Monitoring",
    category: "Geospatial AI & FastAPI",
    description:
      "An AI-powered environmental monitoring application that analyzes satellite imagery to identify land-cover types and estimate agricultural runoff vulnerability. Uses NDVI and NDWI spectral indices, a pre-trained Random Forest model, water-region detection, and distance calculations to generate visual runoff-risk maps. Built with Python and FastAPI, featuring an interactive web interface for satellite data upload and analysis.",
    image: "/assets/work_logo/github_det.png",
    tags: [
      "Python",
      "Machine Learning",
      "Scikit-learn",
      "NumPy",
      "Computer Vision",
      "Docker",
      "Satellite Image Analysis",
      "FastAPI",
    ],
    github: "https://github.com/kushagrawho/Agricultural-Runoff-Monitoring",
    webapp:
      "https://www.kaggle.com/datasets/singhkushagra1b/agricultural-runoff-model",
    liveLabel: "Kaggle Dataset & Model",
    metrics: [
      { label: "Indices", value: "NDVI / NDWI" },
      { label: "Backend", value: "FastAPI + Docker" },
      { label: "Domain", value: "Satellite CV" },
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 0,
    img: "/assets/education_logo/gla_logo.png",
    school: "VIT Chennai",
    date: "Sept 2022 - August 2026",
    grade: "8.73 CGPA",
    desc: "I have completed my Bachelor's in Technology in Computer Science and Engineering from Vellore Institute of Technology, Chennai. During my time at VIT, I gained a strong foundation in programming, artificial intelligence, machine learning, and data engineering principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Computer Vision, and Cloud Computing. I actively built end-to-end AI projects and participated in technical workshops, which enhanced my problem-solving abilities. My experience at VIT Chennai has been instrumental in shaping my technical skills and professional growth.",
    degree: "Bachelor of Technology (Computer Science and Engineering)",
  },
  {
    id: 1,
    img: "/assets/education_logo/vps_logo.png",
    school: "National Victor Public School, Delhi",
    date: "Apr 2021 - March 2022",
    grade: "93.4%",
    desc: "Completed Class 12th from National Victor Public School, Delhi (2022 ) with 93.4%. Built a strong quantitative and analytical foundation that sparked my interest in problem solving and paved the way for my studies in Computer Science.",
    degree: "CBSE(XII) - PCM",
  },
  {
    id: 2,
    img: "/assets/education_logo/vps_logo.png",
    school: "National Victor Public School, Delhi",
    date: "Apr 2019 - March 2020",
    grade: "93%",
    desc: "I completed my class 10 education from National VictorSchool, Delhi, under the CBSE board, where I studied Maths,Science, and Social Studies.",
    degree: "CBSE(X) - AISSE",
  },
];

export const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "work", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];
