import { config } from "dotenv";

config();

const {
  JWT_SECRET,
  SPOTIFY_CLIENT_ID,
  SPOTIFY_REDIRECT_URI,
  SPOTIFY_CLIENT_ID_SECRET,
} = process.env;

type IConfig = {
  JWT_SECRET: string;
  CLIENT_ID: string;
  CLIENT_SECRET: string;
  CLIENT_REDIRECT_URL: string;
  CLIENT_AUTH_CODE: string | null;
};

export const serverConfigs: IConfig = {
  JWT_SECRET: JWT_SECRET!,

  CLIENT_ID: SPOTIFY_CLIENT_ID!,
  CLIENT_SECRET: SPOTIFY_CLIENT_ID_SECRET!,
  CLIENT_REDIRECT_URL: SPOTIFY_REDIRECT_URI!,

  CLIENT_AUTH_CODE: null!,
};
