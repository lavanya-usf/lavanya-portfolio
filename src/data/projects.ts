import { IProjectItem, ProjectType, RepoType } from "@/types";

const projects: IProjectItem[] = [
  {
    id: "Portfolio Website",
    title: "My Portfolio site",
    description:
      "A personal portfolio website built to showcase my projects, skills, and professional journey. Developed using modern web technologies with a clean, responsive design for an engaging user experience",
    icon: "/skills/nextjs.png",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/nixrajput/social-media-app-flutter",
    url: "https://github.com/nixrajput/social-media-app-flutter/releases",
    tags: ["Next Js", "React Js", "Typescript", "Tailwind CSS", "Vercel"],
  },
  {
    id: "e-commerce-app-mern",
    title: "E-commerce App",
    description:
      "A modern e-commerce web application built with React.js, Material UI, and Redux for seamless shopping experiences. Features include product browsing, cart management, and responsive UI for all devices.",
    icon: "/skills/react.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/Lavanyachilakalapudi/ecommerce-app",
    tags: ["React.js", "Redux", "React Redux Toolkit"],
  },
  {
    id: "recipe-roots",
    title: "Recipe Roots",
    description:
      "A smart food discovery web app built with Next.js that lets users search for any dish and instantly view its images and ingredients. It offers a quick, visual understanding of what goes into each recipe. ",
    icon: "/skills/nextjs.png",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/lavanya-usf/Recipe-Roots",
    url: "https://recipe-roots-kappa.vercel.app/",
    tags: ["Next Js", "React Js", "Typescript", "Tailwind CSS", "Vercel"],
  },
  {
    id: "Split-wise-app",
    title: "Split-wise React App",
    description:
      "A group expense management app that simplifies tracking shared costs and balances between friends or teams. Built to easily split bills, track payments, and settle up within groups.",
    icon: "/skills/react.svg",
    repoType: RepoType.Public,
    projectType: ProjectType.Personal,
    githubUrl: "https://github.com/lavanya-usf/split-wise-app",
    tags: ["React.js", "Redux", "React Redux Toolkit"],
  },
];
export default projects;
