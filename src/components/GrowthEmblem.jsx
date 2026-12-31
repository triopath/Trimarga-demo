import { ArrowUpRight, Sparkle } from "lucide-react";
import { useId } from "react";

export default function GrowthEmblem() {
	const id = useId();

	return (
		<div
			aria-hidden="true"
			className="
				group relative isolate
				mx-auto grid
				aspect-square w-full
				max-w-[210px]
				place-items-center

				sm:max-w-[270px]
				min-[801px]:max-w-[340px]
				xl:max-w-[390px]
			"
		>
			{/* =============================================
			    BACKGROUND GLOW
			============================================= */}

			<div
				className="
					pointer-events-none
					absolute inset-[15%]
					rounded-full
					bg-white/20
					blur-[65px]
				"
			/>

			{/* =============================================
			    OUTER ORBIT
			============================================= */}

			<div
				className="
					absolute inset-0
					rounded-full
					border border-solid border-black/15
				"
			/>

			<div
				className="
					absolute inset-[4%]
					rounded-full
					border border-dashed border-black/20

					motion-safe:animate-[spin_50s_linear_infinite]
				"
			/>

			{/* =============================================
			    ROTATING TYPOGRAPHY
			============================================= */}

			<svg
				viewBox="0 0 400 400"
				className="
					absolute inset-0
					h-full w-full

					motion-safe:animate-[spin_28s_linear_infinite]

					group-hover:[animation-play-state:paused]
				"
			>
				<defs>
					<path
						id={id}
						d="
							M 200,200
							m -148,0
							a 148,148 0 1,1 296,0
							a 148,148 0 1,1 -296,0
						"
					/>
				</defs>

				<text
					fill="#101010"
					fontSize="19"
					fontWeight="800"
					letterSpacing="3"
					fontFamily="inherit"
				>
					<textPath
						href={`#${id}`}
						startOffset="0%"
						textLength="930"
						lengthAdjust="spacing"
					>
						TECHNOLOGY ✦ MARKETING ✦ CREATIVITY ✦
					</textPath>
				</text>
			</svg>

			{/* =============================================
			    INNER ORBIT
			============================================= */}

			<div
				className="
					absolute inset-[19%]
					rounded-full
					border border-solid border-black/25
				"
			/>

			{/* =============================================
			    ROTATING ORBIT DOT
			============================================= */}

			<div
				className="
					absolute inset-[19%]
					rounded-full

					motion-safe:animate-[spin_12s_linear_infinite_reverse]
				"
			>
				<span
					className="
						absolute left-1/2 top-0
						h-2.5 w-2.5
						-translate-x-1/2 -translate-y-1/2
						rounded-full bg-[#101010]

						sm:h-3 sm:w-3
					"
				/>
			</div>

			{/* =============================================
			    CENTRAL BLACK CIRCLE
			============================================= */}

			<div
				className="
					relative z-10
					grid aspect-square w-[53%]
					place-items-center

					rounded-full
					bg-[#101010]

					shadow-[0_18px_45px_rgba(58,35,0,0.22)]

					transition-transform
					duration-700
					ease-[cubic-bezier(0.22,1,0.36,1)]

					motion-safe:group-hover:scale-105
				"
			>
				{/* Inner decorative border */}

				<div
					className="
						absolute inset-[6%]
						rounded-full
						border border-solid border-white/10
					"
				/>

				{/* Growth arrow */}

				<ArrowUpRight
					strokeWidth={1.5}
					className="
						h-[58%] w-[58%]
						text-[var(--gold)]

						transition-transform
						duration-700
						ease-[cubic-bezier(0.22,1,0.36,1)]

						motion-safe:group-hover:translate-x-1
						motion-safe:group-hover:-translate-y-1
						motion-safe:group-hover:rotate-12
					"
				/>
			</div>

			{/* =============================================
			    FLOATING DECORATIVE STARS
			============================================= */}

			<Sparkle
				fill="currentColor"
				strokeWidth={1}
				className="
					absolute -right-[3%] top-[12%]
					h-7 w-7
					text-[#101010]

					sm:h-10 sm:w-10
					lg:h-12 lg:w-12

					motion-safe:animate-[pulse_3s_ease-in-out_infinite]
				"
			/>

			<Sparkle
				fill="currentColor"
				strokeWidth={1}
				className="
					absolute -left-[5%] bottom-[18%]
					h-5 w-5
					text-[#101010]

					sm:h-7 sm:w-7

					motion-safe:animate-[pulse_4s_ease-in-out_infinite]
				"
			/>

			<Sparkle
				fill="currentColor"
				strokeWidth={1}
				className="
					absolute -bottom-[2%] right-[16%]
					h-4 w-4
					text-[#101010]

					sm:h-5 sm:w-5

					motion-safe:animate-[pulse_2.5s_ease-in-out_infinite]
				"
			/>
		</div>
	);
}
