import Visual from "@/components/Visual";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
export default function ServiceCard({ s }) {
  return (
    <Link
      className="service flex flex-col items-start rounded-[22px] border border-solid border-[var(--line)] bg-white p-2.5 pb-[22px] transition-all duration-[400ms] hover:shadow-[0_12px_30px_#15100013]"
      href={"/services/" + s.slug}
    >
      <Visual s={s} />
      <h3>{s.title}</h3>
      <p>{s.description}</p>
      <strong>
        Explore service <ArrowRight size={17} />
      </strong>
    </Link>
  );
}
