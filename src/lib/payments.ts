// Stripe Payment Links — create in dashboard.stripe.com → Payment Links,
// then paste the URLs here. Success URL: https://stillpoint.stickaroundlife.shop/app

export const STRIPE_LINKS = {
  pro: 'https://buy.stripe.com/6oUfZidni1ao2KN8v06AM02',
  proAnnual: 'https://buy.stripe.com/cNi14odnicT6gBDeTo6AM03',
  pass: 'https://buy.stripe.com/5kQfZigzu5qE0CF26C6AM09',
  passAnnual: 'https://buy.stripe.com/00waEYdnicT64SV7qW6AM0a',
} as const

export const paymentsReady = !Object.values(STRIPE_LINKS).some((u) =>
  u.includes('REPLACE_'),
)
