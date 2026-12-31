import Tag from "@/components/Tag";
export default function Heading({ tag, title, body, children }) {
  return (
    <div className="heading py-[clamp(48px,6vw,98px)]">
      <Tag>{tag}</Tag>
      <h1>{title}</h1>
      {body && <p>{body}</p>}
      {children}
    </div>
  );
}
