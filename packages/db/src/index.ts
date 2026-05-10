import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";

// cwd (e.g. app folder) then package-local .env — running ws-server does not load packages/db/.env by default
config({ path: path.resolve(process.cwd(), ".env") });
config({ path: path.resolve(__dirname, "../.env") });

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error("DATABASE_URL is not set");
}

const adapter = new PrismaPg({ connectionString });
export const prismaClient = new PrismaClient({ adapter });
