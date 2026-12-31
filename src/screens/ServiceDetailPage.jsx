import StructuredData from "@/components/StructuredData";
import PageContainer from "@/components/PageContainer";
import Button from "@/components/Button";
import Heading from "@/components/Heading";
import FAQ from "@/components/FAQ";
import Visual from "@/components/Visual";
import ServiceCard from "@/components/ServiceCard";
import Link from "next/link";
import { services } from "../data/site";
export default function ServiceDetailPage({ s }) {
  const cta = <Button to={"/contact?service=" + s.slug}>{s.cta}</Button>;
  return (
    <>
      <StructuredData service={s} />
      <PageContainer>
        <div className="two grid grid-cols-1 items-start gap-6 min-[801px]:grid-cols-2 min-[801px]:gap-[7%] sectionSpace py-[clamp(48px,6vw,98px)]">
          <div>
            <Link href={"/services#" + s.pillar}>← {s.pillar}</Link>
            <Heading tag={s.title} title={s.headline} body={s.details}>
              {cta}
            </Heading>
          </div>
          <Visual s={s} />
        </div>
        <section className="sectionSpace py-[clamp(48px,6vw,98px)]">
          <h2>What’s included</h2>
          <p className="scopeText">{s.deliverables}</p>
          {["meta-ads", "google-ads"].includes(s.slug) && (
            <p>Advertising spend is quoted separately.</p>
          )}
          {s.slug === "ai-search" && (
            <p>
              AEO means Answer Engine Optimization. GEO means Generative Engine
              Optimization. Rankings and mentions are never guaranteed.
            </p>
          )}
          {cta}
        </section>
        <section className="sectionSpace py-[clamp(48px,6vw,98px)]">
          <h2>Related services</h2>
          <div className="cols mt-[35px] grid grid-cols-1 gap-[18px] min-[801px]:grid-cols-2 min-[801px]:gap-6 min-[1051px]:grid-cols-3">
            {services
              .filter(
                (x) =>
                  x !== s &&
                  (s.pillar === "Integrated" || x.pillar === s.pillar),
              )
              .slice(0, 3)
              .map((x) => (
                <ServiceCard s={x} key={x.slug} />
              ))}
          </div>
        </section>
      </PageContainer>
      <FAQ />
    </>
  );
}
