import GiftCard from "@/components/GiftCard";

export default function GiftCards() {
  return (
    <main style={{ padding: 40, display: "grid", gap: 20 }}>
      <GiftCard name="Amazon Gift Card" price={5000} />
      <GiftCard name="Apple Gift Card" price={10000} />
      <GiftCard name="Steam Gift Card" price={7000} />
    </main>
  );
}
