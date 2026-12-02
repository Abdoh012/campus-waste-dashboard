// Fallback used only so `prisma validate` / `prisma generate` work before a real
// database exists. env.ts refuses to boot the server while DATABASE_URL equals this.
export const PLACEHOLDER_DATABASE_URL = "mysql://root@127.0.0.1:3306/green_campus";
