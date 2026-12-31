import LegalPage from "@/screens/LegalPage";
import { pageMeta } from "@/routes/metadata";
export const metadata = pageMeta("/privacy");
export default function Page() {
  return <LegalPage path="/privacy" />;
}
