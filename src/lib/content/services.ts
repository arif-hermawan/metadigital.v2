import { m } from '#lib/paraglide/messages.js';

const slugify = (s: string) =>
	s
		.toLowerCase()
		.replace(/&/g, ' ')
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/^-+|-+$/g, '');

const caps = (names: string[]) => names.map((name) => ({ slug: slugify(name), name }));

export const pillars = [
	{
		slug: 'growth',
		icon: 'material-symbols:trending-up-rounded',
		name: m.pillar_growth,
		focus: m.focus_growth,
		capabilities: caps([
			'Digital Marketing Strategy',
			'SEO & Search Marketing',
			'Social Media Management',
			'Performance Marketing',
			'Branding & Creative Campaigns',
			'Analytics & Conversion Optimization'
		])
	},
	{
		slug: 'technology',
		icon: 'material-symbols:code-rounded',
		name: m.pillar_technology,
		focus: m.focus_technology,
		capabilities: caps([
			'Custom Software Development',
			'Website & Web Applications',
			'Mobile Applications',
			'Digital Platforms & SaaS',
			'System Integration',
			'Cloud & Digital Infrastructure'
		])
	},
	{
		slug: 'ai',
		icon: 'material-symbols:auto-awesome-rounded',
		name: m.pillar_ai,
		focus: m.focus_ai,
		capabilities: caps([
			'AI Integration',
			'AI-powered Applications',
			'Business Process Automation',
			'Intelligent Agents',
			'AI Workflow Automation',
			'Custom AI Solutions'
		])
	}
];
