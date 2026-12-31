"use client";

import { useEffect, useRef } from "react";

import {
	ClipboardList,
	Lightbulb,
	CodeXml,
	Rocket,
	TrendingUp,
	ArrowDown,
	Layers,
} from "lucide-react";

import PageContainer from "@/components/PageContainer";

import Tag from "./Tag";
import Button from "./Button";
import copy from "../copy.json";

/* =========================================================
   PROCESS CONFIGURATION
========================================================= */

const processConfig = [
	{
		icon: ClipboardList,
		hint: "Scroll to explore",
	},
	{
		icon: Lightbulb,
		hint: "Ideas take shape",
	},
	{
		icon: CodeXml,
		hint: "Built with precision",
	},
	{
		icon: Rocket,
		hint: "Ready for launch",
	},
	{
		icon: TrendingUp,
		hint: "Grow together",
	},
];

/* =========================================================
   SCROLL-DRIVEN TIMELINE
========================================================= */

function useProcessTimeline() {
	const timelineRef = useRef(null);
	const lineRef = useRef(null);
	const trackRef = useRef(null);
	const glowRef = useRef(null);

	useEffect(() => {
		const timeline = timelineRef.current;
		const line = lineRef.current;
		const track = trackRef.current;
		const glow = glowRef.current;

		if (!timeline || !line || !track || !glow) return;

		const rows = Array.from(timeline.querySelectorAll("[data-process-row]"));

		if (!rows.length) return;

		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

		const mobile = window.matchMedia("(max-width: 800px)");
		let frame = null;
		let lastTime = 0;
		let head = 0;
		let previousTop = null;
		const stepMs = 3200;
		let positions = [];
		let heights = [];
		let start = 0;
		let distance = 0;

		const clamp = (value) => Math.min(1, Math.max(0, value));

		/* Measure only when the layout changes */

		function measure() {
			heights = rows.map((row) => row.offsetHeight);
			positions = rows.map((row) => row.offsetTop + row.offsetHeight / 2);

			start = positions[0];

			distance = Math.max(1, positions[positions.length - 1] - start);

			track.style.top = `${start}px`;
			track.style.height = `${distance}px`;

			requestUpdate();
		}

		/* Update progress without React re-rendering */

		function update(now) {
			frame = null;

			const rect = timeline.getBoundingClientRect();
			const viewport = window.innerHeight;

			// Position where the golden line follows the scroll
			const focus = viewport * 0.55;

			let current = focus - rect.top;
			const compact = mobile.matches && !motion.matches;
			const inside = rect.top < viewport && rect.bottom > 0;

			if (compact) {
				const elapsed = lastTime ? Math.min(64, now - lastTime) : 0;
				const delta = previousTop === null ? 0 : previousTop - rect.top;
				const end = positions[positions.length - 1];
				const speed = distance / Math.max(1, rows.length - 1) / stepMs;
				const target = viewport * 0.3 - rect.top;
				if (rect.top > viewport * 0.86) {
					head = 0;
				} else if (rect.bottom < 0) {
					head = end;
				} else if (delta < -0.5) {
					head = Math.max(0, head + delta);
				} else if (inside) {
					// Continue between nodes even when the screen is stationary.
					head = Math.min(end, Math.max(target, head + elapsed * speed));
				}
				previousTop = rect.top;
				current = head;
				const running = inside && rect.top <= viewport * 0.86 && head < end;
				lastTime = running ? now : 0;
				if (running) requestUpdate();
			} else {
				lastTime = 0;
				previousTop = null;
			}

			const progress = motion.matches ? 1 : clamp((current - start) / distance);

			line.style.transform = `scaleY(${progress})`;

			glow.style.transform = `translate3d(-50%, ${progress * distance - 6}px, 0)`;

			glow.style.opacity =
				!motion.matches && progress > 0 && progress < 1 ? "1" : "0";

			rows.forEach((row, index) => {
				const position = positions[index];

				const active = motion.matches || current >= position - 16;

				const visible =
					motion.matches ||
					(compact
						? current >= position - heights[index] * 0.32
						: position + rect.top <= viewport * 0.88);

				const nextActive = String(active);
				const nextVisible = String(visible);

				if (row.dataset.active !== nextActive) {
					row.dataset.active = nextActive;
				}

				if (row.dataset.visible !== nextVisible) {
					row.dataset.visible = nextVisible;
				}
			});
		}

		function requestUpdate() {
			if (frame !== null) return;

			frame = window.requestAnimationFrame(update);
		}

		const observer = new ResizeObserver(measure);

		observer.observe(timeline);

		rows.forEach((row) => observer.observe(row));

		measure();

		window.addEventListener("scroll", requestUpdate, {
			passive: true,
		});

		window.addEventListener("resize", measure);

		motion.addEventListener("change", measure);

		return () => {
			window.removeEventListener("scroll", requestUpdate);
			window.removeEventListener("resize", measure);

			motion.removeEventListener("change", measure);

			observer.disconnect();

			if (frame !== null) {
				window.cancelAnimationFrame(frame);
			}
		};
	}, []);

	return {
		timelineRef,
		lineRef,
		trackRef,
		glowRef,
	};
}

/* =========================================================
   INDIVIDUAL PROCESS CARD
========================================================= */

function ProcessCard({ title, description, index }) {
	const isLeft = index % 2 === 0;

	const config = processConfig[index];

	const Icon = config?.icon || Layers;

	const number = String(index + 1).padStart(2, "0");

	const heading = title.replace(/^\d+\.\s*/, "");

	return (
		<div
			role="listitem"
			data-process-row
			className="
        group relative grid
        grid-cols-[minmax(0,1fr)_36px_minmax(0,1fr)]
        items-center gap-x-2 sm:gap-x-4

        min-[801px]:grid-cols-[minmax(0,1fr)_64px_minmax(0,1fr)]
        min-[801px]:gap-x-10
      "
		>
			{/* =================================================
          CENTER ICON
      ================================================= */}

			<div
				aria-hidden="true"
				className="
          relative z-20 col-start-2 row-start-1
          flex items-center justify-center

          min-[801px]:col-start-2
        "
			>
				{/* Outer glow */}

				<div
					className="
            absolute h-12 w-12
            scale-75 rounded-full
            bg-[#FBAF01]/20
            opacity-0 blur-lg

            transition-[transform,opacity]
            duration-500

            group-data-[active=true]:scale-125
            group-data-[active=true]:opacity-100

            min-[801px]:h-20
            min-[801px]:w-20

            motion-reduce:transition-none
          "
				/>

				{/* Icon circle */}

				<div
					className="
            relative grid
            h-9 w-9 place-items-center
            rounded-full

            border-2 border-solid border-[#E5E5E5]
            bg-white text-[#929292]

            shadow-[0_3px_12px_rgba(0,0,0,0.06)]

            transition-[background-color,border-color,color,box-shadow,transform]
            duration-500
            ease-out

            group-data-[active=true]:scale-105
            group-data-[active=true]:border-[#FBAF01]
            group-data-[active=true]:bg-[#FFF9E9]
            group-data-[active=true]:text-[#A86400]
            group-data-[active=true]:shadow-[0_0_0_5px_rgba(251,175,1,0.12),0_6px_25px_rgba(251,175,1,0.25)]

            min-[801px]:h-[60px]
            min-[801px]:w-[60px]

            motion-reduce:transition-none
          "
				>
					<Icon
						strokeWidth={1.8}
						className="
              h-5 w-5
              min-[801px]:h-7
              min-[801px]:w-7
            "
					/>
				</div>
			</div>

			{/* =================================================
          PROCESS CARD WRAPPER
      ================================================= */}

			<div
				className={`
          relative row-start-1 min-w-0

          ${isLeft ? "col-start-1" : "col-start-3"}
        `}
			>
				{/* Horizontal connecting line */}

				<div
					aria-hidden="true"
					className={`
            absolute top-1/2
            h-[2px] w-[26px] sm:w-[34px]
            -translate-y-1/2

            bg-[#E5E5E5]

            transition-colors duration-500

            group-data-[active=true]:bg-[#FBAF01]

            min-[801px]:w-[44px]

            ${isLeft ? "left-full right-auto" : "right-full"}
          `}
				/>

				{/* Scroll reveal wrapper */}

				<div
					className={`
            transition-[opacity,transform]
            duration-700
            ease-[cubic-bezier(0.22,1,0.36,1)]

            group-data-[visible=false]:translate-y-2 group-data-[visible=false]:scale-95 min-[801px]:group-data-[visible=false]:scale-100 min-[801px]:group-data-[visible=false]:translate-y-5
            group-data-[visible=false]:opacity-30 min-[801px]:group-data-[visible=false]:opacity-0

            group-data-[visible=true]:translate-x-0
            group-data-[visible=true]:translate-y-0
            group-data-[visible=true]:opacity-100

            ${
							isLeft
								? "min-[801px]:group-data-[visible=false]:-translate-x-10"
								: "min-[801px]:group-data-[visible=false]:translate-x-10"
						}

            motion-reduce:transition-none
          `}
				>
					{/* Actual card */}

					<article
						className="
              relative overflow-hidden
              rounded-[14px] sm:rounded-[20px]
              border border-solid border-[#E9E9E9]
              bg-white

              p-2.5 sm:p-4 min-[801px]:p-6 lg:p-8 [overflow-wrap:anywhere]

              shadow-[0_8px_30px_rgba(0,0,0,0.035)]

              transition-[border-color,box-shadow,transform]
              duration-500
              ease-out

              group-data-[active=true]:border-[#FBAF01]/50
              group-data-[active=true]:shadow-[0_12px_42px_rgba(190,132,0,0.09)]

              [@media(hover:hover)]:hover:-translate-y-1
              [@media(hover:hover)]:hover:border-[#FBAF01]

              motion-reduce:transition-none
            "
					>
						{/* Decorative background glow */}

						<div
							aria-hidden="true"
							className="
                pointer-events-none
                absolute -right-16 -top-24
                h-48 w-48 rounded-full

                bg-[#FBAF01]/10
                opacity-0 blur-3xl

                transition-opacity duration-700

                group-data-[active=true]:opacity-100
              "
						/>

						{/* Number and icon */}

						<div
							className={`
                relative mb-2 sm:mb-4 flex
                items-center justify-between

                ${!isLeft ? "flex-row-reverse" : ""}
              `}
						>
							<span
								className="
                  text-[22px] font-extrabold
                  leading-none tracking-[-0.05em]
                  text-[#B8B8B8]

                  transition-colors duration-500

                  group-data-[active=true]:text-[#C47D00]

                  sm:text-[38px]
                  lg:text-[44px]
                "
							>
								{number}
							</span>

							<span
								aria-hidden="true"
								className="
                  grid h-7 w-7 [&>svg]:max-w-[70%]
                  place-items-center rounded-xl

                  border border-solid border-[#EAEAEA]
                  bg-[#FAFAFA] text-[#848484]

                  transition-colors duration-500

                  group-data-[active=true]:border-[#FBAF01]/30
                  group-data-[active=true]:bg-[#FFF8E6]
                  group-data-[active=true]:text-[#AA6900]

                  sm:h-11 sm:w-11
                "
							>
								<Icon size={20} strokeWidth={1.8} />
							</span>
						</div>

						{/* Title */}

						<h3
							className="
                relative !m-0
                !text-[clamp(14px,4vw,18px)] !font-bold
                !leading-[1.3] !tracking-[-0.035em]
                !text-[#101010]

                sm:!text-[23px]
                lg:!text-[27px]
              "
						>
							{heading}
						</h3>

						{/* Description */}

						<p
							className="
                relative !mb-0 !mt-1.5 sm:!mt-3
                !text-[clamp(12px,3.2vw,14px)]
                !leading-[1.45] sm:!leading-[1.75]
                !text-[#626262]

                sm:!text-[15px]
                lg:!text-base
              "
						>
							{description}
						</p>

						{/* Bottom progress accent */}

						<div
							aria-hidden="true"
							className="
                absolute bottom-0 left-0
                h-[3px] w-full
                origin-left scale-x-0

                bg-gradient-to-r
                from-[#FBAF01] to-[#FFD166]

                transition-transform
                duration-700
                ease-[cubic-bezier(0.22,1,0.36,1)]

                group-data-[active=true]:scale-x-[0.7]

                motion-reduce:transition-none
              "
						/>
					</article>
				</div>
			</div>

			{/* =================================================
          OPPOSITE SIDE HINT — DESKTOP
      ================================================= */}

			<div
				aria-hidden="true"
				className={`
          row-start-1 hidden
          flex-col gap-2

          text-[#969696]

          transition-[opacity,transform]
          duration-700

          group-data-[visible=false]:translate-y-3
          group-data-[visible=false]:opacity-30 min-[801px]:group-data-[visible=false]:opacity-0

          group-data-[visible=true]:translate-y-0
          group-data-[visible=true]:opacity-100

          min-[801px]:flex

          ${
						isLeft
							? "col-start-3 items-start pl-6"
							: "col-start-1 items-end pr-6"
					}
        `}
			>
				<span
					className="
            font-serif text-base italic
            transition-colors duration-500
            group-data-[active=true]:text-[#996100]
          "
				>
					{config?.hint}
				</span>

				<ArrowDown
					size={20}
					strokeWidth={1.4}
					className={`
            opacity-60

            ${isLeft ? "rotate-[25deg]" : "-rotate-[25deg]"}
          `}
				/>
			</div>
		</div>
	);
}

/* =========================================================
   MAIN PROCESS SECTION
========================================================= */

export default function Process() {
	const { timelineRef, lineRef, trackRef, glowRef } = useProcessTimeline();

	return (
		<section
			aria-labelledby="process-heading"
			className="
        relative isolate overflow-clip
        bg-white
      "
		>
			{/* Subtle dotted background */}

			<div
				aria-hidden="true"
				className="
          pointer-events-none absolute inset-0 -z-10
          opacity-40

          [background-image:radial-gradient(#D8D8D8_0.8px,transparent_0.8px)]
          [background-size:24px_24px]

          [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]
        "
			/>

			{/* Soft brand background */}

			<div
				aria-hidden="true"
				className="
          pointer-events-none absolute inset-0 -z-10

          [background:radial-gradient(ellipse_at_85%_40%,rgba(251,175,1,0.065),transparent_48%)]
        "
			/>

			<PageContainer spaced className="max-[800px]:!w-[96%]">
				{/* =================================================
            SECTION HEADER
        ================================================= */}

				<div
					className="
            mx-auto mb-6 px-3 sm:px-0
            flex max-w-[850px]
            flex-col items-center text-center

            sm:mb-16
            lg:mb-20
          "
				>
					<Tag>How we work</Tag>

					<h2
						id="process-heading"
						className="
              !m-0
              !text-[clamp(32px,4.2vw,64px)]
              !font-bold
              !leading-[1.12]
              !tracking-[-0.045em]
              !text-[#101010]
            "
					>
						From your first idea to an{" "}
						<span className="text-[#B87300]">ongoing digital presence.</span>
					</h2>
				</div>

				{/* =================================================
            TIMELINE
        ================================================= */}

				<div
					role="list"
					ref={timelineRef}
					className="
            relative mx-auto my-0
            flex max-w-[1100px]
            list-none flex-col
            gap-3 p-0

            sm:gap-5
            min-[801px]:gap-6
            lg:gap-8
          "
				>
					{/* Vertical track */}

					<div
						ref={trackRef}
						aria-hidden="true"
						role="presentation"
						className="
              pointer-events-none
              absolute top-0
              h-0 w-[3px]
              -translate-x-1/2

              rounded-full bg-[#E7E7E7]

              left-1/2
            "
					>
						{/* Scroll progress */}

						<div
							ref={lineRef}
							className="
                absolute inset-0
                origin-top scale-y-0
                rounded-full

                bg-gradient-to-b
                from-[#FFD166]
                via-[#FBAF01]
                to-[#F59E0B]

                will-change-transform
              "
						/>

						{/* Moving golden dot */}

						<div
							ref={glowRef}
							className="
                absolute left-1/2 top-0
                h-3 w-3 rounded-full
                bg-[#FBAF01]
                opacity-0

                shadow-[0_0_0_5px_rgba(251,175,1,0.15),0_0_18px_rgba(251,175,1,0.5)]

                will-change-transform

                motion-reduce:hidden
              "
						/>
					</div>

					{/* Process cards */}

					{copy.process.map(([t, d], i) => (
						<ProcessCard key={t} title={t} description={d} index={i} />
					))}
				</div>

				{/* =================================================
            BOTTOM CTA
        ================================================= */}

				<div
					className="
            mt-12 flex justify-center
            sm:mt-16 lg:mt-20
          "
				>
					<Button />
				</div>
			</PageContainer>
		</section>
	);
}
