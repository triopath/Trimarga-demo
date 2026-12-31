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
      <div className="row flex items-center justify-between gap-4 max-[801px]:flex-wrap max-[801px]:items-start">
        <h2>Work that brings ideas to life.</h2>
        <Button quiet to="/work">
          Explore Our Portfolio
        </Button>
      </div>
      <p>{copy.intro}</p>
      <CircularGallery projects={projects} types={types} />
      <Showcase projects={projects} />
    </PageContainer>
  );
}
