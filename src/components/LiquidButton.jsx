"use client";

import { forwardRef } from "react";

const LiquidButton = forwardRef(function LiquidButton(
	{ children, className = "", type = "button", active = false, ...props },
	ref,
) {
	return (
		<button
			{...props}
			ref={ref}
			type={type}
			data-active={active}
			className={`
        group/liquid
        relative isolate
        inline-flex shrink-0
        cursor-pointer items-center justify-center
        overflow-hidden
        whitespace-nowrap
        rounded-full
        border border-solid border-[#FBAF01]
        bg-[#101010]
        px-6 py-3.5
        text-sm font-semibold
        text-white
        transition-[color,box-shadow,transform]
        duration-300
        ease-out
        hover:shadow-[0_6px_24px_rgba(251,175,1,0.22)]
        active:scale-[0.97]
        focus-visible:outline
        focus-visible:outline-2
        focus-visible:outline-offset-4
        focus-visible:outline-[#FBAF01]
        disabled:pointer-events-none
        disabled:opacity-50
        motion-reduce:transition-none
        ${className}
      `}
		>
			{/* Liquid background */}

			<span
				aria-hidden="true"
				className="
          pointer-events-none
          absolute bottom-0 left-[-25%]
          h-[190%] w-[150%]
          rounded-t-[100%]
          bg-[#FBAF01]
          [transform:translate3d(0,101%,0)]
          transition-transform
          duration-[550ms]
          ease-[cubic-bezier(0.22,1,0.36,1)]
          [@media(hover:hover)]:group-hover/liquid:[transform:translate3d(0,0,0)]
          group-focus-visible/liquid:[transform:translate3d(0,0,0)]
          group-active/liquid:[transform:translate3d(0,0,0)]
          group-data-[active=true]/liquid:[transform:translate3d(0,0,0)]
          motion-reduce:transition-none
        "
			/>

			{/* Button content */}

			<span
				className="
          relative z-[1]
          inline-flex items-center justify-center gap-2
          text-white
          transition-colors
          duration-300
          ease-out
          [@media(hover:hover)]:group-hover/liquid:text-[#101010]
          group-focus-visible/liquid:text-[#101010]
          group-active/liquid:text-[#101010]
          group-data-[active=true]/liquid:text-[#101010]
          motion-reduce:transition-none
        "
			>
				{children}
			</span>
		</button>
	);
});

export default LiquidButton;
