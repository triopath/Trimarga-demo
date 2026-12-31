import copy from "../copy.json";
import Hero from "@/components/Hero";
import CardSwap from "@/components/CardSwap";
import SelectedWork from "@/components/SelectedWork";
import WhyTrimarga from "@/components/WhyTrimarga";
import Process from "@/components/Process";
import Industries from "@/components/Industries";
import ServiceOptions from "@/components/ServiceOptions";
import FAQ from "@/components/FAQ";
import Close from "@/components/Close";
import HomeStage, { DarkPanel } from "@/components/HomeStage";

export default function HomePage() {
	return (
		<>
			<HomeStage>
				<Hero />
			</HomeStage>
			<DarkPanel>
				<CardSwap items={copy.pillars} />
			</DarkPanel>
			<SelectedWork />
			<WhyTrimarga />
			<Process />
			<DarkPanel>
				<Industries />
			</DarkPanel>
			<ServiceOptions />
			<FAQ />
			<Close />
		</>
	);
}
