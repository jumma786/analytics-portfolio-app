const requiredServerEnv = ["STRIPE_SECRET_KEY"] as const;

export function getRequiredServerEnv(name: (typeof requiredServerEnv)[number]) {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is not set. Add it to .env.local before using this feature.`);
  }

  return value;
}

export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
}