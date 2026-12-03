import chat from '$lib/images/chat.svg';
import facebook from '$lib/images/facebook.svg';
import github from '$lib/images/github.svg';
import instagram from '$lib/images/instagram.svg';
import linkedln from '$lib/images/linkedin.svg';
import note from '$lib/images/note.svg';
import recipe from '$lib/images/recipe.svg';
import schedule from '$lib/images/schedule.svg';
import search from '$lib/images/search_icon.svg';
import video from '$lib/images/video.svg';
import vote from '$lib/images/voting-box.png';
import weather from '$lib/images/weather.svg';

export type Status = 'idle' | 'sending' | 'sent';

export type SocialType = {
	name: string;
	icon: string;
	iconPosition?: 'left' | 'right';
	link?: string | undefined;
};

export type ExperienceType = {
	title: string;
	company: string;
	location: string;
	date: string;
	descriptions: string[];
};

export type ProjectType = {
	title: string;
	descriptions: string[];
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

export const experienceDetails: ExperienceType[] = [
	{
		title: 'Senior Frontend Developer',
		company: 'HealthHero GmbH',
		location: 'Berlin, Germany',
		date: 'Sept, 2021 — Present',
		descriptions: [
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
		title: 'Frontend Developer',
		company: 'North.io GmbH (EGEOS GmbH)',
		location: 'Kiel, Germany',
		date: 'Oct, 2020 — Sept, 2021',
		descriptions: [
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
		title: 'Software Engineer',
		company: 'Daizu GmbH',
		location: 'Berlin, Germany',
		date: 'June, 2019 — June, 2020',
		descriptions: [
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
		title: 'Software Engineer',
		company: 'Commercetools GmbH',
		location: 'Berlin, Germany',
		date: 'June, 2018 — June, 2019',
		descriptions: [
			'Developed innovative API solutions using Node.js, CoffeeScript, REST, and GraphQL to create various modules that support modern microservice-based architecture for clients, such as Category Export and Resource Deleter.',
			'Built full websites and individual web pages for various clients.',
			'Utilized testing frameworks such as Jest, Mocha to write automated unit tests, achieving high code coverage and early detection of defects.',
			'Performed integration tests to validate the interactions between different modules and services, ensuring smooth communication and consistent data flow throughout the system.',
			'Designed and executed end-to-end (E2E) tests to verify the full functionality of web applications, covering everything from the user interface to the backend systems.'
		]
	},
	{
		title: 'Software Developer',
		company: 'Bliss Energy Nig. Ltd.',
		location: 'Lagos, Nigeria',
		date: 'May, 2015 — May, 2018',
		descriptions: [
			'Developed innovative software solutions using pure JavaScript, HTML, and CSS, and created various websites utilizing vanilla JavaScript, jQuery, React, HTML, and CSS.',
			"Played a key role in setting up the network that enhanced the company's development and growth.",
			"Initiated market research studies to identify demand for the company's products or services and captured business development opportunities to capitalize on them."
		]
	},
	{
		title: 'System Administrator',
		company: 'Emirates Flight Catering',
		location: 'Dubai, United Arab Emirates',
		date: 'May, 2012 — May, 2015',
		descriptions: [
			'I was responsible for setting up and maintaining Windows Server 2012, managing and configuring routers and switches during network setup, and overseeing user account management.',
			'Handled the installation, updating, and maintenance of software on office equipment, including computer systems, routers, and switches.'
		]
	},
	{
		title: 'Network Administrator',
		company: 'Yemshba Telephone Network',
		location: 'Ogun, Nigeria',
		date: 'March, 2010 — Sept, 2012',
		descriptions: [
			'I was responsible for setting up and maintaining Windows Server 2008, managing user accounts, and overseeing the installation, updating, and maintenance of software on company systems.',
			'Handled the installation and upkeep of office equipment, including computer systems, routers, and switches.'
		]
	}
];

export const projectDetails: ProjectType[] = [
	{
		title: 'HealthHero GmbH',
		descriptions: [
			`Led the frontend development of Fernarzt's Long COVID support platform, designed to provide comprehensive telemedicine services to individuals recovering from Long COVID, particularly those insured under various health plans. (https://www.fernarzt.com/long-covid/fuer-versicherte).`,
			`Led the development of the Fernarzt Rule Engine, a flexible rule-based system designed to automate decision-making processes for medical assessments. By implementing a configurable rule engine and a clean, modular architecture, I simplified the creation of new rules and ensured that updates could be made easily without disrupting the system, providing a scalable solution for handling complex medical evaluation protocols.`
		]
	},
	{
		title: 'North.io GmbH',
		descriptions: [
			`Contributed to the development of Daimon and Daimon2 Project, an innovative initiative focused on maritime safety and environmental protection, by enhancing the monitoring and management of underwater munitions through a web-based application. These tools provided users with intuitive access to critical data, improving the efficiency of munitions tracking and environmental protection efforts.(http://www.daimonproject.com, https://www.amucad.org/daimon)`,
			`Contributed to ErPad project which utilizes AI technologies like neural networks and GPU-based calculations for the automated extraction and connection of historical documents, making it easier to analyze large amounts of archival data based on geographic, temporal, and thematic relationships. (https://www.amucad.org/erpad)`,
			`Contributed to the frontend development of a geospatial data analysis tool for North.io, providing users with an intuitive interface to visualize environmental and infrastructure data, and contributed to AMUCAD’s AI-powered Decision Support System (DSS) for marine munitions, facilitating data-driven decision-making for maritime safety and environmental protection.(https://www.amucad.org)`
		]
	},
	{
		title: 'Daizu GmbH',
		descriptions: [
			`Spearheaded the redesign and enhancement of the Sleep.ink e-commerce platform, focused on promoting and selling natural sleep aids and wellness products. (https://sleep.ink)`,
			`Led the development of a comprehensive questionnaire app for BesserSchlafen, aimed at improving customer engagement by helping users identify personalized sleep solutions based on their individual needs and habits. (https://besserschlafen.de)`
		]
	}
];

export const portfolioItems: PortfolioItem[] = [
	{
		title: 'Recipe',
		serviceType: 'backend',
		date: 'Aug 21, 2024',
		imageUrl: recipe,
		gitUrl: 'https://github.com/Babanila/recipe'
	},
	{
		title: 'Video App',
		serviceType: 'full',
		date: 'Jun 3, 2024',
		imageUrl: video,
		gitUrl: 'https://github.com/Babanila/vonage-video-app'
	},
	{
		title: 'Note App',
		serviceType: 'full',
		date: 'Oct 4, 2023',
		imageUrl: note,
		gitUrl: 'https://github.com/Babanila/note-app'
	},
	{
		title: 'Scheduling App',
		serviceType: 'full',
		date: 'Feb 16, 2023',
		imageUrl: schedule,
		gitUrl: 'https://github.com/Babanila/scheduling-app'
	},
	{
		title: 'Search Service',
		serviceType: 'backend',
		date: 'Jun 16, 2020',
		imageUrl: search,
		gitUrl: 'https://github.com/Babanila/search-service'
	},
	{
		title: 'Chat App',
		serviceType: 'frontend',
		date: 'Sep 22, 2019',
		imageUrl: chat,
		gitUrl: 'https://github.com/Babanila/chat-app'
	},
	{
		title: 'Voting App',
		serviceType: 'frontend',
		date: 'Oct 21, 2019',
		imageUrl: vote,
		gitUrl: 'https://github.com/Babanila/voting-app'
	},
	{
		title: 'Weather App',
		serviceType: 'frontend',
		date: 'Nov 15, 2019',
		imageUrl: weather,
		gitUrl: 'https://github.com/Babanila/fut-weather-app'
	}
];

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
