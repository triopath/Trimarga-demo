import { live } from "@/data/site";
export default function WorkLayout({ children }) {
  return (
    <>
      {!live && (
        <aside>
          Private review · Project scope, status and media permissions pending
          approval
        </aside>
      )}
      {children}
    </>
  );
}
