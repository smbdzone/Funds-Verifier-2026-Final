// Retired: this unauthenticated copy accepted any amount and email.
// Payment intents are created only by the backend (POST {API}/create-payment-intent),
// which requires login and validates the amount. PaymentModal calls the backend.
export async function POST() {
  return new Response(
    JSON.stringify({ error: 'This endpoint has moved to the backend API.' }),
    { status: 410, headers: { 'Content-Type': 'application/json' } },
  )
}
