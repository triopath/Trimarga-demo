"use client";
import { useState, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, ArrowUp, MessagesSquare } from "lucide-react";
import { ConsultationForm, type Props } from "./ConsultationForm";

export default function FloatingContact(props: Props) {
	const [open, show] = useState(false),
		[up, raise] = useState(false);

	useEffect(() => {
		const handle = () => show(true),
			scroll = () => raise(scrollY > 700);

		// One welcome per mobile tab. Subsequent navigation remains uninterrupted.
		if (location.pathname === "/" && matchMedia("(max-width: 600px)").matches) {
			try {
				if (!sessionStorage.getItem("tm-welcome")) {
					sessionStorage.setItem("tm-welcome", "1");
					show(true);
				}
			} catch {}
		}

		const dock = document.querySelector<HTMLElement>(".quickDock");
		if (dock) {
			// Move whatever sets dock.style.translate here (for example: dock.style.translate = "0px -109px";)
		}

		window.addEventListener("openContactForm", handle);
		window.addEventListener("scroll", scroll, { passive: true });
		return () => {
			window.removeEventListener("openContactForm", handle);
			window.removeEventListener("scroll", scroll);
		};
	}, []);

	return (
		<Dialog.Root open={open} onOpenChange={show}>
			<div
				suppressHydrationWarning
				className="quickDock fixed bottom-[max(14px,env(safe-area-inset-bottom))] right-3 z-[25] grid gap-2"
			>
				{up && (
					<button
						aria-label="Back to top"
						onClick={() =>
							window.scrollTo({
								top: 0,
								behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
									? "instant"
									: "smooth",
							})
						}
					>
						<ArrowUp />
					</button>
				)}
				<Dialog.Trigger aria-label="Get in touch" className="talk">
					<MessagesSquare />
				</Dialog.Trigger>
			</div>
			<Dialog.Portal>
				<Dialog.Overlay className="shade fixed inset-0 z-[1000] bg-[#100e09b8] backdrop-blur-[7px] animate-[veil_.25s_both]" />
				<Dialog.Content
					className="drawer bookDrawer px-4 py-2 sm:px-5"
					onOpenAutoFocus={(e) => {
						e.preventDefault();
						document
							.querySelector<HTMLButtonElement>(".drawerTop button")
							?.focus();
					}}
				>
					<div className="drawerTop ">
						<Dialog.Title>Get in touch with us</Dialog.Title>
						<Dialog.Close aria-label="Close contact form">
							<X />
						</Dialog.Close>
					</div>
					<Dialog.Description className=" text-[13px]">
						Tell us how we can help your business.
					</Dialog.Description>
					<div className="compactForm ">
						<ConsultationForm {...props} />
					</div>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}
