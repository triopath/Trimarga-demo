import { notFound } from "next/navigation";
import ServiceDetailPage from "@/screens/ServiceDetailPage";
import { services } from "@/data/site";
import { pageMeta } from "@/routes/metadata";
export const dynamicParams = false;
export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }) {
  return pageMeta("/services/" + (await params).slug);
}
export default async function Page({ params }) {
  const { slug } = await params;
  const item = services.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <ServiceDetailPage s={item} />;
}
