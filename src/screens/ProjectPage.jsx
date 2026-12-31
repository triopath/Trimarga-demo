import PageContainer from "@/components/PageContainer";
import Button from "@/components/Button";
import Heading from "@/components/Heading";
import Close from "@/components/Close";
import Mock from "@/components/Mock";
import Link from "next/link";
import { media, types } from "../data/site";
export default function ProjectPage({ p }) {
  return (
    <>
      <PageContainer spaced>
        <Link href="/work">← Our Work</Link>
        <Heading
          tag={types[p.type] + " / " + p.industry}
          title={p.title}
          body={p.description}
        />
        <Mock p={p} />
        <div className="sectionSpace py-[clamp(48px,6vw,98px)] two grid grid-cols-1 items-start gap-6 min-[801px]:grid-cols-2 min-[801px]:gap-[7%]">
          <h2>Project scope</h2>
          <div>
            <p>{p.scope}</p>
            <div className="actions mt-[30px] flex flex-wrap items-center gap-3.5 max-[801px]:mt-[22px] max-[801px]:gap-2.5">
              {p.link && <Button to={p.link}>{p.label}</Button>}
              {p.social && (
                <Button quiet to={p.social}>
                  Instagram
                </Button>
              )}
            </div>
          </div>
        </div>
        <div className="gallery">
          {p.gallery.map((g) => (
            <figure key={g.file}>
              <a href={media(g.file)}>
                <img loading="lazy" src={media(g.file)} alt={g.caption} />
              </a>
              <figcaption>{g.caption}</figcaption>
            </figure>
          ))}
          {p.video && (
            <figure>
              <video
                aria-label={p.title + " closing frame animation"}
                controls
                playsInline
                preload="none"
                poster={media(p.poster)}
                src={media(p.video)}
              />
              <figcaption>
                Signature Events · Closing sequence for a vertical reel (silent
                preview)
              </figcaption>
            </figure>
          )}
        </div>
        {p.metrics.map((m) => (
          <p key={m.label}>
            {m.label} · {m.source}, {m.date}
          </p>
        ))}
      </PageContainer>
      <Close />
    </>
  );
}
