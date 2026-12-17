import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Keep the "agent rules" block in AGENTS.md; no upgrade reminders for agents.
    agentUpgrade: false,
  },
};

export default nextConfig;
