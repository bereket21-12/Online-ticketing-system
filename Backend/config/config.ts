import * as dotenv from 'dotenv';
dotenv.config(); // 👈 Make sure this is at the top!

if (!process.env.JWT_SECRET || !process.env.SERVER_URL) {
  throw new Error(
    'Environment variables JWT_SECRET or SERVER_URL are not defined',
  );
}

export const JWT_SECRET = process.env.JWT_SECRET;
export const SERVER_URL = process.env.SERVER_URL;
