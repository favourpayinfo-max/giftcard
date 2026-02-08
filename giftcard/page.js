import Link from "next/link";

export default function Home() {
  return (
    <main style={{ padding: 40 }}>
      <h1>Buy Gift Cards Instantly</h1>
      <p>Amazon, Apple, Steam & more.</p>

      <Link href="/giftcards">
        <button>Browse Gift Cards</button>
      </Link>
    </main>
  );
}
