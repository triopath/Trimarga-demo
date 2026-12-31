import WorkPage from "@/screens/WorkPage";
import { pageMeta } from "@/routes/metadata";
export const metadata = pageMeta("/work");
export default async function Page({ searchParams }) {
  return <WorkPage requested={(await searchParams).filter} />;
}
