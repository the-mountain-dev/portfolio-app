import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import type { IconType } from "react-icons";
import newsSearchRagImage from "../assets/news_search_rag_project_thumb.png";
import mlProjectImage from "../assets/ml_project_thumb.png";
import cryptoTraderImage from "../assets/crypto_trader_project_thumb.png";
import vrGestureImage from "../assets/vr_project_thumb.png";

export const profile = {
  name: "Krzysztof Góra",
  title: "Software Engineer & Data Scientist",
  tagline:
    "I'm a software engineer specialized in Java, with additional background in AI/ML and Data Science technologies. Graduated **AGH University of Science and Technology** with Master's degree. Currently working at Motorola Solutions.",
  about: [
    "I'm a software engineer specializing in **Java**, with a strong background in backend systems, build automation, and data-driven development. I hold a Master's degree in Computer Science (Data Science) from AGH University of Science and Technology in Kraków, and I currently work at **Motorola Solutions** on software for configuring and testing network devices.",
    "Before that, I spent two years at **Dell Technologies** on a distributed object storage platform, building security features, migrating a product from BSD to Linux, and automating builds and releases. Outside of work, I build projects that mix engineering with machine learning, from a RAG-based news search system to a stock-ranking pipeline with XGBoost and neural networks.",
    "In my spare time, I enjoy a variety of sports, including Muay Thai, kickboxing, cycling, and swimming. I also enjoy reading, especially sci-fi.",
  ],
};

export const recentSkills: string[] = [
  "Java (Spring)",
  "AngularJS",
  "Python",
  "PyTorch",
  "NumPy/Pandas",
  "XGBoost",
];

// export interface SkillCategory {
//   category: string;
//   items: string[];
// }

// export const skills: SkillCategory[] = [
//   {
//     category: "Programming Languages",
//     items: ["Python", "Java", "C", "C++", "Bash"],
//   },
//   { category: "Backend & Systems", items: ["Spring", "Linux", "Apache Flink"] },
//   {
//     category: "DevOps & Build",
//     items: ["Jenkins", "CMake", "Docker"],
//   },
//   {
//     category: "Data & ML",
//     items: [
//       "Pandas",
//       "NumPy",
//       "Scikit-learn",
//       "PyTorch",
//       "XGBoost",
//       "Apache Spark",
//     ],
//   },
// ];

export interface Job {
  company: string;
  roles: string[];
  period: string;
  summary: string;
  points: string[];
  tech: string[];
}

export const experience: Job[] = [
  {
    company: "Motorola Solutions",
    roles: ["Software Engineer"],
    period: "11.2026 - Present",
    summary:
      "Building a Java application that generates configurations for routers, firewalls, switches, and more, along with the internal tools used to validate those configurations on real on-premises devices.",
    points: [
      "Developed a Java Swing desktop application that generates configuration for network devices",
      "Built internal tools in Java, Spring, and Angular for testing generated network configurations on on-premises devices.",
    ],
    tech: ["Java", "Swing", "Spring", "Angular"],
  },
  {
    company: "Dell Technologies",
    roles: ["Software Engineer", "Software Engineer Intern"],
    period: "04.2024 - 10.2026",
    summary:
      "Built security features for a distributed object storage platform in Java and Spring, backed by Jenkins automation. Participated in a separate effort to move a product from BSD to Linux, with a new CMake build system and CI/CD pipelines for virtual and hardware images.",
    points: [
      "Developed security features for a heavily distributed object storage solution using Java and Spring, with comprehensive unit testing using JUnit and Mockito",
      "Improved development and deployment automation by developing Jenkins pipelines and Python/Bash scripting solutions.",
      "Migrated product code from a BSD-based operating system to Linux by adapting and updating C, C++, and Python libraries.",
      "Modernized the build system by migrating to CMake and updating build configurations.",
      "Implemented CI/CD pipelines to automate the build and packaging of product images for virtual and hardware deployments, reducing manual release steps and improving build reproducibility.",
    ],
    tech: ["Java", "Spring", "Jenkins", "Python", "C++", "C", "CMake", "Linux"],
  },
];

export interface ProjectData {
  title: string;
  description: string;
  tech: string[];
  link: string;
  imgLink: string;
}

export const projects: ProjectData[] = [
  {
    title: "News search RAG",
    description:
      "An intelligent RAG system that answers questions about company news based on collected articles. Uses hybrid search, query analysis, and web fallback mechanisms.",
    tech: ["LangGraph", "Elasticsearch", "React", "Docker"],
    link: "https://github.com/KrzysztofGG/news_search_rag",
    imgLink: newsSearchRagImage,
  },
  {
    title: "Fundamental Analysis Pipeline",
    description:
      "A comprehensive machine learning system consisting of a data pipeline used to collect fundamental features of companies from the Alpha Vantage API, training MLP and XGBoost models for cross-sectional stock ranking, and evaluating those models on a backtest simulating real-world deployment.",
    tech: ["XGBoost", "Pandas", "Matplotlib", "PyTorch"],
    link: "https://github.com/KrzysztofGG/fundamental_analysis_ml",
    imgLink: mlProjectImage,
  },
  {
    title: "Crypto trader",
    description:
      "A simple crypto trading system based on streaming data from the Binance market. Trading strategies use moving averages for decision-making.",
    tech: ["Java", "Apache Flink", "InfluxDB", "Docker"],
    link: "https://github.com/KrzysztofGG/CryptoTrader",
    imgLink: cryptoTraderImage,
  },
  {
    title: "VR Gesture Detection",
    description:
      "System utilizing Google MediaPipe to extract hand landmarks and recognize gestures for interacting with and moving objects in Virtual Reality",
    tech: ["JavaScript", "A-Frame", "MediaPipe"],
    link: "https://github.com/KrzysztofGG/VRGestureDetection",
    imgLink: vrGestureImage,
  },
];

export interface Social {
  name: string;
  url: string;
  icon: IconType;
  handle?: string;
}

export const socials: Social[] = [
  {
    name: "GitHub",
    url: "https://github.com/the-mountain-dev",
    icon: FaGithub,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/krzysztof-g%C3%B3ra/",
    icon: FaLinkedin,
    handle: "Krzysztof Góra",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/krzysztof_goora",
    icon: FaInstagram,
    handle: "@krzysztof_goora",
  },
  {
    name: "LeetCode",
    url: "https://leetcode.com/u/the-mountain-dev/",
    icon: SiLeetcode,
  },
];

export const navLinks = [
  { label: "About", id: "about", number: "01." },
  { label: "Experience", id: "experience", number: "02." },
  { label: "Projects", id: "projects", number: "03." },
  { label: "Contact", id: "contact", number: "04." },
];

export const resumeUrl: string = `${import.meta.env.BASE_URL}resume.pdf`;
