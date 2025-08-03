import axios from "axios";
import { Injectable, HttpException, HttpStatus } from "@nestjs/common";

import { serverConfigs } from "config";

@Injectable()
export class SpotifyAuthService {
  private accessToken: string | null = null;
  private refreshToken: string | null = null;

  async getAccessToken(): Promise<string> {
    if (this.accessToken) return this.accessToken;

    try {
      const url = "https://accounts.spotify.com/api/token";
      const params = new URLSearchParams();

      console.log(serverConfigs);

      if (serverConfigs.CLIENT_AUTH_CODE) {
        params.append("grant_type", "authorization_code");
        params.append("code", serverConfigs.CLIENT_AUTH_CODE);
        params.append("redirect_uri", serverConfigs.CLIENT_REDIRECT_URL!);
      } else {
        params.append("grant_type", "client_credentials");
      }

      const response = await axios.post(url, params, {
        headers: {
          Authorization: `Basic ${Buffer.from(
            `${serverConfigs.CLIENT_ID}:${serverConfigs.CLIENT_SECRET}`
          ).toString("base64")}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      this.accessToken = response.data.access_token;
      this.refreshToken = response.data.refresh_token;

      setTimeout(() => {
        this.accessToken = null;
      }, response.data.expires_in * 1000);

      return this.accessToken!;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        console.error("Error response from Spotify:", error.response?.data);
      }
      console.error("Error fetching Spotify access token:", error);
      throw new HttpException(
        "Failed to fetch Spotify access token",
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }

  async refreshAccessToken(): Promise<string> {
    try {
      const url = "https://accounts.spotify.com/api/token";
      const params = new URLSearchParams();

      params.append("grant_type", "refresh_token");
      params.append("refresh_token", this.refreshToken!);

      const response = await axios.post(url, params, {
        headers: {
          Authorization: `Basic ${Buffer.from(
            `${serverConfigs.CLIENT_ID}:${serverConfigs.CLIENT_SECRET}`
          ).toString("base64")}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
      });

      this.accessToken = response.data.access_token;

      setTimeout(() => {
        this.accessToken = null;
      }, response.data.expires_in * 1000);

      return this.accessToken!;
    } catch (error) {
      console.error("Error refreshing Spotify access token:", error);
      throw new HttpException(
        "Failed to refresh Spotify access token",
        HttpStatus.INTERNAL_SERVER_ERROR
      );
    }
  }
}
