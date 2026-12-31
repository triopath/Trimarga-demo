"use client";

import { useEffect, useRef } from "react";

const particles = [
	[8, 12, 5],
	[24, 8, 3],
	[48, 16, 5],
	[72, 9, 4],
	[91, 19, 6],
	[14, 38, 3],
	[65, 38, 4],
	[95, 48, 5],
	[8, 70, 5],
	[32, 82, 3],
	[58, 74, 5],
	[84, 86, 4],
	[96, 68, 3],
	[45, 94, 5],
];

export default function HeroAtmosphere({
	logo = "/image/trimarga-symbol.webp",
	size = 75,
	duration = 24000,
}) {
	const rootRef = useRef(null);
	const logoRef = useRef(null);
	const trackRef = useRef(null);
	const glowRef = useRef(null);

	useEffect(() => {
		const root = rootRef.current;
		const logoElement = logoRef.current;
		const track = trackRef.current;
		const glow = glowRef.current;

		if (!root || !logoElement || !track || !glow) return;

		const parent = root.parentElement;

		const motion = window.matchMedia("(prefers-reduced-motion: reduce)");

		const animations = [];

		let visible = true;
		let frame = 0;

		let x = 50;
		let y = 50;

		/* =====================================
       CONTINUOUS 3D LOGO ROTATION
    ===================================== */

		const rotation = logoElement.animate(
			[
				{
					transform:
						"perspective(700px) rotateX(18deg) rotateY(0deg) rotateZ(-12deg)",
				},
				{
					transform:
						"perspective(700px) rotateX(-20deg) rotateY(180deg) rotateZ(12deg)",
				},
				{
					transform:
						"perspective(700px) rotateX(18deg) rotateY(360deg) rotateZ(-12deg)",
				},
			],
			{
				duration: 10000,
				iterations: Infinity,
				easing: "linear",
			},
		);

		animations.push(rotation);

		/* =====================================
       INFINITE BACKGROUND MOVEMENT
    ===================================== */

		let travel;

		function createTravel() {
			const width = root.clientWidth;
			const height = root.clientHeight;

			const previousTime = travel?.currentTime || 0;

			travel?.cancel();

			travel = track.animate(
				[
					{
						transform: `translate3d(-${size + 20}px, ${
							height * 0.12
						}px, 0) scale(.8)`,
						opacity: 0,
						offset: 0,
					},
					{
						transform: `translate3d(${width * 0.12}px, ${
							height * 0.05
						}px, 0) scale(.95)`,
						opacity: 0.1,
						offset: 0.2,
					},
					{
						transform: `translate3d(${width * 0.45}px, ${
							height * 0.25
						}px, 0) scale(1.1)`,
						opacity: 0.055,
						offset: 0.45,
					},
					{
						transform: `translate3d(${width * 0.75}px, ${
							height * 0.08
						}px, 0) scale(1)`,
						opacity: 0.13,
						offset: 0.75,
					},
					{
						transform: `translate3d(${width + 20}px, ${
							height * 0.3
						}px, 0) scale(.8)`,
						opacity: 0,
						offset: 1,
					},
				],
				{
					duration,
					iterations: Infinity,
					easing: "linear",
				},
			);

			travel.currentTime = previousTime;

			sync();
		}

		/* =====================================
       FLOATING PARTICLES
    ===================================== */

		root.querySelectorAll("[data-particle]").forEach((particle, index) => {
			const animation = particle.animate(
				[
					{
						transform: "translate3d(0,0,0) scale(.8)",
						opacity: 0.22,
					},
					{
						transform: `translate3d(${
							index % 2 === 0 ? 12 : -12
						}px,-24px,0) scale(1.15)`,
						opacity: 0.65,
					},
					{
						transform: "translate3d(0,0,0) scale(.8)",
						opacity: 0.22,
					},
				],
				{
					duration: 4200 + index * 310,
					delay: -(index * 470),
					iterations: Infinity,
					easing: "ease-in-out",
				},
			);

			animations.push(animation);
		});

		/* =====================================
       INTERACTIVE CURSOR LIGHT
    ===================================== */

		function renderGlow() {
			frame = 0;

			glow.style.left = `${x}%`;
			glow.style.top = `${y}%`;
		}

		function move(event) {
			if (event.pointerType !== "mouse" || motion.matches) {
				return;
			}

			const rect = parent.getBoundingClientRect();

			x = ((event.clientX - rect.left) / rect.width) * 100;

			y = ((event.clientY - rect.top) / rect.height) * 100;

			if (!frame) {
				frame = requestAnimationFrame(renderGlow);
			}
		}

		function reset() {
			x = 65;
			y = 35;

			if (!frame) {
				frame = requestAnimationFrame(renderGlow);
			}
		}

		/* =====================================
       PERFORMANCE MANAGEMENT
    ===================================== */

		function sync() {
			const paused = !visible || document.hidden || motion.matches;

			animations.forEach((animation) => {
				if (paused) {
					animation.pause();
				} else {
					animation.play();
				}
			});

			if (paused) {
				travel?.pause();
			} else {
				travel?.play();
			}

			track.style.visibility = motion.matches ? "hidden" : "visible";
		}

		const observer = new IntersectionObserver(([entry]) => {
			visible = entry.isIntersecting;
			sync();
		});

		const resizeObserver = new ResizeObserver(createTravel);

		observer.observe(root);
		resizeObserver.observe(root);

		parent.addEventListener("pointermove", move);
		parent.addEventListener("pointerleave", reset);

		document.addEventListener("visibilitychange", sync);

		motion.addEventListener("change", sync);

		createTravel();

		return () => {
			observer.disconnect();
			resizeObserver.disconnect();

			animations.forEach((animation) => animation.cancel());

			travel?.cancel();

			cancelAnimationFrame(frame);

			parent.removeEventListener("pointermove", move);
			parent.removeEventListener("pointerleave", reset);

			document.removeEventListener("visibilitychange", sync);

			motion.removeEventListener("change", sync);
		};
	}, [duration, size]);

	return (
		<div
			ref={rootRef}
			aria-hidden="true"
			className="
        pointer-events-none
        absolute -inset-x-[4%] -inset-y-6
        -z-10
        overflow-hidden
        select-none
      "
		>
			{/* Interactive ambient glow */}

			<div
				ref={glowRef}
				className="
          absolute left-[65%] top-[35%]
          h-[340px] w-[340px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[radial-gradient(circle,#ffc92820,transparent_70%)]
          transition-[left,top]
          duration-700
          ease-out
          motion-reduce:transition-none
        "
			/>

			{/* Subtle technical dot pattern */}

			<div
				className="
          absolute inset-0
          opacity-30
          [background-image:radial-gradient(#c6ad70_0.7px,transparent_0.7px)]
          [background-size:22px_22px]
          [mask-image:radial-gradient(ellipse_at_75%_45%,black,transparent_72%)]
        "
			/>

			{/* Revolving brand symbol */}

			<div
				ref={trackRef}
				className="absolute left-0 top-0 opacity-0"
				style={{
					width: size,
					height: size,
				}}
			>
				<div
					ref={logoRef}
					className="
            relative h-full w-full
            [transform-style:preserve-3d]
          "
				>
					<img
						src={logo}
						alt=""
						draggable={false}
						width={size}
						height={size}
						className="h-full w-full object-contain"
						style={{
							filter: logo.includes("trimarga-symbol")
								? "url(#tmAlpha)"
								: undefined,
						}}
					/>
				</div>
			</div>

			{/* Floating golden particles */}

			{particles.map(([left, top, diameter], index) => (
				<span
					key={index}
					data-particle
					className="
            absolute
            rounded-full
            bg-[#FBAF01]
            opacity-20
            shadow-[0_0_10px_#FBAF0145]
          "
					style={{
						left: `${left}%`,
						top: `${top}%`,
						width: diameter,
						height: diameter,
					}}
				/>
			))}
		</div>
	);
}
