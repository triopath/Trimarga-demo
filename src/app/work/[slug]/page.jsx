import { notFound } from "next/navigation";
import ProjectPage from "@/screens/ProjectPage";
import { projects } from "@/data/site";
import { pageMeta } from "@/routes/metadata";
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }) {
  return pageMeta("/work/" + (await params).slug);
}
export default async function Page({ params }) {
  const { slug } = await params;
  const item = projects.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return <ProjectPage p={item} />;
}
