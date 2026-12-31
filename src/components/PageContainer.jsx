export default function PageContainer({
	as: Element = "div",
	spaced = false,
	className = "",
	children,
	...props
}) {
	return (
		<Element
			className={`mx-auto w-[min(1320px,88%)] max-[801px]:w-[89%] ${spaced ? "sectionSpace py-[clamp(40px,6vw,80px)]" : ""} ${className}`}
			{...props}
		>
			{children}
		</Element>
	);
}
