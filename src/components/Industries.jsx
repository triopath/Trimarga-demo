"use client";

import PageContainer from "@/components/PageContainer";
import ScrollReveal from "@/components/ScrollReveal";

import Link from "next/link";
import { useState } from "react";

import {
	ArrowUpRight,
	GraduationCap,
	Flower2,
	Utensils,
	HardHat,
	ShoppingBag,
	Briefcase,
	Store,
} from "lucide-react";

import copy from "../copy.json";

/* =========================================================
   INDUSTRIES CONFIGURATION
========================================================= */

const sectors = [
	[
		GraduationCap,
		"Show courses, student work and admissions information.",
		"bhavani",
	],
	[
		Flower2,
		"Bring event stories, venue styling and booking enquiries together.",
		"signature-events",
	],
	[
		Utensils,
		"Make menus, local discovery and reservations easy to find.",
		"saffron-room",
	],
	[HardHat, "Present materials, delivery areas and quote requests.", "jl-sand"],
	[ShoppingBag, "Connect product discovery with checkout and support.", null],
	[
		Briefcase,
		"Help candidates find opportunities and apply.",
		"triopath-careers",
	],
	[Store, "Turn nearby searches into calls, directions and bookings.", null],
];

/* =========================================================
   INDUSTRIES SECTION
========================================================= */

export default function Industries() {
	const [sector, pick] = useState(0);

	const [Icon, body, slug] = sectors[sector];

	return (
		<section
			className="
				ink relative
				overflow-clip
				bg-[var(--ink)]
				text-white
			"
		>
			<PageContainer
				spaced
				className="
					sectorGrid
					grid items-center
					gap-9

					min-[801px]:grid-cols-2
					min-[801px]:gap-[7%]
				"
			>
				{/* =========================================
				    LEFT SIDE
				========================================= */}

				<div>
					{/* Heading reveal */}

					<ScrollReveal delay={0} duration={900} distance={50} once={false}>
						<h2>Industries we build for</h2>
					</ScrollReveal>

					{/* Industry buttons reveal */}

					<ScrollReveal delay={150} duration={1000} distance={65} once={false}>
						<div className="sectors">
							{copy.industries.map((title, i) => (
								<button
									key={title}
									type="button"
									aria-pressed={sector === i}
									onClick={() => pick(i)}
								>
									{title}
								</button>
							))}
						</div>
					</ScrollReveal>
				</div>

				{/* =========================================
				    RIGHT SIDE — INDUSTRY CARD
				========================================= */}

				<ScrollReveal delay={250} duration={1100} distance={85} once={false}>
					<div className="sectorArt" aria-live="polite">
						<div key={sector}>
							{/* Industry icon */}

							<Icon size={50} strokeWidth={1.4} />

							{/* Industry title */}

							<h3>{copy.industries[sector]}</h3>

							{/* Description */}

							<p>{body}</p>

							{/* Navigation */}

							<Link href={slug ? "/work/" + slug : "/services"}>
								{slug ? "View project" : "Explore services"}

								<ArrowUpRight size={17} />
							</Link>
						</div>
					</div>
				</ScrollReveal>
			</PageContainer>
		</section>
	);
}
