import records from "../services.json";
import catalog from "../catalog.json";
export const services = records.filter((s) => s.active);
export const { projects, live } = catalog;
export const media = (f) => "/work-assets/" + f;
export const wa = "https://wa.me/919121444844";
export const mail = "trimarga.business@gmail.com";
export const insta = "https://www.instagram.com/trimarga_partners/";
export const parent = "https://triopathcareers.com/";
export const groups = ["Technology", "Marketing", "Creativity", "Integrated"];
export const nav = {
	"/": "Home",
	"/services": "Services",
	"/work": "Client Work",
	"/about": "Who we are",
	"/contact": "Contact Us",
};
export const types = {
	client: "Client Work",
	owned: "Our Own Projects",
	concept: "Concept Demos",
};
export const filters = [
	"All Work",
	"Websites & Apps",
	"Branding",

	"Video",
	"Concept Demos",
];
export const workflows = [
	"Wireframe • Build • Launch",
	"Catalogue • Cart • Checkout",
	"Gallery • Booking • Enquiry",
	"Sign in • Workspace • Data",
	"Tasks • Pipeline • Reports",
	"Search • Map • Call",
	"Keywords • Pages • Discovery",
	"Questions • Facts • Answers",
	"Calendar • Post • Review",
	"Creative • Audience • Test",
	"Query • Ad • Landing page",
	"Offer • Enquiry • Follow-up",
	"Sketch • Mark • Identity",
	"Layout • Artwork • Export",
	"Hook • Script • Storyboard",
	"Shoot • Edit • Publish",
	"Web • Search • Social",
];
