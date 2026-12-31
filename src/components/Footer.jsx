import Link from "next/link";

import TrimargaLogo from "./Logo";

import {
	ArrowUpRight,
	Phone,
	Mail,
	MapPin,
	Globe,
	Instagram,
	Linkedin,
} from "lucide-react";

import { SITE_CONFIG } from "../siteConfig";

import { SERVICES_LIST, QUICK_LINKS } from "@/data/navigation";

/* =========================================
   COMMON HEADING STYLE
========================================= */

const headingStyle =
	"mb-6 text-xs font-extrabold uppercase tracking-[0.16em] text-[#FBAF01]";

/* =========================================
   REUSABLE ANIMATED FOOTER LINK
========================================= */

function FooterAnimatedLink({ to, children }) {
	return (
		<Link
			href={to}
			className="
        group/footerLink
        relative
        inline-flex
        max-w-full
        box-border
        items-start
        overflow-hidden

        py-0.5
        pr-[24px]

        text-[13px]
        font-medium
        leading-relaxed
        text-white/[0.65]

        no-underline

        transition-colors
        duration-300
        ease-out

        hover:text-white
        focus-visible:text-white

        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#FBAF01]

        motion-reduce:transition-none
      "
		>
			{/* Animated Golden Arrow */}

			<span
				aria-hidden="true"
				className="
          pointer-events-none
          absolute
          left-0
          top-[5px]

          inline-flex
          h-[15px]
          w-[15px]
          items-center
          justify-center

          text-[#FBAF01]

          opacity-0
          [transform:translate3d(-16px,0,0)_scale(0.75)]

          transition-[transform,opacity]
          duration-[400ms]
          ease-[cubic-bezier(0.22,1,0.36,1)]

          group-hover/footerLink:opacity-100
          group-hover/footerLink:[transform:translate3d(0,0,0)_scale(1)]
          group-hover/footerLink:delay-[60ms]

          group-focus-visible/footerLink:opacity-100
          group-focus-visible/footerLink:[transform:translate3d(0,0,0)_scale(1)]

          group-active/footerLink:opacity-100
          group-active/footerLink:[transform:translate3d(0,0,0)_scale(1)]

          motion-reduce:transition-none
        "
			>
				<ArrowUpRight size={15} strokeWidth={2} />
			</span>

			{/* Sliding Link Text */}

			<span
				className="
          relative
          inline-block
          min-w-0
          break-words

          [transform:translate3d(0,0,0)]

          transition-transform
          duration-[450ms]
          ease-[cubic-bezier(0.22,1,0.36,1)]

          group-hover/footerLink:[transform:translate3d(22px,0,0)]

          group-focus-visible/footerLink:[transform:translate3d(22px,0,0)]

          group-active/footerLink:[transform:translate3d(22px,0,0)]

          motion-reduce:transition-none
        "
			>
				{children}
			</span>
		</Link>
	);
}

/* =========================================
   REUSABLE SOCIAL MEDIA COMPONENT
========================================= */

function FooterSocialLink({ name, href, icon: Icon }) {
	return (
		<a
			href={href}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`Visit ${name}`}
			className="
        group/social

        flex flex-col
        items-center
        justify-center
        gap-2

        no-underline

        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#FBAF01]
      "
		>
			{/* Social Icon */}

			<div
				className="
          relative
          isolate
          flex
          h-11 w-11
          items-center
          justify-center

          overflow-hidden
          rounded-full

          border
          border-solid
          border-[#FBAF01]/40

          bg-[#FBAF01]/[0.04]
          text-[#FBAF01]

          transition-all
          duration-[400ms]
          ease-[cubic-bezier(0.22,1,0.36,1)]

          group-hover/social:-translate-y-1
          group-hover/social:border-[#FBAF01]
          group-hover/social:text-[#0A0907]

          group-hover/social:shadow-[0_6px_20px_rgba(251,175,1,0.2)]

          group-focus-visible/social:text-[#0A0907]

          motion-reduce:transform-none
          motion-reduce:transition-none
        "
			>
				{/* Liquid Fill Effect */}

				<span
					aria-hidden="true"
					className="
            pointer-events-none
            absolute
            bottom-0
            left-[-25%]

            h-[190%]
            w-[150%]

            rounded-t-[100%]
            bg-[#FBAF01]

            [transform:translate3d(0,101%,0)]

            transition-transform
            duration-[500ms]
            ease-[cubic-bezier(0.22,1,0.36,1)]

            group-hover/social:[transform:translate3d(0,0,0)]

            group-focus-visible/social:[transform:translate3d(0,0,0)]

            motion-reduce:transition-none
          "
				/>

				<Icon
					aria-hidden="true"
					strokeWidth={1.8}
					className="
            relative z-10
            h-5 w-5

            transition-transform
            duration-300

            group-hover/social:scale-110

            motion-reduce:transform-none
          "
				/>
			</div>

			{/* Social Profile Name */}

			<span
				className="
          text-center
          text-[12px]
          font-medium
          leading-5
          text-white/70

          transition-colors
          duration-300

          group-hover/social:text-[#FBAF01]
          group-focus-visible/social:text-[#FBAF01]
        "
			>
				{name}
			</span>
		</a>
	);
}

/* =========================================
   MAIN FOOTER COMPONENT
========================================= */

export default function Footer() {
	const socialLinks = [
		{
			name: "Trimarga",
			href: SITE_CONFIG.socials.trimargaInstagramUrl,
			icon: Instagram,
		},
		{
			name: "Triopath",
			href: SITE_CONFIG.socials.triopathInstagramUrl,
			icon: Instagram,
		},
		{
			name: "LinkedIn",
			href: SITE_CONFIG.socials.triopathLinkedInUrl,
			icon: Linkedin,
		},
		{
			name: "Surya.M - CEO",
			href: SITE_CONFIG.socials.founderInstagramUrl,
			icon: Instagram,
		},
	];

	return (
		<footer
			className="
        relative isolate
        overflow-hidden

        border-0
        border-t
        border-solid
        border-white/10

        bg-[#0A0907]
        text-white
      "
		>
			{/* =====================================
          SUBTLE BACKGROUND LIGHTING
      ===================================== */}

			<div
				aria-hidden="true"
				className="
          pointer-events-none
          absolute
          -right-20
          -top-40

          h-[450px]
          w-[450px]

          rounded-full
          bg-[#FBAF01]/[0.035]
          blur-3xl
        "
			/>

			{/* Subtle Golden Top Highlight */}

			<div
				aria-hidden="true"
				className="
          pointer-events-none
          absolute
          left-[15%]
          top-0

          h-px
          w-[70%]

          bg-gradient-to-r
          from-transparent
          via-[#FBAF01]/25
          to-transparent
        "
			/>

			{/* =====================================
          FOOTER CONTAINER
      ===================================== */}

			<div
				className="
          relative
          mx-auto
          max-w-[90rem]
          px-5
          sm:px-6
          lg:px-5
        "
			>
				{/* ===================================
            MAIN FOOTER GRID
        =================================== */}

				<div
					className="
            grid
            gap-x-10
            gap-y-12
            py-14

            sm:grid-cols-2

            lg:grid-cols-12
            lg:gap-x-12
            lg:py-20
          "
				>
					{/* =================================
              COLUMN 1 — BRAND & CONTACT
          ================================= */}

					<div
						className="
              min-w-0
              space-y-6

              sm:col-span-2
              lg:col-span-4
            "
					>
						<TrimargaLogo />

						<p
							className="
                max-w-sm
                text-sm
                leading-7
                text-white/60
              "
						>
							Trimarga - Business Growth Partners. We help businesses build
							their online presence, attract customers, and grow.
						</p>

						{/* Contact Information */}

						<div
							className="
                space-y-3

                border-0
                border-t
                border-solid
                border-white/10

                pt-6
              "
						>
							{/* Location */}

							<div className="flex items-start gap-3">
								<MapPin
									aria-hidden="true"
									className="
                    mt-0.5
                    h-4 w-4
                    shrink-0
                    text-[#FBAF01]
                  "
								/>

								<p
									className="
                    text-sm
                    leading-6
                    text-white/[0.65]
                  "
								>
									{SITE_CONFIG.location}
								</p>
							</div>

							{/* Phone */}

							<div className="flex items-center gap-3">
								<Phone
									aria-hidden="true"
									className="
                    h-4 w-4
                    shrink-0
                    text-[#FBAF01]
                  "
								/>

								<a
									href={SITE_CONFIG.phoneHref}
									className="
                    break-all
                    text-sm
                    text-white/70

                    transition-colors
                    duration-300

                    hover:text-[#FBAF01]
                    focus-visible:text-[#FBAF01]
                  "
								>
									{SITE_CONFIG.phoneDisplay}
								</a>
							</div>

							{/* Email */}

							<div className="flex items-start gap-3">
								<Mail
									aria-hidden="true"
									className="
                    mt-0.5
                    h-4 w-4
                    shrink-0
                    text-[#FBAF01]
                  "
								/>

								<a
									href={`mailto:${SITE_CONFIG.email}`}
									className="
                    min-w-0
                    break-all
                    text-sm
                    text-white/70

                    transition-colors
                    duration-300

                    hover:text-[#FBAF01]
                    focus-visible:text-[#FBAF01]
                  "
								>
									{SITE_CONFIG.email}
								</a>
							</div>

							{/* Website */}

							<div className="flex items-start gap-3">
								<Globe
									aria-hidden="true"
									className="
                    mt-0.5
                    h-4 w-4
                    shrink-0
                    text-[#FBAF01]
                  "
								/>

								<a
									href={SITE_CONFIG.websiteUrl}
									target="_blank"
									rel="noopener noreferrer"
									className="
                    group/website

                    inline-flex
                    min-w-0
                    items-center
                    gap-1

                    text-sm
                    text-white/70

                    transition-colors
                    duration-300

                    hover:text-[#FBAF01]
                    focus-visible:text-[#FBAF01]
                  "
								>
									<span className="break-all">{SITE_CONFIG.websiteUrl}</span>

									<ArrowUpRight
										aria-hidden="true"
										className="
                      h-3.5 w-3.5
                      shrink-0

                      transition-transform
                      duration-300

                      group-hover/website:-translate-y-0.5
                      group-hover/website:translate-x-0.5

                      motion-reduce:transform-none
                    "
									/>
								</a>
							</div>
						</div>
					</div>

					{/* =================================
              REMAINING FOOTER COLUMNS
          ================================= */}

					<div
						className="
              grid min-w-0
              grid-cols-1

              gap-x-6
              gap-y-10

              sm:col-span-2
              sm:grid-cols-[0.8fr_2fr]

              lg:col-span-8
              lg:grid-cols-[0.8fr_2.5fr]

              xl:grid-cols-[0.8fr_2.4fr_1.1fr]
              xl:gap-x-8
            "
					>
						{/* ===============================
                COLUMN 2 — QUICK LINKS
            =============================== */}

						<nav aria-label="Footer navigation" className="min-w-0">
							<h3 className={headingStyle}>Quick Links</h3>

							<ul
								className="
                  m-0
                  list-none
                  space-y-3
                  p-0
                "
							>
								{QUICK_LINKS.map((item) => (
									<li key={item.path} className="min-w-0">
										<FooterAnimatedLink to={item.path}>
											{item.label}
										</FooterAnimatedLink>
									</li>
								))}
							</ul>
						</nav>

						{/* ===============================
                COLUMN 3 — OUR SERVICES
            =============================== */}

						<nav aria-label="Footer services" className="min-w-0">
							<h3 className={headingStyle}>Our Services</h3>

							<ul
								className="
                  m-0
                  grid
                  list-none
                  grid-cols-1
                  items-start

                  gap-x-5
                  gap-y-3

                  p-0

                  md:grid-cols-2
                  xl:gap-x-6
                "
							>
								{SERVICES_LIST.map((service) => (
									<li key={service.id} className="min-w-0">
										<FooterAnimatedLink to={`/services/${service.slug}`}>
											{service.title}
										</FooterAnimatedLink>
									</li>
								))}
							</ul>
						</nav>

						{/* ===============================
                COLUMN 4 — CONNECT WITH US
            =============================== */}

						<div
							className="
                min-w-0
                sm:col-span-2
                xl:col-span-1
              "
						>
							<h3 className={headingStyle}>Connect With Us</h3>

							<div
								className="
                  grid
                  max-w-[190px]
                  grid-cols-2

                  gap-x-4
                  gap-y-6

                  sm:max-w-[380px]
                  sm:grid-cols-4

                  xl:max-w-[190px]
                  xl:grid-cols-2
                "
							>
								{socialLinks.map((social) => (
									<FooterSocialLink
										key={social.name}
										name={social.name}
										href={social.href}
										icon={social.icon}
									/>
								))}
							</div>
						</div>
					</div>
				</div>

				{/* =====================================
            BOTTOM COPYRIGHT SECTION
        ===================================== */}

				<div
					className="
            flex flex-col
            gap-4

            border-0
            border-t
            border-solid
            border-white/10

            py-6

            sm:flex-row
            sm:items-center
            sm:justify-between
          "
				>
					{/* Copyright & Legal Links */}

					<p
						className="
              text-xs
              leading-6
              text-white/[0.45]
            "
					>
						{SITE_CONFIG.copyright}{" "}
						<Link
							href="/privacy"
							className="
                transition-colors
                duration-300
                hover:text-[#FBAF01]
              "
						>
							Privacy
						</Link>
						{" · "}
						<Link
							href="/terms"
							className="
                transition-colors
                duration-300
                hover:text-[#FBAF01]
              "
						>
							Terms
						</Link>
					</p>

					{/* Let's Talk */}

					<Link
						href="/contact"
						className="
              group/talk

              inline-flex
              w-fit
              shrink-0
              items-center
              gap-2

              text-xs
              font-bold
              uppercase
              tracking-[0.14em]
              text-[#FBAF01]

              transition-colors
              duration-300

              hover:text-white
              focus-visible:text-white
            "
					>
						Let&apos;s Talk
						<ArrowUpRight
							aria-hidden="true"
							className="
                h-4 w-4

                transition-transform
                duration-[400ms]
                ease-[cubic-bezier(0.22,1,0.36,1)]

                group-hover/talk:-translate-y-1
                group-hover/talk:translate-x-1

                motion-reduce:transform-none
              "
						/>
					</Link>
				</div>
			</div>
		</footer>
	);
}
