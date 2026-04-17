const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Job = require('./models/Job');

dotenv.config();

const recruiters = [
  {
    name: 'Tech Recruiter',
    email: 'google_hr@example.com',
    password: 'password123',
    role: 'recruiter',
    companyName: 'Global Tech (Mock)',
    companyWebsite: 'https://google.com',
    companyDescription: 'A global technology leader.',
  },
  {
    name: 'Finance Recruiter',
    email: 'jpmorgan_hr@example.com',
    password: 'password123',
    role: 'recruiter',
    companyName: 'Global Finance Bank',
    companyWebsite: 'https://jpmorgan.com',
    companyDescription: 'Leading financial institution.',
  },
  {
    name: 'Healthcare Recruiter',
    email: 'health_hr@example.com',
    password: 'password123',
    role: 'recruiter',
    companyName: 'WorldHealth Corp',
    companyWebsite: 'https://worldhealth.com',
    companyDescription: 'Innovating global health.',
  }
];

const jobs = [
  {
    title: 'Senior Software Engineer',
    role: 'Engineering',
    description: 'Looking for a Senior Software Engineer to build scalable global systems using Node.js and React.',
    requirements: ['5+ years experience in JS', 'AWS experience'],
    ctc: '$140,000 - $180,000',
    location: 'New York, USA (Hybrid)',
    jobType: 'Full-time',
    skills: ['React', 'Node.js', 'MongoDB', 'AWS']
  },
  {
    title: 'Frontend Developer Intern',
    role: 'Engineering',
    description: 'Great opportunity for students to learn React and modern frontend practices.',
    requirements: ['Enrolled in a CS degree', 'Knowledge of HTML/CSS/JS'],
    ctc: '$4,000 / month',
    location: 'London, UK (Remote)',
    jobType: 'Internship',
    skills: ['HTML', 'CSS', 'JavaScript', 'React']
  },
  {
    title: 'Investment Banking Analyst',
    role: 'Finance',
    description: 'Join our M&A team to work on high-profile global transactions.',
    requirements: ['Finance or Economics degree', 'Excel modeling skills'],
    ctc: '£80,000 + Bonus',
    location: 'London, UK',
    jobType: 'Full-time',
    skills: ['Financial Modeling', 'Excel', 'Valuation']
  },
  {
    title: 'Financial Advisor',
    role: 'Finance',
    description: 'Help clients manage their wealth globally.',
    requirements: ['CFA preferred', '2+ years experience'],
    ctc: '$100,000 + Commission',
    location: 'Remote, Global',
    jobType: 'Contract',
    skills: ['Wealth Management', 'Communication']
  },
  {
    title: 'Clinical Data Analyst',
    role: 'Healthcare',
    description: 'Analyze clinical trial data to help bring treatments to market faster.',
    requirements: ['Degree in Statistics or Bio', 'Experience with R/Python'],
    ctc: '$90,000 - $120,000',
    location: 'Boston, USA',
    jobType: 'Full-time',
    skills: ['Python', 'Data Analysis', 'Healthcare']
  },
  {
    title: 'Remote Medical Consultant',
    role: 'Healthcare',
    description: 'Provide virtual consultations to patients worldwide.',
    requirements: ['MD or equivalent', 'Telemedicine experience'],
    ctc: '$120 / hour',
    location: 'Remote',
    jobType: 'Part-time',
    skills: ['Telemedicine', 'Consulting']
  },
  {
    title: 'Machine Learning Engineer',
    role: 'AI/ML',
    description: 'Design generative AI models for our global platform.',
    requirements: ['Experience with PyTorch/TensorFlow', 'Python mastery'],
    ctc: '₹35,00,000 - ₹50,00,000',
    location: 'Bangalore, India',
    jobType: 'Full-time',
    skills: ['Python', 'Machine Learning', 'PyTorch']
  },
  {
    title: 'Marketing Manager',
    role: 'Marketing',
    description: 'Lead our growth strategy across the Asia-Pacific region.',
    requirements: ['5+ years marketing experience', 'SEO/SEM knowledge'],
    ctc: 'SGD 90,000 - 120,000',
    location: 'Singapore',
    jobType: 'Full-time',
    skills: ['SEO', 'Marketing Strategy', 'Analytics']
  },
  {
    title: 'Backend Node.js Developer',
    role: 'Engineering',
    description: 'Develop high-performance APIs for our rapidly growing SaaS product.',
    requirements: ['3+ years in Node.js', 'PostgreSQL expertise'],
    ctc: '$110,000 - $140,000',
    location: 'Berlin, Germany (Remote)',
    jobType: 'Full-time',
    skills: ['Node.js', 'PostgreSQL', 'Express', 'Redis']
  },
  {
    title: 'Product Design Lead',
    role: 'Design',
    description: 'Drive the UX/UI direction for our flagship consumer app used by millions.',
    requirements: ['7+ years experience', 'Portfolio required'],
    ctc: '$150,000 - $190,000',
    location: 'San Francisco, USA',
    jobType: 'Full-time',
    skills: ['Figma', 'UX/UI', 'Prototyping', 'Leadership']
  },
  {
    title: 'Data Scientist',
    role: 'Data',
    description: 'Turn massive datasets into actionable insights using advanced statistical models.',
    requirements: ['MS/PhD in related field', 'Strong SQL & Python'],
    ctc: '$130,000 - $160,000',
    location: 'Toronto, Canada',
    jobType: 'Full-time',
    skills: ['Python', 'SQL', 'Data Modeling', 'Tableau']
  },
  {
    title: 'Cybersecurity Analyst',
    role: 'Security',
    description: 'Monitor and defend our network infrastructure against advanced threats.',
    requirements: ['CISSP preferred', 'Experience with SIEM tools'],
    ctc: '$90,000 - $130,000',
    location: 'Austin, USA (Hybrid)',
    jobType: 'Full-time',
    skills: ['Network Security', 'SIEM', 'Penetration Testing']
  },
  {
    title: 'DevOps Engineer',
    role: 'Engineering',
    description: 'Scale and maintain our Kubernetes clusters and CI/CD pipelines.',
    requirements: ['Strong Linux skills', 'Experience with AWS/GCP'],
    ctc: '$130,000 - $160,000',
    location: 'Remote',
    jobType: 'Full-time',
    skills: ['Kubernetes', 'Docker', 'AWS', 'Terraform']
  },
  {
    title: 'Scrum Master',
    role: 'Management',
    description: 'Facilitate agile ceremonies and help our tech teams deliver value faster.',
    requirements: ['CSM certification', '3+ years experience'],
    ctc: '£60,000 - £80,000',
    location: 'London, UK',
    jobType: 'Full-time',
    skills: ['Agile', 'Scrum', 'Jira', 'Coaching']
  },
  {
    title: 'Technical Writer',
    role: 'Content',
    description: 'Create clear, comprehensive documentation for our APIs and SDKs.',
    requirements: ['Experience writing developer docs', 'Basic coding skills'],
    ctc: '$70,000 - $100,000',
    location: 'Remote',
    jobType: 'Contract',
    skills: ['Documentation', 'Markdown', 'API Docs']
  },
  {
    title: 'Blockchain Developer',
    role: 'Engineering',
    description: 'Build smart contracts and Web3 applications globally.',
    requirements: ['Solidity expertise', 'Experience with Ethereum/Polygon'],
    ctc: '$140,000 - $200,000',
    location: 'Dubai, UAE (Remote)',
    jobType: 'Full-time',
    skills: ['Solidity', 'Web3', 'Ethereum', 'Smart Contracts']
  },
  {
    title: 'Content Marketing Specialist',
    role: 'Marketing',
    description: 'Craft compelling blog posts, whitepapers, and guides for our audience.',
    requirements: ['Excellent writing skills', 'SEO knowledge'],
    ctc: '$60,000 - $85,000',
    location: 'Chicago, USA',
    jobType: 'Part-time',
    skills: ['Copywriting', 'SEO', 'Content Strategy']
  },
  {
    title: 'Healthcare Administrator',
    role: 'Healthcare',
    description: 'Oversee daily operations of our major healthcare facility.',
    requirements: ['MHA degree', '5+ years management'],
    ctc: '$110,000 - $140,000',
    location: 'Seattle, USA',
    jobType: 'Full-time',
    skills: ['Management', 'Operations', 'Budgeting']
  },
  {
    title: 'Sales Executive',
    role: 'Sales',
    description: 'Drive Enterprise SaaS sales and expand our market presence.',
    requirements: ['B2B Sales experience', 'Proven track record'],
    ctc: '$80,000 + Uncapped Commission',
    location: 'Sydney, Australia',
    jobType: 'Full-time',
    skills: ['B2B Sales', 'Negotiation', 'CRM']
  },
  {
    title: 'Cloud Architect',
    role: 'Engineering',
    description: 'Design robust and fault-tolerant cloud architectures across AWS and Azure.',
    requirements: ['10+ years IT experience', 'AWS/Azure certifications'],
    ctc: '$160,000 - $220,000',
    location: 'Remote',
    jobType: 'Full-time',
    skills: ['AWS', 'Azure', 'System Design', 'Cloud Native']
  },
  {
    title: 'Customer Success Manager',
    role: 'Support',
    description: 'Ensure our top clients get maximum value from our enterprise platform.',
    requirements: ['Excellent communication', 'Empathy and problem solving'],
    ctc: '$75,000 - $95,000',
    location: 'Denver, USA (Hybrid)',
    jobType: 'Full-time',
    skills: ['Client Relations', 'Onboarding', 'Support']
  },
  {
    title: 'Game Developer (Unity)',
    role: 'Engineering',
    description: 'Bring cross-platform 3D casual games to life using Unity.',
    requirements: ['3+ years in Unity/C#', 'Published games'],
    ctc: '€60,000 - €85,000',
    location: 'Stockholm, Sweden',
    jobType: 'Full-time',
    skills: ['Unity', 'C#', 'Game Design', '3D Math']
  },
  {
    title: 'Quantitative Analyst',
    role: 'Finance',
    description: 'Develop and test high-frequency trading algorithms.',
    requirements: ['PhD in Math/Physics', 'C++ and Python skills'],
    ctc: '$150,000 - $250,000',
    location: 'New York, USA',
    jobType: 'Full-time',
    skills: ['C++', 'Python', 'Algorithms', 'Statistics']
  },
  {
    title: 'Graphic Designer',
    role: 'Design',
    description: 'Create engaging social media assets and marketing collateral.',
    requirements: ['Proficiency in Adobe CC', 'Creative portfolio'],
    ctc: '$55,000 - $70,000',
    location: 'Remote',
    jobType: 'Contract',
    skills: ['Photoshop', 'Illustrator', 'Branding']
  },
  {
    title: 'HR Generalist',
    role: 'Human Resources',
    description: 'Support employee relations, onboarding, and benefits administration.',
    requirements: ['2+ years HR experience', 'Knowledge of local labor laws'],
    ctc: '$65,000 - $80,000',
    location: 'Atlanta, USA',
    jobType: 'Full-time',
    skills: ['Onboarding', 'Employee Relations', 'Compliance']
  },
  {
    title: 'Systems Administrator',
    role: 'IT',
    description: 'Maintain internal IT infrastructure, networks, and hardware globally.',
    requirements: ['Experience with Windows Server & Linux', 'Networking basics'],
    ctc: '₹15,00,000 - ₹22,00,000',
    location: 'Mumbai, India',
    jobType: 'Full-time',
    skills: ['Linux', 'Windows Server', 'Networking', 'Troubleshooting']
  },
  {
    title: 'Biomedical Researcher',
    role: 'Healthcare',
    description: 'Conduct innovative laboratory research for new disease screenings.',
    requirements: ['PhD in Biomedical Sciences', 'Lab experience'],
    ctc: '$85,000 - $110,000',
    location: 'Cambridge, UK',
    jobType: 'Full-time',
    skills: ['Research', 'Data Logging', 'Lab Safety']
  },
  {
    title: 'E-commerce Manager',
    role: 'Marketing',
    description: 'Manage online store operations, merchandising, and promotional campaigns.',
    requirements: ['Experience with Shopify/Magento', 'Digital marketing metrics'],
    ctc: '$90,000 - $120,000',
    location: 'Remote',
    jobType: 'Full-time',
    skills: ['Shopify', 'Merchandising', 'Digital Marketing']
  },
  {
    title: 'Full Stack Developer',
    role: 'Engineering',
    description: 'Develop and maintain both frontend and backend systems for user dashboards.',
    requirements: ['MERN stack proficiency', '4+ years experience'],
    ctc: '$120,000 - $150,000',
    location: 'Toronto, Canada',
    jobType: 'Full-time',
    skills: ['MongoDB', 'Express.js', 'React', 'Node.js']
  },
  {
    title: 'UX Researcher',
    role: 'Design',
    description: 'Conduct user interviews, surveys, and usability testing to inform design decisions.',
    requirements: ['Strong analytical skills', 'Experience with user testing tools'],
    ctc: '$95,000 - $125,000',
    location: 'Remote',
    jobType: 'Full-time',
    skills: ['User Interviews', 'Usability Testing', 'Data Analysis']
  },
  {
    title: 'Java Backend Developer',
    role: 'Engineering',
    description: 'Build robust core banking APIs and microservices.',
    requirements: ['Spring Boot expertise', '4+ years Java'],
    ctc: '₹12,00,000 - ₹18,00,000',
    location: 'Hyderabad, India',
    jobType: 'Full-time',
    skills: ['Java', 'Spring Boot', 'Microservices']
  },
  {
    title: 'Data Engineer',
    role: 'Data',
    description: 'Design and build data pipelines for enterprise-scale platforms.',
    requirements: ['Experience with AWS/GCP data tools', 'Strong Python skills'],
    ctc: '₹14,00,000 - ₹20,00,000',
    location: 'Hyderabad, India',
    jobType: 'Full-time',
    skills: ['Python', 'ETL', 'AWS', 'Big Data']
  },
  {
    title: 'React Native Developer',
    role: 'Engineering',
    description: 'Develop high-performance mobile applications for Android and iOS.',
    requirements: ['2+ years of React Native', 'Redux knowledge'],
    ctc: '₹10,00,000 - ₹15,00,000',
    location: 'Hyderabad, India (Hybrid)',
    jobType: 'Full-time',
    skills: ['React Native', 'JavaScript', 'Mobile Development']
  },
  {
    title: 'QA Automation Engineer',
    role: 'Engineering',
    description: 'Create and maintain automated test scripts for web applications.',
    requirements: ['Selenium/Cypress experience', 'Java or Python'],
    ctc: '₹8,00,000 - ₹12,00,000',
    location: 'Hyderabad, India',
    jobType: 'Full-time',
    skills: ['QA', 'Selenium', 'Automation Testing']
  },
  {
    title: 'Cloud Support Specialist',
    role: 'Support',
    description: 'Provide level 2 and level 3 support for Azure infrastructure.',
    requirements: ['Azure certification', 'Excellent problem solving'],
    ctc: '₹6,00,000 - ₹9,00,000',
    location: 'Hyderabad, India',
    jobType: 'Full-time',
    skills: ['Azure', 'Support', 'Infrastructure']
  },
  {
    title: 'Embedded Systems Engineer',
    role: 'Engineering',
    description: 'Develop firmware for next-generation IoT devices.',
    requirements: ['C/C++ proficiency', 'RTOS knowledge'],
    ctc: '₹10,00,000 - ₹15,00,000',
    location: 'Chennai, India',
    jobType: 'Full-time',
    skills: ['C++', 'IoT', 'Firmware']
  },
  {
    title: 'UI/UX Designer',
    role: 'Design',
    description: 'Design intuitive interfaces for B2B dashboards.',
    requirements: ['Figma expertise', 'Portfolio required'],
    ctc: '₹9,00,000 - ₹14,00,000',
    location: 'Chennai, India',
    jobType: 'Full-time',
    skills: ['Figma', 'UI/UX', 'Wireframing']
  },
  {
    title: 'Python Developer',
    role: 'Engineering',
    description: 'Write scalable backend services for our e-commerce platform.',
    requirements: ['Django or FastAPI', '3+ years experience'],
    ctc: '₹11,00,000 - ₹16,00,000',
    location: 'Chennai, India',
    jobType: 'Full-time',
    skills: ['Python', 'Django', 'PostgreSQL']
  },
  {
    title: 'ServiceNow Administrator',
    role: 'IT',
    description: 'Implement and manage ServiceNow instances for global clients.',
    requirements: ['ServiceNow Admin Certification', 'ITSM knowledge'],
    ctc: '₹12,00,000 - ₹18,00,000',
    location: 'Chennai, India',
    jobType: 'Full-time',
    skills: ['ServiceNow', 'ITSM', 'JavaScript']
  },
  {
    title: 'Technical Support Lead',
    role: 'Support',
    description: 'Lead a team of support engineers resolving critical client issues.',
    requirements: ['5+ years in support', 'Leadership skills'],
    ctc: '₹7,00,000 - ₹11,00,000',
    location: 'Chennai, India (Remote)',
    jobType: 'Full-time',
    skills: ['Leadership', 'Technical Support', 'Communication']
  },
  {
    title: 'FinTech Product Manager',
    role: 'Management',
    description: 'Drive the roadmap of our new digital payment gateway.',
    requirements: ['Experience in payments/fintech', 'Agile product management'],
    ctc: '₹25,00,000 - ₹35,00,000',
    location: 'Mumbai, India',
    jobType: 'Full-time',
    skills: ['Product Management', 'FinTech', 'Agile']
  },
  {
    title: 'Quantitative Analyst',
    role: 'Finance',
    description: 'Develop pricing models for equity derivatives.',
    requirements: ['Masters in Math/Stats', 'Python and R'],
    ctc: '₹20,00,000 - ₹30,00,000',
    location: 'Mumbai, India',
    jobType: 'Full-time',
    skills: ['Quantitative Analysis', 'Derivatives', 'Python']
  },
  {
    title: 'Senior Financial Analyst',
    role: 'Finance',
    description: 'Analyze financial data and prepare forecasts for key stakeholders.',
    requirements: ['CA/MBA Finance', 'Advanced Excel capabilities'],
    ctc: '₹15,00,000 - ₹22,00,000',
    location: 'Mumbai, India',
    jobType: 'Full-time',
    skills: ['Financial Analysis', 'Excel', 'Forecasting']
  },
  {
    title: 'Operations Manager',
    role: 'Management',
    description: 'Oversee daily business operations to ensure efficiency across departments.',
    requirements: ['Strong leadership', 'Process optimization skills'],
    ctc: '₹14,00,000 - ₹18,00,000',
    location: 'Mumbai, India',
    jobType: 'Full-time',
    skills: ['Operations', 'Leadership', 'Process Optimization']
  },
  {
    title: 'Marketing Director',
    role: 'Marketing',
    description: 'Lead marketing strategies to build brand presence across India.',
    requirements: ['10+ years marketing exp', 'Proven track record'],
    ctc: '₹30,00,000 - ₹45,00,000',
    location: 'Mumbai, India',
    jobType: 'Full-time',
    skills: ['Marketing Strategy', 'Brand Management', 'Leadership']
  },
  {
    title: 'Supply Chain Analyst',
    role: 'Operations',
    description: 'Optimize logistics and manage our distribution networks globally.',
    requirements: ['Logistics background', 'Data analysis skills'],
    ctc: '₹10,00,000 - ₹15,00,000',
    location: 'Delhi, India',
    jobType: 'Full-time',
    skills: ['Supply Chain', 'Logistics', 'Analysis']
  },
  {
    title: 'Digital Marketing Expert',
    role: 'Marketing',
    description: 'Manage paid campaigns and SEO to boost online visibility.',
    requirements: ['Google Ads mastery', 'SEO/SEM experience'],
    ctc: '₹8,00,000 - ₹12,00,000',
    location: 'Delhi, India (Hybrid)',
    jobType: 'Full-time',
    skills: ['Digital Marketing', 'SEO', 'Google Ads']
  },
  {
    title: 'E-commerce Operations Head',
    role: 'Management',
    description: 'Lead end-to-end e-commerce operations including vendor management.',
    requirements: ['E-commerce experience', 'Strong negotiation skills'],
    ctc: '₹18,00,000 - ₹25,00,000',
    location: 'Delhi, India',
    jobType: 'Full-time',
    skills: ['E-commerce', 'Operations', 'Negotiation']
  },
  {
    title: 'Cybersecurity Consultant',
    role: 'Security',
    description: 'Assess enterprise risks and recommend security improvements.',
    requirements: ['CISM or CISSP', 'Risk assessment experience'],
    ctc: '₹16,00,000 - ₹24,00,000',
    location: 'Delhi, India',
    jobType: 'Full-time',
    skills: ['Cybersecurity', 'Consulting', 'Risk Assessment']
  },
  {
    title: 'HR Business Partner',
    role: 'Human Resources',
    description: 'Align HR strategies with business goals and support employee development.',
    requirements: ['MBA in HR', '5+ years HR experience'],
    ctc: '₹15,00,000 - ₹20,00,000',
    location: 'Delhi, India',
    jobType: 'Full-time',
    skills: ['HR Strategy', 'Employee Relations', 'Talent Management']
  },
  {
    title: 'Full Stack React & Node Developer',
    role: 'Engineering',
    description: 'Develop scalable web applications for a fast-growing startup.',
    requirements: ['MERN stack proficiency', '3+ years experience'],
    ctc: '₹12,00,000 - ₹18,00,000',
    location: 'Hyderabad, India',
    jobType: 'Full-time',
    skills: ['React', 'Node.js', 'MongoDB']
  },
  {
    title: 'Machine Learning Engineer',
    role: 'AI/ML',
    description: 'Build predictive models and AI-driven solutions.',
    requirements: ['Python, TensorFlow or PyTorch', 'Masters in CS or Math'],
    ctc: '₹18,00,000 - ₹25,00,000',
    location: 'Hyderabad, India',
    jobType: 'Full-time',
    skills: ['Python', 'Machine Learning', 'TensorFlow']
  },
  {
    title: 'Network Service Administrator',
    role: 'IT',
    description: 'Maintain and secure enterprise-grade networks.',
    requirements: ['CCNA Certification', 'Experience with firewalls'],
    ctc: '₹7,00,000 - ₹10,00,000',
    location: 'Hyderabad, India',
    jobType: 'Full-time',
    skills: ['Networking', 'Security', 'Cisco']
  },
  {
    title: 'International Sales Associate',
    role: 'Sales',
    description: 'Drive outward sales for our SaaS products globally.',
    requirements: ['Excellent communication', 'Night shift availability'],
    ctc: '₹8,00,000 - ₹12,00,000',
    location: 'Hyderabad, India',
    jobType: 'Full-time',
    skills: ['B2B Sales', 'Communication', 'SaaS']
  },
  {
    title: 'IT Technical Recruiter',
    role: 'Human Resources',
    description: 'Source and hire top engineering talent for various teams.',
    requirements: ['2+ years IT recruitment', 'Strong negotiation'],
    ctc: '₹6,00,000 - ₹9,00,000',
    location: 'Hyderabad, India',
    jobType: 'Full-time',
    skills: ['Sourcing', 'Interviewing', 'Recruitment']
  },
  {
    title: 'Senior Data Scientist',
    role: 'Data',
    description: 'Lead a team of data analysts to uncover business insights.',
    requirements: ['5+ years data science', 'SQL & Python expertise'],
    ctc: '₹20,00,000 - ₹28,00,000',
    location: 'Chennai, India',
    jobType: 'Full-time',
    skills: ['Data Science', 'Python', 'SQL']
  },
  {
    title: 'Angular Frontend Developer',
    role: 'Engineering',
    description: 'Migrate legacy frontends to modern Angular architectures.',
    requirements: ['Expertise in Angular 14+', 'TypeScript'],
    ctc: '₹11,00,000 - ₹16,00,000',
    location: 'Chennai, India',
    jobType: 'Full-time',
    skills: ['Angular', 'TypeScript', 'RxJS']
  },
  {
    title: 'Customer Success Specialist',
    role: 'Support',
    description: 'Ensure client adoption and satisfaction using our platform.',
    requirements: ['Strong empathy', 'Prior b2b success experience'],
    ctc: '₹7,50,000 - ₹11,00,000',
    location: 'Chennai, India',
    jobType: 'Full-time',
    skills: ['Customer Success', 'Communication', 'CRM']
  },
  {
    title: 'Business Development Manager',
    role: 'Management',
    description: 'Expand our market share in the Southern India region.',
    requirements: ['MBA in Marketing', 'Field sales experience'],
    ctc: '₹14,00,000 - ₹20,00,000',
    location: 'Chennai, India',
    jobType: 'Full-time',
    skills: ['Business Development', 'Sales Strategy', 'Networking']
  },
  {
    title: 'Principal DevOps Engineer',
    role: 'Engineering',
    description: 'Architect multi-cloud deployment automation frameworks.',
    requirements: ['Kubernetes/Docker expert', '7+ years DevOps'],
    ctc: '₹22,00,000 - ₹32,00,000',
    location: 'Chennai, India',
    jobType: 'Full-time',
    skills: ['DevOps', 'AWS', 'Kubernetes']
  },
  {
    title: 'Senior Product Designer',
    role: 'Design',
    description: 'Lead design systems creation for our finance apps.',
    requirements: ['5+ years UI/UX', 'Financial app experience'],
    ctc: '₹16,00,000 - ₹24,00,000',
    location: 'Mumbai, India',
    jobType: 'Full-time',
    skills: ['Prototyping', 'Figma', 'UX Research']
  },
  {
    title: 'Lead Android Developer',
    role: 'Engineering',
    description: 'Build native Android apps with millions of active users.',
    requirements: ['Kotlin mastery', 'Knowledge of Android architecture components'],
    ctc: '₹18,00,000 - ₹26,00,000',
    location: 'Mumbai, India',
    jobType: 'Full-time',
    skills: ['Android', 'Kotlin', 'Mobile Development']
  },
  {
    title: 'Wealth Manager',
    role: 'Finance',
    description: 'Guide High Net-Worth Individuals with their investment portfolios.',
    requirements: ['CFP certification', 'Client management skills'],
    ctc: '₹15,00,000 - ₹25,00,000',
    location: 'Mumbai, India',
    jobType: 'Full-time',
    skills: ['Wealth Management', 'Finance', 'Advisory']
  },
  {
    title: 'Investment Banking Analyst II',
    role: 'Finance',
    description: 'Conduct due diligence and financial modeling for M&As.',
    requirements: ['2+ years IB experience', 'Advanced valuation skills'],
    ctc: '₹22,00,000 - ₹35,00,000',
    location: 'Mumbai, India',
    jobType: 'Full-time',
    skills: ['Financial Modeling', 'Valuation', 'M&A']
  },
  {
    title: 'Senior HR Executive',
    role: 'Human Resources',
    description: 'Manage payroll, compliance, and employee grievances.',
    requirements: ['Knowledge of Indian labor laws', '3+ years HR'],
    ctc: '₹8,00,000 - ₹12,00,000',
    location: 'Mumbai, India',
    jobType: 'Full-time',
    skills: ['Payroll', 'Compliance', 'HR Management']
  },
  {
    title: 'Senior SEO Specialist',
    role: 'Marketing',
    description: 'Drive organic traffic through on-page and off-page SEO strategies.',
    requirements: ['Proven track record improving search rankings', 'Ahrefs/SEMrush'],
    ctc: '₹9,00,000 - ₹14,00,000',
    location: 'Delhi, India',
    jobType: 'Full-time',
    skills: ['SEO', 'Analytics', 'Content Strategy']
  },
  {
    title: 'Creative Graphic Designer',
    role: 'Design',
    description: 'Design key visual assets for our ad campaigns.',
    requirements: ['Adobe Creative Suite', 'Strong visual portfolio'],
    ctc: '₹6,00,000 - ₹9,00,000',
    location: 'Delhi, India',
    jobType: 'Full-time',
    skills: ['Illustrator', 'Photoshop', 'Branding']
  },
  {
    title: 'Head of Logistics',
    role: 'Operations',
    description: 'Oversee last-mile delivery operations across North India.',
    requirements: ['7+ years supply chain management', 'Leadership'],
    ctc: '₹15,00,000 - ₹22,00,000',
    location: 'Delhi, India',
    jobType: 'Full-time',
    skills: ['Logistics', 'Operations', 'Supply Chain']
  },
  {
    title: 'Senior Content Writer',
    role: 'Content',
    description: 'Produce high-quality technical blogs and thought leadership articles.',
    requirements: ['Impeccable English', 'B2B SaaS writing experience'],
    ctc: '₹7,00,000 - ₹11,00,000',
    location: 'Delhi, India',
    jobType: 'Full-time',
    skills: ['Writing', 'Copywriting', 'SEO']
  },
  {
    title: 'B2B Enterprise Sales Consultant',
    role: 'Sales',
    description: 'Identify and close high-value deals with enterprise clients.',
    requirements: ['Experience consultative selling', 'Strong professional network'],
    ctc: '₹12,00,000 - ₹18,00,000',
    location: 'Delhi, India',
    jobType: 'Full-time',
    skills: ['B2B Sales', 'Enterprise Sales', 'Negotiation']
  }
];

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://localhost:27017/jobportal';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    // Clear existing global mock data (optional depending on if user wants to keep their manual entries, 
    // but we will just add them or wipe the db. Let us wipe to ensure clean state.)
    await Job.deleteMany({});
    await User.deleteMany({});
    console.log('✅ Cleared previous database entries');

    // Seed Recruiters
    const createdRecruiters = [];
    for (const recData of recruiters) {
      const user = new User(recData);
      await user.save();
      createdRecruiters.push(user);
    }
    console.log(`✅ Seeded ${createdRecruiters.length} recruiters`);

    // Add exactly one Student for easy login testing
    const student = new User({
      name: 'Test Student',
      email: 'student@example.com',
      password: 'password123',
      role: 'student',
      education: 'BTech Computer Science',
      skills: ['React', 'NodeJS', 'C++']
    });
    await student.save();
    console.log('✅ Seeded 1 student user (student@example.com / password123)');

    // Seed Jobs, distributing them among recruiters
    const extendedJobs = [...jobs];
    while (extendedJobs.length < 5050) {
      const template = jobs[Math.floor(Math.random() * jobs.length)];
      extendedJobs.push({
        ...template,
        title: `${template.title} - Opening #${extendedJobs.length + 1}`
      });
    }

    const jobsWithRecruiter = extendedJobs.map((job, index) => {
      // Rotate among the 3 recruiters
      const recruiterId = createdRecruiters[index % createdRecruiters.length]._id;
      return { ...job, recruiter: recruiterId };
    });

    // Chunk the inserts to prevent massive bulk write errors if strictly enforced by mongo configuration, though mongoose handles it well
    await Job.insertMany(jobsWithRecruiter);
    console.log(`✅ Seeded ${jobsWithRecruiter.length} jobs worldwide!`);

    console.log('🎉 Seeding successfully completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding Error: ', error);
    process.exit(1);
  }
};

seedDatabase();
