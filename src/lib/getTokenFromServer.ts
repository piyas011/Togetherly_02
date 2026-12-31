import { headers } from "next/headers";
import { auth, ensureMongoConnection } from "./auth";

export const getTokenFromServer = async () => {
  await ensureMongoConnection();
  const jwtToken = await auth.api.getToken({
    headers: await headers(),
  });
  const token = jwtToken?.token;
  return token;
};
