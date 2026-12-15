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

export type ExperienceType = {
	title: string;
	company: string;
	period: string;
	location: string;
	points: string[];
};

export type SkillGroupsType = {
	title: string;
	items: string[];
}[];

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
