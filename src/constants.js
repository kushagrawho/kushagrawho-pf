// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import vectordbLogo from './assets/tech_logo/vectordb.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import kubernetesLogo from './assets/tech_logo/kubernetes.png';
import terraformLogo from './assets/tech_logo/terraform.png';
import mlflowLogo from './assets/tech_logo/mlflow.png';
import langsmithLogo from './assets/tech_logo/langsmith.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import webverseLogo from './assets/company_logo/webverse_logo.png';
import agcLogo from './assets/company_logo/agc_logo.png';
import newtonschoolLogo from './assets/company_logo/newtonschool_logo.png';

// Education Section Logo's
import glaLogo from './assets/education_logo/gla_logo.png';
import bsaLogo from './assets/education_logo/bsa_logo.png';
import vpsLogo from './assets/education_logo/vps_logo.png';

// Project Section Logo's
import githubdetLogo from './assets/work_logo/github_det.png';
import csprepLogo from './assets/work_logo/cs_prep.png';
import movierecLogo from './assets/work_logo/movie_rec.png';
import taskremLogo from './assets/work_logo/task_rem.png';
import npmLogo from './assets/work_logo/npm.png';
import webverLogo from './assets/work_logo/web_dig.png';
import cmLogo from './assets/work_logo/cm.png';
import imagesearchLogo from './assets/work_logo/image_search.png';
import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'AI & ML Stack',
    skills: [
      { name: 'LLM', logo: htmlLogo },
      { name: 'Machine Learning', logo: cssLogo },
      { name: 'Deep Learning', logo: sassLogo },
      { name: 'Agentic AI', logo: javascriptLogo },
      { name: 'RAG', logo: reactjsLogo },
      { name: 'LangChain', logo: angularLogo },
      { name: 'LangGraph', logo: reduxLogo },
      { name: 'MCP', logo: nextjsLogo },
      { name: 'Prompt Engineering', logo: tailwindcssLogo },
      { name: 'Scikit Learn', logo: gsapLogo },
      { name: 'Pytorch', logo: materialuiLogo },
      { name: 'Computer Vision', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Cloud & Deployment',
    skills: [
      { name: 'FastAPI', logo: springbootLogo },
      { name: 'RestAPI', logo: nodejsLogo },
      { name: 'Docker', logo: expressjsLogo },
      { name: 'Kubernetes', logo: kubernetesLogo },
      { name: 'AWS', logo: mongodbLogo },
      { name: 'Linux', logo: firebaseLogo },
      { name: 'CI/CD', logo: postgreLogo },
      { name: 'Terraform', logo: terraformLogo },
      { name: 'Git', logo: gitLogo },
      { name: 'LangSmith ', logo: langsmithLogo },
      { name: 'MLFlow', logo: mlflowLogo },
      { name: 'Vercel', logo: vercelLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'R', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'SQL', logo: csharpLogo },
     // { name: 'JavaScript', logo: javascriptLogo },
     // { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Data & Vector Stores',
    skills: [
      { name: 'MySQL', logo: mysqlLogo },
     // { name: 'GitHub', logo: githubLogo },
      { name: 'Numpy', logo: vscodeLogo },
      { name: 'Pandas', logo: postmanLogo },
      { name: 'Excel', logo: mcLogo },
      { name: 'PowerBI', logo: netlifyLogo },
      { name: 'VectorDB', logo: vectordbLogo },
      
     // { name: 'PostgreSQL', logo: figmaLogo },
    ],
  },
];

  export const experiences = [
    {
  id: 0,
  img: webverseLogo,
  role: "Data Analyst Intern",
  company: "Bluestock Fintech",
  date: "Nov 2026 - Present",
  desc: "Developed an end-to-end Nifty 100 Financial Analytics Platform, processing financial data for 92 companies using Python, Pandas, NumPy, and SQLite. Built ETL pipelines with 16 data quality checks, analysed financial ratios, valuation metrics, cash flows, and peer performance. Created interactive Streamlit dashboards, automated financial reports, company screeners, and REST APIs using FastAPI. Applied KMeans clustering to classify companies into 5 financial groups.",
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
    "ETL"
  ],
},
    {
  id: 1,
  img: agcLogo,
  role: "Data Analyst Intern",
  company: "UpToSkills",
  date: "Dec 2025 - Feb 2026",
  desc: "Analysed education platform data, including student enrollments, course engagement, and learning performance to identify trends and generate actionable insights. Used Python, Pandas, NumPy, and SQL for data cleaning, transformation, and exploratory data analysis. Developed interactive dashboards to monitor student participation, course completion, and platform performance, supporting data-driven decisions to improve the learning experience.",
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
    "Business Intelligence"
  ],
},
    // {
    //   id: 2,
    //   img: newtonschoolLogo,
    //   role: "Frontend Intern",
    //   company: "Newton School",
    //   date: "September 2021 - August 2022",
    //   desc: "Worked as a Frontend Developer Intern, designing and implementing scalable UI components and responsive websites using HTML, CSS, JavaScript, Bootstrap, and Material UI. Collaborated with the design team to translate wireframes and prototypes from Figma into interactive, user-friendly web pages.",
    //   skills: [
    //     "HTML",
    //     "CSS",
    //     "Javascript",
    //     "Bootstrap",
    //     "Figma",
    //     "Material UI",
    //   ],
    // },
  ];
  
  export const education = [
    {
      id: 0,
      img: glaLogo,
      school: "VIT Chennai",
      date: "Sept 2022 - August 2026",
      grade: "8.73 CGPA",
      desc: "I have completed my Bachelor's in Technology in Computer Science and Engineering from Vellore Institute of Technology, Chennai. During my time at VIT, I gained a strong foundation in programming, artificial intelligence, machine learning, and data engineering principles. I have studied courses such as Data Structures, Algorithms, Object-Oriented Programming, Database Management Systems, Computer Vision, and Cloud Computing. I actively built end-to-end AI projects and participated in technical workshops, which enhanced my problem-solving abilities. My experience at VIT Chennai has been instrumental in shaping my technical skills and professional growth.",
      degree: "Bachelor of Technology (Computer Science and Engineering)",
    },
    {
      id: 1,
      img: vpsLogo,
      school: "National Victor Public School, Delhi",
      date: "Apr 2021 - March 2022",
      grade: "93.4%",
      desc: "Completed Class 12th from National Victor Public School, Delhi (2022 ) with 93.4%. Built a strong quantitative and analytical foundation that sparked my interest in problem solving and paved the way for my studies in Computer Science.",
      degree: "CBSE(XII) - PCM",
    },
    {
      id: 2,
      img: vpsLogo,
      school: "National Victor Public School, Delhi",
      date: "Apr 2019 - March 2020",
      grade: "93%",
      desc: "I completed my class 10 education from National VictorSchool, Delhi, under the CBSE board, where I studied Maths,Science, and Social Studies.",
      degree: "CBSE(X) - AISSE",
    },
    // {
    //   id: 3,
    //   img: vpsLogo,
    //   school: "Vatsalya Public School Govardhan, Mathura",
    //   date: "Apr 2015 - March 2016",
    //   grade: "87.5%",
    //   desc: "I completed my class 10 education from Vatsalya Public School, Govardhan, under the CBSE board, where I studied Science with Computer.",
    //   degree: "CBSE(X), Science with Computer Application",
    // },
  ];
  

export const projects = [
  {
    id: 0,
    title: "Traffic Volume Prediction",
    description:
      "An end-to-end Machine Learning web application that predicts traffic volume using historical traffic data, weather conditions, and time-based features. Built with Python, Flask, and XGBoost, the project includes data preprocessing, exploratory data analysis, feature engineering, model training, and evaluation. Deployed on Render with an interactive interface for generating real-time traffic volume predictions.",
    image: cmLogo,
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
  },
  {
    id: 1,
    title: "Heritage AI",
    description:
      "An AI-powered image restoration web application that uses deep learning to repair damaged photographs through image inpainting. Built with PyTorch and a custom U-Net architecture enhanced with Partial Convolutions and Attention Mechanisms, the project generates crack masks, reconstructs damaged regions, and preserves original undamaged pixels. Developed using Flask and deployed on Render.",
    image: csprepLogo,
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
  },
  {
    id: 2,
    title: "Agricultural Runoff Monitoring",
    description:
      "An AI-powered environmental monitoring application that analyzes satellite imagery to identify land-cover types and estimate agricultural runoff vulnerability. Uses NDVI and NDWI spectral indices, a pre-trained Random Forest model, water-region detection, and distance calculations to generate visual runoff-risk maps. Built with Python and FastAPI, featuring an interactive web interface for satellite data upload and analysis.",
    image: githubdetLogo,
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
    webapp: "https://www.kaggle.com/datasets/singhkushagra1b/agricultural-runoff-model",
  },
];
