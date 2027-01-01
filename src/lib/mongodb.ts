import "server-only";
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI must be configured on the server.");
}

const globalForMongo = globalThis as typeof globalThis & {
  togetherlyMongoClient?: MongoClient;
};

export const mongoClient =
  globalForMongo.togetherlyMongoClient ?? new MongoClient(uri);

if (process.env.NODE_ENV !== "production") {
  globalForMongo.togetherlyMongoClient = mongoClient;
}

export const mongoDb = mongoClient.db("Togetherly_02");
