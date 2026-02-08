export async function POST(req) {
  const { email, amount } = await req.json();

  const res = await fetch(
    "https://api.paystack.co/transaction/initialize",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.PAYSTACK_SECRET_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        amount: amount * 100,
      }),
    }
  );

  const data = await res.json();
  return Response.json({ access_code: data.data.access_code });
}
