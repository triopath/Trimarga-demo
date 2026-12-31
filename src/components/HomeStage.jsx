"use client";

import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";

const FlowingLines = dynamic(() => import("@/components/FlowingLines"), {
	ssr: false,
	loading: () => null,
});
/* =========================================
   REUSABLE PREMIUM DARK SECTION
========================================= */

export function DarkPanel({ children }) {
	return (
		<div
			className="
        relative
        mx-auto
        w-[96%]
        overflow-clip
        rounded-[clamp(24px,3.5vw,68px)]
        bg-[#101010]
        shadow-[0_18px_44px_-26px_#39250066]
      "
		>
			{/* Ambient golden lighting */}

			<div
				aria-hidden="true"
				className="
          pointer-events-none
          absolute inset-0
          bg-[radial-gradient(ellipse_at_78%_0%,#fbae011c,transparent_55%)]
        "
			/>

			{/* Subtle top highlight */}

			<div
				aria-hidden="true"
				className="
          pointer-events-none
          absolute left-[15%] top-0
          h-px w-[70%]
          bg-gradient-to-r
          from-transparent
          via-[#ffcf6540]
          to-transparent
        "
			/>

			{/* Section content */}

			<div className="relative [&>.ink]:bg-transparent">{children}</div>
		</div>
	);
}

/* =========================================
   INTERACTIVE HERO STAGE
========================================= */

export default function HomeStage({ children }) {
	const stage = useRef(null);

	useEffect(() => {
		const root = stage.current;

		if (!root) return;

		const scene = root.querySelector(".scene");

		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

		let frame = 0;
		let visible = true;

		/* =====================================
       STAGGERED HERO ENTRANCE
    ===================================== */

		const intro = motion.matches
			? []
			: Array.from(
					root.querySelectorAll(".hero h1, .hero p, .hero .actions, .scene"),
					(element, index) =>
						element.animate(
							[
								{
									opacity: 0,
									translate: "0 22px",
								},
								{
									opacity: 1,
									translate: "0 0",
								},
							],
							{
								duration: 780,
								delay: index * 85,
								easing: "cubic-bezier(.22,1,.36,1)",
								fill: "backwards",
							},
						),
				);

		/* =====================================
       SCROLL-BASED 3D DEPTH
    ===================================== */

		function update() {
			frame = 0;

			if (motion.matches) {
				root.style.removeProperty("--lift");
				root.style.removeProperty("--turn");
				return;
			}

			const box = root.getBoundingClientRect();

			const progress = Math.max(0, Math.min(1, -box.top / box.height));

			root.style.setProperty("--lift", `${progress * 44}px`);

			root.style.setProperty("--turn", `${progress * 19}deg`);
		}

		function schedule() {
			if (!frame) {
				frame = requestAnimationFrame(update);
			}
		}

		/* =====================================
       CONTINUOUS ORBIT ANIMATION
    ===================================== */

		const orbit = scene?.querySelector(".orbit");

		const spin = orbit?.animate(
			[
				{
					rotate: "0deg",
				},
				{
					rotate: "360deg",
				},
			],
			{
				duration: 42000,
				iterations: Infinity,
				easing: "linear",
			},
		);

		/* =====================================
       PERFORMANCE MANAGEMENT
    ===================================== */

		function sync() {
			if (motion.matches || !visible) {
				spin?.pause();
			} else {
				spin?.play();
			}

			schedule();
		}

		const observer = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;

			if (visible) {
				window.addEventListener("scroll", schedule, {
					passive: true,
				});
			} else {
				window.removeEventListener("scroll", schedule);
			}

			sync();
		});

		observer.observe(root);

		motion.addEventListener("change", sync);

		window.addEventListener("resize", schedule);

		sync();

		return () => {
			observer.disconnect();

			spin?.cancel();

			intro.forEach((animation) => animation.cancel());

			cancelAnimationFrame(frame);

			motion.removeEventListener("change", sync);

			window.removeEventListener("resize", schedule);

			window.removeEventListener("scroll", schedule);
		};
	}, []);

	return (
		<div
			ref={stage}
			className="
      relative isolate
      overflow-clip
      pb-5

      bg-[radial-gradient(ellipse_at_82%_50%,#ffefbd80,transparent_50%)]

      [&_.hero]:!py-[clamp(28px,3vw,58px)]

      [&_.scene]:[transform:perspective(1100px)_translateY(var(--lift,0px))_rotateX(var(--turn,0deg))]
    "
		>
			{/* =====================================
        TOP FLOWING GOLDEN LINES
    ===================================== */}
			{/* 
			<FlowingLines
				position="top"
				duration={38000}
				count={14}
				opacity={0.15}
				color="#CE8A03"
			/> */}

			{/* =====================================
        BOTTOM FLOWING GOLDEN LINES
    ===================================== */}

			<FlowingLines
				duration={10000}
				count={16}
				opacity={0.22}
				color="#D49A16"
			/>

			{/* =====================================
        SUBTLE TOP AMBIENT LIGHT
    ===================================== */}

			<div
				aria-hidden="true"
				className="
        pointer-events-none
        absolute left-[12%] top-0
        -z-10
        h-[180px] w-[45%]

        bg-[radial-gradient(ellipse_at_top,#ffc9280d,transparent_72%)]

        max-[801px]:h-[100px]
        max-[801px]:w-[75%]
      "
			/>

			{/* =====================================
        EXISTING HERO CONTENT
    ===================================== */}

			{children}
		</div>
	);
}
