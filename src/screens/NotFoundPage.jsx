import PageContainer from "@/components/PageContainer";
import Button from "@/components/Button";
export default function NotFoundPage() {
  return (
    <PageContainer spaced>
      <h1>Page not found</h1>
      <Button to="/">Back home</Button>
    </PageContainer>
  );
}
