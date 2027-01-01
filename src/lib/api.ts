const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL;

if (process.env.NODE_ENV === "production" && !configuredApiUrl) {
  throw new Error("NEXT_PUBLIC_API_URL must be configured for production.");
}

export const API_BASE_URL = (configuredApiUrl || "http://localhost:5000").replace(
  /\/$/,
  "",
);
