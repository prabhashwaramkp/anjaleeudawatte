import type { NextConfig } from "next";
const headers = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
];
const config: NextConfig = { headers: async () => [{ source: "/(.*)", headers }] };
export default config;
