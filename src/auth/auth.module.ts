import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { AuthService } from "./auth.service";
import { AuthGuard } from "./auth.guard";
import { SpotifyAuthService } from "./spotify-auth.service";
import { AuthController } from "./auth.controller";

import { serverConfigs } from "config";

@Module({
  imports: [
    JwtModule.register({
      secret: serverConfigs.JWT_SECRET || "defaultSecret",
      signOptions: { expiresIn: "7d" },
    }),
  ],
  providers: [AuthService, AuthGuard, SpotifyAuthService],
  exports: [JwtModule, AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
