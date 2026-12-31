"use client";

import { useRef, useLayoutEffect } from "react";

/* =========================================
   ANIMATION CONFIGURATION
========================================= */

const SETTINGS = {
	desktop: {
		duration: 1200,
		stagger: 120,
	},

	mobile: {
		duration: 1000,
		stagger: 100,
	},

	easing: "cubic-bezier(0.16, 1, 0.3, 1)",
};

function clamp(value, min, max) {
	return Math.min(max, Math.max(min, value));
}

/* =========================================
   CUSTOM SCROLL HOOK
========================================= */

export default function useScrollRail(count, pace = 1.3) {
	const railRef = useRef(null);

	useLayoutEffect(() => {
		const section = railRef.current;

		if (!section || !count) return;

		const panel = section.querySelector("[data-panel]");
		const track = section.querySelector("[data-track]");
		const heading = section.querySelector("[data-heading]");

		if (!panel || !track || !heading) return;

		const elements = Array.from(heading.querySelectorAll("[data-reveal]"));

		const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

		const scrollPace = Math.max(0.1, pace);

		let frame = 0;
		let distance = 0;
		let entranceOffset = 0;

		let enabled = false;
		let started = false;
		let completed = false;
		let disposed = false;

		let animations = [];

		/* =====================================
		   HEADING VISIBILITY
		===================================== */

		function hideHeading() {
			elements.forEach((element) => {
				element.style.opacity = "0";

				element.style.transform = `translate3d(${-window.innerWidth}px, 0, 0)`;
			});
		}

		function showHeading() {
			elements.forEach((element) => {
				element.style.opacity = "1";
				element.style.transform = "none";
			});
		}

		function cancelAnimations() {
			animations.forEach((animation) => {
				animation.cancel();
			});

			animations = [];
		}

		/* =====================================
		   SCROLL DISTANCE
		===================================== */

		function getScrolled() {
			return Math.max(0, -section.getBoundingClientRect().top);
		}

		function updateTravel() {
			const travel = enabled ? entranceOffset + distance * scrollPace : 0;

			section.style.setProperty("--travel", `${travel}px`);
		}

		/* =====================================
		   FINISH ENTRANCE
		===================================== */

		function finishEntrance() {
			if (disposed || completed) return;

			started = true;
			completed = true;

			showHeading();
			cancelAnimations();

			// Ignore scrolling accumulated while
			// the heading was entering.

			entranceOffset = enabled ? getScrolled() : 0;

			updateTravel();
			schedule();
		}

		/* =====================================
		   AUTOMATIC TEXT ANIMATION
		===================================== */

		async function startEntrance() {
			if (started || disposed) return;

			started = true;

			if (
				reduced.matches ||
				!elements.length ||
				typeof elements[0].animate !== "function"
			) {
				finishEntrance();
				return;
			}

			const config =
				window.innerWidth <= 800 ? SETTINGS.mobile : SETTINGS.desktop;

			try {
				animations = elements.map((element, index) =>
					element.animate(
						[
							{
								opacity: 0,
								transform: `translate3d(${-window.innerWidth}px, 0, 0)`,
							},
							{
								opacity: 1,
								transform: "translate3d(0, 0, 0)",
							},
						],
						{
							duration: config.duration,
							delay: index * config.stagger,
							easing: SETTINGS.easing,
							fill: "both",
						},
					),
				);

				// Wait for every text element.

				await Promise.all(animations.map((animation) => animation.finished));

				finishEntrance();
			} catch {
				// Safely recover if animations
				// are interrupted or cancelled.

				if (!disposed && !completed) {
					finishEntrance();
				}
			}
		}

		/* =====================================
		   MAIN SCROLL CONTROLLER
		===================================== */

		function paint() {
			frame = 0;

			if (disposed) return;

			const headingRect = heading.getBoundingClientRect();

			// Automatically start the animation
			// when the heading enters the viewport.

			if (
				!started &&
				headingRect.top <= window.innerHeight * 0.85 &&
				headingRect.bottom > 0
			) {
				startEntrance();
			}

			if (!enabled) {
				track.style.setProperty("--shift", "0px");

				return;
			}

			const scrolled = getScrolled();

			/* Do not move the horizontal track
			   until the entrance has finished. */

			if (!completed) {
				track.style.setProperty("--shift", "0px");

				entranceOffset = Math.max(entranceOffset, scrolled);

				updateTravel();

				return;
			}

			/* Horizontal gallery movement */

			const progress = Math.max(0, scrolled - entranceOffset);

			const x = clamp(progress / scrollPace, 0, distance);

			track.style.setProperty("--shift", `${-x}px`);
		}

		function schedule() {
			if (!frame && !disposed) {
				frame = requestAnimationFrame(paint);
			}
		}

		/* =====================================
		   RESPONSIVE MEASUREMENTS
		===================================== */

		function measure() {
			if (disposed) return;

			const fitsVertically = track.offsetHeight <= window.innerHeight;

			const horizontalDistance = Math.max(
				0,
				track.offsetWidth - panel.clientWidth,
			);

			enabled = !reduced.matches && fitsVertically && horizontalDistance > 0;

			distance = enabled ? horizontalDistance : 0;

			panel.style.setProperty("--pin", enabled ? "0px" : "auto");

			panel.style.setProperty("--overflow", enabled ? "clip" : "auto");

			if (enabled) {
				panel.scrollLeft = 0;
			}

			if (reduced.matches) {
				finishEntrance();
			}

			if (!enabled) {
				entranceOffset = 0;
			}

			updateTravel();
			schedule();
		}

		/* =====================================
		   KEYBOARD ACCESSIBILITY
		===================================== */

		function focus(event) {
			const target = event.target;

			if (
				!(target instanceof HTMLElement) ||
				!target.matches("button:focus-visible")
			) {
				return;
			}

			if (!completed) {
				finishEntrance();
			}

			if (!enabled) return;

			const rect = target.getBoundingClientRect();
			const box = panel.getBoundingClientRect();

			if (rect.left < box.left - 1 || rect.right > box.right + 1) {
				const trackRect = track.getBoundingClientRect();

				const targetX = clamp(rect.left - trackRect.left, 0, distance);

				window.scrollBy({
					top:
						section.getBoundingClientRect().top +
						entranceOffset +
						targetX * scrollPace,

					behavior: "instant",
				});
			}

			schedule();
		}

		/* =====================================
		   INITIALIZATION
		===================================== */

		if (reduced.matches) {
			started = true;
			completed = true;
			showHeading();
		} else {
			hideHeading();
		}

		const observer =
			typeof ResizeObserver !== "undefined"
				? new ResizeObserver(measure)
				: null;

		if (observer) {
			observer.observe(panel);
			observer.observe(track);

			Array.from(track.children).forEach((element) =>
				observer.observe(element),
			);
		}

		window.addEventListener("scroll", schedule, {
			passive: true,
		});

		window.addEventListener("resize", measure);

		track.addEventListener("focusin", focus);

		reduced.addEventListener("change", measure);

		measure();

		/* =====================================
		   CLEANUP
		===================================== */

		return () => {
			disposed = true;

			cancelAnimations();
			cancelAnimationFrame(frame);

			observer?.disconnect();

			window.removeEventListener("scroll", schedule);

			window.removeEventListener("resize", measure);

			track.removeEventListener("focusin", focus);

			reduced.removeEventListener("change", measure);

			section.style.removeProperty("--travel");
			panel.style.removeProperty("--pin");
			panel.style.removeProperty("--overflow");
			track.style.removeProperty("--shift");

			elements.forEach((element) => {
				element.style.removeProperty("opacity");
				element.style.removeProperty("transform");
			});
		};
	}, [count, pace]);

	// Return the ref to ScrollRail.jsx.
	// This is a hook, not a React component.

	return railRef;
}
