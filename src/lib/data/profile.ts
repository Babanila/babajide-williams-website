import facebook from '$lib/images/facebook.svg';
import github from '$lib/images/github.svg';
import instagram from '$lib/images/instagram.svg';
import linkedin from '$lib/images/linkedin.svg';
import type { ProfileType, ProfileSocials, SocialType } from './types';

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
	{ name: 'linkedin', icon: linkedin, link: 'https://www.linkedin.com/in/babanila/' },
	{ name: 'facebook', icon: facebook, link: 'https://www.facebook.com/Babanila/' },
	{ name: 'instagram', icon: instagram, link: 'https://www.instagram.com/babanila/' }
];

export const exploreInfo: SocialType[] = [
	{ name: 'Explore Projects', icon: 'ArrowUpRight', iconPosition: 'left' },
	{ name: 'Download CV', icon: 'Download', iconPosition: 'left' },
	{ name: 'Get in touch', icon: 'Email', iconPosition: 'left' }
];

export type { ProfileType, ProfileSocials, SocialType };
