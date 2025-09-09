import Link from "next/link";

export default function Header() {
  return (
    <header>
      <div className="logo">
        <Link href="/" style={{ fontWeight: "700", fontSize: "1.2rem", color: "#00b386" }}>
          Better Replica
        </Link>
      </div>
      <nav>
        <Link href="/">Home</Link>
        <Link href="/about-us">About Us</Link>
        <Link href="/mortgage-calculator">Calculator</Link>
        <Link href="/start">Start</Link>
      </nav>
    </header>
  );
}
