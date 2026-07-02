import { MongoClient, type Db } from "mongodb";

/**
 * Cached MongoClient connection.
 *
 * In development, Next.js clears the module cache on every hot reload, which
 * would otherwise open a new connection to MongoDB on each change and quickly
 * exhaust connections. We stash the client promise on `globalThis` so it
 * survives reloads. In production we use a single module-scoped promise.
 */

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB;

if (!uri) {
  throw new Error(
    'Missing "MONGODB_URI" environment variable. Copy .env.local.example to .env.local.',
  );
}

if (!dbName) {
  throw new Error(
    'Missing "MONGODB_DB" environment variable. Copy .env.local.example to .env.local.',
  );
}

// Non-null after the guards above; capture in consts the closures can use.
const mongoUri: string = uri;
const mongoDbName: string = dbName;

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

function createClientPromise(): Promise<MongoClient> {
  const client = new MongoClient(mongoUri);
  return client.connect();
}

const clientPromise: Promise<MongoClient> =
  process.env.NODE_ENV === "development"
    ? (globalThis._mongoClientPromise ??= createClientPromise())
    : createClientPromise();

/** Resolve the shared, connected MongoClient. */
export function getClient(): Promise<MongoClient> {
  return clientPromise;
}

/** Resolve the app database handle. */
export async function getDb(): Promise<Db> {
  const client = await clientPromise;
  return client.db(mongoDbName);
}
