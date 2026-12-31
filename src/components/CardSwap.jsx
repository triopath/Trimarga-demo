"use client";

import PageContainer from "@/components/PageContainer";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";

import {
	ArrowRight,
	ArrowUpRight,
	Monitor,
	TrendingUp,
	PenTool,
} from "lucide-react";

/* =========================================================
   CONFIGURATION
========================================================= */

const AUTO_SWAP_DELAY = 3000;

const PILLAR_ICONS = [Monitor, TrendingUp, PenTool];

/* =========================================================
   CARD SWAP
========================================================= */

export default function CardSwap({ items }) {
	const [active, setActive] = useState(0);
	const [hovered, setHovered] = useState(false);
	const [focused, setFocused] = useState(false);
	const [visible, setVisible] = useState(false);

	const sectionRef = useRef(null);
	const origin = useRef(null);
	const swiped = useRef(false);

	const total = items.length;

	/* =====================================================
	   MANUAL CARD SELECTION
	===================================================== */

	function step(direction) {
		if (!total) return;

		setActive((previous) => {
			return (previous + direction + total) % total;
		});
	}

	/* =====================================================
	   MOBILE SWIPE
	===================================================== */

	function handleSwipe(e) {
		if (origin.current === null) return;

		const dx = e.clientX - origin.current;

		origin.current = null;

		if (Math.abs(dx) > 35) {
			swiped.current = true;

			step(dx < 0 ? 1 : -1);
		}
	}

	/* =====================================================
	   DETECT SECTION VISIBILITY
	===================================================== */

	useEffect(() => {
		const section = sectionRef.current;

		if (!section) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				setVisible(entry.isIntersecting);
			},
			{
				threshold: 0.15,
			},
		);

		observer.observe(section);

		return () => observer.disconnect();
	}, []);

	/* =====================================================
	   AUTOMATIC CARD ROTATION
	===================================================== */

	useEffect(() => {
		if (!visible || hovered || focused || total <= 1) {
			return;
		}

		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

		let timer;

		function restartTimer() {
			window.clearTimeout(timer);

			if (document.hidden || motion.matches) return;

			timer = window.setTimeout(() => {
				setActive((previous) => (previous + 1) % total);
			}, AUTO_SWAP_DELAY);
		}

		restartTimer();

		document.addEventListener("visibilitychange", restartTimer);

		motion.addEventListener("change", restartTimer);

		return () => {
			window.clearTimeout(timer);

			document.removeEventListener("visibilitychange", restartTimer);

			motion.removeEventListener("change", restartTimer);
		};
	}, [active, visible, hovered, focused, total]);

	return (
		<section ref={sectionRef} className="ink bg-[var(--ink)] text-white">
			<PageContainer
				spaced
				className="
		swap
		!pt-5
		sm:!pt-8
		lg:!pt-10
	"
			>
				{/* =========================================
				    LEFT SIDE — PILLAR NAVIGATION
				========================================= */}

				<div>
					<span className="swapLabel">Our capabilities</span>

					<h2>
						Three pillars.
						<br />
						<em>One team.</em>
					</h2>

					{items.map(([title], i) => (
						<button
							key={title}
							type="button"
							className="choose"
							aria-pressed={i === active}
							onClick={() => setActive(i)}
						>
							<span>{String(i + 1).padStart(2, "0")}</span>

							{title}

							<ArrowRight />
						</button>
					))}

					<Link href="/services" className="allLink">
						Explore All Services
						<ArrowUpRight size={18} />
					</Link>
				</div>

				{/* =========================================
				    RIGHT SIDE — AUTOMATIC CARD SWAP
				========================================= */}

				<div
					onPointerEnter={(e) => {
						if (e.pointerType === "mouse") {
							setHovered(true);
						}
					}}
					onPointerLeave={() => setHovered(false)}
				>
					<div
						className="deck [touch-action:pan-y_pinch-zoom]"
						onFocus={(e) => {
							if (e.target.matches(":focus-visible")) {
								setFocused(true);
							}
						}}
						onBlur={() => setFocused(false)}
						onPointerDown={(e) => {
							swiped.current = false;
							origin.current = e.clientX;
						}}
						onPointerUp={handleSwipe}
						onPointerCancel={() => {
							origin.current = null;
						}}
						onClickCapture={(e) => {
							if (swiped.current && e.detail > 0) {
								e.preventDefault();
							}

							swiped.current = false;
						}}
						onDragStart={(e) => e.preventDefault()}
					>
						{items.map(([title, body], i) => {
							const Icon = PILLAR_ICONS[i] || Monitor;

							const position = (i - active + total) % total;

							return (
								<Link
									key={title}
									href={"/services#" + title}
									data-pos={position}
									aria-hidden={position !== 0}
									tabIndex={position ? -1 : 0}
									className={"sheet s" + i}
								>
									{/* Decorative pattern */}

									<div className="engrave" aria-hidden="true">
										{Array.from({ length: 18 }, (_, k) => (
											<i
												key={k}
												style={{
													transform: `
															rotate(${k * 7}deg)
															translateX(${k * 2}px)
														`,
												}}
											/>
										))}
									</div>

									{/* Pillar icon */}

									<Icon size={34} />

									{/* Pillar number */}

									<small>PILLAR {String(i + 1).padStart(2, "0")}</small>

									{/* Title */}

									<h3>{title}</h3>

									{/* Description */}

									<p>{body}</p>

									{/* Service navigation */}

									<ArrowUpRight className="corner" />
								</Link>
							);
						})}
					</div>
				</div>
			</PageContainer>
		</section>
	);
}
