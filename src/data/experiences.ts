import { IExperienceItem } from "@/types";

const experiences: IExperienceItem[] = [
   {
    designation: "Full Stack Developer",
    company: "Databricks",
    startDate: "Jan 2025",
    isCurrentJob: true,
    location: "Florida, USA",
    description: [
      "Developed full-stack web applications using Next.js, TypeScript, JavaScript, focusing on responsive UI, reusable components, & dynamic routing.",
      "Integrated OpenAI and other AI/ML APIs to develop intelligent platform features similar to cursor.ai, including automated code completion,natural language query processing, and data insight generation.",
      "Implemented custom AI workflows to automate routine developer tasks such as code review, documentation generation, and unit test creationusing LLM-based automation tools",
      "Engineered event-driven, asynchronous workflows with Apache Kafka, enabling high-throughput, and resilient backend communication.",
      " Collaborated with cross-functional teams to deploy AI-enabled modules on AWS Lambda and Databricks Jobs, improving model inference efficiency and system scalability",
      "Optimized observability by engineering CloudWatch dashboards, custom metrics, and automated alerts, accelerating diagnostics.",
    ],
  },
  {
    designation: "Associate Software Engineer",
    company: "West Agile Labs",
    startDate: "Jan 2022",
    endDate: "Jul 2023",
    isCurrentJob: false,
    location: "Hyderabad, India",
    description: [
      "Designed and launched 2+ highly reliable web applications using React and Node.js, integrating responsive design that reached 10,000+ end users.",
      "Implemented server-side render with Pug & client-side render with JSX in a Split wise-like app project, deliver on-time & earning promotion",
      "Built a full-stack food delivery and expense-sharing application, optimizing backend efficiency with Node.js and enhancing front-end interactions with React.js, reducing transaction processing times by 30%.",
      "Engineered robust server-side logic with Node.js and Express, integrating middleware solutions for REST API development to support scalable feature deployment.",
      "Built no-code admin dashboards using React.js (Next.js) and Tailwind CSS, improving performance and user adoption.",
      "Mentored two interns in front-end development under Agile practices, promoting collaboration and achieving 100% on-time project delivery",
      "Improved customer engagement by 20% and reduced cart abandonment by 15% by enhancing UI/UX features of an e-commerce platform using Vue.js, JavaScript, and CSS3",
    ],
  },
  {
    designation: "Junior Software Developer",
    company: "Groovy Web",
    startDate: "March 2020",
    endDate: "Dec 2021",
    isCurrentJob: false,
    location: "Remote",
    description: [
    "Developed responsive web applications using Angular, Vue.js, React.js, HTML5, and CSS3, ensuring cross-device and cross-browser compatibility.",
    "Built and maintained RESTful APIsin Node.js and Java for third-party integrations, reducing integration timelines by 50%",
    "Applied object-oriented programming (C#) to implement modular backend services and solve computational problems efficiently.",
    "Contributed to interactive dashboards and data visualization projects using HTML, & frontend frameworks, improving usability & client insights."
    ],
  },
];

export default experiences;
