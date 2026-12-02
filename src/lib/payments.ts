// Stripe Payment Links — create in dashboard.stripe.com → Payment Links,
// then paste the URLs here. Success URL: https://stillpoint.stickaroundlife.shop/app

export const STRIPE_LINKS = {
  pro: 'https://buy.stripe.com/REPLACE_STILLPOINT_PRO',
  proAnnual: 'https://buy.stripe.com/REPLACE_STILLPOINT_PRO_ANNUAL',
  pass: 'https://buy.stripe.com/REPLACE_PASS_MONTHLY',
  passAnnual: 'https://buy.stripe.com/REPLACE_PASS_ANNUAL',
} as const

export const paymentsReady = !Object.values(STRIPE_LINKS).some((u) =>
  u.includes('REPLACE_'),
)
