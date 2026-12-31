"use client";

import { useEffect, useRef } from "react";

export default function CursorFollow({
	children,
	text = "OPEN",
	disabled = false,
}) {
	const containerRef = useRef(null);
	const cursorRef = useRef(null);

	useEffect(() => {
		const container = containerRef.current;
		const cursor = cursorRef.current;

		if (!container || !cursor || disabled) return;

		const media = window.matchMedia(
			"(any-hover: hover) and (any-pointer: fine)",
		);

		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

		let frame = null;
		let active = false;

		const current = { x: 0, y: 0 };
		const target = { x: 0, y: 0 };

		/* =========================================
		   CURSOR POSITION
		========================================= */

		function getPosition(e) {
			const rect = container.getBoundingClientRect();

			target.x = e.clientX - rect.left;
			target.y = e.clientY - rect.top;
		}

		/* =========================================
		   SMOOTH CURSOR MOVEMENT
		========================================= */

		function animate() {
			frame = null;

			if (!active) return;

			const ease = reducedMotion.matches ? 1 : 0.18;

			current.x += (target.x - current.x) * ease;
			current.y += (target.y - current.y) * ease;

			cursor.style.transform = `
				translate3d(${current.x}px, ${current.y}px, 0)
				translate(-50%, -50%)
			`;

			const distanceX = Math.abs(target.x - current.x);
			const distanceY = Math.abs(target.y - current.y);

			if (distanceX > 0.1 || distanceY > 0.1) {
				frame = requestAnimationFrame(animate);
			}
		}

		/* =========================================
		   CURSOR ENTER
		========================================= */

		function handleEnter(e) {
			if (!media.matches || e.pointerType !== "mouse") return;

			active = true;

			getPosition(e);

			current.x = target.x;
			current.y = target.y;

			cursor.style.transform = `
				translate3d(${current.x}px, ${current.y}px, 0)
				translate(-50%, -50%)
			`;

			container.dataset.cursor = "true";
		}

		/* =========================================
		   CURSOR MOVE
		========================================= */

		function handleMove(e) {
			if (!active) return;

			getPosition(e);

			if (frame === null) {
				frame = requestAnimationFrame(animate);
			}
		}

		/* =========================================
		   CURSOR LEAVE
		========================================= */

		function handleLeave() {
			active = false;

			container.dataset.cursor = "false";

			if (frame !== null) {
				cancelAnimationFrame(frame);
				frame = null;
			}
		}

		container.addEventListener("pointerenter", handleEnter);

		container.addEventListener("pointermove", handleMove);

		container.addEventListener("pointerleave", handleLeave);

		container.addEventListener("pointercancel", handleLeave);

		window.addEventListener("blur", handleLeave);

		return () => {
			container.removeEventListener("pointerenter", handleEnter);

			container.removeEventListener("pointermove", handleMove);

			container.removeEventListener("pointerleave", handleLeave);

			container.removeEventListener("pointercancel", handleLeave);

			window.removeEventListener("blur", handleLeave);

			if (frame !== null) {
				cancelAnimationFrame(frame);
			}
		};
	}, [disabled]);

	return (
		<div
			ref={containerRef}
			className="
				group/cursor relative isolate
				overflow-hidden rounded-[14px]

				data-[cursor=true]:cursor-none
				data-[cursor=true]:[&_*]:cursor-none
			"
		>
			{/* Original content */}

			{children}

			{/* Subtle image overlay */}

			<div
				aria-hidden="true"
				className="
					pointer-events-none
					absolute inset-0 z-10

					bg-black/10
					opacity-0

					transition-opacity duration-500

					group-data-[cursor=true]/cursor:opacity-100
				"
			/>

			{/* Floating cursor */}

			{!disabled && (
				<div
					ref={cursorRef}
					aria-hidden="true"
					className="
						pointer-events-none
						absolute left-0 top-0 z-20

						will-change-transform
					"
				>
					<div
						className="
							flex h-[76px] w-[76px]
							items-center justify-center

							scale-50 rounded-full

							bg-[#FBAF01]
							text-[#101010]

							text-[12px]
							font-extrabold
							uppercase
							tracking-[0.14em]

							opacity-0

							shadow-[0_8px_28px_rgba(0,0,0,0.16)]

							transition-[opacity,transform]
							duration-300
							ease-[cubic-bezier(0.22,1,0.36,1)]

							group-data-[cursor=true]/cursor:scale-100
							group-data-[cursor=true]/cursor:opacity-100

							motion-reduce:transition-none
						"
					>
						{text}
					</div>
				</div>
			)}
		</div>
	);
}
