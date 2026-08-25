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
		title: "Let’s Cook",
		description:
			"A recipe app that starts from what’s already in your kitchen. Keep your recipes and pantry in one place, and an AI chef suggests what you can actually cook tonight — no shopping trip required. Auth, data, and the AI calls all run server-side through Supabase, so no API key ever reaches the browser.",
		tags: ["React", "Vite", "Supabase", "AI"],
		href: "https://lets-cook-2-0.vercel.app/",
		image: "/project-lets-cook.webp",
		imageSmall: "/project-lets-cook-500.webp",
		imageAlt:
			"Let’s Cook landing page: the headline “Cook with intention” beside a photo of three plated dishes, above feature cards for Recipes, Favorites, Pantry and AI Suggestions.",
		note: "The database naps on Supabase’s free tier. If it’s asleep when you visit, message me and I’ll wake it up.",
	},
	{
		title: "OPG Luk i strijela",
		description:
			"A shop window and ordering site for a family farm near Jastrebarsko that grows garlic and sweet potatoes. Product catalogue with per-kilo pricing, an order form that collects delivery details, and a map so customers can actually find the place. Built in Astro for a near-zero JS payload.",
		tags: ["Astro", "Cloudflare Workers", "Google Maps"],
		href: "https://luk-i-strijela.kraljdominik97.workers.dev/",
		image: "/project-luk-i-strijela.webp",
		imageSmall: "/project-luk-i-strijela-500.webp",
		imageAlt:
			"OPG Luk i strijela homepage: the farm name over a wide photograph of planted vegetable rows running toward hills, with a “Pogledaj ponudu” call to action.",
	},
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
		bg: "surface",
		ink: "text",
	},
	{
		title: "Dog walking",
		blurb: "Daily walks with my dog.",
		bg: "accent.subtle",
		ink: "accent.fg",
	},
];
