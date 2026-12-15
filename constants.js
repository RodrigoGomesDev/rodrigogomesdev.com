export const METADATA = {
  author: "Rodrigo Gomes",
  title: "Portfolio | Rodrigo Gomes",
  description:
    "Rodrigo Gomes — Full Stack Developer from São Paulo, Brazil. React, Next.js, TypeScript and Node.js.",
  siteUrl: "https://rodrigogomesdev-com.vercel.app",
  keywords: [
    "Rodrigo Gomes",
    "Full Stack Developer",
    "Software Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ].join(", "),
  language: "Portuguese",
  themeColor: "#000000",
};

export const MENULINKS = [
  {
    name: "Home",
    ref: "home",
  },
  {
    name: "Skills",
    ref: "skills",
  },
  {
    name: "Projects",
    ref: "projects",
  },
  {
    name: "Work",
    ref: "work",
  },
  {
    name: "Contact",
    ref: "contact",
  },
];

export const SOCIAL_LINKS = [
  {
    name: "mail",
    url: "mailto: rodrigogomessims@gmail.com",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/rodrigogomesdev/",
  },
  {
    name: "github",
    url: "https://github.com/RodrigoGomesDev",
  },
  {
    name: "youtube",
    url: "https://www.youtube.com/@rodrigogomesdev"
  }
  // {
  //   name: "instagram",
  //   url: "https://www.instagram.com/.../",
  // },
  // {
  //   name: "twitter",
  //   url: "https://x.com/...",
  // },
];

export const SKILLS = {
  languagesAndTools: [
    "html",
    "css",
    "javascript",
    "typescript",
    "sass",
    "nodejs",
    "webpack",
    "vite",
    "firebase",
    "figma",
    "tanstack-query",
  ],
  librariesAndFrameworks: [
    "react",
    "redux",
    "nextjs",
    "tailwindcss",
    "styledcomponents",
    "antdesign",
    "chakra-ui",
  ],
  databases: ["mysql", "mongodb"],
  other: ["git", "sanity-io"],
};

export const PROJECTS = [
  {
    name: "Museu do Ipiranga",
    image: "/projects/museu-ipiranga.webp",
    blurImage: "/projects/blur/museu-ipiranga-blur.webp",
    description:
      "Multilingual website concept for the Museu do Ipiranga, built as my technical school final project 🏛️",
    gradient: ["#1F3B57", "#3E6A8F"],
    url: "https://github.com/RodrigoGomesDev/TCC-museu-ipiranga",
    tech: ["react", "sass"],
  },
];

// One entry per company. Add more items (title + description) to describe
// roles and achievements; each item may also carry an `image`.
export const WORK_CONTENTS = {
  GROUNDZERO: [
    {
      title: "Groundzero",
      description:
        "Digital business-performance platform for entrepreneurs and executives who want to grow and ensure the long-term continuity of their companies.",
      image: "/experience/groundzero.jpg",
    },
  ],
  NVGO: [
    {
      title: "NVGO",
      description: "Technology solutions for the real world.",
      image: "/experience/nvgo.jpg",
    },
  ],
  HUNTER: [
    {
      title: "Hunter – Inteligência Jurídica",
      description: "Legal intelligence for lawyers.",
      image: "/experience/hunter.jpg",
    },
  ],
};

export const GTAG = "G-5HCTL2TJ5W";
