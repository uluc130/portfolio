import { faDatabase, faHandshake, faIndustry, faPersonBiking, faShoePrints } from "@fortawesome/free-solid-svg-icons";

const INFO = {
	main: {
		title: "Portfolio by Uluc Hosgelen",
		name: "Uluc Hosgelen",
		email: "uluchosgelen@gmail.com",
		logo: "/uluc-logo3.png",
	},

	socials: {
		twitter: "https://twitter.com/uluc130/",
		github: "https://github.com/uluc130/",
		linkedin: "https://www.linkedin.com/in/uluchosgelen/",
		instagram: "https://instagram.com/uluc130/",
		stackoverflow: "https://stackoverflow.com/",
		facebook: "https://facebook.com/"
	},

	homepage: {
		title: "Hi, I’m Uluc Hosgelen",
		subtitle: "I work in trade, build apps and race triathlons.",
		description:
			"I have 20+ years of experience in international trade, across purchasing, sales and business development, working mainly with Italian and other European manufacturers. I’m now building a specialist business to bring premium endurance brands to Türkiye. I also build mobile and web apps, and train for triathlons.",
	},

	about: {
		title: "I’m Uluç Hoşgelen. I live in Istanbul.",
		description: "I’m the General Manager of Megatek, which imports and exports machinery and materials for the footwear and leather goods industry. In more than 20 years there, I have worked across sales, purchasing, import-export and business development, mainly with Italian and other European manufacturers. I also co-founded Ecco Cosmetics, the exclusive distributor of the Italian haircare brand Jean Paul Mynè in Türkiye from 2019 to 2022. I’m now building a specialist distribution and retail business for premium endurance sports and performance nutrition brands in Türkiye.",
		current: "Alongside my commercial work, I build mobile and web apps with Swift, SwiftUI, React Native and Firebase. My latest project is BudgetMore, a personal finance app for iPhone, Android and the web.",
		interest: "I enjoy working with data, databases and APIs, and I like using technology to solve practical business problems.",
	},

	articles: {
		title: "I'm passionate about pushing the boundaries of what's possible and inspiring the next generation of innovators.",
		description:
			"Chronological collection of my long-form thoughts on programming, leadership, product design, and more.",
	},

	projectCategories: ["Business", "Software"],

	projects: [
		{
			title: "Premium Endurance Brands in Türkiye",
			category: "Business",
			description: "A specialist distribution and retail business for a small, curated portfolio of endurance sports and performance nutrition brands, combining online retail, work with clubs and coaches, and athlete education.",
			linkText: "Learn More",
			link: "/endurance",
			featured: {
				label: "NEW VENTURE",
				tagline: "Distribution & Retail",
				tags: ["Online retail", "Community", "Education"],
				status: "In set-up phase",
				theme: "endurance",
				icon: faPersonBiking,
			},
		},

		{
			title: "Golden Goose – Istanbul HAUS",
			category: "Business",
			description: "Supplied the footwear manufacturing machinery for the production line at Golden Goose’s Istanbul HAUS, supporting an in-store experience where customers could customize their shoes or have footwear made to their preferences.",
			featured: {
				label: "SELECTED PROJECT",
				tagline: "Footwear Production Line",
				tags: ["Machinery supply", "Production line", "Megatek"],
				status: "Tersane Istanbul",
				theme: "gold",
				icon: faShoePrints,
			},
		},

		{
			title: "Jean Paul Mynè in Türkiye",
			category: "Business",
			description: "Co-founded Ecco Cosmetics, the exclusive distributor of this high-end Italian haircare brand in Türkiye. Researched the market, set sales targets and introduced the brand to a new sector. 2019 – 2022.",
			icon: faHandshake,
		},

		{
			title: "Hotiç and İnci Production Facilities",
			category: "Business",
			description: "Supplied and installed machinery for the production facilities of these Turkish footwear and leather brands in Istanbul.",
			icon: faIndustry,
		},

		{
			title: "In-House ERP System",
			category: "Software",
			description: "Developed Megatek’s own ERP software on MS Access to streamline quotations, orders and stock management.",
			icon: faDatabase,
		},

		{
			title: "Twitter Api",
			category: "Software",
			description: "Local RESTApi Server created for Twitter-Clone course project with Node.js, Express, Mongoose & local MongoDB database",
			logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/javascript/javascript.png",
			logo2: "",
			linkText: "View Project",
			link: "https://github.com/uluc130/twitter-api",
		},

		{
			title: "Twitter Clone",
			category: "Software",
			description: "Front-End created using SwiftUI for FullStack Twitter-Clone app project course",
			logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/swift/swift.png",
			linkText: "View Project",
			link: "https://github.com/uluc130/twitter",
		},

		{
			title: "Little Lemon Restaurant",
			category: "Software",
			description:
				"Capstone project for Coursera Meta IOS Developer program.",
			logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/swift/swift.png",
			linkText: "View Project",
			link: "https://github.com/uluc130/littlelemon",
		},

		{
			title: "BudgetMore",
			category: "Software",
			description: "A personal finance and budgeting app for iPhone, Android and the web, built with SwiftUI, React Native and Firebase. Track income and expenses, manage budgets, share finances with others and gain insights into your financial health.",
			logo: "https://cdn.jsdelivr.net/npm/programming-languages-logos/src/swift/swift.png",
			linkText: "Explore Project",
			link: "https://budgetmore.app",
			featured: {
				label: "FEATURED APP",
				tagline: "Personal Finance & Budgeting",
				tags: ["SwiftUI", "Firebase", "RevenueCat"],
				status: "App Store · Coming soon",
				image: "/budgetmore-app-icon.png",
			},
		},
	],
	eduDetails: [
		{
		  Position: "Frontend Development",
		  Company: "Udemy, YouTube, Google, Medium",
		  Location: "Online",
		  Type: "Full Time",
		  Duration: "Jan 2022 - Present",
		},
		{
		  Position: "Bachelor in Electronics & Communication",
		  Company: `Your College Name here`,
		  Location: "Bengaluru",
		  Type: "Full Time",
		  Duration: "Aug 2020 - Present",
		},
	  ],
	certifications: [
		{
			name: "Meta iOS Developer Specializations",
			teacher: "Meta",
			issuedBy: "Coursera",
			date:"September 2023",
			link: "https://www.coursera.org/account/accomplishments/specialization/certificate/HHKWQZDP3MTM" 
		},
		{
			name: "SwiftUI & Node.JS FullStack",
			teacher: "Cem Salta",
			issuedBy: "Udemy",
			date:"October 2023",
			link: "https://www.udemy.com/certificate/UC-bd988e18-52d3-4432-81eb-3489bf2cde20/" 
		}
	],
	techStack: [
		{
			name: "Swift",
			logo: "ci-2xl ci-swift",
			type: "language"
		},
		{
		name: "JavaScript",
		logo: "ci-2xl ci-js",
		type: "language"
	},
	{
		name: "Node.Js",
		logo: "ci-2xl ci-nodejs",
		type: "language"
	},
	{
		name: "React",
		logo: "ci-2xl ci-reactjs",
		type: "language"
	},
	{
		name: "React Native",
		logo: "ci-2xl ci-react-native",
		type: "language"
	},
	{
		name: "Git",
		logo: "ci-2xl ci-git",
		type: "language"
	}, 
	{
		name: "Figma",
		logo: "ci-2xl ci-figma",
		type: "language"
	},
	{
		name: "Firebase",
		logo: "ci-2xl ci-firebase",
		type: "Saas",
	}
	,
	{
		name: "MongoDb",
		logo: "ci-2xl ci-mongodb2",
		type: "Saas"
	},
	{
		name: "Css",
		logo: "ci-2xl ci-css",
		type: "Saas"
	},

]
};


  
export default INFO
