import axios, { AxiosInstance } from "axios";
import { AppConfig } from "./config";

const TOKEN_URL = "https://www.reddit.com/api/v1/access_token";
const API_BASE = "https://oauth.reddit.com";

interface TokenResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
}

export class RedditClient {
  private config: AppConfig;
  private api: AxiosInstance;
  private accessToken: string | null = null;
  private tokenExpiresAt = 0;

  constructor(config: AppConfig) {
    this.config = config;
    this.api = axios.create({
      baseURL: API_BASE,
      headers: { "User-Agent": config.userAgent },
    });
  }

  /**
   * Obtain an application-only OAuth2 token using client credentials.
   * This grants read-only access to public Reddit data.
   */
  private async authenticate(): Promise<void> {
    const params = new URLSearchParams({
      grant_type: "client_credentials",
    });

    const response = await axios.post<TokenResponse>(TOKEN_URL, params, {
      auth: {
        username: this.config.clientId,
        password: this.config.clientSecret,
      },
      headers: {
        "User-Agent": this.config.userAgent,
        "Content-Type": "application/x-www-form-urlencoded",
      },
    });

    this.accessToken = response.data.access_token;
    this.tokenExpiresAt = Date.now() + response.data.expires_in * 1000 - 60_000;
  }

  private async ensureAuth(): Promise<void> {
    if (!this.accessToken || Date.now() >= this.tokenExpiresAt) {
      await this.authenticate();
    }
  }

  async get<T>(endpoint: string, params?: Record<string, string>): Promise<T> {
    await this.ensureAuth();

    const response = await this.api.get<T>(endpoint, {
      params,
      headers: {
        Authorization: `Bearer ${this.accessToken}`,
      },
    });

    return response.data;
  }
}
