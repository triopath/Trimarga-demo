import PageContainer from "@/components/PageContainer";
import Button from "@/components/Button";
import Tag from "@/components/Tag";
import Showcase from "@/components/Showcase";
import copy from "../copy.json";
import CircularGallery from "@/components/CircularGallery";
import { projects, types } from "../data/site";

export default function SelectedWork() {
	return (
		<PageContainer as="section" spaced>
			<Tag>Selected projects</Tag>
			<div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
				<h2 className="w-full max-w-none">Work that brings ideas to life.</h2>
				<Button quiet to="/work" className="w-fit shrink-0">
					Explore Our Portfolio
				</Button>
			</div>
			<p>{copy.intro}</p>
			<CircularGallery projects={projects} types={types} />
			<Showcase projects={projects} />
		</PageContainer>
	);
}
