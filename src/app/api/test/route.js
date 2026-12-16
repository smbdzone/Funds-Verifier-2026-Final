// Retired: leftover test endpoint that publicly returned saved Stripe
// payment-method details. Nothing in the app uses it.
export async function GET() {
  return new Response(JSON.stringify({ error: 'Not found' }), {
    status: 404,
    headers: { 'Content-Type': 'application/json' },
  })
}
