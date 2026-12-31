import PageContainer from "@/components/PageContainer";
import Heading from "@/components/Heading";
import Close from "@/components/Close";
import ServiceCard from "@/components/ServiceCard";
import Link from "next/link";
import { services, groups } from "../data/site";
export default function ServicesPage() {
  return (
    <>
      <PageContainer>
        <Heading
          tag="Services"
          title={
            <>
              What do you want to <mark>achieve?</mark>
            </>
          }
          body="Choose a starting point. Explore what each service includes, see how it works and request a consultation for that service."
        />
        <div className="chips mt-[30px] flex flex-wrap items-center gap-3.5 max-[801px]:gap-2">
          {groups.map((g) => (
            <Link key={g} href={"#" + g}>
              {g}
            </Link>
          ))}
        </div>
        {groups.map((g) => (
          <section
            key={g}
            id={g}
            className="sectionSpace py-[clamp(48px,6vw,98px)]"
          >
            <div className="categoryIntro">
              <h2>{g}</h2>
              <p>
                {
                  [
                    "Give customers a faster way to browse, book or buy. Give your team better tools to run the business.",
                    "Reach people who are searching for what you offer and track which campaigns bring enquiries.",
                    "Make your brand recognizable across a storefront, a social feed and a sales presentation.",
                    "Set up your website, business profile and social channels as one coordinated launch.",
                  ][groups.indexOf(g)]
                }
              </p>
            </div>
            <div className="cols mt-[35px] grid grid-cols-1 gap-[18px] min-[801px]:grid-cols-2 min-[801px]:gap-6 min-[1051px]:grid-cols-3">
              {services
                .filter((s) => s.pillar === g)
                .map((s) => (
                  <ServiceCard key={s.slug} s={s} />
                ))}
            </div>
          </section>
        ))}
      </PageContainer>
      <Close />
    </>
  );
}
