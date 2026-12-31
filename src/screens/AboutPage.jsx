import PageContainer from "@/components/PageContainer";
import Tag from "@/components/Tag";
import FAQ from "@/components/FAQ";
import Close from "@/components/Close";
import copy from "../copy.json";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { parent } from "../data/site";
const questions = [
  [
    "Is Trimarga a recruitment agency?",
    "Triopath Careers works in careers and talent. Trimarga is the Triopath-backed team that helps businesses build websites, develop their brands and reach customers. For job enquiries, visit Triopath Careers.",
  ],
  [
    "Can you work with our current website or designer?",
    "Yes. Share what you already have and what you want to improve. We can scope a specific change, such as a landing page or a new visual identity, and agree who will handle each part.",
  ],
  [
    "How do you decide which service to start with?",
    "We start with the action you want a customer to take. If people cannot find your business, we check local search visibility. If they visit your site but rarely enquire, we look at the offer, page and contact flow.",
  ],
  [
    "Do we have to commit to a monthly plan?",
    "You can start with one project. Ongoing plans suit work that needs regular updates, such as campaigns, content and search optimization.",
  ],
  [
    "How do you work across India and the USA?",
    "Choose your time zone and a preferred call, WhatsApp or Google Meet slot in the consultation form. We confirm the time before the meeting.",
  ],
];
export default function AboutPage() {
  return (
    <>
      <PageContainer as="section" spaced className="story">
        <div>
          <Tag>Who we are</Tag>
          <h1>
            Three disciplines.
            <br />
            <em>One shared vision.</em>
          </h1>
          <p>
            We’re Trimarga, a team of designers, developers and marketers
            helping businesses in India and the USA turn online visits into
            calls, bookings and sales.
          </p>
          <Link href="/work" className="button">
            See our work <ArrowUpRight size={17} />
          </Link>
        </div>
        <div
          className="trinity"
          aria-label="Technology, marketing and creativity"
        >
          <i />
          <i />
          <i />
          <img src="/image/trimarga-symbol.webp" alt="Trimarga" />
          <span>Technology</span>
          <span>Marketing</span>
          <span>Creativity</span>
        </div>
      </PageContainer>
      <section className="cream bg-[var(--bone)]">
        <PageContainer spaced className="story">
          <div>
            <Tag>Our roots</Tag>
            <h2>How Trimarga and Triopath fit together</h2>
          </div>
          <div>
            <h3>Triopath Careers</h3>
            <p>
              Triopath began in India with a focus on careers and talent. Its
              work connects people with professional opportunities.
            </p>
            <hr />
            <h3>Trimarga Business Growth Partners</h3>
            <p>
              Trimarga is Triopath’s business growth and digital solutions
              initiative. We work with founders, local businesses and growing
              brands on the customer side of their business, from the first
              search to the first enquiry.
            </p>
            <a className="sourceLink" href={parent}>
              Visit Triopath Careers <ArrowUpRight size={16} />
            </a>
          </div>
        </PageContainer>
      </section>
      <PageContainer as="section" spaced>
        <Tag>Why choose Trimarga?</Tag>
        <h2>One team follows the customer journey.</h2>
        <p>
          For a restaurant, that might mean getting the opening hours right on
          Google, making the menu easy to read on a phone and putting the
          booking button where guests need it. Our team can plan, design and
          build each step together.
        </p>
        <div className="principles">
          {copy.values.map(([t, d], i) => (
            <article key={t}>
              <small>0{i + 1}</small>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </PageContainer>
      <FAQ items={questions} title="Working with Trimarga" />
      <Close />
    </>
  );
}
