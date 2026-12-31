import LegalPage from "@/screens/LegalPage";
import { pageMeta } from "@/routes/metadata";
export const metadata = pageMeta("/terms");
export default function Page() {
  return <LegalPage path="/terms" />;
}
