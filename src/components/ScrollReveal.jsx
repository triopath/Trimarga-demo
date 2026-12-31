"use client";

import { useEffect, useRef, useState } from "react";

export default function ScrollReveal({
	children,
	className = "",
	delay = 0,
	duration = 900,
	distance = 65,
	threshold = 0.12,
	once = true,
}) {
	const elementRef = useRef(null);
	const [visible, setVisible] = useState(false);

	useEffect(() => {
		const element = elementRef.current;

		if (!element) return;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting) {
					setVisible(true);

					if (once) {
						observer.unobserve(element);
					}
				} else if (!once && entry.boundingClientRect.top > 0) {
					setVisible(false);
				}
			},
			{
				threshold,
				rootMargin: "0px 0px -5% 0px",
			},
		);

		observer.observe(element);

		return () => observer.disconnect();
	}, [threshold, once]);

	return (
		<div ref={elementRef} className={`min-w-0 ${className}`}>
			<div
				style={{
					"--reveal-distance": `${distance}px`,
					transitionDuration: `${duration}ms`,
					transitionDelay: visible ? `${delay}ms` : "0ms",
				}}
				className={`
					transition-[transform,opacity]
					ease-[cubic-bezier(0.22,1,0.36,1)]

					motion-reduce:!transform-none
					motion-reduce:!opacity-100
					motion-reduce:!transition-none

					${
						visible
							? `
								opacity-100
								[transform:translate3d(0,0,0)_scale(1)]
							`
							: `
								opacity-0
								[transform:translate3d(0,var(--reveal-distance),0)_scale(0.98)]
							`
					}
				`}
			>
				{children}
			</div>
		</div>
	);
}
