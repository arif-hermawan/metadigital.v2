import { m } from '#lib/paraglide/messages.js';
import { pillars } from '#lib/content/services.ts';

export type NavLink = { href: string; label: () => string; hint?: () => string };
export type NavGroup = {
	title?: () => string;
	hint?: () => string;
	icon?: string;
	href?: string;
	links: NavLink[];
};
export type NavPromo = {
	title: () => string;
	text: () => string;
	cta: () => string;
	href: string;
};
export type NavItem = {
	href: string;
	label: () => string;
	groups?: NavGroup[];
	promo?: NavPromo;
};

export const nav: NavItem[] = [
	{
		href: '/services',
		label: m.services,
		// satu kolom per pilar, isinya kapabilitas (anchor ke halaman pilar)
		groups: pillars.map((p) => ({
			title: p.name,
			hint: p.focus,
			icon: p.icon,
			href: `/services/${p.slug}`,
			links: p.capabilities.map((c) => ({
				href: `/services/${p.slug}#${c.slug}`,
				label: () => c.name
			}))
		})),
		promo: { title: m.consult_title, text: m.consult_text, cta: m.contact_us, href: '/contact' }
	},
	{
		href: '/insight',
		label: m.insight,
		groups: [
			{
				links: [
					{ href: '/insight/articles', label: m.articles },
					{ href: '/insight/case-studies', label: m.case_studies }
				]
			}
		]
	},
	{
		href: '/products',
		label: m.products,
		groups: [
			{
				links: [
					{ href: '/products/promplabs', label: () => 'Promplabs', hint: m.hint_promplabs },
					{ href: '/products/pintarkan', label: () => 'Pintarkan', hint: m.hint_pintarkan }
				]
			}
		]
	},
	{ href: '/contact', label: m.contact }
];
