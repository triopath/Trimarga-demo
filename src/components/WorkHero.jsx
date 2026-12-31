"use client";

import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import Heading from "@/components/Heading";
import getCreatives from "@/data/getCreatives";
import copy from "../copy.json";

export default function WorkHero({ projects, filter }) {
	const [index, setIndex] = useState(0);

	const sites = projects
		.filter((p) => p.cover && p.tags.includes("Websites & Apps"))
		.map((p) => ({
			file: p.cover,
			brand: p.title,
			wide: true,
		}));

	const art = getCreatives(projects, filter).filter((g) => g.file);

	const items =
		filter === "All Work"
			? [
					sites[0],
					art.find((g) => !g.video),
					sites[1],
					...art,
					...sites,
				].filter(Boolean)
			: filter === "Websites & Apps"
				? sites
				: art;

	const deck = [...new Map(items.map((item) => [item.file, item])).values()];
	const count = deck.length;
	const current = count ? deck[index % count] : null;

	useEffect(() => {
		setIndex(0);
	}, [filter]);

	useEffect(() => {
		if (count <= 1) return;

		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			return;
		}

		const id = window.setInterval(() => {
			setIndex((previous) => (previous + 1) % count);
		}, 1500);

		return () => window.clearInterval(id);
	}, [count]);

	const positions = [
		"z-20 [transform:translateY(-4%)_rotate(-3deg)]",
		"z-10 [transform:translate(34%,5%)_rotate(12deg)_scale(.88)]",
		"z-0 [transform:translate(-34%,6%)_rotate(-14deg)_scale(.88)]",
	];

	return (
		<section className="relative grid items-center gap-4 py-9 lg:grid-cols-[53%_47%] lg:py-14 [&_.heading]:!py-0">
			<div className="relative z-10 min-w-0">
				<Heading title="Client's work" tag="Portfolio" body={copy.work} />
			</div>

			{current && (
				<div className="relative mx-auto w-full min-w-0 max-w-[500px]">
					<div className="relative isolate grid aspect-[2/1] place-items-center [perspective:900px]">
						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse,#ffcd4555,transparent_70%)]"
						/>

						<div
							aria-hidden="true"
							className="pointer-events-none absolute inset-0 -z-10 opacity-35 [background-image:radial-gradient(#CDAA54_0.8px,transparent_0.8px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse,black_20%,transparent_72%)]"
						/>

						<div
							aria-hidden="true"
							className="pointer-events-none absolute left-[5%] top-[15%] -z-10 h-[70%] w-[90%] rounded-[100%] border border-solid border-[#E5AB261F] [transform:rotate(-12deg)]"
						/>

						<div
							aria-hidden="true"
							className="pointer-events-none absolute left-[7%] top-[20%] h-3 w-3 rounded-full bg-[radial-gradient(circle_at_30%_30%,#FFF0A6,#FBAF01_65%,#C77B00)] shadow-[0_4px_12px_#FBAF0140] [animation:bob2_3.5s_ease-in-out_infinite] motion-reduce:animate-none"
						/>

						<div
							aria-hidden="true"
							className="pointer-events-none absolute bottom-[15%] right-[8%] h-2.5 w-2.5 rounded-full bg-[radial-gradient(circle_at_30%_30%,#666,#101010_70%)] shadow-md [animation:bob2_4s_ease-in-out_infinite] motion-reduce:animate-none"
						/>

						{positions.slice(0, count).map((position, i) => {
							const item = deck[(index + i) % count];

							return (
								<div
									key={item.file}
									className={`absolute left-1/4 top-[12.5%] h-[75%] w-[50%] overflow-hidden rounded-2xl border border-solid border-black/[0.05] bg-white p-1.5 shadow-[0_12px_28px_-8px_#40250450] motion-safe:transition-transform motion-safe:duration-[650ms] motion-safe:ease-[cubic-bezier(0.22,1,0.36,1)] ${position}`}
								>
									<img
										src={"/work-assets/" + item.file}
										alt=""
										draggable={false}
										className={`block h-full w-full rounded-xl bg-[#FAF6ED] ${
											item.wide ? "object-cover object-top" : "object-contain"
										}`}
									/>

									{item.video && (
										<span className="absolute bottom-3 right-3 grid h-9 w-9 place-items-center rounded-full bg-black/75 text-white backdrop-blur-md">
											<Play size={15} fill="currentColor" aria-hidden="true" />
										</span>
									)}
								</div>
							);
						})}
					</div>

					<div className="relative z-30 mt-1 flex items-center justify-center gap-1.5">
						<span
							aria-hidden="true"
							className="h-1 w-1.5 shrink-0 rounded-full bg-[#FBAF01]"
						/>

						<span
							aria-live="polite"
							className="max-w-[80%] truncate text-[13px] font-bold tracking-[-0.02em] text-[#181511]"
						>
							{current.brand}
						</span>
					</div>
				</div>
			)}
		</section>
	);
}
