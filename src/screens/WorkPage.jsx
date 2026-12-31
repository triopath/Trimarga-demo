import PageContainer from "@/components/PageContainer";
import WorkHero from "@/components/WorkHero";
import WorkFilterChips from "@/components/WorkFilterChips";
import Close from "@/components/Close";
import Grid from "@/components/Grid";
import Showcase from "@/components/Showcase";

import { projects, filters } from "../data/site";

export default function WorkPage({ requested }) {
	const availableFilters = filters.filter((f) => f !== "Concept Demos");
	const filter = availableFilters.includes(requested) ? requested : "All Work";

	const results = projects.filter(
		(p) => filter === "All Work" || p.tags.includes(filter),
	);

	const mediaOnly = ["Branding", "Video"].includes(filter);

	return (
		<>
			<PageContainer>
				<WorkHero key={filter} projects={projects} filter={filter} />

				<WorkFilterChips filters={availableFilters} activeFilter={filter} />

				{!mediaOnly && (
					<section className="pb-10 sm:pb-12 lg:pb-16">
						{results.length > 0 ? (
							<Grid list={results} />
						) : (
							<p className="mt-8 text-center text-neutral-500">
								No projects available in this category yet.
							</p>
						)}
					</section>
				)}

				{(mediaOnly || filter === "All Work") && (
					<Showcase
						key={`showcase-${filter}`}
						projects={projects}
						mode={filter}
					/>
				)}
			</PageContainer>

			<Close />
		</>
	);
}
