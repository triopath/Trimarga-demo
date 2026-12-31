export default function SectionTransition({ reverse = false }) {
	return (
		<div
			aria-hidden="true"
			className={`
				pointer-events-none
				relative isolate
				w-full overflow-hidden

				h-[24px]
				sm:h-[32px]
				lg:h-[44px]

				${reverse ? "rotate-180" : ""}
			`}
		>
			{/* Soft colour transition */}

			<div
				className="
					absolute inset-0

					[background:linear-gradient(180deg,#FFFFFF_0%,#FFFFFF_15%,#F5F5F5_30%,#A5A5A5_52%,#343434_72%,var(--ink)_90%,var(--ink)_100%)]
				"
			/>

			{/* Minimal golden glow */}

			<div
				className="
					absolute inset-0

					[background:radial-gradient(ellipse_at_72%_50%,rgba(251,175,1,0.025),transparent_50%)]
				"
			/>
		</div>
	);
}
