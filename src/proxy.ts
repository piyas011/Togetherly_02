import { auth, ensureMongoConnection } from "@/lib/auth";
import { headers } from "next/headers";
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export async function proxy(request: NextRequest) {
  await ensureMongoConnection();
  const session = await auth.api.getSession({
    headers: await headers(), // you need to pass the headers object.
  });
  const user = session?.user;
  if (!user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  console.log(user);
}

// Alternatively, you can use a default export:
// export default function proxy(request: NextRequest) { ... }

export const config = {
  matcher: [
    "/create-event",
    "/edit-event",
    "/joined-events",
    "/manage-events",
    "/upcoming-events/:path",
  ],
};
