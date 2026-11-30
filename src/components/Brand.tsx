import Link from "next/link";

export default function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Selah Consulting home">
      <span className="brandmark" aria-hidden="true" />
      <span>
        <b>SELAH</b>
        <small>Consulting</small>
      </span>
    </Link>
  );
}
