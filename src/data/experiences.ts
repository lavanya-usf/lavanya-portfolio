import { IExperienceItem } from "@/types";

const experiences: IExperienceItem[] = [
   {
    designation: "Full Stack Developer",
    company: "Databricks",
    startDate: "Jan 2025",
    isCurrentJob: true,
    location: "Florida, USA",
    description: [
      "Collaborated within Agile teams to design and implement solutions that improved delivery speed by 20% while fostering stronger crossteam collaboration.",
      "Architected and delivered 20+ Spring Boot microservices supporting millions of daily transactions with 99.99% uptime, ensuring system reliability and scalability.",
      "Designed microservices with REST and GraphQL APIs, optimizing payload handling and reducing average response sizes by 45%.",
      "Engineered asynchronous data pipelines using RabbitMQ, boosting peak throughput by 40% and cutting queue latency by 60%"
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
      "Developed and maintained scalable web applications using React, Next.js, Vue.js, and Node.js in agile sprint cycles.",
      "Worked on e-commerce platforms leveraging Salesforce Commerce Cloud (SFCC) to enhance storefront functionality and optimize checkout experiences.",
      "Built dynamic, responsive user interfaces with Tailwind CSS and integrated RESTful APIs to deliver seamless user interactions.",
      "Collaborated with cross-functional teams including designers, QA engineers, and product managers to ensure feature completeness and UI/UX alignment.",
      "Contributed to AI-powered modules by integrating NLP and image classification APIs for intelligent feature enhancements.",
      "Followed clean code practices, conducted peer code reviews, and participated in performance tuning and debugging in production environments.",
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
    "Spearheaded quality engineering by increasing automated test coverage to 94% using JUnit, REST Assured, and Pact contract testing, which reduced post-release defects by 38% and improved release confidence.",
    "Automated provisioning of multi-environment AWS stacks with Terraform and Ansible, cutting environment setup time from weeks to hours and ensuring consistency across dev, test, and production.",
    "Designed and implemented serverless Lambda functions in Node.js, improving scalability, lowering latency, and optimizing cloud cost efficiency for event-driven workloads.",
    "Built responsive web interfaces with HTML5, JavaScript, Angular, Bootstrap, Vue.js, and React.js, delivering seamless cross-device experiences and improving end-user engagement."
    ],
  },
];

export default experiences;
