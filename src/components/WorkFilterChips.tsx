"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SlidersHorizontal, X } from "lucide-react";

const formatLabel = (f: string) =>
	f === "Branding" ? "Branding & Posters" : f;

const getHref = (f: string) =>
	f === "All Work" ? "/work" : "/work?filter=" + encodeURIComponent(f);

export default function WorkFilterChips({
	filters,
	activeFilter,
}: {
	filters: string[];
	activeFilter: string;
}) {
	const [open, setOpen] = useState(false);
	const wrapRef = useRef<HTMLDivElement>(null);

	const otherFilters = filters.filter((f) => f !== activeFilter);

	useEffect(() => {
		setOpen(false);
	}, [activeFilter]);

	useEffect(() => {
		if (!open) return;
		const onPointerDown = (e: PointerEvent) => {
			if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
				setOpen(false);
			}
		};
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(false);
		};
		document.addEventListener("pointerdown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("pointerdown", onPointerDown);
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [open]);

	return (
		<div ref={wrapRef} className="relative mt-2 max-[801px]:mt-2">
			{/* Desktop: all filters inline */}
			<div className="chips flex flex-wrap items-center gap-2 max-[801px]:hidden">
				{filters.map((f) => (
					<Link
						key={f}
						aria-current={activeFilter === f ? "page" : undefined}
						replace
						scroll={false}
						href={getHref(f)}
					>
						{formatLabel(f)}
					</Link>
				))}
			</div>

			{/* Mobile: active filter left, filter icon right */}
			<div className="chips flex w-full items-center justify-between gap-2 min-[802px]:hidden">
				<Link
					aria-current="page"
					replace
					scroll={false}
					href={getHref(activeFilter)}
				>
					{formatLabel(activeFilter)}
				</Link>

				<button
					type="button"
					aria-label="Toggle category filters"
					aria-expanded={open}
					onClick={() => setOpen((prev) => !prev)}
					className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#17110024] bg-white text-[#111827] shadow-sm transition-colors hover:border-[#FBAF01] hover:bg-[#fff9e6]"
				>
					{open ? <X size={16} /> : <SlidersHorizontal size={16} />}
				</button>
			</div>

			{/* Mobile expanded: remaining 3 filters */}
			{open && (
				<div className="chips mt-2 flex flex-wrap items-center gap-2 rounded-2xl border border-[#17110017] bg-white p-2.5 shadow-lg min-[802px]:hidden">
					{otherFilters.map((f) => (
						<Link
							key={f}
							replace
							scroll={false}
							href={getHref(f)}
							onClick={() => setOpen(false)}
						>
							{formatLabel(f)}
						</Link>
					))}
				</div>
			)}
		</div>
	);
}
