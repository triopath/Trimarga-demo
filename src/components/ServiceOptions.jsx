"use client";

import PageContainer from "@/components/PageContainer";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import Tag from "./Tag";
import Button from "./Button";

import useDirectionalReveal from "@/components/useDirectionalReveal";

import copy from "../copy.json";

/* =========================================================
   SERVICE OPTIONS
========================================================= */

export default function ServiceOptions() {
	/* =====================================================
	   REVEAL ANIMATION CONFIGURATION
	===================================================== */

	const revealRef = useDirectionalReveal({
		duration: 1600,
		stagger: 250,
		threshold: 0.2,
	});

	return (
		<PageContainer as="section" spaced>
			{/* =============================================
			    SECTION HEADING
			============================================= */}

			<Tag>Flexible service options</Tag>

			<h2>Start with one service or build a complete growth plan.</h2>

			{/* =============================================
			    SERVICE CARDS
			============================================= */}

			<div
				ref={revealRef}
				className="
					tierGrid
					mt-8
					grid
					gap-[18px]
					min-[801px]:grid-cols-3
				"
			>
				{copy.plans.map(([title, description], i) => (
					<Link key={title} href="/contact" data-reveal>
						{/* Decorative blocks */}

						<div className="blocks" aria-hidden="true">
							{Array.from({ length: i + 1 }, (_, j) => (
								<i
									key={j}
									style={{
										height: 28 + j * 23,
									}}
								/>
							))}
						</div>

						{/* Service title */}

						<h3>
							{title}

							<ArrowUpRight />
						</h3>

						{/* Service description */}

						<p>{description}</p>
					</Link>
				))}
			</div>

			{/* =============================================
			    SUPPORTING DESCRIPTION
			============================================= */}

			<p>{copy.plan}</p>

			{/* =============================================
			    CONSULTATION BUTTON
			============================================= */}

			<Button>Request a Custom Quote</Button>
		</PageContainer>
	);
}
