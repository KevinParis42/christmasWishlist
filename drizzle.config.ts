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
  out: './src/db/migrations',
  schema: './src/db/schema.ts',
});
