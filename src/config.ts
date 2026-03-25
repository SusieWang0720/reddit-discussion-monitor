import dotenv from "dotenv";

dotenv.config();

export interface AppConfig {
  clientId: string;
  clientSecret: string;
  userAgent: string;
}

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(
      `Missing required environment variable: ${key}. ` +
        `Copy .env.example to .env and fill in your Reddit API credentials.`
    );
  }
  return value;
}

export function loadConfig(): AppConfig {
  return {
    clientId: requireEnv("REDDIT_CLIENT_ID"),
    clientSecret: requireEnv("REDDIT_CLIENT_SECRET"),
    userAgent:
      process.env.REDDIT_USER_AGENT || "reddit-discussion-monitor/0.1.0",
  };
}
