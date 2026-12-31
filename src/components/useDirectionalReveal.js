"use client";

import { useEffect, useRef } from "react";

export default function useDirectionalReveal({
	duration = 850,
	stagger = 140,
	threshold = 0.12,
} = {}) {
	const containerRef = useRef(null);

	useEffect(() => {
		const container = containerRef.current;

		if (!container) return;

		const cards = Array.from(container.querySelectorAll("[data-reveal]"));

		if (!cards.length) return;

		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

		const mobile = window.matchMedia("(max-width: 800px)");

		const animations = new Map();
		const revealed = new Set();

		/* =============================================
		   CANCEL ANIMATION
		============================================= */

		function cancelAnimation(card) {
			const animation = animations.get(card);

			if (animation) {
				animation.cancel();
				animations.delete(card);
			}
		}

		/* =============================================
		   RESET CARD — FIXED
		============================================= */

		function resetCard(card) {
			cancelAnimation(card);

			revealed.delete(card);

			card.style.opacity = "0";

			// Keep the card measurable by IntersectionObserver.
			card.style.clipPath = "";

			card.style.willChange = "";
		}

		/* =============================================
		   SHOW CARD
		============================================= */

		function showCard(card) {
			cancelAnimation(card);

			card.style.opacity = "";
			card.style.clipPath = "";
			card.style.willChange = "";

			revealed.add(card);
		}

		/* =============================================
		   DIRECTIONAL REVEAL
		============================================= */

		function revealCard(card, direction, delay) {
			if (revealed.has(card)) return;

			if (motion.matches || !card.animate) {
				showCard(card);
				return;
			}

			revealed.add(card);

			cancelAnimation(card);

			const startClip =
				direction === "down" ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)";

			card.style.willChange = "clip-path, opacity";

			const animation = card.animate(
				[
					{
						clipPath: startClip,
						opacity: 0,
					},
					{
						clipPath: "inset(0% 0% 0% 0%)",
						opacity: 1,
					},
				],
				{
					duration,
					delay,
					easing: "cubic-bezier(0.22, 1, 0.36, 1)",
					fill: "both",
				},
			);

			animations.set(card, animation);

			animation.onfinish = () => {
				if (animations.get(card) !== animation) return;

				showCard(card);
			};
		}

		/* =============================================
		   SCROLL OBSERVER
		============================================= */

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					const card = entry.target;
					const rect = entry.boundingClientRect;

					if (motion.matches) {
						showCard(card);
						return;
					}

					// Reset only when physically outside the viewport.

					if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
						resetCard(card);
						return;
					}

					// Prevent animation restarting midway.

					if (revealed.has(card)) return;

					if (!entry.isIntersecting) return;

					if (entry.intersectionRatio < threshold) return;

					const direction =
						rect.top + rect.height / 2 >= window.innerHeight / 2
							? "down"
							: "up";

					const index = cards.indexOf(card);

					const delay = mobile.matches ? 0 : index * stagger;

					revealCard(card, direction, delay);
				});
			},
			{
				threshold: [0, threshold, 1],
				rootMargin: "0px",
			},
		);

		/* =============================================
		   INITIALIZE
		============================================= */

		cards.forEach((card) => {
			if (motion.matches) {
				showCard(card);
			} else {
				resetCard(card);
			}

			observer.observe(card);
		});

		/* =============================================
		   KEYBOARD ACCESSIBILITY
		============================================= */

		function handleFocus(event) {
			const card = event.target.closest("[data-reveal]");

			if (card) showCard(card);
		}

		function handleMotionChange() {
			if (motion.matches) {
				cards.forEach(showCard);
			}
		}

		container.addEventListener("focusin", handleFocus);

		motion.addEventListener("change", handleMotionChange);

		/* =============================================
		   CLEANUP
		============================================= */

		return () => {
			observer.disconnect();

			container.removeEventListener("focusin", handleFocus);

			motion.removeEventListener("change", handleMotionChange);

			cards.forEach((card) => {
				cancelAnimation(card);

				card.style.opacity = "";
				card.style.clipPath = "";
				card.style.willChange = "";
			});
		};
	}, [duration, stagger, threshold]);

	return containerRef;
}
