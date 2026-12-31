"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

import { CodeXml, ChartNoAxesCombined, PenTool } from "lucide-react";

const capabilities = [
	{
		title: "Technology",
		icon: CodeXml,
		color: "#B77900",
		background: "#FFF2C6",
	},
	{
		title: "Marketing",
		icon: ChartNoAxesCombined,
		color: "#078359",
		background: "#DFF8EC",
	},
	{
		title: "Creativity",
		icon: PenTool,
		color: "#C33772",
		background: "#FFE5F0",
	},
];

export default function HeroCapabilities() {
	const ref = useRef(null);

	useEffect(() => {
		const root = ref.current;

		if (!root) return;

		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

		const animations = Array.from(
			root.querySelectorAll("[data-capability]"),
			(element, index) =>
				element.animate(
					[
						{
							transform: "perspective(600px) translateY(0px) rotateX(0deg)",
						},
						{
							transform: "perspective(600px) translateY(-4px) rotateX(7deg)",
						},
						{
							transform: "perspective(600px) translateY(0px) rotateX(0deg)",
						},
					],
					{
						duration: 4200 + index * 450,
						delay: -index * 900,
						iterations: Infinity,
						easing: "ease-in-out",
					},
				),
		);

		let visible = true;

		function sync() {
			animations.forEach((animation) => {
				if (!visible || motion.matches || document.hidden) {
					animation.pause();
				} else {
					animation.play();
				}
			});
		}

		const observer = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			sync();
		});

		observer.observe(root);

		motion.addEventListener("change", sync);

		document.addEventListener("visibilitychange", sync);

		sync();

		return () => {
			observer.disconnect();

			animations.forEach((animation) => animation.cancel());

			motion.removeEventListener("change", sync);

			document.removeEventListener("visibilitychange", sync);
		};
	}, []);

	return (
		<div
			ref={ref}
			className="
        mt-6
        flex flex-wrap items-center gap-2.5
        max-[501px]:mt-5
        max-[501px]:gap-1.5
      "
		>
			{capabilities.map(({ title, icon: Icon, color, background }) => (
				<div key={title} data-capability>
					<Link
						href={`/services#${title}`}
						className="
                group
                inline-flex items-center gap-2
                rounded-full
                border border-solid border-black/[0.07]
                bg-white/80
                py-1.5 pl-1.5 pr-3.5
                text-[13px] font-semibold
                text-[#222222]
                shadow-[0_4px_14px_rgba(30,24,8,0.05),inset_0_1px_0_white]
                backdrop-blur-md
                transition-[transform,box-shadow,border-color]
                duration-300
                hover:-translate-y-1
                hover:border-[#FBAF0150]
                hover:shadow-[0_10px_24px_rgba(30,24,8,0.10)]
                active:scale-95
                motion-reduce:transition-none

                max-[501px]:gap-1
                max-[501px]:py-1
                max-[501px]:pl-1
                max-[501px]:pr-2
                max-[501px]:text-[10px]
              "
					>
						<span
							className="
                  grid h-7 w-7
                  shrink-0 place-items-center
                  rounded-full
                  transition-transform
                  duration-500
                  group-hover:rotate-12
                  group-hover:scale-110
                  max-[501px]:h-5
                  max-[501px]:w-5
                "
							style={{
								color,
								background,
							}}
						>
							<Icon
								size={15}
								strokeWidth={2}
								className="max-[501px]:h-3 max-[501px]:w-3"
							/>
						</span>

						{title}
					</Link>
				</div>
			))}
		</div>
	);
}
