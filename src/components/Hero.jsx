// import Link from "next/link";

// import Button from "@/components/Button";

// import Tag from "@/components/Tag";

// import Scene from "@/components/Scene";

// import RotatingHeadline from "@/components/RotatingHeadline";

// import HeroAtmosphere from "@/components/HeroAtmosphere";

// import HeroCapabilities from "@/components/HeroCapabilities";

// import copy from "../copy.json";

// import { ArrowUpRight, Globe } from "lucide-react";

// export default function Hero() {
// 	return (
// 		<section
// 			className="

//         hero relative isolate

//         mx-auto grid

//         w-[min(1600px,92%)]

//         grid-cols-[55%_45%]

//         items-center

//         py-[clamp(30px,7.6vw,32px)]

//         max-[801px]:w-[90%]

//         max-[801px]:grid-cols-1

//         max-[801px]:gap-6

//         max-[801px]:pt-[54px]

//         max-[801px]:pb-6

//       "
// 		>
// 			{/* =====================================

//           LEFT SIDE

//       ===================================== */}

// 			<div className="relative z-[2] isolate min-w-0">
// 				{/* Interactive background */}

// 				<HeroAtmosphere
// 					logo="/image/trimarga-symbol.webp"
// 					size={75}
// 					duration={24000}
// 				/>

// 				{/* Brand positioning */}

// 				<Tag>Business Growth Partners</Tag>

// 				{/* Main headline */}

// 				<h1
// 					className="

//             text-[clamp(44px,4.85vw,74px)]

//             leading-[1.08]

//             tracking-[-.069em]

//             [text-wrap:initial]

//             max-[801px]:text-[clamp(30px,8.8vw,62px)]

//             max-[501px]:text-[8.9vw]

//           "
// 				>
// 					<span className="block">Build your brand.</span>

// 					<span className="block">Get discovered.</span>

// 					<RotatingHeadline />
// 				</h1>

// 				{/* Business description */}

// 				<p
// 					className="

//             mt-[22px]

//             max-w-[56ch]

//             max-[801px]:mt-[18px]

//           "
// 				>
// 					{copy.hero}
// 				</p>

// 				{/* Interactive floating capabilities */}

// 				<HeroCapabilities />

// 				{/* Existing project actions */}

// 				<div
// 					className="

//             actions

//             mt-[30px]

//             flex flex-wrap

//             items-center gap-3.5

//             max-[801px]:mt-[22px]

//             max-[801px]:gap-2.5

//           "
// 				>
// 					<Button />

// 					<Link
// 						href="/work"
// 						className="

//               group

//               inline-flex items-center justify-center

//               gap-2 rounded-full

//               border border-solid border-black/10

//               bg-white/85

//               px-6 py-3.5

//               text-sm font-semibold

//               text-[#111827]

//               shadow-[0_2px_10px_rgba(15,23,42,0.04)]

//               backdrop-blur-md

//               transition-all duration-300 ease-out

//               hover:-translate-y-1

//               hover:border-[#17110038]

//               hover:shadow-[0_6px_16px_rgba(15,23,42,0.08)]

//               active:scale-95

//               motion-reduce:transition-none

//             "
// 					>
// 						Explore Our Work
// 						<ArrowUpRight
// 							size={15}
// 							className="

//                 transition-transform duration-300

//                 group-hover:translate-x-0.5

//                 group-hover:-translate-y-0.5

//               "
// 						/>
// 					</Link>
// 				</div>

// 				{/* Existing countries animation */}

// 				<div
// 					className="

//             countries mt-6

//             flex w-fit items-center gap-[9px]

//             text-[13px] font-semibold

//             text-[#575650]

//             will-change-transform

//             [animation:bob2_2.4s_ease-in-out_infinite]

//             motion-reduce:animate-none

//           "
// 				>
// 					<Globe size={16} className="shrink-0" />

// 					<span>Serving businesses across India and the USA.</span>
// 				</div>
// 			</div>

// 			{/* =====================================

//           EXISTING RIGHT-SIDE 3D SCENE

//       ===================================== */}

// 			<Scene />
// 		</section>
// 	);
// }

import Link from "next/link";

import Button from "@/components/Button";
import Tag from "@/components/Tag";
import Scene from "@/components/Scene";
import RotatingHeadline from "@/components/RotatingHeadline";
import HeroAtmosphere from "@/components/HeroAtmosphere";
import HeroCapabilities from "@/components/HeroCapabilities";

import copy from "../copy.json";

import { ArrowUpRight, Globe } from "lucide-react";

export default function Hero() {
	return (
		<section
			className="
				hero relative isolate
				mx-auto grid
				w-[min(1600px,92%)]
				grid-cols-[55%_45%]
				items-center
				py-[clamp(30px,7.6vw,32px)]

				max-[801px]:w-[90%]
				max-[801px]:grid-cols-1
				max-[801px]:gap-6
				max-[801px]:pt-[54px]
				max-[801px]:pb-6
			"
		>
			{/* LEFT SIDE */}

			<div className="relative z-[2] isolate min-w-0">
				{/* Interactive background */}

				<HeroAtmosphere
					logo="/image/trimarga-symbol.webp"
					size={75}
					duration={24000}
				/>

				{/* Brand positioning */}

				<Tag>Business Growth Partners</Tag>

				{/* Main headline */}

				<h1
					className="
						text-[clamp(44px,4.85vw,74px)]
						leading-[1.08]
						tracking-[-.069em]
						[text-wrap:initial]

						max-[801px]:text-[clamp(30px,8.8vw,62px)]
						max-[501px]:text-[8.9vw]
					"
				>
					<span className="block">Build your brand.</span>

					<span className="block">Get discovered.</span>

					<RotatingHeadline />
				</h1>

				{/* Business description */}

				<p
					className="
						mt-[22px]
						max-w-[56ch]
						max-[801px]:mt-[18px]
					"
				>
					{copy.hero}
				</p>

				{/* Interactive floating capabilities */}

				<HeroCapabilities />

				{/* Responsive project actions */}

				<div
					className="
						actions
						mt-[30px]
						flex w-full flex-wrap
						items-center gap-3.5

						max-[801px]:mt-[22px]
						max-[801px]:gap-2.5

						max-[501px]:flex-nowrap
						max-[501px]:gap-2
					"
				>
					<Button />

					<Link
						href="/work"
						className="
							group
							inline-flex items-center justify-center
							gap-2 rounded-full
							whitespace-nowrap

							border border-solid border-black/10
							bg-white/85
							px-6 py-3.5

							text-sm font-semibold
							text-[#111827]

							shadow-[0_2px_10px_rgba(15,23,42,0.04)]
							backdrop-blur-md

							transition-all duration-300 ease-out

							hover:-translate-y-1
							hover:border-[#17110038]
							hover:shadow-[0_6px_16px_rgba(15,23,42,0.08)]

							active:scale-95
							motion-reduce:transition-none

							max-[501px]:h-12
							max-[501px]:shrink-0
							max-[501px]:gap-1
							max-[501px]:px-3
							max-[501px]:py-2
							max-[501px]:text-[11px]

							max-[360px]:px-2
							max-[360px]:text-[10px]
						"
					>
						Explore Our Work
						<ArrowUpRight
							size={15}
							className="
								shrink-0
								transition-transform duration-300
								group-hover:translate-x-0.5
								group-hover:-translate-y-0.5

								max-[501px]:size-3
							"
						/>
					</Link>
				</div>

				{/* Existing countries animation */}

				<div
					className="
						countries mt-6
						flex w-fit items-center gap-[9px]

						text-[13px] font-semibold
						text-[#575650]

						will-change-transform
						[animation:bob2_2.4s_ease-in-out_infinite]

						motion-reduce:animate-none
					"
				>
					<Globe size={16} className="shrink-0" />

					<span>Serving businesses across India and the USA.</span>
				</div>
			</div>

			{/* EXISTING RIGHT-SIDE 3D SCENE */}

			<Scene />
		</section>
	);
}
