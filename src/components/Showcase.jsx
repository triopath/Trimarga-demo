import ScrollRail from "./ScrollRail";
import MediaPreview from "./MediaPreview";
import getCreatives from "@/data/getCreatives";
import { ArrowRight } from "lucide-react";

/* =========================================================
   SHOWCASE CONTENT
========================================================= */

const showcaseContent = {
	Video: {
		title: "Video & reels.",
		description:
			"From brand stories to short-form reels, explore how we bring ideas to life through motion, storytelling and creative editing.",
	},

	Branding: {
		title: "Branding & posters.",
		description:
			"Explore the visual identities, promotional posters and campaign creatives we design to make brands recognisable and memorable.",
	},

	"Social Media": {
		title: "Social media.",
		description:
			"Discover how we turn everyday brand communication into engaging social content that connects businesses with their audience.",
	},
};

/* =========================================================
   CREATIVE SHOWCASE HEADING
========================================================= */

function ShowcaseHeading() {
	return (
		<div className="relative isolate">
			{/* Subtle golden glow */}

			<div
				aria-hidden="true"
				className="
					pointer-events-none
					absolute -left-12 top-0 -z-10

					h-[260px] w-[260px]
					rounded-full

					bg-[#FBAF01]/[0.07]
					blur-[90px]

					sm:h-[340px] sm:w-[340px]
				"
			/>

			{/* Eyebrow label */}

			<div
				className="
					mb-5 flex items-center gap-3
					sm:mb-7
				"
			>
				<span
					className="
						h-[3px] w-8
						rounded-full bg-[#FBAF01]
						sm:w-10
					"
				/>

				<span
					className="
						text-[10px] font-extrabold
						uppercase tracking-[0.18em]
						text-[#171717]
						sm:text-[11px]
						lg:text-xs
					"
				>
					Creative showcase
				</span>
			</div>

			{/* Main heading */}

			<h3
				className="
					!m-0
					!text-[clamp(42px,5.4vw,96px)]
					!font-extrabold
					!leading-[1.02]
					!tracking-[-0.065em]
					!text-[#101010]
				"
			>
				<span className="block">Posters</span>

				<span
					className="
						relative inline-block
						whitespace-nowrap

						font-serif font-normal italic
						tracking-[-0.055em]

						text-[#101010]
					"
				>
					&amp; reels
					<span className="text-[#FBAF01]">.</span>
					{/* Hand-drawn golden underline */}
					<svg
						aria-hidden="true"
						viewBox="0 0 310 24"
						fill="none"
						preserveAspectRatio="none"
						className="
							pointer-events-none
							absolute -bottom-3 left-0
							h-4 w-full
							sm:-bottom-4 sm:h-5
						"
					>
						<path
							d="M4 17C74 3 199 2 304 13"
							stroke="#FBAF01"
							strokeWidth="5"
							strokeLinecap="round"
						/>

						<path
							d="M42 21C125 10 218 10 275 16"
							stroke="#FFD166"
							strokeWidth="2.5"
							strokeLinecap="round"
						/>
					</svg>
				</span>
			</h3>

			{/* Description */}

			<p
				className="
					!mb-0 !mt-8
					!max-w-[36ch]

					!text-[14px]
					!font-medium
					!leading-[1.75]
					!tracking-[-0.015em]

					!text-[#626262]

					sm:!mt-10
					sm:!text-[15px]
					lg:!text-[17px]
				"
			>
				Every brand has a story. We bring it to life through{" "}
				<strong className="font-bold text-[#171717]">
					bold visuals, thoughtful design
				</strong>{" "}
				and engaging motion.
			</p>

			{/* Scroll indicator */}

			<div
				aria-hidden="true"
				className="
					mt-7 flex items-center gap-3
					sm:mt-9
				"
			>
				<span
					className="
						grid h-10 w-10
						shrink-0 place-items-center

						rounded-full
						border border-solid border-[#FBAF01]/40

						bg-[#FBAF01]/10
						text-[#101010]

						sm:h-12 sm:w-12
					"
				>
					<ArrowRight
						size={20}
						strokeWidth={1.8}
						className="
							motion-safe:animate-pulse
						"
					/>
				</span>

				<span
					className="
						text-[10px] font-bold
						uppercase tracking-[0.15em]
						text-[#707070]

						sm:text-[11px]
					"
				>
					Scroll to explore
				</span>

				<span
					className="
						h-px w-12
						bg-gradient-to-r
						from-[#FBAF01] to-transparent
						sm:w-20
					"
				/>
			</div>
		</div>
	);
}

/* =========================================================
   MAIN SHOWCASE
========================================================= */

export default function Showcase({ projects, mode }) {
	const pieces = getCreatives(projects, mode);

	if (!pieces.length) return null;

	const cards = pieces.map((g) => (
		<MediaPreview key={g.video || g.file} item={g} />
	));

	const grid = mode && mode !== "All Work";

	const content = showcaseContent[mode];

	/* =====================================================
	   FILTERED GALLERY
	===================================================== */

	if (grid) {
		return (
			<section
				className="
					mt-11
					border-0 border-t border-solid
					border-neutral-200
					pb-14 pt-7
				"
			>
				<div className="mb-7 sm:mb-9">
					<h3>{content?.title || mode}</h3>

					<p
						className="
							!mt-3
							!max-w-[72ch]
							!text-[15px]
							!leading-[1.7]
							!text-[#626262]
							sm:!text-base
						"
					>
						{content?.description}
					</p>
				</div>

				<div
					className="
						grid
						grid-cols-[repeat(auto-fit,minmax(min(240px,100%),1fr))]
						gap-7
						[&>.print]:max-w-[440px]
						[&_img]:object-contain
					"
				>
					{cards}
				</div>
			</section>
		);
	}

	/* =====================================================
	   HORIZONTAL SCROLL SHOWCASE
	===================================================== */

	return <ScrollRail title={<ShowcaseHeading />}>{cards}</ScrollRail>;
}
