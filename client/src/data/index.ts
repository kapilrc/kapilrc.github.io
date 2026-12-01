// v4 Blueprint structured content model & typed exports (Contract C1)
export type {
  CaseStudy,
  CaseStudyDecision,
  Certification,
  Education,
  NavSection,
  Pillar,
  Profile,
  Role,
  SectionId,
  SkillGroup,
  SubRole,
} from './types';

export { NAV_SECTIONS, PROFILE } from './profile';
export { PILLARS } from './pillars';
export { CASE_STUDIES } from './case-studies';
export { EXPERIENCE } from './experience';
export { SKILL_GROUPS } from './skills';
export { AWARDS, CERTIFICATIONS_V4, EDUCATION } from './credentials';

// Legacy v3 exports — kept intact until Phase 1b removes legacy sections
export const CERTIFICATIONS = [
  {
    id: 1,
    title: "Claude Code 101",
    issuer: "TechM",
    date: "Yr. 23, 24",
    logo: "born-logo.svg",
    link: "",
  },
  {
    id: 1,
    title: "Github Copilot, Emerging Leaders, Security Delivery Management",
    issuer: "TechM",
    date: "May 20",
    logo: "born-logo.svg",
    link: "",
  },
  {
    id: 1,
    title: "Github Copilot, Emerging Leaders, Security Delivery Management",
    issuer: "TechM",
    date: "Yr. 23, 24",
    logo: "born-logo.svg",
    link: "",
  },
  {
    id: 2,
    title: "Developing Cloud Applications with Node.js and React",
    issuer: "edX",
    date: "April 22",
    logo: "/edX_logo.jpeg",
    link: "https://courses.edx.org/certificates/35d3bcd4b00c416fa729aa0f5f6b094f",
  },
  {
    id: 3,
    title: "React Query - The standard way to make network requests in React",
    issuer: "Codedamn",
    date: "March 22",
    logo: "/Codedamn_logo.jpeg",
    link: "https://codedamn.com/certificate/verify/5d96cfa50d113d431e498ddefc43110f1ede2cd9",
  },
  {
    id: 4,
    title: "Complete React Developer in 2022 (w/ Redux, Hooks, GraphQL)",
    issuer: "Udemy",
    date: "Jan 22",
    logo: "/Udemy_logo.jpeg",
    link: "https://courses.edx.org/certificates/35d3bcd4b00c416fa729aa0f5f6b094f",
  },
  {
    id: 5,
    title: "Typescript with modern React (i.e. hooks, context, suspense)",
    issuer: "Udemy",
    date: "Oct 21",
    logo: "/Eduonix_logo.jpeg",
    link: "https://www.udemy.com/certificate/UC-df63154e-eb15-4442-ac75-17b0adf89ddf/",
  },
  {
    id: 6,
    title: "Learn to Build Apps Using Neo4J.",
    issuer: "Eduonix",
    date: "Nov 19",
    logo: "/Udemy_logo.jpeg",
    link: "https://www.eduonix.com/certificate/81bf8b7478",
  },
  {
    id: 7,
    title: "Learn JavaScript: Full-Stack from Scratch",
    issuer: "Udemy",
    logo: "/Udemy_logo.jpeg",
    date: "Oct 19",
    link: "https://www.udemy.com/certificate/UC-AQTXGXL4/",
  }
];

export const HIGHLIGHTS = [
  "14+ years of experience in Web & Mobile Development executing, leading and managing user interface development projects across diverse business domains.",
  "Strong UI developer, expert at building single-page applications using <b>JavaScript</b>, <b>React.js</b>, <b>Next.js</b>, <b>TypeScript</b>, <b>Apollo GraphQL</b>, <b>React Query</b>, <b>Redux Toolkit</b>, and backend integration with <b>Node.js</b>, <b>Java</b>, <b>PHP</b>, <b>.NET</b>.",
  "Full-stack proficiency with modern frameworks — <b>early adopter mindset</b>, hands-on with the <b>MERN stack</b>.",
  "Architect and lead the <b>design & scalable architecture</b> for complex applications.",
  "Led development of <b>Micro Frontend solutions</b> with <b>Webpack/Vite Module Federation</b>, SSR, and reusable design systems.",
  "Champion <b>Agile delivery</b>, drive sprints, effort estimations, and RFPs with strong collaboration across BA, PM, DevOps, and QA.",
  "<b>Mentor junior developers</b>, conduct <b>technical interviews</b>, and cultivate engineering best practices.",
  "Hands-on experience with <b>CI/CD pipelines</b> (GitLab, Azure DevOps) and <b>cloud deployments</b> on <b>Azure App Service</b>, <b>AWS S3</b>, <b>Lambda</b>.",
  "Deep understanding of auth flows like <b>MSAL</b>, <b>Okta</b>, <b>NextAuth</b> for secure token-based authentication, silent refresh, and RBAC.",
  "Proven ability to deliver <b>performance-optimized</b>, modular, multi-lingual, and <b>Headless CMS-powered</b> solutions.",
  "Built robust <b>testing frameworks</b>: Unit testing (Vitest/Jest), E2E (Cypress), and TDD for feature delivery.",
  "Successfully developed multiple <b>POCs</b> to evaluate modern tech stacks and drive innovation.",
  "Passionate about <b>clean code</b>, reusable components, and delivering a world-class <b>user experience</b>."
];

export const PROFILES = [
  {
    title: "LinkedIn",
    logo: "/Linkedin_logo.jpeg",
    link: "https://www.linkedin.com/in/kapilchoudhari/",
  },
  {
    title: "Download Resume",
    logo: "/Resume_logo.jpeg",
    link: "/Kapil_Choudhari_TechArch_JS_React_Node.pdf"
  }
];

export const SKILLS = [
  "Agentic Workflows & Multi-Agent Systems",
  "Model Context Protocol (MCP) Server Integration",
  "AI Orchestration & Automation Loops",
  "LLM Integration & Prompt Engineering",
  "Developer Experience (DX) Automation",
  "TypeScript & Advanced JavaScript (ES6+)",
  "React.js & Next.js (SSR/ISR)",
  "State Management (Redux Toolkit, React Query)",
  "Node.js & Prisma ORM",
  "GraphQL & REST API Gateways",
  "Design Systems & Token-Driven UI",
  "Enterprise UI Infrastructure",
  "Micro Frontends/Module Federation",
  "Agile Scale Delivery & Technical Governance",
  "CI/CD deployment",
  "Cloud Architecture (AWS / Azure)",
  "Test-Driven Development (TDD) via Vitest/Jest",
  "AI-Assisted SDLC Acceleration or Autonomous Validation Loops"
];

export const WORK = [
  {
    company: "BORN XDS - TechM",
    position: "Technical Architect (Individual FE contributor for 4 projects)",
    duration: "July 2021 – Present",
    projects: [
      {
      title: "Admin Shell, BDR, NBA, Rules Engine",
      description:
        "This project is a micro-frontend (MFE) admin dashboard. It serves as a container for remote applications in a larger micro-frontend architecture, with style encapsulation and dynamic remote module loading",
      link: "",
      extra: "",
      duration: "Dec 2023 – Present",
      responsibilites: [
        "Designed and implemented Micro Frontend solutions with Vite and Webpack Module Federation for complex admin portals.",
        "Integrated secure MSAL authentication, replacing Okta, for robust token handling, silent refresh, and RBAC.",
        "Developed reusable component libraries and a custom design system to ensure UI consistency and speed up delivery.",
        "Set up and maintained CI/CD pipelines, working closely with backend and DevOps teams to deploy on cloud environments.",
        "Applied modern testing practices (Vitest, React Testing Library, Cypress) and followed a TDD approach for new features.",
        "Mentored junior developers, conducted technical interviews, and shared best practices through code reviews and regular knowledge sessions.",
        "Collaborated with BA and PMs to define and align sprint deliverables, driving project success."
      ]
      },
      {
      title: "DEI Synergy",
      description:
        "DEI is the market leader of entertainment imaging services and solutions since 2004, capturing priceless moments and transforming them into timeless memories from the attractions industry, including amusement parks and theme parks",
      link: "",
      extra: "",
      duration: "Jan 2022 – Nov 2023",
      responsibilites: [
        "<b>Technology stack</b>: Next.js, React Query, Redux, RESTFul web services, GraphQL, Material UI, Prettier, ESLint, Husky Tool",
        "<b>Full-stack proficiency</b>: I've not only built a robust boilerplate with above TechStack, but also mastered NextAuth for Google, Facebook, and <u>JWT-based authentication</u>, along with <u>i18n translation</u>, React-hook-form with Yup/Zod for form validation and <u>Payment integration</u>",
        "<b>Redux State Management</b>:  creating dedicated slices for each module to keep everything organized and manageable",
        "<b>Modular architecture</b>: The React component mapping based on Headless CMS empowers content admins to sequence, show, or hide components with ease, ensuring maximum flexibility",
        "<b>Performance optimization</b>: leverage React Query to prefetch static pages for instant loading times",
        "<b>Technical leadership</b>: Guiding and mentoring front-end developers is my forte, and I thrive in collaborative environments.",
        "<b>Collaborative Teamwork</b>: Work closely with cross-functional teams, including BA, PMs, Creative, backend developers, QA to deliver seamless and cohesive solutions.",
        "<b>Agile</b>: Drive the sprint deliverables in an Agile manner",
        "<b>Code Reviews & Mentoring</b>: Participate in and conduct code reviews, providing constructive feedback to maintain code quality standards.",
        "<b>Beyond coding</b>: I'm adept at bug fixing, performance optimization, and even extending support to the deployment process. I've actively participated in deployments, gaining valuable hands-on experience in creating and running GitLab CI/CD pipelines using YAML files"
      ],
    },
    {
      title: "SES",
      description:
        "SES is world's leading content connectivity provider. \nThe Current project is about to - build unified customer portal - a connectivity solutions to SES mPowered customers",
      link: "",
      extra: "",
      duration: "July 21  - Dec 22",
      responsibilites: [
        "Leading a team size of 6 developers",
        "<b>Technology stack</b>: Next.js, React Query, Redux, RESTFul web services, Material UI, ESLint, Husky Tool, Prettier, Node.js",
        "<b>RFPs, Effort estimations, Sprint Planning</b>",
        "Lead a team of 10 developers and drive the sprint deliverables in an Agile manner",
        "Collaboration: Work with other teams, such as product, design, BA and QA, to ensure that front-end applications meet the needs of the business.",
        "MSAL authentication flow, implemented protected and unprotected route in React.",
        "Consuming Mulesoft APIs",
        "Creating reusable React components",
        "Taking interviews for Organization"
      ]
    }]
  },
  {
    company: "Bruviti AI - (formerly K2 Technosoft)",
    position: "Team Lead, Cloud",
    duration: "Jan 2017 – July 2021",
    projects: [{
      title: "Toca Admin Panel and Tocal Mobile Apps (Continuing on Mobisoft's payroll, I was hired by Bruviti continuing this project)",
      description: "Toca Mobile app helps soccer players to pair a device with specific Touch Trainers to perform self-training and run exercises",
      link: "https://itunes.apple.com/us/app/keynote/id1204741286?mt=8",
      extra: "",
      duration: "",
      responsibilites: [
        "React web App - Developed a single page web application using React.js that performed CRUD operations for Admin users",
        "Mobile App - Develop a single page mobile application using Javascript, Mojo, Custom developed H5 library, NodeJS, Gulp (migrating this app in React Native)",
        "Native Camera/ gallery access for player to take picture, crop it and include in their profile",
        "BLE module integration and API layer for communication across App and BLE enable devices like Touch Trainer and Targets (video link <a href='https://www.youtube.com/watch?v=mEey3l54aik' target='_blank'>https://www.youtube.com/watch?v=mEey3l54aik</a>)",
        "Developed widgets - 1. player stats(svg progress dial), 2. TrainingInfo- holds group, player, trainer's details to start training with touch trainer,  code slider, etc.",
        "Social Sharing: Application gives the Player an option to share his/her current training status and progress, Session History screen of a specific Training Session, with Social Media, Twitter, Facebook and Instagram.",
        "JavaScript Calendar widget to access session history (own developed).",
        "Firebase Push Notification, Analytics & Crashlytics for android and iOS",
        "Document end-to-end setup and submit it to Iron Mountain Deposits",
      ]
    }]
  },
  {
    company: "Mobisoft Infotech",
    position: "Team Lead, Cloud",
    duration: "Sept 2015 – Dec 2016",
    projects: [{
      title: "Alumni Hostel App",
      description: "Alumni hostel is a multi-featured app allowing users to control all the necessary features into a single app. This app has numerous features like view Alumni users, see/ post jobs, news/events, see alumni by his profession, Matrimonial, classifieds, chat, app settings, etc.",
      link: "https://play.google.com/store/apps/details?id=com.mobisoft.alumni&hl=en",
      extra: "",
      duration: "Jan 2022 – Present",
      responsibilites: [
        "Develop a single page mobile and web application using RequireJS, Handlebars JS, JavaScript, Material design UI and RESTful web services.",
        "implemented native feature camera access/ gallery, crop image, allowing users to add professions-sub categories multiple times managing the same subview.",
        "user registration, Form Validations, list/detail view of each feature.",
        "Custom dropdown feature giving native feel to the app.",
        "worked on various components like filters, paging, sorting.",
        "Push Notification",
        "Worked on CRUD functionality to allow the user to change his profile and other experience on the app"

      ]
    },
    {
      title: "Illuminks - Eat App",
      description: "Eat app allows you to rate the places you love to eat which builds links with strangers who love the places you love. Those strangers like places you've never been to, so if you like similar places, the other places they like would be a good place to start your dining experience",
      link: "https://play.google.com/store/apps/details?id=com.illuminksDist.app",
      extra: "",
      duration: "",
      responsibilites: [
        "Develop a single page application using RequireJS, Handlebars JS, JavaScript and RESTful web services.",
        "Facebook and Twitter login implementation and used account specific features like pulling user profile pic, sharing/posting comments via Twitter or Facebook.",
        "Google map api for populating restaurants nearby user's location and show routes to specific restaurants from user's location.",
        "Listing restaurants based on recommendation levels.",
        "Worked on CRUD functionality to allow the user to change his profile"
      ]
    }]
  },
  {
    company: "iGate Global Solutions",
    position: "Sr. Software Engineer & Tech Lead",
    duration: "July 2012 – Aug 2015",
    projects: [{
      title: "Flash to HML5",
      description: "StoneRiver initiated the PowerSuite UI migration program to replace the existing Flash based UI with HTML5. The new UI will be integrated with the existing PowerSuite services using a brand new Composite layer that will replace the Flash Remoting Gateway in use currently. This project is to demonstrate the feasibility and capability to build UI using HTML5 based framework(s), a brand new Composite layer using RESTful web services and integrate it with the exist ...[Truncated]",
      link: "",
      extra: "",
      duration: "",
      responsibilites: [ 
        "Develop a single page application using React.js, JavaScript and RESTful web services.",
        "Manipulating service layers and persisting the same view for different types of customer. ",
        "Form Validations, Table Grid, worked on various components like filters, paging, sorting.",
        "Worked on CRUD functionality to allow the user to manipulate his data.",
        "UI Splitter functionality, loading data in Tree-view and displaying details of customer's participation.",
        "Unit testing using Mocha, chaai, Karma.",
        "Managed timelines, team priorities and schedules."
      ]
    },
    {
      title: "Olympus - GE Healthcare Life Sciences",
      description: "The Olympus project is targeted to Brazil and Russian customers, with the application being translated in Portuguese and Russian Languages to make it compatible with the region specific language along with support of standard browsers like Chrome, Internet Explorer and Mozilla",
      link: "",
      extra: "",
      duration: "",
      responsibilites: [
        "Develop a single page application using AngularJS, JavaScript and Bootstrap.",
        "Multilingual Support for apps using AngularJS translation service. ",
        "Form Validations, View and make form fields editable, and developing various components like filters, paging, sorting, generating PDF reports and Unit Testing.",
        "Managed timelines, team priorities and schedules.",
        "Practiced Agile methodology",
      ]
    },
    {
      title: "EMC Store - Hybris Implementation",
      description: "Client has chartered the e-Business program for their competitive S75 segment products to expand its effectiveness and reach to Partners and Customers through an innovative web experience.  The e-Business eStore will simplify the selection, decision-making, and buying experience for EMC's solutions and services. This eStore provides facility to customers to search for their products, solutions & place Request for Quote. iGate have developed and maintained eSt ...[Truncated]",
      link: "",
      extra: "",
      duration: "",
      responsibilites: [
        "Developed pages with multilingual support using HTML, CSS2, CSS3 and client side scripting (jQuery and JavaScript).",
        "Cross Browser compatibility inclusive of IE7, IE8 compatibility.",
        "Using various Plugins like overlays, datatables, paging (JQGrid), sorting, autocomplete and customizing it, forms & validations",
        "Provide implementation support to the development team members.",
        "Leverage knowledge of W3C standards and cross-browser development techniques"
      ]
    }]
  },
  {
    company: "Corporate Bridge Academy (EduCBA)",
    position: "Software Developer",
    duration: "Dec 2010 - June 2012",
    projects: [{
      title: "ELearning Module",
      description: "Building ELearning module for Corporate Bridge Academy (EduCBA) which is a leading provider of online financial courses. The module includes features like CFA, FRM, Finance related trainings.",
      link: "",
      extra: "",
      duration: "",
      responsibilites: [
        "Convert PSD to HTML, CSS, JavaScript and jQuery.",
        "Php integration with HTML pages.",
        "Few other projects Moneytalks.net, educba.com, Elearninglabz.com, Xylemindia.in"
      ]
    }]
  }
];
