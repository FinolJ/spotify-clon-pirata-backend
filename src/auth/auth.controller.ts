import { Controller, Get, Query, Redirect } from "@nestjs/common";
import { serverConfigs } from "config";

@Controller("auth")
export class AuthController {
  @Get("login")
  @Redirect()
  login() {
    const scopes = encodeURIComponent("user-read-private user-read-email");

    const url = `https://accounts.spotify.com/authorize?response_type=code&client_id=${serverConfigs.CLIENT_ID}&scope=${scopes}&redirect_uri=${serverConfigs.CLIENT_REDIRECT_URL}`;

    return { url };
  }

  @Get("callback")
  callback(@Query("code") code: string) {
    serverConfigs.CLIENT_AUTH_CODE = code;
    return { message: "Authorization code received", code };
  }
}
