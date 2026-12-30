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
      'I’m Dew, a Senior Software Engineer at Agoda. I build travel booking experiences across the stack, from React and TypeScript interfaces to distributed services in Scala, Kotlin, and Java. My work spans hotel and activity bundles, search and pricing, and the tests and production dashboards that help teams ship these features with confidence.',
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
      'Led technical delivery of hotel and activity bundles and built React and TypeScript booking flows that let travelers change activities in a bundle.',
      'Refactored Activities search pricing into a reusable Scala module and improved offer availability, caching, and promotion support.',
      'Coordinated cross-sell rollouts across web, iOS, and Android. Built Grafana and Metabase dashboards that Product and a neighboring booking team used to evaluate experiments.',
      'Improved GitLab CI/CD for Kubernetes releases and coached engineers through design reviews, testing, and production troubleshooting.',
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
