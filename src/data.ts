import facebook from '$lib/images/facebook.svg';
import github from '$lib/images/github.svg';
import instagram from '$lib/images/instagram.svg';
import linkedln from '$lib/images/linkedin.svg';
import projectAmucad from '$lib/images/project-amucad.webp';
import projectDesignSystem from '$lib/images/project-design-system.webp';
import projectEcommerce from '$lib/images/project-ecommerce.webp';
import projectHealthHero from '$lib/images/project-healthhero.webp';
import projectLongcovid from '$lib/images/project-longcovid.webp';
import projectNorthio from '$lib/images/project-northio.webp';
import projectRuleEngine from '$lib/images/project-rule-engine.webp';

export type Status = 'idle' | 'sending' | 'sent';

export type SocialType = {
	name: string;
	icon: string;
	iconPosition?: 'left' | 'right';
	link?: string | undefined;
};

export type PortfolioItem = {
	title: string;
	serviceType: string;
	date: string;
	imageUrl: string;
	gitUrl: string;
};

export type ProfileSocials = {
	[key: string]: string;
};

export type ProfileType = {
	name: string;
	shortName: string;
	nickname: string;
	role: string;
	location: string;
	availability: string;
	experience: string;
	email: string;
	phone: string;
	headline: string;
	intro: string;
	value: string;
	selectedWorkTitle: string;
	selectedWorkHeading: string;
	selectedWorkDescription: string;
	experienceTitle: string;
	experienceHeading: string;
	skillTitle: string;
	skillHeading: string;
	footerNote: string;
	socials: ProfileSocials;
};

export const profile: ProfileType = {
	name: 'Babajide Williams',
	shortName: 'BW',
	nickname: 'Babanila',
	role: 'Senior Software Engineer',
	location: 'Berlin, Germany',
	availability: 'Available for work',
	email: 'babanila@yahoo.com',
	phone: '+49 176 301 720 22',
	experience: '10+ years experience',
	headline: 'Engineering exceptional digital experiences through thoughtful software development.',
	intro:
		"I'm Babajide Williams, a Senior Software Engineer specialising in frontend architecture, React, TypeScript and scalable web applications.",
	value:
		'I turn complex problems into intuitive, high-performance digital products, combining strong engineering practices with a user-first mindset.',
	selectedWorkTitle: 'Selected work',
	selectedWorkHeading: 'Products built with intent.',
	selectedWorkDescription:
		'A selection of platforms I’ve architected and delivered, spanning consumer healthcare, logistics, design systems, and data analytics.',
	experienceTitle: 'Experience',
	experienceHeading: 'A decade of shipping at scale.',
	skillTitle: 'Capabilities',
	skillHeading: 'The craft I bring to a team.',
	footerNote: 'All rights reserved.',
	socials: {
		github: 'https://github.com',
		linkedin: 'https://www.linkedin.com',
		x: 'https://x.com'
	}
};

export const profleTags: { label: string; accent?: boolean }[] = [
	{ label: 'Senior Software Engineer', accent: true },
	{ label: 'Berlin, Germany' },
	{ label: '10+ years experience' }
];

export const infos: (keyof ProfileType)[] = ['email', 'location'];

export const socials: SocialType[] = [
	{ name: 'github', icon: github, link: 'https://github.com/babanila' },
	{ name: 'linkedin', icon: linkedln, link: 'https://www.linkedin.com/in/babanila/' },
	{ name: 'facebook', icon: facebook, link: 'https://www.facebook.com/Babanila/' },
	{ name: 'instagram', icon: instagram, link: 'https://www.instagram.com/babanila/' }
];

export const exploreInfo: SocialType[] = [
	{ name: 'Explore Projects', icon: 'ArrowUpRight', iconPosition: 'left' },
	{ name: 'Download CV', icon: 'Download', iconPosition: 'left' },
	{ name: 'Get in touch', icon: 'Email', iconPosition: 'left' }
];

export type Project = {
	id: string;
	title: string;
	year: string;
	role: string;
	summary: string;
	description: string;
	tags: string[];
	image: string;
	impact: string;
};

export const projects: Project[] = [
	{
		id: 'healthhero',
		title: 'HealthHero',
		year: '2024',
		role: 'Senior Frontend Developer',
		summary:
			'A digital healthcare platform connecting patients with doctors through seamless online consultations and healthcare services.',
		description:
			'Architected and developed high-performance, user-centric healthcare applications using React and TypeScript. Contributed to the patient consultation platform and internal OPS administration system, enabling doctors to manage registrations and monitor patient consultation journeys. Improved OPS performance by 20%, optimized application bundles, and developed a reusable component library adopted across five websites.',
		tags: ['React', 'TypeScript', 'Next.js', 'REST APIs', 'Design System'],
		image: projectHealthHero,
		impact: '20% faster OPS · 5 websites using shared UI components'
	},
	{
		id: 'northio',
		title: 'North.io',
		year: '2022',
		role: 'Frontend Developer',
		summary:
			'An advanced geospatial platform transforming complex location-based data into interactive visual experiences.',
		description:
			'Contributed to the development of sophisticated geospatial applications with interactive WebGL-based visualizations. Built frontend experiences for exploring and interpreting complex geographical datasets, focusing on rendering performance, responsive interactions, and scalable application architecture.',
		tags: ['JavaScript', 'React', 'WebGL', 'Geospatial', 'Data Visualization'],
		image: projectNorthio,
		impact: 'Interactive geospatial visualization · WebGL rendering'
	},
	{
		id: 'amucad',
		title: 'AMUCAD',
		year: '2022',
		role: 'Frontend Developer',
		summary:
			'An AI-powered decision support system designed to improve the identification and management of marine munitions.',
		description:
			'Contributed to the development of an AI-driven decision support application for marine munitions detection and assessment. Worked on frontend application experiences that made complex technical data and analytical insights more accessible to users, translating sophisticated workflows into usable interfaces.',
		tags: ['React', 'JavaScript', 'AI', 'Data Visualization', 'Web Applications'],
		image: projectAmucad,
		impact: 'AI-assisted decision support · Complex data interfaces'
	},
	{
		id: 'long-covid',
		title: 'Long COVID App',
		year: '2024',
		role: 'Senior Frontend Developer',
		summary:
			'A digital health application supporting Long COVID assessment through structured questionnaires and configurable medical rules.',
		description:
			'Collaborated on the architecture and implementation of a digital health application focused on Long COVID assessment. Contributed to the questionnaire experience and configurable Rule Engine, enabling complex medical assessment workflows through structured questions, conditional logic, and reusable application components.',
		tags: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'Rule Engine'],
		image: projectLongcovid,
		impact: 'Configurable questionnaire workflows · Reusable rule engine'
	},
	{
		id: 'fern-arzt-rule-engine',
		title: 'Healthcare Rule Engine',
		year: '2024',
		role: 'Senior Frontend Developer',
		summary:
			'A configurable questionnaire and rule engine powering dynamic healthcare assessments and patient journeys.',
		description:
			'Developed and maintained configurable questionnaire experiences and rule-driven workflows for healthcare applications. Implemented reusable frontend components, integrated REST APIs, and helped translate complex business and medical requirements into flexible software solutions.',
		tags: ['React', 'TypeScript', 'Node.js', 'REST APIs', 'Business Logic'],
		image: projectRuleEngine,
		impact: 'Reusable assessment logic · Dynamic healthcare workflows'
	},
	{
		id: 'design-system',
		title: 'Reusable UI Design System',
		year: '2024',
		role: 'Senior Frontend Developer',
		summary:
			'A shared component ecosystem designed to deliver consistent user experiences across multiple healthcare products.',
		description:
			'Designed and developed a reusable UI component library using React and TypeScript. Established consistent interface patterns, reusable components, and maintainable frontend foundations adopted across five websites and multiple applications. Improved development consistency and reduced duplication across product teams.',
		tags: ['React', 'TypeScript', 'Storybook', 'Sass', 'Design System'],
		image: projectDesignSystem,
		impact: '5 websites · Shared component architecture'
	},
	{
		id: 'ecommerce-platforms',
		title: 'E-commerce & CMS Platforms',
		year: '2020',
		role: 'Software Engineer',
		summary:
			'Modern e-commerce, content management, and customer-facing platforms built for performance and scalability.',
		description:
			'Developed modern websites and digital platforms using React, Gatsby, GraphQL, and Sanity CMS. Built reusable frontend components, integrated content APIs, and delivered responsive user experiences for e-commerce, CRM, and content-driven applications.',
		tags: ['React', 'Gatsby', 'GraphQL', 'Sanity CMS', 'JavaScript'],
		image: projectEcommerce,
		impact: 'Headless CMS · GraphQL integration · Reusable UI'
	}
];

export const about = {
	title: 'About',
	headline: 'A user-first engineer who still cares about the internals.',
	descriptions: [
		'I grew up in Lagos, where I began building for the web, and later worked in Dubai before moving to Germany to pursue my master’s degree. After completing my studies, I began working in Germany and am now based in Berlin. With over 10 years of experience in software engineering, I build reliable, user-centered web applications across frontend and full-stack development.',
		'Today I specialise in React and TypeScript, building reusable interfaces, improving performance, and helping codebases stay maintainable as products and teams grow. I’ve worked across healthcare, geospatial tools, and other digital products, and I care about how thoughtful engineering helps teams deliver better experiences.',
		'Outside of work, I’m passionate about sharing knowledge and supporting the next generation of technology professionals. I enjoy teaching young people software development and coding, as well as mentoring engineers as they progress towards senior roles. I also value taking evening walks along the Spree to unwind and recharge. On weekends, I enjoy playing football and watching science fiction films.'
	]
};

export const stats = [
	{ value: '10+', label: 'Years shipping software' },
	{ value: '40+', label: 'Products and platforms' },
	{ value: '15', label: 'Young people taught and engineers mentored' },
	{ value: 'Berlin', label: 'Based in Germany' }
];

export type ExperienceType = {
	title: string;
	company: string;
	period: string;
	location: string;
	points: string[];
};

export const experience: ExperienceType[] = [
	{
		company: 'HealthHero GmbH',
		title: 'Senior Frontend Developer',
		period: '2021 — Present',
		location: 'Berlin',
		points: [
			'Creating advanced software solutions and web applications using React, Nextjs, TypeScript, JavaScript, Nodejs, HTML5, CSS3/SASS/LESS, Cypress, Jest, and Storybook, including developing a UI components library.',
			'By enhancing user accessibility on websites, I significantly improved the user experience.',
			'Implemented test-driven development (TDD) practices to guide the development process and ensure robust, maintainable code.',
			'Utilized React Testing Library to perform component-level testing, creating and executing test cases that focus on user interactions, rendering logic, and component state to ensure individual React components function as expected in isolation.',
			'Integrated Cypress tests into the continuous integration (CI) pipeline, ensuring that component tests run automatically on every commit, helping to catch regressions early in the development process.',
			'Developed the Long-Covid-App and the Questionnaire Rule Engine tool.',
			'My optimization efforts resulted in a 200% increase in website speed, a 10% reduction in bundle size, and a reduction in hacker attacks from 2.0% to 0.02%.'
		]
	},
	{
		company: 'North.io GmbH (EGEOS GmbH)',
		title: 'Frontend Engineer',
		period: '2020 — 2021',
		location: 'Berlin',
		points: [
			'Created software solutions and different web applications for clients using frameworks and technologies like React, Gatsby, Hugo, TypeScript, JavaScript, Nodejs, HTML5, Tailwind, CSS3/SASS/LESS, Cypress, Jest, and Storybook, including developing a UI components library.',
			'Transforming design assets from Photoshop, Figma, and wireframes into fully responsive, pixel-perfect, functional, and mobile-friendly web pages.',
			'Contributed to the development and maintenance of AMUCAD’s AI-driven Decision Support System (DSS) website for marine munitions. The system processes extensive data from various sources, such as scientific research, munitions management, and legal frameworks, to assist maritime and environmental administrators in making well-informed decisions.',
			'Designed and implemented a user interface that enables stakeholders to easily access and interpret complex underwater survey data, enhancing the usability and impact of the Daimon project.',
			'Leveraging the power of WebGL to render complex geospatial data in real-time, allowing for smooth and responsive user interactions, even with large datasets.',
			'Led the frontend development of a web-based tool that integrates complex geospatial data, providing users with an intuitive interface to analyze and visualize environmental and infrastructure data.',
			'Optimized the performance and usability of the diagram generation process, ensuring that large and complex projects could be visualized efficiently without compromising on detail or clarity.',
			'Led the migration of the project development tool from Webpack to Vite, enhancing development speed and improving build performance.',
			'The optimization of websites resulted in a 300% increase in speed.'
		]
	},
	{
		company: 'Daizu GmbH',
		title: 'Software Engineer',
		period: '2019 — 2020',
		location: 'Berlin',
		points: [
			'Developed questionnaire app, e-commerce, CRM and blog-post website using using technologies such as React, Gatsby, GraphQL, CMS(Sanity), JavaScript, HTML, style-components and pure CSS.',
			'Converting design assets from Figma and wireframes into fully responsive, functional, and mobile-optimized websites.',
			'Integrating RESTful APIs and collaborating with backend systems.',
			'Emphasized testing components from the user’s perspective by simulating real-world scenarios, such as clicking buttons, filling out forms, and navigating through UI elements.',
			'Developed and maintained unit tests to ensure the accuracy and reliability of individual components and functions within the application.',
			'Implemented advanced techniques such as code splitting, tree shaking, and dynamic imports to minimize unnecessary code in the final bundle.',
			'Refactored codebase to achieve a 30% reduction in bundle size.'
		]
	},
	{
		company: 'Commercetools GmbH',
		title: 'Software Engineer',
		period: '2015 — 2018',
		location: 'Berlin',
		points: [
			'Developed innovative API solutions using Node.js, CoffeeScript, REST, and GraphQL to create various modules that support modern microservice-based architecture for clients, such as Category Export and Resource Deleter.',
			'Built full websites and individual web pages for various clients.',
			'Utilized testing frameworks such as Jest, Mocha to write automated unit tests, achieving high code coverage and early detection of defects.',
			'Performed integration tests to validate the interactions between different modules and services, ensuring smooth communication and consistent data flow throughout the system.',
			'Designed and executed end-to-end (E2E) tests to verify the full functionality of web applications, covering everything from the user interface to the backend systems.'
		]
	},
	{
		company: 'Bliss Energy Nig. Ltd.',
		title: 'Software Developer',
		period: '2015 — 2018',
		location: 'Lagos',
		points: [
			'Developed innovative software solutions using vanilla JavaScript, HTML, and CSS.',
			'Built and maintained websites using jQuery, React, JavaScript, HTML, and CSS.',
			"Played a key role in establishing the company's network infrastructure to support business development and growth.",
			"Conducted market research to identify demand for the company's products and services.",
			'Identified and pursued business development opportunities to drive growth.'
		]
	}
];

export type SkillGroupsType = {
	title: string;
	items: string[];
}[];

export const skillGroups: SkillGroupsType = [
	{
		title: 'Architecture',
		items: [
			'Frontend architecture',
			'Design systems',
			'Micro-frontends',
			'Performance',
			'Accessibility'
		]
	},
	{
		title: 'Languages & runtime',
		items: ['TypeScript', 'JavaScript', 'HTML & CSS', 'Node.js', 'GraphQL']
	},
	{
		title: 'Product surface',
		items: ['React', 'Next.js', 'Testing Library', 'Playwright', 'Storybook']
	},
	{
		title: 'How I work',
		items: [
			'Staff-level communication',
			'Mentorship',
			'Product thinking',
			'Technical writing',
			'Hiring'
		]
	}
];

export type ContactType = {
	title: string;
	headline: string;
	description: string;
	sentHeadline: string;
	sentMessage: string;
	resetButton: string;
	nameLabel: string;
	namePlaceholder: string;
	emailLabel: string;
	emailPlaceholder: string;
	textareaLabel: string;
	textareaPlaceholder: string;
	buttonMessage: string;
	sendingMessage: string;
	fieldError: string;
	emailError: string;
	resultError: string;
	formFailedError: string;
};

export const contact: ContactType = {
	title: 'Contact',
	headline: 'Let’s build something that feels inevitable.',
	description:
		'I am currently open to senior frontend roles, architecture consulting, and select product collaborations. Berlin-based, remote-friendly across Europe.',
	sentHeadline: 'Message received.',
	sentMessage:
		'Thank you - I read every note personally and typically reply within two working days.',
	resetButton: 'Send another',
	nameLabel: 'Name',
	namePlaceholder: 'Your name',
	emailLabel: 'Email',
	emailPlaceholder: 'you@company.com',
	textareaLabel: 'Message',
	textareaPlaceholder: 'What are you building?',
	buttonMessage: 'Send message',
	sendingMessage: 'sending',
	fieldError: 'Please fill in every field.',
	emailError: 'That email does not look quite right.',
	resultError: 'Something went wrong.',
	formFailedError: 'Unable to submit the form. Please try again.'
};
