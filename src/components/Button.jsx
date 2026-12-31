// "use client";

// import { useRef } from "react";

// import { ArrowRight, ArrowUpRight, ChevronsRight } from "lucide-react";

// import Link from "next/link";

// export default function Button({
// 	to = "/contact",

// 	children = "Start a Project",

// 	quiet = false,
// }) {
// 	if (to === "/contact" && children === "Start a Project" && !quiet) {
// 		return <SwipeToStart />;
// 	}

// 	return (
// 		<Link
// 			className={"button " + (quiet ? "quiet" : "")}
// 			href={to}
// 			onClick={(e) => {
// 				if (
// 					to === "/contact" &&
// 					location.pathname !== "/contact" &&
// 					!e.metaKey &&
// 					!e.ctrlKey &&
// 					!e.shiftKey &&
// 					!e.altKey
// 				) {
// 					e.preventDefault();

// 					window.dispatchEvent(new Event("openContactForm"));
// 				}
// 			}}
// 		>
// 			{children}

// 			<ArrowUpRight size={18} />
// 		</Link>
// 	);
// }

// export function SwipeToStart() {
// 	const drag = useRef(null);

// 	const thumb = useRef(null);

// 	const label = useRef(null);

// 	function openForm() {
// 		window.dispatchEvent(new Event("openContactForm"));
// 	}

// 	function start(e) {
// 		if (!e.isPrimary || e.button !== 0 || drag.current) return;

// 		const track = e.currentTarget;

// 		const travel = track.clientWidth - thumb.current.offsetWidth - 8;

// 		if (travel <= 0) return;

// 		track.setPointerCapture(e.pointerId);

// 		drag.current = { id: e.pointerId, x: e.clientX, travel };

// 		track.dataset.dragging = "true";
// 	}

// 	function progress(e) {
// 		const { x, travel } = drag.current;

// 		return Math.max(0, Math.min(1, (e.clientX - x) / travel));
// 	}

// 	function move(e) {
// 		if (drag.current?.id !== e.pointerId) return;

// 		const amount = progress(e);

// 		thumb.current.style.transform = `translate3d(${amount * drag.current.travel}px,0,0)`;

// 		label.current.style.opacity = String(Math.max(0, 1 - amount * 2.5));
// 	}

// 	function finish(e) {
// 		if (drag.current?.id !== e.pointerId) return;

// 		const complete = e.type === "pointerup" && progress(e) >= 0.85;

// 		drag.current = null;

// 		delete e.currentTarget.dataset.dragging;

// 		thumb.current.style.transform = "";

// 		label.current.style.opacity = "";

// 		if (complete) openForm();
// 	}

// 	return (
// 		<button
// 			type="button"
// 			aria-label="Swipe to start a project. Keyboard users, press Enter or Space."
// 			aria-haspopup="dialog"
// 			onPointerDown={start}
// 			onPointerMove={move}
// 			onPointerUp={finish}
// 			onPointerCancel={finish}
// 			onLostPointerCapture={finish}
// 			onClick={(e) => {
// 				// Keyboard and assistive technology generate zero-detail clicks.

// 				if (e.detail === 0 && !drag.current) openForm();
// 			}}
// 			className="group relative flex h-14 w-[272px] max-w-full cursor-grab

//         touch-pan-y select-none items-center overflow-hidden rounded-full

//         border-0 bg-[#FBAF01] p-1 text-[#101010] shadow-sm active:cursor-grabbing

//         focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4

//         focus-visible:outline-black"
// 		>
// 			<span
// 				ref={label}
// 				aria-hidden="true"
// 				className="pointer-events-none flex w-full items-center justify-between

//           gap-1 pl-[56px] pr-2 text-[13px] font-bold tracking-tight

//           transition-opacity duration-200 group-data-[dragging=true]:transition-none

//           motion-reduce:transition-none"
// 			>
// 				Swipe to start a project
// 				<ChevronsRight size={19} className="shrink-0 opacity-60" />
// 			</span>

// 			<span
// 				ref={thumb}
// 				aria-hidden="true"
// 				className="pointer-events-none absolute left-1 grid h-12 w-12 place-items-center

//           rounded-full bg-[#101010] text-white shadow-md transition-transform

//           duration-300 ease-out group-data-[dragging=true]:transition-none

//           motion-reduce:transition-none"
// 			>
// 				<ArrowRight size={22} />
// 			</span>
// 		</button>
// 	);
// }

"use client";

import { useRef } from "react";
import { ArrowRight, ArrowUpRight, ChevronsRight } from "lucide-react";
import Link from "next/link";

export default function Button({
	to = "/contact",
	children = "Start a Project",
	quiet = false,
}) {
	if (to === "/contact" && children === "Start a Project" && !quiet) {
		return <SwipeToStart />;
	}

	return (
		<Link
			className={"button " + (quiet ? "quiet" : "")}
			href={to}
			onClick={(e) => {
				if (
					to === "/contact" &&
					location.pathname !== "/contact" &&
					!e.metaKey &&
					!e.ctrlKey &&
					!e.shiftKey &&
					!e.altKey
				) {
					e.preventDefault();
					window.dispatchEvent(new Event("openContactForm"));
				}
			}}
		>
			{children}
			<ArrowUpRight size={18} />
		</Link>
	);
}

export function SwipeToStart() {
	const drag = useRef(null);
	const thumb = useRef(null);
	const label = useRef(null);

	function openForm() {
		window.dispatchEvent(new Event("openContactForm"));
	}

	function start(e) {
		if (!e.isPrimary || e.button !== 0 || drag.current) return;

		const track = e.currentTarget;
		const travel = track.clientWidth - thumb.current.offsetWidth - 8;

		if (travel <= 0) return;

		track.setPointerCapture(e.pointerId);

		drag.current = {
			id: e.pointerId,
			x: e.clientX,
			travel,
		};

		track.dataset.dragging = "true";
	}

	function progress(e) {
		const { x, travel } = drag.current;
		return Math.max(0, Math.min(1, (e.clientX - x) / travel));
	}

	function move(e) {
		if (drag.current?.id !== e.pointerId) return;

		const amount = progress(e);

		thumb.current.style.transform = `translate3d(${amount * drag.current.travel}px,0,0)`;

		label.current.style.opacity = String(Math.max(0, 1 - amount * 2.5));
	}

	function finish(e) {
		if (drag.current?.id !== e.pointerId) return;

		const complete = e.type === "pointerup" && progress(e) >= 0.85;

		drag.current = null;

		delete e.currentTarget.dataset.dragging;

		thumb.current.style.transform = "";
		label.current.style.opacity = "";

		if (complete) openForm();
	}

	return (
		<button
			type="button"
			aria-label="Swipe to start a project. Keyboard users, press Enter or Space."
			aria-haspopup="dialog"
			onPointerDown={start}
			onPointerMove={move}
			onPointerUp={finish}
			onPointerCancel={finish}
			onLostPointerCapture={finish}
			onClick={(e) => {
				if (e.detail === 0 && !drag.current) openForm();
			}}
			className="
				group relative flex
				h-14 w-[272px] max-w-full min-w-0
				cursor-grab touch-pan-y select-none
				items-center overflow-hidden rounded-full
				border-0 bg-[#FBAF01] p-1
				text-[#101010] shadow-sm
				active:cursor-grabbing

				focus-visible:outline
				focus-visible:outline-2
				focus-visible:outline-offset-4
				focus-visible:outline-black

				max-[501px]:h-12
				max-[501px]:w-[130px]
				max-[501px]:flex-1
				max-[501px]:shrink
			"
		>
			<span
				ref={label}
				aria-hidden="true"
				className="
					pointer-events-none flex w-full min-w-0
					items-center justify-between gap-1
					whitespace-nowrap pl-[56px] pr-2
					text-[13px] font-bold tracking-tight

					transition-opacity duration-200
					group-data-[dragging=true]:transition-none
					motion-reduce:transition-none

					max-[501px]:pl-[44px]
					max-[501px]:pr-1
					max-[501px]:text-[11px]
					max-[360px]:text-[10px]
				"
			>
				<span className="truncate max-[501px]:hidden">
					Swipe to start a project
				</span>

				<span className="hidden truncate max-[501px]:inline">
					Swipe to start
				</span>

				<ChevronsRight
					size={19}
					className="
						shrink-0 opacity-60
						max-[501px]:size-[14px]
						max-[360px]:hidden
					"
				/>
			</span>

			<span
				ref={thumb}
				aria-hidden="true"
				className="
					pointer-events-none absolute left-1
					grid h-12 w-12 place-items-center
					rounded-full bg-[#101010]
					text-white shadow-md

					transition-transform duration-300 ease-out
					group-data-[dragging=true]:transition-none
					motion-reduce:transition-none

					max-[501px]:h-10
					max-[501px]:w-10
				"
			>
				<ArrowRight size={22} className="max-[501px]:size-[18px]" />
			</span>
		</button>
	);
}
