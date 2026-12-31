"use client";

import { Children } from "react";
import useScrollRail from "@/hooks/useScrollRail";

export default function ScrollRail({ title, children, pace = 1.3 }) {
	const railRef = useScrollRail(Children.count(children), pace);

	return (
		<div className="tm-showcase">
			<section
				ref={railRef}
				className="relative left-1/2 ml-[-50vw] mt-10 w-screen"
			>
				{/* Sticky panel */}

				<div
					data-panel
					className="sticky flex min-h-[100svh] items-center [top:var(--pin,auto)] [overflow-x:var(--overflow,auto)]"
				>
					{/* Horizontal track */}

					<div
						data-track
						className="relative flex w-max shrink-0 items-center gap-5 px-[6vw] py-5 sm:gap-8 [transform:translate3d(var(--shift,0px),0,0)] [&>button]:flex-none [&>button]:w-[min(76vw,51svh)] sm:[&>button]:w-[min(44vw,51svh)] lg:[&>button]:w-[min(30vw,51svh)] [&>button]:pl-0"
					>
						{/* Heading card */}

						<div
							data-heading
							className="relative w-[72vw] shrink-0 pr-4 sm:w-[43vw] sm:pr-6 lg:w-[30vw] lg:pr-8"
						>
							{title}
						</div>

						{/* Gallery cards */}

						{children}
					</div>
				</div>

				{/* Vertical scroll spacer */}

				<div
					aria-hidden="true"
					className="pointer-events-none h-[var(--travel,0px)]"
				/>
			</section>
		</div>
	);
}
