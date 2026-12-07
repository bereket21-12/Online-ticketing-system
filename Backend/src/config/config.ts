import * as dotenv from 'dotenv';
dotenv.config(); // 👈 Make sure this is at the top!

if (!process.env.JWT_SECRET || !process.env.SERVER_URL) {
  throw new Error(
    'Environment variables JWT_SECRET or SERVER_URL are not defined',
  );
}

export const JWT_SECRET = process.env.JWT_SECRET;
export const SERVER_URL = process.env.SERVER_URL;

// Comma-separated list of allowed CORS origins (defaults to the local frontend).
export const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:3000';

// Token lifetimes. Access tokens are intentionally short-lived; refresh tokens
// are longer-lived and are re-issued on every refresh.
export const ACCESS_TOKEN_TTL = process.env.ACCESS_TOKEN_TTL || '15m';
export const REFRESH_TOKEN_TTL = process.env.REFRESH_TOKEN_TTL || '7d';

export const PORT = Number(process.env.PORT) || 3001;
