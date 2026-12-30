import Image from "next/image";

export const sections = ["Services", "Work", "About", "Contact"];

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Clarity One Studios">
      <span className="brand-mark">
        <Image src="/logo.png" alt="" width={126} height={84} />
      </span>
      <span>Clarity One <small>Studios</small></span>
    </a>
  );
}

export function Arrow() {
  return (
    <svg className="arrow" width="18" height="18" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 16 16 4M5 4h11v11" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
