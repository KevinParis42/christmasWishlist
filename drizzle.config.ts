import { defineConfig } from 'drizzle-kit';

process.loadEnvFile(process.env.DATABASE_ENV_FILE ?? '.env.development.local');

const databaseUrl = process.env.DATABASE_URL_UNPOOLED;
if (!databaseUrl) {
  throw new Error('DATABASE_URL_UNPOOLED is missing from the env file');
}

export default defineConfig({
  dbCredentials: { url: databaseUrl },
  dialect: 'postgresql',
  migrations: { prefix: 'timestamp' },
  out: './src/backend/db/migrations',
  schema: './src/backend/db/schema',
});
