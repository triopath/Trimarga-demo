"use client";

import { useState } from "react";
import PageContainer from "@/components/PageContainer";
import Tag from "@/components/Tag";
import { ConsultationForm } from "@/components/ConsultationForm";

import { ArrowUpRight, ArrowRight, Plus, Minus } from "lucide-react";
import {
	FaWhatsapp,
	FaInstagram,
	FaEnvelope,
	FaPhone,
	FaLocationDot,
} from "react-icons/fa6";

import { services, wa, mail, insta } from "../data/site";

/* =========================================================
   CONTACT & FAQ CONFIGURATION
========================================================= */

const locationUrl =
	"https://www.google.com/maps?ll=17.454461,78.381566&z=15&t=h&hl=en&gl=US&mapclient=embed&cid=17381352625562396843";

const contactCards = [
	{
		title: "Call Us",
		hint: "Call our team",
		description: "+91 91214 44844",
		icon: FaPhone,
		href: "tel:+919121444844",
		external: false,
	},
	{
		title: "Email",
		hint: "Direct mail",
		description: mail,
		icon: FaEnvelope,
		href: `mailto:${mail}`,
		external: false,
	},
	{
		title: "Instagram",
		hint: "Follow us",
		description: "@trimarga_partners",
		icon: FaInstagram,
		href: insta,
		external: true,
	},
	{
		title: "Location",
		hint: "Get directions",
		description: "Hyderabad, India",
		icon: FaLocationDot,
		href: locationUrl,
		external: true,
	},
];

const faqItems = [
	{
		number: "01",
		question: "Can I hire Trimarga for only one service?",
		answer:
			"Yes. You can start with a single focused engagement—such as a website build, SEO/GEO setup, or paid ads—and expand later as your goals grow.",
	},
	{
		number: "02",
		question: "Do you work with businesses in India and the USA?",
		answer:
			"Yes. We collaborate with teams across time zones with async updates, clear milestones, and scheduled check-ins.",
	},
	{
		number: "03",
		question: "Can you help if I already have a website?",
		answer:
			"Yes. We audit your current UX, performance, and conversion flow, then redesign or rebuild only what is holding back results.",
	},
	{
		number: "04",
		question: "Do you manage social media every month?",
		answer:
			"Yes. We offer ongoing monthly retainers covering content planning, design production, publishing, and performance tracking.",
	},
];

/* =========================================================
   REUSABLE CONTACT CARD
========================================================= */

function ContactCard({ title, hint, description, icon: Icon, href, external }) {
	return (
		<a
			href={href}
			target={external ? "_blank" : undefined}
			rel={external ? "noopener noreferrer" : undefined}
			className="flex min-w-0 flex-row items-center gap-2.5 rounded-2xl border border-solid border-black/[0.08] bg-[#FAF9F6] py-2.5 pl-1.5 pr-2 no-underline transition-colors hover:border-[#FBAF01]/60 focus-visible:outline-[#FBAF01]"
		>
			<span
				aria-hidden="true"
				className="grid h-12 w-12 shrink-0 place-items-center rounded-[14px] bg-[#FBAF01]/10 text-[#926500] xl:h-[60px] xl:w-[60px]"
			>
				<Icon size={20} />
			</span>
			<span className="flex min-w-0 flex-col items-start gap-1 text-left">
				<strong className="text-base leading-tight text-[#111] xl:text-lg">
					{title}
				</strong>
				<span className="text-[13px] leading-snug text-[#666]">{hint}</span>
				<span className="text-[13px] font-semibold leading-snug text-[#222] [overflow-wrap:anywhere] xl:text-sm">
					{description}
					{external && (
						<ArrowUpRight
							aria-hidden="true"
							size={14}
							className="ml-1 inline-block align-middle text-[#926500]"
						/>
					)}
				</span>
			</span>
		</a>
	);
}

function WhatsAppBanner() {
	return (
		<a
			href={wa}
			target="_blank"
			rel="noopener noreferrer"
			aria-label="Chat with Trimarga on WhatsApp"
			className="
        group/whatsapp
        relative isolate
        mt-3
        flex
        items-center
        justify-between
        gap-4
        overflow-hidden
        rounded-[18px]
        border
        border-solid
        border-white/10
        bg-[linear-gradient(105deg,#12A17A_0%,#07866F_50%,#0E746E_100%)]
        px-6 py-5
        text-white
        no-underline
        transition-[transform,box-shadow]
        duration-300
        hover:shadow-[0_10px_30px_rgba(7,134,111,0.2)]
        active:scale-[0.99]
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#07866F]
        motion-reduce:transform-none
        max-[501px]:mt-2.5
        max-[501px]:gap-2
        max-[501px]:rounded-[14px]
        max-[501px]:px-3
        max-[501px]:py-4
      "
		>
			<span
				aria-hidden="true"
				className="
          pointer-events-none
          absolute inset-0
          -z-10
          bg-[radial-gradient(ellipse_at_15%_50%,#ffffff20,transparent_65%)]
          opacity-0
          transition-opacity
          duration-500
          group-hover/whatsapp:opacity-100
        "
			/>

			<div className="flex min-w-0 items-center gap-4 max-[501px]:gap-2.5">
				<div
					className="
            grid
            h-[56px] w-[56px]
            shrink-0
            place-items-center
            rounded-[15px]
            border
            border-solid
            border-white/15
            bg-white/[0.13]
            text-white
            transition-all
            duration-[400ms]
            group-hover/whatsapp:rotate-6
            group-hover/whatsapp:bg-white/20
            motion-reduce:transform-none
            max-[501px]:h-10
            max-[501px]:w-10
            max-[501px]:rounded-xl
          "
				>
					<FaWhatsapp
						size={29}
						aria-hidden="true"
						className="
              transition-transform
              duration-300
              group-hover/whatsapp:scale-110
              max-[501px]:h-[23px]
              max-[501px]:w-[23px]
            "
					/>
				</div>

				<div className="min-w-0">
					<h3
						className="
              !m-0
              !text-[21px]
              !font-extrabold
              !leading-tight
              !tracking-[-0.035em]
              !text-white
              max-[501px]:!text-[15px]
            "
					>
						Chat on WhatsApp
					</h3>

					<span
						className="
              mt-1.5 block
              text-[15px]
              font-medium
              leading-[1.4]
              text-white/85
              max-[501px]:mt-1
              max-[501px]:text-[11px]
            "
					>
						Connect directly with our team
					</span>
				</div>
			</div>

			<span
				className="
          inline-flex
          shrink-0
          items-center
          justify-center
          gap-3
          rounded-full
          border
          border-solid
          border-white/10
          bg-white/[0.15]
          px-6 py-3.5
          text-[13px]
          font-extrabold
          uppercase
          tracking-[0.025em]
          text-white
          backdrop-blur-md
          transition-all
          duration-300
          group-hover/whatsapp:bg-white
          group-hover/whatsapp:text-[#087B65]
          max-[501px]:gap-1.5
          max-[501px]:px-3
          max-[501px]:py-2.5
          max-[501px]:text-[10px]
        "
			>
				Chat Now
				<ArrowRight
					size={18}
					strokeWidth={2}
					aria-hidden="true"
					className="
            shrink-0
            transition-transform
            duration-300
            group-hover/whatsapp:translate-x-1
            motion-reduce:transform-none
            max-[501px]:h-3.5
            max-[501px]:w-3.5
          "
				/>
			</span>
		</a>
	);
}

/* =========================================================
   FAQ ACCORDION (MATCHING REFERENCE IMAGE)
========================================================= */

function FAQAccordionList() {
	const [openIndex, setOpenIndex] = useState(null);

	return (
		<div className="flex w-full flex-col gap-3">
			{faqItems.map((item, idx) => {
				const isOpen = openIndex === idx;

				return (
					<div
						key={item.number}
						className="
              w-full
              rounded-[14px]
              border
              border-solid
              border-black/[0.08]
              bg-[#FAF9F6]
              transition-colors
              duration-200
              hover:border-[#FBAF01]/60
            "
					>
						<button
							type="button"
							aria-expanded={isOpen}
							onClick={() => setOpenIndex(isOpen ? null : idx)}
							className="
                flex
                w-full
                items-center
                justify-between
                gap-4
                px-5
                py-4
                text-left
                max-[501px]:px-4
                max-[501px]:py-3.5
              "
						>
							<span className="flex min-w-0 items-center gap-4 max-[501px]:gap-3">
								<span className="shrink-0 font-mono text-[12px] font-medium text-[#8A8A8A]">
									{item.number}
								</span>
								<span
									className={`
                    text-[16px]
                    font-bold
                    leading-snug
                    tracking-[-0.02em]
                    max-[501px]:text-[14px]
                    ${isOpen ? "text-[#E59A00]" : "text-[#101010]"}
                  `}
								>
									{item.question}
								</span>
							</span>

							<span
								aria-hidden="true"
								className="
                  grid
                  h-7 w-7
                  shrink-0
                  place-items-center
                  rounded-[8px]
                  border
                  border-solid
                  border-[#FBAF01]/50
                  text-[#B87D00]
                "
							>
								{isOpen ? <Minus size={14} /> : <Plus size={14} />}
							</span>
						</button>

						{isOpen && (
							<div className="px-5 pb-4 pl-[52px] text-[14px] leading-[1.6] text-[#626262] max-[501px]:px-4 max-[501px]:pb-3.5 max-[501px]:pl-[42px] max-[501px]:text-[13px]">
								{item.answer}
							</div>
						)}
					</div>
				);
			})}
		</div>
	);
}

/* =========================================================
   MAIN CONTACT PAGE
========================================================= */

export default function ContactPage() {
	return (
		<PageContainer
			as="section"
			className="
        !pt-9
        !pb-10
        max-[801px]:!pt-7
        max-[801px]:!pb-8
        max-[501px]:!pt-6
        max-[501px]:!pb-6
      "
		>
			{/* =====================================
          CONTACT HERO
      ===================================== */}

			<div
				className="
          grid
          grid-cols-1
          items-center
          gap-4
          min-[801px]:grid-cols-2
          min-[801px]:gap-[5%]
          max-[501px]:gap-3
        "
			>
				<div className="w-full min-w-0">
					<Tag>Contact Trimarga</Tag>

					<h1
						className="
              !mb-0
              !mt-3
              w-full
              !text-[clamp(38px,4.5vw,68px)]
              !font-extrabold
              !leading-[1.08]
              !tracking-[-0.06em]
              !text-[#101010]
              max-[501px]:!text-[24px]
              max-[501px]:!leading-[1.2]
              max-[501px]:!tracking-[-0.03em]
            "
					>
						What would you
						<br className="max-[501px]:hidden" /> like to <mark>build?</mark>
					</h1>
				</div>

				<p
					className="
            !m-0
            !max-w-[52ch]
            !text-[16px]
            !font-medium
            !leading-[1.75]
            !text-[#626262]
            max-[501px]:!text-[14px]
          "
				>
					Tell us where you are today and what you want customers to do next.
					Choose a meeting time below or reach us directly.
				</p>
			</div>

			{/* =====================================
          50% / 50% SPLIT:
          LEFT: 2x2 CONTACT CARDS + WHATSAPP
          RIGHT: FAQ ACCORDION LIST
      ===================================== */}

			<div
				className="
          mt-6
          grid
          grid-cols-1
          items-stretch
          gap-6
          lg:grid-cols-2
          lg:gap-6
          max-[501px]:mt-5
        "
			>
				<div className="flex w-full min-w-0 flex-col justify-between">
					<div className="grid w-full grid-cols-1 gap-2.5 md:grid-cols-2">
						{contactCards.map((card) => (
							<ContactCard key={card.title} {...card} />
						))}
					</div>

					<WhatsAppBanner />
				</div>

				<div className="hidden w-full min-w-0 lg:flex lg:flex-col lg:justify-between">
					<FAQAccordionList />
				</div>
			</div>

			{/* =====================================
          SHARED CONSULTATION FORM
      ===================================== */}

			<div
				id="consultation"
				className="
          booking
          relative
          mt-6
          scroll-mt-28
          !mx-0
          !rounded-[20px]
          !bg-[#1E1E1E]
          !p-5
          sm:!p-6
          text-white
          [--paper:#1E1E1E]
          [color-scheme:dark]
          [&_form]:!bg-transparent
          [&_form]:!p-0
          [&_form]:!text-white
          max-[501px]:mt-4
          max-[501px]:!rounded-[16px]
          max-[501px]:!p-4
        "
			>
				<h2
					className="
            !m-0
            !mb-5
            !text-[clamp(24px,2.5vw,34px)]
            !font-extrabold
            !leading-tight
            !tracking-[-0.045em]
            !text-[#FFB601]
            max-[501px]:!mb-4
            max-[501px]:!text-[23px]
          "
				>
					Get in touch with us
				</h2>

				<ConsultationForm services={services} wa={wa} />
			</div>

			{/* =====================================
          FAQ ACCORDION (MOBILE / TABLET)
      ===================================== */}

			<div className="mt-6 w-full lg:hidden">
				<FAQAccordionList />
			</div>
		</PageContainer>
	);
}
