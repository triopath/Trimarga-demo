import fs from "node:fs";
import path from "node:path";
import { loadEnvFile } from "node:process";

/* =========================================================
   LOAD ENVIRONMENT VARIABLES
========================================================= */

for (const file of [".env.local", ".env"]) {
	if (fs.existsSync(file)) {
		loadEnvFile(file);
	}
}

/* =========================================================
   JSON FILE READER
========================================================= */

const json = (file) => JSON.parse(fs.readFileSync(`${file}.json`, "utf8"));

/* =========================================================
   PROJECT CONFIGURATION
========================================================= */

const a = json("private/approval");

const live = process.env.RELEASE === "yes";

const projects = json("private/projects");

const services = json("src/services");

/* =========================================================
   PRODUCTION VALIDATION
========================================================= */

// if (process.env.VERCEL_ENV === "production" && !live) {
// 	throw new Error("Use a protected preview deployment until approved.");
// }

if (
	live &&
	(!a.ownerSignOff ||
		!a.contactsConfirmed ||
		!a.releaseMedia ||
		!a.privacy ||
		!a.terms ||
		!a.legalName ||
		!a.consent ||
		!/^https:\/\/[\w.-]+$/.test(a.domain) ||
		![
			"FROM_EMAIL",
			"RESEND_KEY",
			"DB_URL",
			"DB_KEY",
			"TURNSTILE_SECRET",
			"NEXT_PUBLIC_TURNSTILE_SITE_KEY",
		].every((key) => process.env[key]))
) {
	throw new Error(
		"Approval, domain, policy text or server configuration missing",
	);
}

/* =========================================================
   FILTER APPROVED PROJECTS
========================================================= */

const list = projects.filter((project) => !live || project.approved);

if (live && !list.some((project) => project.type === "client")) {
	throw new Error("Approve client work before launch");
}

/* =========================================================
   PUBLIC WORK ASSETS

   Preserve uploaded poster folders.
   Never delete the complete work-assets directory.
========================================================= */

const assets = "public/work-assets";

fs.mkdirSync(assets, {
	recursive: true,
});

/* =========================================================
   SUPPORTED IMAGE FORMATS
========================================================= */

const imagePattern = /\.(png|jpe?g|webp|avif)$/i;

/* =========================================================
   AUTOMATIC POSTER FOLDER CONFIGURATION

   Add future client folders here.
========================================================= */

const posterSources = [
	{
		folder: "dark-posters",
		project: "saffron-room",
		categories: ["Branding", "Social Media"],
	},

	{
		folder: "white-posters",
		project: "saffron-room",
		categories: ["Branding", "Social Media"],
	},
];

/* =========================================================
   CUSTOM POSTER CAPTIONS
========================================================= */

const posterCaptions = {
	/* Dark Posters */

	"butter-chicken-post.png": "Saffron Butter Chicken",

	"dark-dum-biriyani-post.png": "Lamb Dum Biryani",

	"dark-post-quote-1.png": "Customer Feedback",

	"gongura-post.png": "What is Gongura?",

	"mongo-lassi-post.png": "Mango Lassi",

	"tanduri-chicken-post.png": "Tandoori Chicken",

	/* White Posters */

	"chicken-poster.png": "Chicken 65",

	"first-time-post.png": "First Time Here?",

	"gulab-jamun-post.png": "Gulab Jamun",

	"masala-dosa-post.png": "Gongura Masala Dosa",

	"paneer-tikka-post.png": "Paneer Tikka",

	"white-dum-biriyani-post.png": "Lamb Dum Biryani",
};

/* =========================================================
   AUTOMATIC CAPTION GENERATOR
========================================================= */

function generateCaption(filename) {
	if (posterCaptions[filename]) {
		return posterCaptions[filename];
	}

	return filename
		.replace(/\.[^.]+$/, "")
		.replace(/[-_]+/g, " ")
		.replace(/\b(post|poster)\b/gi, "")
		.replace(/\s+/g, " ")
		.trim()
		.replace(/\b\w/g, (letter) => letter.toUpperCase());
}

/* =========================================================
   READ IMAGES FROM A FOLDER
========================================================= */

function getImageFiles(directory) {
	if (!fs.existsSync(directory)) {
		return [];
	}

	return fs
		.readdirSync(directory, {
			withFileTypes: true,
		})
		.filter((entry) => entry.isFile() && imagePattern.test(entry.name))
		.map((entry) => entry.name)
		.sort();
}

/* =========================================================
   ADD POSTER TO PROJECT GALLERY
========================================================= */

function addPoster(project, file, filename, categories) {
	project.gallery ??= [];

	const alreadyExists = project.gallery.some((item) => item.file === file);

	if (alreadyExists) {
		return false;
	}

	project.gallery.push({
		file,

		caption: generateCaption(filename),

		kind: "poster",

		categories,

		fromFolder: true,
	});

	return true;
}

/* =========================================================
   IMPORT DARK AND WHITE POSTERS AUTOMATICALLY
========================================================= */

/* =========================================================
   INDEPENDENT POSTER GALLERY
========================================================= */

const standalonePosters = [];

let totalPublicPosters = 0;

for (const source of posterSources) {
	const directory = path.join(assets, source.folder);

	if (!fs.existsSync(directory)) {
		continue;
	}

	const files = getImageFiles(directory);

	let imported = 0;

	for (const filename of files) {
		const file = `${source.folder}/${filename}`;

		if (live && !a.approvedStandalonePosters?.includes(file)) {
			throw new Error(`Poster requires approval: ${file}`);
		}

		standalonePosters.push({
			file,
			caption: generateCaption(filename),
			brand: "The Saffron Room",
			kind: "poster",
			categories: ["Branding", "Social Media"],
		});

		imported++;
		totalPublicPosters++;
	}

	console.log(`✓ ${source.folder}: ${imported} posters imported`);
}

/* =========================================================
   PROCESS EXISTING PROJECT MEDIA
========================================================= */

for (const project of list) {
	project.gallery ??= [];

	project.metrics ??= [];

	/* =====================================
     EXISTING MEDIA-SOURCE POSTERS
  ===================================== */

	const directory = path.join("media-source", "posters", project.slug);

	if (/^[a-z0-9-]+$/.test(project.slug) && fs.existsSync(directory)) {
		const files = getImageFiles(directory);

		for (const [index, filename] of files.entries()) {
			if (live && !project.approvedPosters?.includes(filename)) {
				continue;
			}

			const extension = path.extname(filename).toLowerCase();

			const file = `poster-${project.slug}-${index}${extension}`;

			fs.copyFileSync(path.join(directory, filename), path.join(assets, file));

			addPoster(project, file, filename, ["Branding", "Social Media"]);
		}
	}

	/* =====================================
     AUTOMATIC PROJECT COVER
  ===================================== */

	if (!project.cover) {
		project.cover = project.gallery.find((item) => item.fromFolder)?.file || "";
	}

	/* =====================================
     VALIDATE PROJECT COVER
  ===================================== */

	if (live && !project.cover) {
		throw new Error(`Missing approved cover for ${project.title}`);
	}

	/* =====================================
     COPY EXISTING WEBSITE IMAGES,
     POSTERS AND VIDEOS
  ===================================== */

	const mediaFiles = [
		project.cover,

		...project.gallery.map((item) => item.file),

		project.video,

		project.poster,
	].filter(Boolean);

	for (const file of new Set(mediaFiles)) {
		/* Skip posters already available in public */

		const alreadyImported = project.gallery.some(
			(item) => item.fromFolder && item.file === file,
		);

		if (alreadyImported) {
			continue;
		}

		/* Validate original media filenames */

		if (!/^[\w-]+\.(webp|mp4|avif)$/i.test(file)) {
			throw new Error(`Invalid media name: ${file}`);
		}

		const sourceFile = path.join("media-source", file);

		const destinationFile = path.join(assets, file);

		if (!fs.existsSync(sourceFile)) {
			throw new Error(`Missing media file: ${sourceFile}`);
		}

		fs.copyFileSync(sourceFile, destinationFile);
	}

	/* =====================================
     APPROVED PROJECT METRICS
  ===================================== */

	project.metrics = project.metrics.filter(
		(metric) => metric.approved && metric.source && metric.date,
	);
}

/* =========================================================
   VALIDATE SERVICES AND PROJECT ROUTES
========================================================= */

const routes = [
	...services.map((service) => service.slug),

	...projects.map((project) => project.slug),
];

if (
	new Set(routes).size !== routes.length ||
	services.filter((service) => service.active).length < 17
) {
	throw new Error("Review service routes");
}

/* =========================================================
   GENERATE CATALOG.JSON
========================================================= */

fs.writeFileSync(
	"src/catalog.json",

	JSON.stringify(
		{
			live,

			projects: list,

			domain: a.domain,

			privacy: a.privacy,

			terms: a.terms,

			consent: a.consent,

			legalName: a.legalName,
		},

		null,

		2,
	),

	"utf8",
);

/* =========================================================
   FINAL BUILD SUMMARY
========================================================= */

const totalPosters = list.reduce(
	(total, project) =>
		total +
		project.gallery.filter(
			(item) => item.kind === "poster" || item.kind === "social",
		).length,
	0,
);

const totalVideos = list.filter((project) => project.video).length;

console.log("\n====================================");

console.log("Trimarga Portfolio Ready");

console.log("====================================");

console.log(`Projects: ${list.length}`);

console.log(`New public posters: ${totalPublicPosters}`);

console.log(`Total posters: ${totalPosters}`);

console.log(`Total videos: ${totalVideos}`);

console.log("✓ src/catalog.json generated");

console.log("✓ Existing poster folders preserved");

console.log("====================================\n");
