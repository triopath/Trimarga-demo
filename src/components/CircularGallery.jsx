"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import Controls from "./GalleryControls";

export default function CircularGallery({ projects, types }) {
	const list = projects.filter((p) => p.cover);

	const count = list.length;

	const [turn, setTurn] = useState(0);
	const [drag, setDrag] = useState(null);

	const start = useRef(null);
	const moved = useRef(false);
	const badge = useRef(null);

	if (!count) return null;

	const active = ((turn % count) + count) % count;

	const p = list[active];

	const url = p.link?.trim();

	const angle = 40;

	/* =========================================
     HIDE CUSTOM CURSOR
  ========================================= */

	function hideCursor() {
		if (badge.current) {
			badge.current.style.opacity = "0";
		}
	}

	/* =========================================
     ROTATE GALLERY
  ========================================= */

	function step(direction) {
		hideCursor();

		setTurn((previous) => previous + direction);
	}

	/* =========================================
     START DRAGGING
  ========================================= */

	function handlePointerDown(e) {
		if (!e.isPrimary || e.button !== 0) return;

		hideCursor();

		moved.current = false;

		start.current = {
			id: e.pointerId,
			x: e.clientX,
			y: e.clientY,
			width: Math.min(e.currentTarget.clientWidth / 2, 460),
		};

		const target = e.target.closest(".frame3d") || e.currentTarget;

		target.setPointerCapture(e.pointerId);
	}

	/* =========================================
     CURSOR FOLLOW + GALLERY DRAGGING
  ========================================= */

	function handlePointerMove(e) {
		const initial = start.current;

		if (initial) {
			if (e.pointerId !== initial.id) return;

			const dx = e.clientX - initial.x;

			const dy = e.clientY - initial.y;

			if (Math.hypot(dx, dy) > 8) {
				moved.current = true;
			}

			if (moved.current && count > 1) {
				setDrag(Math.max(-1, Math.min(1, dx / initial.width)));
			}

			return;
		}

		/* Custom cursor for desktop */

		if (e.pointerType !== "mouse" || !e.target.closest("a[href]")) {
			hideCursor();
			return;
		}

		const cursor = badge.current;

		if (!cursor) return;

		const rect = cursor.parentElement.getBoundingClientRect();

		const x = e.clientX - rect.left - 36;

		const y = e.clientY - rect.top - 36;

		cursor.style.transform = `translate3d(${x}px, ${y}px, 0)`;

		cursor.style.opacity = "1";
	}

	/* =========================================
     END DRAG OR SWIPE
  ========================================= */

	function handlePointerEnd(e) {
		const initial = start.current;

		if (!initial || initial.id !== e.pointerId) {
			return;
		}

		const dx = e.clientX - initial.x;

		const dy = e.clientY - initial.y;

		start.current = null;

		setDrag(null);

		if (Math.hypot(dx, dy) > 8) {
			moved.current = true;
		}

		if (
			e.type === "pointerup" &&
			count > 1 &&
			Math.abs(dx) > Math.max(24, Math.abs(dy))
		) {
			step(-Math.sign(dx));
		}
	}

	return (
		<div
			className="carousel"
			role="region"
			aria-label="Selected projects"
			onKeyDown={(e) => {
				if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
					e.preventDefault();

					step(e.key === "ArrowRight" ? 1 : -1);
				}
			}}
		>
			{/* =====================================
          CIRCULAR 3D PROJECT GALLERY
      ===================================== */}

			<div className="relative">
				<div
					className="wheel [touch-action:pan-y_pinch-zoom]"
					tabIndex={0}
					aria-label="Drag or use arrow keys to rotate projects"
					onPointerDown={handlePointerDown}
					onPointerMove={handlePointerMove}
					onPointerUp={handlePointerEnd}
					onPointerCancel={handlePointerEnd}
					onLostPointerCapture={handlePointerEnd}
					onPointerLeave={hideCursor}
					onDragStart={(e) => e.preventDefault()}
					onClickCapture={(e) => {
						if (moved.current && e.detail > 0) {
							e.preventDefault();
						}
					}}
				>
					{list.map((item, i) => {
						let distance = (i - active + count) % count;

						if (distance > count / 2) {
							distance -= count;
						}

						const hidden = Math.abs(distance) > 2;

						const href = item.link?.trim();

						const Card = href ? "a" : "div";

						return (
							<Card
								key={item.slug}
								{...(href
									? {
											href,
											target: "_blank",
											rel: "noopener noreferrer",
											"aria-label": `Open ${item.title} website in a new tab`,
										}
									: {})}
								draggable={false}
								tabIndex={href && distance === 0 ? 0 : -1}
								aria-hidden={hidden}
								className={`
                  frame3d
                  group
                  relative

                  ${href ? "[@media(hover:hover)]:cursor-none" : "cursor-grab"}

                  focus-visible:outline
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#FBAF01]
                `}
								style={{
									"--angle": (distance + (drag ?? 0)) * angle + "deg",

									opacity: hidden ? 0 : 1,

									pointerEvents: hidden ? "none" : "auto",

									transition: drag !== null || hidden ? "none" : undefined,
								}}
							>
								{/* Project Preview */}

								<img
									src={"/work-assets/" + item.cover}
									alt={item.title}
									draggable={false}
									loading="lazy"
									className="
                    pointer-events-none
                    h-full w-full
                    object-cover

                    transition-[filter,transform]
                    duration-[600ms]
                    ease-[cubic-bezier(0.22,1,0.36,1)]

                    [@media(hover:hover)]:group-hover:brightness-[0.82]
                    [@media(hover:hover)]:group-hover:scale-[1.025]

                    motion-reduce:transition-none
                  "
								/>

								{/* Mobile External Link Indicator */}

								{href && (
									<span
										aria-hidden="true"
										className="
                      pointer-events-none
                      absolute bottom-3 right-3

                      hidden
                      h-9 w-9
                      place-items-center

                      rounded-full
                      border border-solid border-white/20

                      bg-black/75
                      text-white

                      shadow-lg
                      backdrop-blur-md

                      [@media(hover:none)]:grid
                    "
									>
										<ArrowUpRight size={17} />
									</span>
								)}
							</Card>
						);
					})}
				</div>

				{/* =====================================
            CUSTOM OPEN CURSOR
        ===================================== */}

				<span
					ref={badge}
					aria-hidden="true"
					className="
            pointer-events-none
            absolute left-0 top-0
            z-10

            grid
            h-[72px] w-[72px]
            place-items-center

            rounded-full
            bg-[#FBAF01]

            text-[12px]
            font-extrabold
            tracking-[0.14em]
            text-black

            opacity-0

            shadow-[0_8px_30px_rgba(0,0,0,0.18)]

            will-change-transform

            transition-opacity
            duration-200
            ease-out

            motion-reduce:transition-none

            [@media(hover:none)]:hidden
          "
				>
					OPEN
				</span>
			</div>

			{/* =====================================
          PROJECT DETAILS
      ===================================== */}

			<div
				className="
          mx-auto
          w-full
          max-w-[var(--w)]
        "
			>
				<div
					className="
            flex
            items-center
            justify-between
            gap-4
          "
				>
					{/* Project Information */}

					<div className="min-w-0" aria-live="polite" aria-atomic="true">
						{/* Project Counter & Industry */}

						<div
							className="
                mb-2
                flex flex-wrap
                items-center
                gap-x-2.5 gap-y-1

                text-[11px]
                font-bold
                uppercase
                tracking-[0.13em]

                text-[#77736D]

                max-[501px]:text-[10px]
              "
						>
							<span>
								{String(active + 1).padStart(2, "0")}

								<span className="mx-1 text-black/30">/</span>

								{String(count).padStart(2, "0")}
							</span>

							<span
								aria-hidden="true"
								className="
                  h-1 w-1
                  rounded-full
                  bg-[#FBAF01]
                "
							/>

							<span>{p.industry || types[p.type]}</span>
						</div>

						{/* Project Title */}

						{url ? (
							<a
								href={url}
								target="_blank"
								rel="noopener noreferrer"
								className="
                  group/title
                  inline-flex
                  items-center
                  gap-2

                  text-[clamp(20px,2vw,30px)]
                  font-extrabold
                  leading-tight
                  tracking-[-0.045em]

                  text-[#101010]

                  transition-colors
                  duration-300

                  hover:text-[#B77900]
                "
							>
								{p.title}

								<ArrowUpRight
									size={21}
									strokeWidth={2}
									className="
                    shrink-0

                    transition-transform
                    duration-300

                    group-hover/title:-translate-y-1
                    group-hover/title:translate-x-1

                    motion-reduce:transform-none
                  "
								/>
							</a>
						) : (
							<h3
								className="
                  text-[clamp(20px,2vw,30px)]
                  font-extrabold
                  tracking-[-0.045em]
                "
							>
								{p.title}
							</h3>
						)}
					</div>

					{/* Gallery Navigation */}

					{count > 1 && (
						<div className="shrink-0 max-[801px]:hidden">
							<Controls label="project" step={step} />
						</div>
					)}
				</div>

				{/* =====================================
            PROJECT DESCRIPTION
        ===================================== */}

				{p.description && (
					<p
						key={p.slug}
						className="
              mt-3

              max-w-[65ch]

              !text-[15px]
              !font-normal
              !leading-[1.8]
              !tracking-[-0.015em]

              !text-[#626262]

              max-[801px]:mt-2.5
              max-[801px]:!text-[14px]
              max-[801px]:!leading-[1.7]
            "
					>
						{p.description}
					</p>
				)}

				{/* =====================================
            GALLERY PROGRESS INDICATOR
        ===================================== */}

				{count > 1 && (
					<div
						aria-hidden="true"
						className="
              relative
              mt-6
              h-[3px]
              w-full

              overflow-hidden
              rounded-full
              bg-black/[0.07]
            "
					>
						<div
							className="
                absolute left-0 top-0

                h-full
                rounded-full

                bg-[#FBAF01]

                transition-transform
                duration-[700ms]
                ease-[cubic-bezier(0.22,1,0.36,1)]

                motion-reduce:transition-none
              "
							style={{
								width: `${100 / count}%`,
								transform: `translateX(${active * 100}%)`,
							}}
						/>
					</div>
				)}
			</div>
		</div>
	);
}
