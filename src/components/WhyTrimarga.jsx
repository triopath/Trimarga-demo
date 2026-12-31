"use client";

import { useEffect, useRef, useState, useId } from "react";
import PageContainer from "@/components/PageContainer";
import Tag from "./Tag";
import copy from "../copy.json";

/* =========================================
   ANIMATED SCULPTURES
========================================= */

function Sculpture({ i }) {
	const gradientId = useId();
	const gold = `url(#${gradientId})`;

	return (
		<div className="why-sculpture-stage" aria-hidden="true">
			<svg
				className={`sculpt why-sculpture why-sculpture-${i}`}
				viewBox="0 0 320 164"
			>
				<defs>
					<linearGradient id={gradientId}>
						<stop stopColor="#96530c" />
						<stop offset=".24" stopColor="#ffd45c" />
						<stop offset=".46" stopColor="#fff0b1" />
						<stop offset=".69" stopColor="#dda428" />
						<stop offset="1" stopColor="#ab5702" />
					</linearGradient>
				</defs>

				<g className={`why-motion why-motion-${i}`}>
					{Array.from({ length: 11 }, (_, k) => {
						/* CARD 1 — CONNECTED TEAM */

						if (i === 0) {
							return (
								<rect
									key={k}
									x="101"
									y="23"
									width="118"
									height="118"
									rx="27"
									fill="none"
									stroke={gold}
									strokeWidth="4"
									transform={
										`rotate(${k * 7} 160 82) ` +
										`scale(${1 - k * 0.045}) ` +
										`translate(${k * 10} ${k * 4})`
									}
								/>
							);
						}

						/* CARD 2 — BUILT AROUND YOUR GOALS */

						if (i === 1) {
							return (
								<ellipse
									key={k}
									cx={90 + k * 14}
									cy="82"
									rx={15 + k * 2}
									ry={31 + k * 4}
									stroke={gold}
									fill="none"
									strokeWidth="5"
									transform="skewX(-12) translate(14 0)"
								/>
							);
						}

						/* CARD 3 — LAYERED SCULPTURE */

						return (
							<path
								key={k}
								d="M70 60 160 23 250 60 160 97Z"
								fill={k === 10 ? "#ffc636" : "#16140f"}
								stroke={gold}
								strokeWidth="3"
								transform={`translate(0 ${(10 - k) * 5})`}
							/>
						);
					})}
				</g>
			</svg>
		</div>
	);
}

/* =========================================
   EXISTING SCROLL ANIMATION DELAYS
========================================= */

const getDelayClass = (i, dir) => {
	const rank = dir === "up" ? 2 - i : i;

	if (rank === 1) {
		return "max-[800px]:delay-0 min-[801px]:delay-[180ms]";
	}

	if (rank === 2) {
		return "max-[800px]:delay-0 min-[801px]:delay-[320ms]";
	}

	return "delay-0";
};

/* =========================================
   EXISTING CARD ENTRY ANIMATIONS
========================================= */

const getCardMotion = (i, isVisible, dir) => {
	const base =
		"h-full will-change-[transform,opacity] transition-[transform,opacity] duration-[1450ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transform-none motion-reduce:opacity-100 motion-reduce:transition-none";

	if (isVisible) {
		return `${base} opacity-100 [transform:translate3d(0,0,0)_scale(1)] ${getDelayClass(i, dir)}`;
	}

	const exitBase =
		"h-full will-change-[transform,opacity] transition-none motion-reduce:transform-none motion-reduce:opacity-100";

	if (i === 0) {
		return `${exitBase} opacity-0 [transform:translate3d(-45vw,0,0)_scale(0.97)]`;
	}

	if (i === 1) {
		return `${exitBase} opacity-0 [transform:translate3d(0,110px,0)_scale(0.97)]`;
	}

	return `${exitBase} opacity-0 [transform:translate3d(45vw,0,0)_scale(0.97)]`;
};

/* =========================================
   MAIN COMPONENT
========================================= */

export default function WhyTrimarga() {
	const [visibleCards, setVisibleCards] = useState({});
	const [scrollDir, setScrollDir] = useState("down");

	const slotRefs = useRef([]);
	const lastScrollY = useRef(0);
	const rafIds = useRef({});

	/* Track scroll direction */

	useEffect(() => {
		lastScrollY.current = window.scrollY;

		const onScroll = () => {
			const currentY = window.scrollY;

			if (Math.abs(currentY - lastScrollY.current) < 2) {
				return;
			}

			setScrollDir(currentY < lastScrollY.current ? "up" : "down");

			lastScrollY.current = currentY;
		};

		window.addEventListener("scroll", onScroll, {
			passive: true,
		});

		return () => {
			window.removeEventListener("scroll", onScroll);
		};
	}, []);

	/* Observe card visibility */

	useEffect(() => {
		const pendingFrames = rafIds.current;

		const observer = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					const index = Number(entry.target.dataset.index);

					cancelAnimationFrame(pendingFrames[index]);

					if (entry.isIntersecting) {
						pendingFrames[index] = requestAnimationFrame(() => {
							setVisibleCards((prev) =>
								prev[index] ? prev : { ...prev, [index]: true },
							);
						});
					} else {
						setVisibleCards((prev) =>
							prev[index] ? { ...prev, [index]: false } : prev,
						);
					}
				});
			},
			{
				threshold: 0.2,
				rootMargin: "0px 0px -40px 0px",
			},
		);

		slotRefs.current.forEach((el) => {
			if (el) observer.observe(el);
		});

		return () => {
			observer.disconnect();

			Object.values(pendingFrames).forEach((id) => {
				cancelAnimationFrame(id);
			});
		};
	}, []);

	return (
		<section className="cream why-trimarga overflow-x-clip bg-[var(--bone)]">
			<PageContainer spaced>
				<Tag>Our approach</Tag>

				<h2>Why Trimarga</h2>

				<div className="reasonGrid mt-8 grid gap-[18px] min-[801px]:grid-cols-3">
					{copy.why.map(([title, d], i) => (
						<div
							key={title}
							data-index={i}
							ref={(el) => {
								slotRefs.current[i] = el;
							}}
						>
							<article
								data-visible={!!visibleCards[i]}
								className={`why-card ${getCardMotion(
									i,
									!!visibleCards[i],
									scrollDir,
								)}`}
							>
								<Sculpture i={i} />

								<h3>{title}</h3>

								<p>{d}</p>
							</article>
						</div>
					))}
				</div>
			</PageContainer>

			{/* =========================================
			    COMPONENT-SPECIFIC ANIMATION STYLES
			========================================= */}
		</section>
	);
}
