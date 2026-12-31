import { Layers } from "lucide-react";
import { media } from "../data/site";
export default function Mock({ p }) {
  const mobile = p.gallery.find((x) => x.caption.includes("Mobile"));
  return (
    <div className={"mock " + p.slug}>
      {p.cover ? (
        <>
          <img
            loading="lazy"
            src={media(p.cover)}
            alt={p.title + " project preview"}
          />
          {mobile && (
            <img
              className="phone"
              loading="lazy"
              src={media(mobile.file)}
              alt={mobile.caption}
            />
          )}
        </>
      ) : (
        <div className="pending">
          <Layers />
          <b>{p.industry}</b>Artwork pending approval
        </div>
      )}
    </div>
  );
}
