import Link from "next/link";
export default function Logo() {
  return (
    <Link
      className="logo flex w-fit items-center gap-[7px]"
      href="/"
      aria-label="Trimarga home"
    >
      <img src="/image/trimarga-symbol.webp" width="41" height="37" alt="" />
      <img
        src="/image/trimarga-wordmark.png
        "
        width="157"
        height="32"
        alt="Trimarga"
      />
    </Link>
  );
}
