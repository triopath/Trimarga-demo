"use client";

import { useEffect, useRef, useId } from "react";

export default function FlowingLines({
	duration = 18000,
	count = 14,
	opacity = 0.22,
	color = "#D49A16",
}) {
	const rootRef = useRef(null);

	const id = useId().replace(/:/g, "");

	const seconds = `${duration / 1000}s`;

	/* =========================================
     PERFORMANCE MANAGEMENT
  ========================================= */

	useEffect(() => {
		const root = rootRef.current;

		if (!root) return;

		const svgs = root.querySelectorAll("svg");

		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

		const mobile = window.matchMedia("(max-width: 800px)");

		let visible = true;

		function sync() {
			svgs.forEach((svg) => {
				const isMobile = svg.dataset.device === "mobile";

				const inactive = isMobile !== mobile.matches;

				if (motion.matches || document.hidden || !visible || inactive) {
					svg.pauseAnimations?.();
				} else {
					svg.unpauseAnimations?.();
				}
			});
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				visible = entry.isIntersecting;
				sync();
			},
			{
				threshold: 0,
			},
		);

		observer.observe(root);

		motion.addEventListener("change", sync);

		mobile.addEventListener("change", sync);

		document.addEventListener("visibilitychange", sync);

		sync();

		return () => {
			observer.disconnect();

			motion.removeEventListener("change", sync);

			mobile.removeEventListener("change", sync);

			document.removeEventListener("visibilitychange", sync);
		};
	}, []);

	/* =========================================
     DESKTOP FLOWING THREAD
  ========================================= */

	function desktopPath(index, phase) {
		const offset = (index - (count - 1) / 2) * 3.4;

		const waveA = Math.sin(phase) * 18;

		const waveB = Math.cos(phase) * 22;

		const waveC = Math.sin(phase + 1.5) * 15;

		const waveD = Math.cos(phase + 1.5) * 18;

		return `
      M 1900 ${55 + offset + waveA}

      C 1630 ${-20 + offset + waveA}
        1370 ${12 + offset + waveB}
        1160 ${45 + offset + waveB}

      C 940 ${78 + offset + waveB}
        820 ${52 + offset + waveC}
        665 ${158 + offset + waveC}

      C 565 ${225 + offset + waveC}
        515 ${345 + offset + waveD}
        425 ${396 + offset + waveD}

      C 330 ${430 + offset + waveD}
        190 ${370 + offset + waveA}
        105 ${394 + offset + waveA}

      C ${30 - offset + waveB * 0.4} 410
        ${-12 - offset + waveB * 0.4} 465
        ${24 - offset + waveB * 0.4} 520

      C ${65 - offset + waveC * 0.4} 585
        ${48 - offset + waveC * 0.4} 650
        ${125 - offset + waveC * 0.4} 716

      C 235 ${815 + offset + waveD}
        305 ${836 + offset + waveD}
        475 ${820 + offset + waveD}

      C 675 ${802 + offset + waveD}
        775 ${757 + offset + waveA}
        945 ${748 + offset + waveA}

      C 1140 ${738 + offset + waveA}
        1330 ${780 + offset + waveB}
        1510 ${790 + offset + waveB}

      C 1680 ${800 + offset + waveB}
        1780 ${760 + offset + waveC}
        1900 ${710 + offset + waveC}
    `;
	}

	/* =========================================
     MOBILE FLOWING THREAD
  ========================================= */

	function mobilePath(index, phase) {
		const offset = (index - (count - 1) / 2) * 2.2;

		const waveA = Math.sin(phase) * 9;

		const waveB = Math.cos(phase) * 11;

		const waveC = Math.sin(phase + 1.5) * 8;

		const waveD = Math.cos(phase + 1.5) * 10;

		return `
      M 460 ${12 + offset + waveA}

      C 355 ${5 + offset + waveA}
        290 ${15 + offset + waveB}
        255 ${57 + offset + waveB}

      C 220 ${98 + offset + waveB}
        210 ${155 + offset + waveC}
        160 ${183 + offset + waveC}

      C 120 ${205 + offset + waveC}
        50 ${173 + offset + waveD}
        18 ${210 + offset + waveD}

      C ${-8 - offset + waveA * 0.3} 245
        ${8 - offset + waveA * 0.3} 290
        ${12 - offset + waveA * 0.3} 340

      C ${18 - offset + waveB * 0.3} 400
        ${5 - offset + waveB * 0.3} 448
        ${50 - offset + waveB * 0.3} 485

      C 115 ${535 + offset + waveC}
        205 ${495 + offset + waveC}
        280 ${525 + offset + waveC}

      C 365 ${555 + offset + waveD}
        395 ${620 + offset + waveD}
        415 ${690 + offset + waveD}

      C 440 ${770 + offset + waveA}
        350 ${850 + offset + waveA}
        260 ${900 + offset + waveA}
    `;
	}

	/* =========================================
     SYNCHRONIZED WAVE GENERATOR
  ========================================= */

	function getWaveValues(generator, index) {
		const frames = 24;

		return Array.from({ length: frames + 1 }, (_, frame) => {
			const phase = frame === frames ? 0 : (frame / frames) * Math.PI * 2;

			return generator(index, phase)
				.trim()
				.replace(/\s+/g, " ")
				.replace(/-?\d+(?:\.\d+)?(?:e[+-]?\d+)?/gi, (value) =>
					String(Number(Number(value).toFixed(2))),
				);
		}).join(";");
	}

	/* =========================================
     GOLDEN THREAD RENDERER
  ========================================= */

	function renderThreads(generator, name) {
		return (
			<>
				<defs>
					<linearGradient
						id={`${id}-${name}`}
						x1="0%"
						y1="0%"
						x2="100%"
						y2="0%"
					>
						<stop offset="0%" stopColor="#C78C10" stopOpacity="0.65" />

						<stop offset="20%" stopColor="#E3AD32" stopOpacity="0.8" />

						<stop offset="45%" stopColor={color} stopOpacity="1" />

						<stop offset="70%" stopColor="#E5AC28" stopOpacity="0.85" />

						<stop offset="100%" stopColor="#D49A16" stopOpacity="0.55" />
					</linearGradient>
				</defs>

				{Array.from({ length: count }, (_, index) => (
					<path
						key={index}
						d={generator(index, 0)}
						fill="none"
						stroke={`url(#${id}-${name})`}
						strokeWidth="1"
						strokeOpacity={opacity}
						strokeLinecap="round"
						strokeLinejoin="round"
						vectorEffect="non-scaling-stroke"
					>
						<animate
							attributeName="d"
							values={getWaveValues(generator, index)}
							dur={seconds}
							repeatCount="indefinite"
							calcMode="linear"
						/>
					</path>
				))}
			</>
		);
	}

	/* =========================================
     RESPONSIVE BACKGROUND
  ========================================= */

	return (
		<div
			ref={rootRef}
			aria-hidden="true"
			className="
        pointer-events-none
        absolute inset-0
        -z-10
        overflow-hidden
        select-none
      "
		>
			{/* Desktop & Laptop */}

			<svg
				data-device="desktop"
				viewBox="0 0 1800 840"
				preserveAspectRatio="none"
				fill="none"
				shapeRendering="geometricPrecision"
				className="
          absolute inset-0
          h-full w-full
          max-[801px]:hidden
        "
			>
				{renderThreads(desktopPath, "desktop")}
			</svg>

			{/* Mobile & Tablet */}

			<svg
				data-device="mobile"
				viewBox="0 0 410 920"
				preserveAspectRatio="none"
				fill="none"
				shapeRendering="geometricPrecision"
				className="
          absolute inset-0
          hidden h-full w-full
          opacity-75
          max-[801px]:block
        "
			>
				{renderThreads(mobilePath, "mobile")}
			</svg>
		</div>
	);
}
