import projectAmucad from '$lib/images/project-amucad.webp';
import projectDesignSystem from '$lib/images/project-design-system.webp';
import projectEcommerce from '$lib/images/project-ecommerce.webp';
import projectHealthHero from '$lib/images/project-healthhero.webp';
import projectLongcovid from '$lib/images/project-longcovid.webp';
import projectNorthio from '$lib/images/project-northio.webp';
import projectRuleEngine from '$lib/images/project-rule-engine.webp';
import type { Project } from './types';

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

export type { Project };
