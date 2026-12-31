import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";

const mongoUri = process.env.MONGODB_URI;
if (!mongoUri) {
  throw new Error("MONGODB_URI must be configured for Better Auth.");
}

const globalForMongo = globalThis as typeof globalThis & {
  togetherlyMongoClient?: MongoClient;
  togetherlyMongoConnectPromise?: Promise<MongoClient>;
};

const client =
  globalForMongo.togetherlyMongoClient ??
  (globalForMongo.togetherlyMongoClient = new MongoClient(mongoUri));
export async function ensureMongoConnection(): Promise<void> {
  const connectPromise =
    globalForMongo.togetherlyMongoConnectPromise ??
    (globalForMongo.togetherlyMongoConnectPromise = client.connect());

  try {
    await connectPromise;
  } catch (error) {
    if (globalForMongo.togetherlyMongoConnectPromise === connectPromise) {
      globalForMongo.togetherlyMongoConnectPromise = undefined;
    }
    throw error;
  }
}

const db = client.db("Togetherly_02");

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [jwt()],
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 7 * 24 * 60 * 60,
    },
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
    facebook: {
      clientId: process.env.FACEBOOK_CLIENT_ID as string,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET as string,
    },
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
    },
  },
  //...
});
