"use client";

import Logo from "@/components/Logo";
import { useRef, useEffect, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import Link from "next/link";
import StartProject from "./StartProject";
import { dropdowns } from "@/data/navigation";
import { nav } from "../data/site";
import { usePathname } from "next/navigation";
import useAutoHideNavbar from "../hooks/useAutoHideNavbar";

export default function Navbar() {
	const path = usePathname();
	const [mobile, set] = useState(false),
		[open, toggle] = useState("");
	const ref = useRef(null);

	useAutoHideNavbar(ref);

	useEffect(() => {
		set(false);
		toggle("");
		ref.current?.classList.remove("tucked");
	}, [path]);

	useEffect(() => {
		function outside(e) {
			if (ref.current && !ref.current.contains(e.target)) {
				set(false);
				toggle("");
			}
		}
		document.addEventListener("pointerdown", outside);
		return () => document.removeEventListener("pointerdown", outside);
	}, []);

	return (
		<header
			className="sticky top-3 z-20 mx-auto mt-3.5 w-[88%] rounded-[22px] border border-solid border-[#17110017] bg-white/95 shadow-[0_6px_30px_#2919050e] backdrop-blur-[18px] transition-transform duration-[420ms] ease-[cubic-bezier(.22,.8,.3,1)] max-[801px]:top-[7px] max-[801px]:mt-2 max-[801px]:w-[94%] max-[801px]:rounded-2xl"
			ref={ref}
			onKeyDown={(e) => {
				if (e.key === "Escape") {
					toggle("");
					set(false);
					ref.current?.querySelector(".burger")?.focus();
				}
			}}
			onBlur={(e) => {
				if (!e.currentTarget.contains(e.relatedTarget)) {
					toggle("");
					set(false);
				}
			}}
		>
			<svg
				width="0"
				height="0"
				style={{
					position: "absolute",
				}}
				aria-hidden="true"
			>
				<defs>
					<filter id="tmAlpha" colorInterpolationFilters="sRGB">
						<feColorMatrix
							type="matrix"
							values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  1.4 0 0 0 -0.12"
						/>
					</filter>
				</defs>
			</svg>

			<div className="bar flex h-[74px] items-center justify-between gap-4 px-[clamp(12px,1.7vw,32px)] max-[1161px]:gap-[9px] max-[801px]:h-[62px] max-[801px]:gap-1 max-[801px]:px-2.5">
				<Logo />

				<div className="flex items-center gap-3 min-[1051px]:ml-auto">
					<nav
						onClick={(e) => {
							if (e.target.closest("a")) {
								set(false);
								toggle("");
							}
						}}
						aria-label="Main"
						className={
							"text-sm font-semibold " +
							"min-[1051px]:flex min-[1051px]:items-center min-[1051px]:gap-1 min-[1051px]:rounded-full min-[1051px]:border min-[1051px]:border-[#17110014] min-[1051px]:bg-[#f3f5f8] min-[1051px]:p-1 min-[1051px]:shadow-[inset_0_1px_2px_rgba(15,23,42,0.06)] " +
							(mobile
								? "max-[1051px]:absolute max-[1051px]:inset-x-0 max-[1051px]:top-full max-[1051px]:mt-2 max-[1051px]:max-h-[78dvh] max-[1051px]:overflow-y-auto max-[1051px]:rounded-2xl max-[1051px]:border max-[1051px]:border-[#17110017] max-[1051px]:bg-white max-[1051px]:p-3 max-[1051px]:shadow-xl"
								: "max-[1051px]:hidden")
						}
					>
						{Object.entries(nav).map(([url, title]) => {
							const items = dropdowns[url];
							const isActive =
								url === "/"
									? path === "/"
									: path === url || path.startsWith(url + "/");
							const isOpen = open === url;

							return (
								<div
									key={url}
									className="navitem relative flex flex-wrap items-center min-[1051px]:flex-nowrap"
									onMouseEnter={() => {
										if (!mobile) toggle(items ? url : "");
									}}
									onMouseLeave={() => {
										if (!mobile) toggle("");
									}}
									onBlur={(e) => {
										if (!e.currentTarget.contains(e.relatedTarget)) toggle("");
									}}
								>
									<div
										className={
											"flex w-full items-center rounded-full transition-all duration-200 ease-out min-[1051px]:w-auto min-[1051px]:px-1 " +
											(isActive || isOpen
												? "active bg-white text-[#111827] shadow-[0_2px_8px_rgba(15,23,42,0.08),0_0_0_1px_rgba(15,23,42,0.04)]"
												: "text-[#4b5563] hover:bg-white/65 hover:text-[#111827]")
										}
									>
										<Link
											href={url}
											aria-current={isActive ? "page" : undefined}
											className={
												"flex-1 rounded-full px-3.5 py-2 transition-colors min-[1051px]:py-[7px] max-[1051px]:py-3 " +
												(items ? "pr-1.5" : "") +
												(isActive ? " active" : "")
											}
										>
											{title}
										</Link>

										{items && (
											<button
												type="button"
												className="grid h-10 w-10 shrink-0 place-items-center rounded-full text-current transition-transform duration-200 min-[1051px]:h-7 min-[1051px]:w-6"
												aria-label={title + " links"}
												aria-expanded={isOpen}
												onClick={(e) => {
													e.stopPropagation();
													toggle(isOpen ? "" : url);
												}}
											>
												<ChevronDown
													size={14}
													className={
														"transition-transform duration-200 " +
														(isOpen ? "rotate-180" : "")
													}
												/>
											</button>
										)}
									</div>

									{items && isOpen && (
										<div
											className={
												"menu grid w-full rounded-[18px] border border-solid border-[var(--line)] bg-white px-6 py-3 [&>a]:border-0 [&>a]:border-b [&>a]:border-solid [&>a]:border-[#eee] [&>a]:py-3.5 [&>a:last-child]:border-b-0 min-[1051px]:absolute min-[1051px]:top-[calc(100%+10px)] min-[1051px]:max-h-[72vh] min-[1051px]:min-w-[228px] min-[1051px]:overflow-auto min-[1051px]:shadow-xl " +
												(url === "/services"
													? "min-[1051px]:-left-[18vw] min-[1051px]:w-[min(750px,80vw)] min-[1051px]:grid-cols-2 min-[1051px]:gap-x-[30px]"
													: "min-[1051px]:left-0")
											}
										>
											{items.map(([a, b]) => {
												const itemActive = locationMatch(a, path);
												return (
													<Link
														key={a}
														href={a}
														className={
															"transition-colors hover:text-[#111827] " +
															(itemActive
																? "active font-bold text-[#111827]"
																: "text-[#374151]")
														}
													>
														{b}
													</Link>
												);
											})}
										</div>
									)}
								</div>
							);
						})}
					</nav>

					<StartProject
						reset={() => {
							set(false);
							toggle("");
						}}
					/>

					<button
						type="button"
						className="burger grid h-11 w-7 place-items-center rounded-full text-[#111827] transition-colors hover:bg-[#f3f5f8] min-[501px]:w-8 min-[801px]:w-10 min-[1051px]:hidden max-[501px]:[&>svg]:w-5"
						aria-label="Navigation"
						aria-expanded={mobile}
						onClick={() => {
							set(!mobile);
							toggle("");
						}}
					>
						{mobile ? <X /> : <Menu />}
					</button>
				</div>
			</div>
		</header>
	);
}

function locationMatch(a, path) {
	return (
		a === path + (typeof window !== "undefined" ? window.location.search : "")
	);
}
