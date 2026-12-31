import PageContainer from "@/components/PageContainer";
import catalog from "../catalog.json";
export default function LegalPage({ path }) {
  return (
    <PageContainer spaced>
      <h1>{path === "/privacy" ? "Privacy Policy" : "Terms"}</h1>
      <p
        style={{
          whiteSpace: "pre-line",
        }}
      >
        {catalog[path.slice(1)] ||
          "Private review only. Approved policy text is pending."}
      </p>
    </PageContainer>
  );
}
