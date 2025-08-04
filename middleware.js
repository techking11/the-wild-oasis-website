import { auth } from "@/app/_lib/auth";

// request -> middleware -> app route -> response
export const middleware = auth;

export const config = {
  matcher: ["/account"],
};
