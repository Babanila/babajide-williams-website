import { render, screen, fireEvent } from '@testing-library/svelte';
import { expect, test } from 'vitest';
import Work from '$lib/components/Work.svelte';
import type { ProfileType, Project } from '$lib/data/types';

const mockProfile: ProfileType = {
	name: 'Test User',
	shortName: 'TU',
	nickname: 'Test',
	role: 'Engineer',
	location: 'Test City',
	availability: 'Available',
	experience: '5+ years',
	email: 'test@test.com',
	phone: '+1 000 000 0000',
	headline: 'Headline',
	intro: 'Intro',
	value: 'Value',
	selectedWorkTitle: 'Selected work',
	selectedWorkHeading: 'Products built with intent.',
	selectedWorkDescription: 'A selection of platforms.',
	experienceTitle: 'Experience',
	experienceHeading: 'Exp Heading',
	skillTitle: 'Skills',
	skillHeading: 'Skills Heading',
	footerNote: 'All rights reserved.',
	socials: { github: 'https://github.com' }
};

const mockProjects: Project[] = [
	{
		id: 'healthhero',
		title: 'HealthHero',
		year: '2024',
		role: 'Senior Frontend Developer',
		summary: 'A digital healthcare platform.',
		description: 'Detailed description of HealthHero.',
		tags: ['React', 'TypeScript'],
		image: '/images/optimized/project-healthhero.webp',
		impact: '20% faster OPS'
	},
	{
		id: 'northio',
		title: 'North.io',
		year: '2022',
		role: 'Frontend Developer',
		summary: 'A geospatial platform.',
		description: 'Detailed description of North.io.',
		tags: ['JavaScript', 'WebGL'],
		image: '/images/optimized/project-northio.webp',
		impact: 'WebGL rendering'
	}
];

test('renders all project cards', () => {
	render(Work, { props: { profile: mockProfile, projects: mockProjects } });

	expect(screen.getByText(mockProfile.selectedWorkTitle)).toBeInTheDocument();
	expect(screen.getByText(mockProfile.selectedWorkHeading)).toBeInTheDocument();

	mockProjects.forEach((project) => {
		expect(screen.getByText(project.title)).toBeInTheDocument();
		expect(screen.getByText(project.year)).toBeInTheDocument();
		expect(screen.getByText(project.role)).toBeInTheDocument();
		expect(screen.getByText(project.summary)).toBeInTheDocument();
		expect(screen.getByText(project.impact)).toBeInTheDocument();
		project.tags.forEach((tag) => {
			expect(screen.getByText(tag)).toBeInTheDocument();
		});
	});
});

test('dispatches open event when preview button is clicked', () => {
	const openedProjects: Project[] = [];

	render(Work, {
		props: {
			profile: mockProfile,
			projects: mockProjects,
			onOpen: (project: Project) => {
				openedProjects.push(project);
			}
		}
	});

	const button = screen.getByRole('button', {
		name: `View case study for ${mockProjects[0].title}`
	});
	fireEvent.click(button);

	expect(openedProjects).toHaveLength(1);
	expect(openedProjects[0]).toEqual(mockProjects[0]);
});

test('dispatches open event when View case button is clicked', () => {
	const openedProjects: Project[] = [];

	render(Work, {
		props: {
			profile: mockProfile,
			projects: mockProjects,
			onOpen: (project: Project) => {
				openedProjects.push(project);
			}
		}
	});

	const viewCaseButtons = screen.getAllByRole('button', { name: 'View case' });
	fireEvent.click(viewCaseButtons[0]);

	expect(openedProjects).toHaveLength(1);
	expect(openedProjects[0]).toEqual(mockProjects[0]);
});
