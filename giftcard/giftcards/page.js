"use client";

import { useSearchParams, useRouter } from "next/navigation";
import PaystackPop from "@paystack/inline-js";

export default function Checkout() {
  const params = useSearchParams();
  const router = useRouter();

  const product = params.get("product");
  const price = Number(params.get("price"));

  async function pay(e) {
    e.preventDefault();
    const email = e.target.email.value;

    const res = await fetch("/api/init-transaction", {
      method: "POST",
      body: JSON.stringify({ email, amount: price }),
    });

    const { access_code } = await res.json();

    const popup = new PaystackPop();
    popup.resumeTransaction(access_code);

    popup.onSuccess(async (ref) => {
      await fetch("/api/verify-payment", {
        method: "POST",
        body: JSON.stringify({ reference: ref.reference }),
      });

      await fetch("/api/order-notification", {
        method: "POST",
        body: JSON.stringify({
          userEmail: email,
          product,
          amount: price,
          reference: ref.reference,
        }),
      });

      router.push("/success");
    });
  }

  return (
    <main style={{ padding: 40 }}>
      <h2>{product}</h2>
      <p>₦{price}</p>

      <form onSubmit={pay}>
        <label>Email</label>
        <input name="email" required />

        <label>Payment Method</label>
        <select required>
          <option>Bank Transfer</option>
        </select>

        <button type="submit">Proceed to Payment</button>
      </form>
    </main>
  );
}
