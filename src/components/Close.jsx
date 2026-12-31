import PageContainer from "@/components/PageContainer";
import Button from "@/components/Button";
import ScrollReveal from "@/components/ScrollReveal";
import GrowthEmblem from "@/components/GrowthEmblem";

import copy from "../copy.json";

import { wa } from "../data/site";

export default function Close() {
	return (
		<section
			className="
				gold relative isolate
				overflow-clip
				bg-[var(--gold)]
			"
		>
			{/* =============================================
			    SUBTLE BACKGROUND DOT PATTERN
			============================================= */}

			<div
				aria-hidden="true"
				className="
					pointer-events-none
					absolute inset-0 -z-10

					[background-image:radial-gradient(rgba(0,0,0,0.13)_1px,transparent_1px)]
					[background-size:24px_24px]

					[mask-image:linear-gradient(to_right,transparent_45%,black_100%)]

					max-[800px]:[mask-image:linear-gradient(to_bottom,transparent_45%,black_100%)]
				"
			/>

			<PageContainer
				spaced
				className="
					relative
					grid grid-cols-1
					items-center gap-10

					min-[801px]:grid-cols-[1.65fr_1fr]
					min-[801px]:gap-[5%]
				"
			>
				{/* =========================================
				    LEFT SIDE — CONTENT
				========================================= */}

				<div className="relative z-10 min-w-0">
					{/* Heading */}

					<ScrollReveal delay={0} duration={1200} distance={60} once={false}>
						<h2>Ready to build something that moves your business forward?</h2>
					</ScrollReveal>

					{/* Description */}

					<ScrollReveal delay={150} duration={1200} distance={50} once={false}>
						<p>{copy.closing}</p>
					</ScrollReveal>

					{/* Action buttons */}

					<ScrollReveal delay={300} duration={1200} distance={40} once={false}>
						<div className="actions mt-[30px] flex flex-nowrap items-center gap-2 max-[801px]:mt-[22px] sm:flex-wrap sm:gap-3.5">
							<Button className="flex-1 min-w-0 justify-center whitespace-nowrap px-2 py-2.5 text-xs sm:flex-none sm:px-6 sm:py-3.5 sm:text-sm">
								<span className="hidden sm:inline">Get a </span>Free
								Consultation
							</Button>
							<Button
								quiet
								to={wa}
								className="flex-1 min-w-0 justify-center whitespace-nowrap px-3 py-2.5 text-xs sm:flex-none sm:px-6 sm:py-3.5 sm:text-sm"
							>
								Chat on WhatsApp
							</Button>
						</div>
					</ScrollReveal>
				</div>

				{/* =========================================
				    RIGHT SIDE — ANIMATED BRAND EMBLEM
				========================================= */}

				<ScrollReveal delay={200} duration={1400} distance={70} once={false}>
					<div
						className="
							relative flex
							items-center justify-center
							py-3
						"
					>
						<GrowthEmblem />
					</div>
				</ScrollReveal>
			</PageContainer>
		</section>
	);
}
