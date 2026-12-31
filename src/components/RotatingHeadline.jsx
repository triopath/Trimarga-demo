"use client";

import { useEffect, useRef, useState } from "react";

/* =========================================================
   ROTATING HEADLINES
========================================================= */

const headlines = [
	{
		text: "",
		highlight: "Grow your business.",
		color: "text-[#FBAF01]",
	},
	{
		text: "",
		highlight: "Turn clicks into clients.",
		color: "text-[#16A34A]",
	},
	{
		text: "",
		highlight: "Earn lasting trust.",
		color: "text-[#EC4899]",
	},
	{
		text: "",
		highlight: "Lead your industry.",
		color: "text-[#403f3c]",
	},
];

/* =========================================================
   ANIMATION CONFIGURATION
========================================================= */

const INTERVAL = 2500;
const DURATION = 400;

/* =========================================================
   ROTATING HEADLINE
========================================================= */

export default function RotatingHeadline() {
	const [index, setIndex] = useState(0);

	const textRef = useRef(null);

	useEffect(() => {
		const element = textRef.current;

		if (!element) return;

		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

		let interval;
		let animation;
		let cancelled = false;

		function startRotation() {
			if (reducedMotion.matches || document.hidden) return;

			clearInterval(interval);

			interval = setInterval(async () => {
				if (cancelled || document.hidden) return;

				/* =========================================
				   OUTGOING TEXT
				========================================= */

				animation = element.animate(
					[
						{
							opacity: 1,
							transform: "translate3d(0, 0, 0)",
						},
						{
							opacity: 0,
							transform: "translate3d(0, -10px, 0)",
						},
					],
					{
						duration: DURATION,
						easing: "cubic-bezier(0.4, 0, 1, 1)",
						fill: "forwards",
					},
				);

				try {
					await animation.finished;
				} catch {
					return;
				}

				if (cancelled || reducedMotion.matches) return;

				/* =========================================
				   CHANGE HEADLINE
				========================================= */

				setIndex((previous) => (previous + 1) % headlines.length);

				/* =========================================
				   INCOMING TEXT
				========================================= */

				animation.cancel();

				animation = element.animate(
					[
						{
							opacity: 0,
							transform: "translate3d(0, 12px, 0)",
						},
						{
							opacity: 1,
							transform: "translate3d(0, 0, 0)",
						},
					],
					{
						duration: DURATION + 100,
						easing: "cubic-bezier(0.22, 1, 0.36, 1)",
						fill: "both",
					},
				);
			}, INTERVAL);
		}

		function stopRotation() {
			clearInterval(interval);
			animation?.cancel();
		}

		function handleVisibility() {
			stopRotation();

			if (!document.hidden && !reducedMotion.matches) {
				startRotation();
			}
		}

		startRotation();

		document.addEventListener("visibilitychange", handleVisibility);

		reducedMotion.addEventListener("change", handleVisibility);

		return () => {
			cancelled = true;

			stopRotation();

			document.removeEventListener("visibilitychange", handleVisibility);

			reducedMotion.removeEventListener("change", handleVisibility);
		};
	}, []);

	return (
		<span className="relative block">
			{/* Static accessible headline */}

			<span className="sr-only">Grow your business.</span>

			{/* Animated headline */}

			<span
				aria-hidden="true"
				className="
					relative block
					whitespace-nowrap
				"
			>
				<span
					ref={textRef}
					className="
						block
						will-change-[transform,opacity]
						[backface-visibility:hidden]
					"
				>
					{headlines[index].text}{" "}
					<span
						className={`
		${headlines[index].color}
		font-extrabold
		transition-colors duration-500
	`}
					>
						{headlines[index].highlight}
					</span>
				</span>
			</span>
		</span>
	);
}
