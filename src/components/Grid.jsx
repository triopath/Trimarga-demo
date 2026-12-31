"use client";

import { useRef } from "react";

import * as Dialog from "@radix-ui/react-dialog";

import { ArrowUpRight, X } from "lucide-react";

import Mock from "@/components/Mock";

/* =========================================================
   REUSABLE PROJECT IMAGE WITH OPEN CURSOR
========================================================= */

function ProjectImage({ p }) {
	const badge = useRef(null);

	const url = p.link?.trim();

	if (!url) {
		return <Mock p={p} />;
	}

	/* Cursor movement */

	function handlePointerMove(e) {
		if (e.pointerType !== "mouse") return;

		const cursor = badge.current;

		if (!cursor) return;

		const rect = e.currentTarget.getBoundingClientRect();

		const x = e.clientX - rect.left;

		const y = e.clientY - rect.top;

		cursor.style.transform = `
      translate3d(${x}px, ${y}px, 0)
      translate(-50%, -50%)
    `;

		cursor.style.opacity = "1";
	}

	/* Hide cursor */

	function handlePointerLeave() {
		if (badge.current) {
			badge.current.style.opacity = "0";
		}
	}

	return (
		<a
			href={url}
			target="_blank"
			rel="noopener noreferrer"
			aria-label={`Open ${p.title} website in a new tab`}
			onPointerMove={handlePointerMove}
			onPointerLeave={handlePointerLeave}
			className="
        group/image

        relative
        block
        overflow-hidden
        rounded-2xl

        [@media(hover:hover)]:cursor-none

        [&_.mock]:aspect-video
        [&_.mock]:rounded-2xl

        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-amber-500
      "
		>
			{/* Existing desktop and mobile mockup */}

			<Mock p={p} />

			{/* Hover dark overlay */}

			<span
				aria-hidden="true"
				className="
          pointer-events-none
          absolute inset-0
          z-10

          rounded-2xl
          bg-black/0

          transition-colors
          duration-[400ms]

          [@media(hover:hover)]:group-hover/image:bg-black/20

          motion-reduce:transition-none
        "
			/>

			{/* Yellow OPEN cursor */}

			<span
				ref={badge}
				aria-hidden="true"
				className="
          pointer-events-none

          absolute left-0 top-0
          z-20

          grid
          h-[74px]
          w-[74px]
          place-items-center

          rounded-full
          bg-[#FBAF01]

          text-[12px]
          font-extrabold
          uppercase
          tracking-[0.15em]
          text-black

          opacity-0

          shadow-[0_8px_30px_rgba(0,0,0,0.18)]

          will-change-transform

          transition-opacity
          duration-200

          motion-reduce:transition-none
          [@media(hover:none)]:hidden
        "
			>
				OPEN
			</span>

			{/* Mobile external link indicator */}

			<span
				aria-hidden="true"
				className="
          pointer-events-none

          absolute bottom-3 right-3
          z-20

          hidden
          h-9 w-9
          place-items-center

          rounded-full
          bg-black/80
          text-white

          backdrop-blur-md

          [@media(hover:none)]:grid
        "
			>
				<ArrowUpRight size={17} />
			</span>
		</a>
	);
}

/* =========================================================
   REUSABLE PROJECT PREVIEW MODAL
========================================================= */

function ProjectPreview({ p }) {
	return (
		<Dialog.Root>
			{/* =====================================
          VIEW LIVE BUTTON
      ===================================== */}

			<Dialog.Trigger
				className="
          group/live

          inline-flex
          shrink-0
          cursor-pointer
          items-center
          justify-center
          gap-2

          rounded-full

          border
          border-solid
          border-white/20

          bg-transparent

          px-4 py-2.5

          text-xs
          font-bold
          text-white

          transition-all
          duration-300

          hover:border-[#FBAF01]
          hover:bg-[#FBAF01]
          hover:text-black

          active:scale-95

          focus-visible:outline
          focus-visible:outline-2
          focus-visible:outline-offset-4
          focus-visible:outline-[#FBAF01]

          max-[501px]:px-3
          max-[501px]:py-2
          max-[501px]:text-[11px]
        "
			>
				View live
				<ArrowUpRight
					size={15}
					className="
            text-[#FBAF01]

            transition-all
            duration-300

            group-hover/live:-translate-y-0.5
            group-hover/live:translate-x-0.5
            group-hover/live:text-black
          "
				/>
			</Dialog.Trigger>

			{/* =====================================
          MODAL PORTAL
      ===================================== */}

			<Dialog.Portal>
				{/* Background Overlay */}

				<Dialog.Overlay
					className="
            fixed inset-0
            z-[9998]

            bg-black/65
            backdrop-blur-[8px]
          "
				/>

				{/* Centered Project Card */}

				<Dialog.Content
					className="
            fixed
            left-1/2
            top-1/2
            z-[9999]

            w-[min(92vw,800px)]
            max-h-[92dvh]

            overflow-y-auto
            overscroll-contain

            rounded-[26px]

            border
            border-solid
            border-black/[0.06]

            bg-white
            p-2

            text-[#101010]

            shadow-[0_30px_100px_rgba(0,0,0,0.35)]

            outline-none

            [transform:translate(-50%,-50%)]

            [scrollbar-width:thin]

            max-[501px]:w-[94vw]
            max-[501px]:rounded-[20px]
          "
				>
					{/* =================================
              CLOSE BUTTON
          ================================= */}

					<Dialog.Close
						aria-label="Close project preview"
						className="
              group/close

              absolute
              right-4 top-4
              z-30

              grid
              h-11 w-11
              cursor-pointer
              place-items-center

              rounded-full

              border
              border-solid
              border-white/20

              bg-black/85
              text-white

              shadow-lg
              backdrop-blur-md

              transition-all
              duration-300

              hover:border-[#FBAF01]
              hover:bg-[#FBAF01]
              hover:text-black

              active:scale-90

              focus-visible:outline
              focus-visible:outline-2
              focus-visible:outline-[#FBAF01]

              max-[501px]:right-3
              max-[501px]:top-3
              max-[501px]:h-9
              max-[501px]:w-9
            "
					>
						<X
							size={21}
							strokeWidth={2}
							className="
                transition-transform
                duration-300
                group-hover/close:rotate-90

                motion-reduce:transform-none
              "
						/>
					</Dialog.Close>

					{/* =================================
              PROJECT IMAGE
          ================================= */}

					<div
						className="
    overflow-hidden rounded-2xl
    [&_.mock]:!aspect-auto
    [&_.mock]:!h-[320px]
    max-[801px]:[&_.mock]:!h-[240px]
    max-[501px]:[&_.mock]:!h-[180px]
  "
					>
						<ProjectImage p={p} />
					</div>

					{/* =================================
              PROJECT INFORMATION
          ================================= */}

					<div
						className="
              px-5 pb-2 pt-3

              sm:px-7
              sm:pb-2
              sm:pt-4

              max-[501px]:px-3
              max-[501px]:pb-2
              max-[501px]:pt-3
            "
					>
						{/* Industry */}

						<div className="mb-3 flex items-center gap-2.5">
							<span
								aria-hidden="true"
								className="
                  h-[3px] w-7
                  rounded-full
                  bg-[#FBAF01]
                "
							/>

							<span
								className="
                  text-[11px]
                  font-extrabold
                  uppercase
                  tracking-[0.15em]
                  text-[#916000]
                "
							>
								{p.industry}
							</span>
						</div>

						{/* Project Name */}

						<Dialog.Title
							className="
                !m-0

                !text-[clamp(24px,3vw,38px)]
                !font-extrabold
                !leading-[1.15]
                !tracking-[-0.045em]

                !text-[#101010]
              "
						>
							{p.title}
						</Dialog.Title>

						{/* =========================================
    WEBSITE FEATURES
========================================= */}

						{p.features?.length > 0 && (
							<div
								className="
      mt-2
      flex flex-wrap
      items-center gap-2
    "
							>
								{p.features.map((feature) => (
									<span
										key={feature}
										className="
          inline-flex
          items-center
          gap-2

          rounded-full

          border
          border-solid
          border-black/[0.07]

          bg-[#F7F6F2]

          px-3 py-1

          text-[11px]
          font-semibold
          text-[#494949]

          transition-all
          duration-300
          ease-out

          hover:border-[#FBAF01]/40
          hover:bg-[#FFF7DF]
          hover:text-[#101010]

          sm:text-xs

          motion-reduce:transition-none
        "
									>
										{/* Golden indicator */}

										<span
											aria-hidden="true"
											className="
            h-1.5 w-1.5
            shrink-0
            rounded-full
            bg-[#FBAF01]
          "
										/>

										{feature}
									</span>
								))}
							</div>
						)}

						{/* Project Description */}

						<Dialog.Description
							className="
                !mb-0 !mt-2

                !max-w-[75ch]

                !text-[15px]
                !font-medium
                !leading-[1.8]
                !tracking-[-0.01em]

                !text-[#626262]

                max-[501px]:!text-[14px]
              "
						>
							{p.description}
						</Dialog.Description>

						{/* =================================
                PROJECT ACTIONS
            ================================= */}

						<div
							className="
                mt-2
                flex flex-wrap
                items-center
                justify-between
                gap-4

                border-0
                border-t
                border-solid
                border-black/10

                pt-2
              "
						>
							{/* Visit Website */}

							<a
								href={p.link}
								target="_blank"
								rel="noopener noreferrer"
								className="
                  group/visit

                  inline-flex
                  items-center
                  justify-center
                  gap-3

                  rounded-full
                  bg-[#FBAF01]

                  px-6 py-3.5

                  text-sm
                  font-bold
                  text-black

                  transition-all
                  duration-300

                  hover:-translate-y-0.5
                  hover:bg-[#101010]
                  hover:text-white

                  hover:shadow-[0_8px_24px_rgba(0,0,0,0.15)]

                  active:scale-95

                  max-[501px]:w-full
                "
							>
								Visit Website
								<ArrowUpRight
									size={18}
									className="
                    transition-transform
                    duration-300

                    group-hover/visit:-translate-y-0.5
                    group-hover/visit:translate-x-0.5
                  "
								/>
							</a>

							{/* External link information */}

							<span
								className="
                  text-xs
                  font-medium
                  text-neutral-500

                  max-[501px]:hidden
                "
							>
								Opens in a new tab
							</span>
						</div>
					</div>
				</Dialog.Content>
			</Dialog.Portal>
		</Dialog.Root>
	);
}

/* =========================================================
   MAIN PROJECT GRID
========================================================= */

export default function Grid({ list }) {
	return (
		<div
			className="
        my-8

        grid
        grid-cols-1
        gap-5

        min-[801px]:grid-cols-2

        lg:gap-7
      "
		>
			{list.map((p) => (
				<article
					key={p.slug}
					className="
            group/card

            min-w-0
            overflow-hidden

            rounded-[22px]

            border
            border-solid
            border-white/10

            bg-[#161616]
            p-2

            text-white

            shadow-sm

            transition-[border-color,box-shadow]
            duration-300

            hover:border-[#FBAF01]/60

            hover:shadow-[0_12px_35px_rgba(0,0,0,0.13)]

            max-[501px]:rounded-[18px]
          "
				>
					{/* Project Preview */}

					<ProjectImage p={p} />

					{/* Project Information */}

					<div
						className="
              flex
              items-center
              justify-between
              gap-3

              px-2 pt-2

              sm:px-4
            "
					>
						<div className="min-w-0">
							{/* Industry */}

							<span
								className="
                  block

                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.13em]

                  text-[#FAD798]

                  sm:text-xs
                "
							>
								{p.industry}
							</span>

							{/* Project Name */}

							<h3
								className="
                 !mb-0 !mt-1

		!text-xl
		!font-bold
		!leading-tight
		!tracking-[-0.025em]

		!text-white

		transition-colors
		duration-300

		group-hover/card:!text-[#FBAF01]

		max-[801px]:!text-base
		max-[640px]:!text-sm
		max-[501px]:!text-[13px]
                "
							>
								{p.title}
							</h3>
						</div>

						{/* View Live Modal Trigger */}

						{p.link?.trim() && <ProjectPreview p={p} />}
					</div>
				</article>
			))}
		</div>
	);
}
