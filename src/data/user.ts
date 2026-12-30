import logoUrl from '@/assets/logo.png';
import profileImage from '@/assets/profile.jpg';
import agodaLogo from '@/assets/agoda.png';
import exxonMobilLogo from '@/assets/exxonmobil.jpeg';
import relifnowLogo from '@/assets/relifnow.png';
import chulaLogo from '@/assets/chula.png';
import skkuLogo from '@/assets/skku.svg';

const INFO = {
  main: {
    title: "Wichayut's Portfolio",
    name: 'Wichayut (Dew) Phongphanpanya',
    email: 'wichayutdew@gmail.com',
    phone: '+66851194999',
    location: 'Bangkok, Thailand',
    logo: logoUrl,
    profile: profileImage,
  },

  socials: {
    github: 'https://github.com/wichayutdew',
    linkedin: 'https://www.linkedin.com/in/wichayutdew',
  },

  homepage: {
    title: 'Wichayut (Dew) Phongphanpanya',
  },

  about: {
    title: 'About me',
    description:
      'I’m a Senior Software Engineer with 6+ years of experience in software delivery. I build full-stack applications with React and TypeScript and design distributed services and APIs in Scala, Kotlin, and Java. I build AI-assisted software factory workflows for planning, implementation, code review, and CI/CD, with automated checks and human review.',
    proficiency: [
      {
        name: 'Languages/Frameworks',
        icon: 'faCode',
        items: [
          { name: 'Kotlin', icon: 'faCode' },
          { name: 'Scala', icon: 'faCode' },
          { name: 'Java', icon: 'faJava' },
          { name: 'Python', icon: 'faPython' },
          { name: 'TypeScript', icon: 'faTypescript' },
          { name: 'Spring', icon: 'faLeaf' },
          { name: 'Ktor', icon: 'faServer' },
          { name: 'Node.js', icon: 'faNodeJs' },
          { name: 'React', icon: 'faReact' },
          { name: 'Playwright', icon: 'faTheaterMasks' },
          { name: 'Jest', icon: 'faFlask' },
          { name: 'Cucumber', icon: 'faSeedling' },
        ],
      },
      {
        name: 'Data/Cloud',
        icon: 'faDatabase',
        items: [
          { name: 'Kubernetes', icon: 'faDharmachakra' },
          { name: 'Docker', icon: 'faDocker' },
          { name: 'Terraform', icon: 'faCubes' },
          { name: 'PostgreSQL', icon: 'faDatabase' },
          { name: 'Redis', icon: 'faServer' },
          { name: 'Kafka', icon: 'faStream' },
          { name: 'Apache Spark', icon: 'faBolt' },
          { name: 'Hadoop', icon: 'faDatabase' },
          { name: 'Starrocks', icon: 'faStar' },
          { name: 'GCP', icon: 'faCloud' },
          { name: 'Azure', icon: 'faCloud' },
        ],
      },
      {
        name: 'Tools',
        icon: 'faTools',
        items: [
          { name: 'Git', icon: 'faCodeBranch' },
          { name: 'GitLab', icon: 'faGitlab' },
          { name: 'GitHub', icon: 'faGithub' },
          { name: 'Datadog', icon: 'faDog' },
          { name: 'Grafana', icon: 'faChartLine' },
          { name: 'Prometheus', icon: 'faFire' },
          { name: 'Pyroscope', icon: 'faSearch' },
          { name: 'Neovim', icon: 'faTerminal' },
          { name: 'Agentic Development (Pi)', icon: 'faRobot' },
        ],
      },
    ],
  },

  projects: {
    title: "Things I've made trying to put my dent in the universe.",
    description:
      "I've worked on a variety of projects over the years and I'm proud of the progress I've made. If you're interested in any of the projects I've worked on, please feel free to check out the code and suggest any improvements or enhancements you might have in mind.",
  },

  articles: {
    title: "I'm passionate about pushing the boundaries of what's possible.",
    description:
      'Collection of my thoughts on programming, leadership, product design, and more.',
  },

  contact: {
    title: "Let's Get in Touch!",
    description: `
      Thank you for your interest in getting in touch with me.
			I welcome your feedback, questions, and suggestions.
			If you have a specific inquiry, please feel free to email or LinkedIn direct message me.
  		Thanks again for your interest, and I look forward to hearing from you!
		`,
  },
};

const WORKS: Array<{
  company: string;
  role: string;
  duration: string;
  image: string;
  location: string;
  achievements?: string[];
}> = [
  {
    company: 'Agoda',
    role: 'Senior Software Engineer',
    duration: 'Feb 2023 - Present',
    image: agodaLogo,
    location: 'Bangkok, Thailand',
    achievements: [
      'Led technical delivery of hotel and activity bundles and built React and TypeScript flows that let travelers change the activity in their bundle. The bundle contributed an estimated 100 incremental activity bookings per day and laid the groundwork for cross-sell features across Agoda and external partners that now support 2,000+ bookings per day.',
      'Helped deliver and operate the Activities marketing portfolio across metasearch (MSE), search engine optimization (SEO), pricing, and cross-sell, supporting an estimated 6,000+ bookings per day. Generalized promo code support across product lines and maintained the Activities implementation.',
      'Introduced feature ownership and a shared release plan for Engineering and Product, helping the team get seven features ready for launch in one sprint. Standardized AI-assisted code review and automated weekly capture of triage and on-call knowledge in Hindsight, a shared knowledge base for coding agents.',
      'Rolled out a reusable Scala pricing module to 100% of Activities search traffic after validating price parity with functional tests and dashboards. Reduced search resource usage by removing unnecessary JSON conversions.',
    ],
  },
  {
    company: 'ExxonMobil',
    role: 'Backend Developer',
    duration: 'Apr 2022 - Jan 2023',
    image: exxonMobilLogo,
    location: 'Bangkok, Thailand',
    achievements: [
      'Developed secure API and data pipelines integrating legacy SAP systems supporting $5 billion fuel supply operations.',
      'Automated Azure CI/CD pipelines using Terraform and Liquibase for Spring Boot microservices',
    ],
  },
  {
    company: 'ExxonMobil',
    role: 'System Coordinator',
    duration: 'Aug 2020 - Mar 2022',
    image: exxonMobilLogo,
    location: 'Bangkok, Thailand',
    achievements: [
      'Coordinated Mobile/Web/POS development for Esso/Mobil stations across 5 APAC countries (Thailand, Singapore, Hongkong, Macau, New Zealand)',
    ],
  },
  {
    company: 'Relifnow',
    role: 'Founding Engineer',
    duration: 'Jun 2019 - Sept 2023',
    image: relifnowLogo,
    location: 'Bangkok, Thailand',
    achievements: [
      'Built telehealth cross platform application connecting 10,000 customers with doctors and pharmacies. Enabling cheap online health consultation and medicine purchasing systems.',
      'Managed backend logic and cloud infrastructure using ExpressJS/Java Springboot on GCP Kubernetes/Cloud SQL with automated GitHub Actions CI/CD; Contribute on building cross-platform application using Flutter framework to publish to both IOS App store and Android play store.',
    ],
  },
];

const EDUCATION: Array<{
  school: string;
  degree: string;
  gpa: string;
  period: string;
  location: string;
  image: string;
}> = [
  {
    school: 'Sungkyunkwan University',
    degree: 'Exchange Program — Information & Communication Engineering',
    gpa: '4.20/4.50',
    period: 'Aug 2019 - Dec 2019',
    location: 'Seoul, South Korea',
    image: skkuLogo,
  },

  {
    school: 'International School of Engineering, Chulalongkorn University',
    degree: 'B.Eng. Information & Communication Engineering',
    gpa: '3.24/4.00',
    period: 'Aug 2016 - May 2020',
    location: 'Bangkok, Thailand',
    image: chulaLogo,
  },
];

const PUBLICATIONS: Array<{
  conference: string;
  project: string;
  detail: string;
  url?: string;
}> = [
  {
    conference: 'IEEE International Smart Cities Conference (ISC2 2019)',
    project: 'Park King: An IoT-based Smart Parking System',
    detail:
      'Developed the Chulalongkorn University campus internal parking reservation web app using Express.js, integrating Raspberry Pi devices, presence sensors, and automated parking flaps for real-time space detection and control.',
    url: 'https://ieeexplore.ieee.org/document/9071721',
  },
];

export { WORKS, EDUCATION, PUBLICATIONS };
export default INFO;
