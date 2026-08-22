export const NAV_ITEMS = [
	{ id: "about", label: "About" },
	{ id: "work", label: "Work" },
	{ id: "skills", label: "Skills" },
	{ id: "experience", label: "Experience" },
	{ id: "off-the-clock", label: "Off the clock" },
	{ id: "contact", label: "Contact" },
];

export const CURRENTLY =
	"Building the UI for a complex data catalog product at Atomic Intelligence d.o.o.";

export const STATS = [
	{ value: "5+", label: "Years shipping frontend" },
	{ value: "3", label: "Companies" },
];

export const PROJECTS = [
	{
		title: "Social Platform & Creator Monetization App",
		description:
			"A social platform and its creator-monetization companion app, built together in one monorepo. Shipped the agent withdrawal flow, a creator “boost” feature, and turned both into PWAs.",
		tags: ["React", "Next.js", "PWA"],
	},
	{
		title: "UI Component Library",
		description:
			"A shared component library for a suite of business-critical products, covered by integration and unit tests to keep it stable across edge cases.",
		tags: ["React", "TypeScript", "Testing"],
	},
];

export const SKILL_GROUPS = [
	{
		category: "Core",
		items: [
			"HTML5",
			"CSS3",
			"Sass",
			"JavaScript",
			"TypeScript",
			"React",
			"Redux",
			"Redux Toolkit",
			"Next.js",
			"SWR",
			"Chakra UI",
		],
	},
	{
		category: "Testing & Quality",
		items: ["Jest", "Enzyme", "React Testing Library", "Playwright"],
	},
	{ category: "Tooling", items: ["Webpack", "Yarn", "Npm", "Turbopack"] },
	{
		category: "Also Known",
		items: ["Node.js", "Express", "MongoDB", "Bugsnag"],
	},
];

export const EXPERIENCE = [
	{
		period: "04/2025 — Present",
		role: "Frontend Developer",
		company: "Palantir Studio",
		description:
			"Building a social platform and its creator-monetization companion app as PWAs, with accessibility built in from the start.",
	},
	{
		period: "01/2021 — 01/2025",
		role: "Frontend Developer",
		company: "Cloudsense d.o.o",
		description:
			"Built and maintained a UI component library for business-critical products, backed by integration and unit tests.",
	},
	{
		period: "07/2020 — 08/2020",
		role: "Web Developer Intern",
		company: "Perpetuum mobile d.o.o",
		description:
			"Designed and implemented a custom Drupal 9 theme for client-facing sites.",
	},
];

export const HOBBIES = [
	{
		title: "Hiking",
		blurb: "Trading the desk for a trail on weekends.",
		bg: "accent.subtle",
		ink: "accent.fg",
	},
	{
		title: "Tennis",
		blurb: "On the court whenever I can make time.",
		bg: "accent2.subtle",
		ink: "accent2.fg",
	},
	{
		title: "Gym",
		blurb: "Regular strength training to balance out the sitting.",
		bg: "neutral.200",
		ink: "neutral.800",
	},
	{
		title: "Dog walking",
		blurb: "Daily walks with my dog.",
		bg: "accent.subtle",
		ink: "accent.fg",
	},
];
