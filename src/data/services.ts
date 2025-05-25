import { IServiceItem } from "@/types";

const services: IServiceItem[] = [
  {
    id: 1,
    title: "AI-Powered Solutions",
    icons: [
      "/skills/numpy.svg",
      "/skills/Tensorflow.png",
      "/skills/pandas.png",
      "/skills/scikitlearn.svg",
      "/skills/numpy.svg",
    ],
    shortDescription:
      "I integrate Generative AI in web applications.",
    description:
      "I integrate Generative AI and machine learning into modern web applications, enabling intelligent automation, personalized user experiences, and advanced data-driven features. Leveraging tools like OpenAI APIs, OCR, and predictive modeling, I create scalable solutions that add value beyond traditional web apps.",
  },
  {
    id: 2,
    title: "Web Development",
    icons: [
      "/skills/redux.svg",
      "/skills/react.svg",
      "/skills/nextjs.png",
      "/skills/html.svg",
      "/skills/css.svg",
    ],
    shortDescription: "I build visually stunning and user-friendly websites.",
    description:
      "I craft responsive, high-performance websites using modern technologies like React, Next.js, and Tailwind CSS. Whether it's a marketing site or a complex web application, I ensure clean code, optimized performance, and smooth user experience. From concept to deployment, I bring your digital presence to life across all devices and browsers.",
  },
  {
    id: 3,
    title: "Full Stack Engineering",
    icons: [
      "/skills/nextjs.png",
      "/skills/react.svg",
      "/skills/nodejs.svg",
      "/skills/express.svg",
      "/skills/aws.svg",
    ],
    shortDescription: "I can take care entire web development life cycle",
    description:
      "From frontend design to backend logic and cloud deployment, I manage the entire software development lifecycle. I build secure, maintainable, and scalable applications using the MERN stack (MongoDB, Express, React, Node.js), REST APIs, and serverless functions. Hosting platforms like Vercel and Azure ensure my solutions are production-ready.",
  },
  {
    id: 4,
    title: "DevOps",
    icons: [
      "/skills/docker.svg",
      "/skills/kubernetes.svg",
      "/skills/aws.svg",
      "/skills/jenkins.svg",
      "/skills/terraform.svg",
    ],
    shortDescription: "I streamline development and operations processes.",
    description:
      "I streamline development and operations processes through effective DevOps practices. I implement continuous integration and deployment pipelines, manage cloud infrastructure, and use containerization to ensure efficient, reliable, and scalable software delivery. Improve your workflow with DevOps solutions.",
  },
  {
    id: 5,
    title: "Database Management",
    icons: [
      "/skills/mysql.svg",
      "/skills/postgresql.svg",
      "/skills/mongodb.svg",
      "/skills/mysql.svg",
      "/skills/sqlite.svg",
    ],
    shortDescription: "I manage and optimize your database systems.",
    description:
      "I manage and optimize your database systems for performance, reliability, and scalability. With expertise in SQL and NoSQL databases, I design schemas, write complex queries, and implement best practices for data integrity and security. Ensure your data is managed effectively and efficiently.",
  },
];

export default services;
