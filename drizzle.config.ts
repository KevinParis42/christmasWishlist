import { defineConfig } from 'drizzle-kit';

process.loadEnvFile('.env.local');

const databaseUrl = process.env.DATABASE_URL_UNPOOLED;
if (!databaseUrl) {
  throw new Error('DATABASE_URL_UNPOOLED is missing: run vercel env pull');
}

export default defineConfig({
  dbCredentials: { url: databaseUrl },
  dialect: 'postgresql',
  schema: './src/db/schema.ts',
});
