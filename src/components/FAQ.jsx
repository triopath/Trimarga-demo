"use client";

import { useState } from "react";
import PageContainer from "@/components/PageContainer";
import Tag from "@/components/Tag";
import copy from "../copy.json";
import { Plus } from "lucide-react";

const INITIAL_COUNT = 4;

export default function FAQ({
	items = copy.faq,
	title = "Frequently asked questions",
}) {
	const [showAll, setShowAll] = useState(false);

	const initialItems = items.slice(0, INITIAL_COUNT);
	const extraItems = items.slice(INITIAL_COUNT);
	const hasMore = extraItems.length > 0;

	const renderDetails = ([q, a], idx, isExtra = false) => {
		const isTriggerQuestion = hasMore && !isExtra && idx < INITIAL_COUNT;

		return (
			<details key={q}>
				<summary
					onClick={
						isTriggerQuestion && !showAll ? () => setShowAll(true) : undefined
					}
				>
					{q}
					<Plus size={19} />
				</summary>
				<p className="answer">
					{a.split(" ").map((word, i) => (
						<span
							key={i}
							style={{
								animationDelay: Math.min(i * 12, 360) + "ms",
							}}
						>
							{word}{" "}
						</span>
					))}
				</p>
			</details>
		);
	};

	return (
		<PageContainer
			as="section"
			spaced
			className="two grid grid-cols-1 items-start gap-6 min-[801px]:grid-cols-2 min-[801px]:gap-10"
		>
			<div className="min-w-0 min-[801px]:sticky min-[801px]:top-28 min-[801px]:transition-transform min-[801px]:duration-300 min-[801px]:ease-out">
				<Tag>FAQ</Tag>
				<h2>{title}</h2>
			</div>
			<div className="min-w-0">
				{initialItems.map((item, idx) => renderDetails(item, idx, false))}

				{hasMore && (
					<div
						aria-hidden={!showAll}
						inert={!showAll}
						className={
							"grid overflow-hidden transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none " +
							(showAll
								? "grid-rows-[1fr] opacity-100"
								: "grid-rows-[0fr] opacity-0")
						}
					>
						<div
							className={
								"min-h-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transform-none motion-reduce:transition-none " +
								(showAll ? "translate-y-0" : "translate-y-4")
							}
						>
							{extraItems.map((item, idx) => renderDetails(item, idx, true))}
						</div>
					</div>
				)}
			</div>
		</PageContainer>
	);
}
