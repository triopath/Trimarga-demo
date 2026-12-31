"use client";

import { useState, useRef, useEffect } from "react";
import { FaWhatsapp, FaEnvelope, FaPhone } from "react-icons/fa6";
import { ArrowUpRight } from "lucide-react";
import { SITE_CONFIG as c } from "../siteConfig";
import LiquidButton from "@/components/LiquidButton";

export default function StartProject({ reset, compact = false }) {
	const [on, set] = useState(false);

	const ref = useRef(null);
	const trigger = useRef(null);

	useEffect(() => {
		function away(e) {
			if (ref.current && !ref.current.contains(e.target)) {
				set(false);
			}
		}

		document.addEventListener("pointerdown", away);
		return () => document.removeEventListener("pointerdown", away);
	}, []);

	function close() {
		set(false);
		trigger.current?.focus();
	}

	return (
		<div
			ref={ref}
			className="startMenu"
			onBlur={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget)) {
					set(false);
				}
			}}
			onKeyDown={(e) => {
				if (e.key === "Escape") {
					e.stopPropagation();
					close();
				}
			}}
		>
			<LiquidButton
				ref={trigger}
				active={on}
				aria-expanded={on}
				onClick={() => {
					reset?.();
					set((previous) => !previous);
				}}
				className="
          max-[1161px]:px-4
          max-[801px]:px-4
          max-[801px]:py-3
          max-[801px]:text-[13px]
          max-[501px]:px-3
          max-[501px]:py-2.5
          max-[501px]:text-[11px]
        "
			>
				Book A Call
				<ArrowUpRight
					size={17}
					strokeWidth={2}
					aria-hidden="true"
					className="
            shrink-0
            transition-transform
            duration-[400ms]
            ease-[cubic-bezier(0.22,1,0.36,1)]
            group-hover/liquid:translate-x-0.5
            group-hover/liquid:-translate-y-0.5
            group-data-[active=true]/liquid:rotate-45
            motion-reduce:transition-none
            max-[501px]:hidden
          "
				/>
			</LiquidButton>

			{on && (
				<div className={`connectList ${compact ? "is-compact" : ""}`}>
					<div>
						<b>Connect with us</b>
						<button type="button" onClick={close}>
							Close
						</button>
					</div>

					<button
						type="button"
						onClick={() => {
							close();
							window.dispatchEvent(new Event("openContactForm"));
						}}
					>
						<FaEnvelope />
						<span>Send a query</span>
					</button>

					<a href={c.phoneHref} onClick={close}>
						<FaPhone />
						<span className="leading-tight">
							Call us
							{/* <small>{c.phoneDisplay}</small> */}
						</span>
					</a>

					<a
						href={c.whatsappUrl}
						target="_blank"
						rel="noopener noreferrer"
						onClick={close}
					>
						<FaWhatsapp />
						<span>WhatsApp us</span>
					</a>
				</div>
			)}
		</div>
	);
}
