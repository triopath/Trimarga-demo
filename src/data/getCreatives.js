/* =========================================
   DARK POSTERS
========================================= */

const darkPosters = [
	{
		file: "dark-posters/butter-chicken-post.png",
		caption: "Saffron Butter Chicken",
	},
	{
		file: "dark-posters/dark-dum-biriyani-post.png",
		caption: "Lamb Dum Biryani",
	},
	{
		file: "dark-posters/dark-post-quote-1.png",
		caption: "Customer Feedback",
	},
	{
		file: "dark-posters/gongura-post.png",
		caption: "What is Gongura?",
	},
	{
		file: "dark-posters/mongo-lassi-post.png",
		caption: "Mango Lassi",
	},
	{
		file: "dark-posters/tanduri-chicken-post.png",
		caption: "Tandoori Chicken",
	},
];

/* =========================================
   WHITE POSTERS
========================================= */

const whitePosters = [
	{
		file: "white-posters/chicken-poster.png",
		caption: "Chicken 65",
	},
	{
		file: "white-posters/first-time-post.png",
		caption: "First Time Here?",
	},
	{
		file: "white-posters/gulab-jamun-post.png",
		caption: "Gulab Jamun",
	},
	{
		file: "white-posters/masala-dosa-post.png",
		caption: "Gongura Masala Dosa",
	},
	{
		file: "white-posters/panner-tikka-post.png",
		caption: "Paneer Tikka",
	},
	{
		file: "white-posters/white-dum-biriyani-post.png",
		caption: "Lamb Dum Biryani",
	},
];

/* =========================================
   COMBINE RESTAURANT POSTERS
========================================= */

const restaurantPosters = [...darkPosters, ...whitePosters].map((poster) => ({
	...poster,
	brand: "The Saffron Room",
	kind: "poster",
	categories: ["Branding", "Social Media"],
}));

/* =========================================
   GET ALL CREATIVES
========================================= */

export default function getCreatives(projects, mode) {
	const projectCreatives = projects.flatMap((p) =>
		[
			/* Existing videos */

			...(p.video
				? [
						{
							file: p.poster,
							video: p.video,
							caption: "Closing reel · Silent excerpt",
						},
					]
				: []),

			/* Existing posters */

			...(p.gallery || []).filter(
				(g) => g.kind === "poster" || g.kind === "social",
			),
		].map((g) => ({
			...g,
			brand: p.title,
		})),
	);

	/* Combine existing and new posters */

	// const all = [...projectCreatives, ...restaurantPosters];
	const all = [
		...restaurantPosters,
		...projectCreatives.filter((item) => !item.video),
		...projectCreatives.filter((item) => item.video),
	];
	/* Category filtering */

	return all.filter((item) => {
		if (!mode || mode === "All Work") {
			return true;
		}

		if (mode === "Video") {
			return Boolean(item.video);
		}

		if (mode === "Branding") {
			return !item.video;
		}

		if (mode === "Social Media") {
			return (
				!item.video &&
				(!item.categories || item.categories.includes("Social Media"))
			);
		}

		return false;
	});
}
