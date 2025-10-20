import { NextResponse, NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const coocies = request.cookies;
  const isAuthorizedUser = coocies.has("access_token");
  const lastPageUrl = request.headers.get("referer");

  const authPages = ["/sign-up", "/sign-in"];

  if (!isAuthorizedUser && authPages.includes(url.pathname)) {
    return NextResponse.next();
  }

  if (!isAuthorizedUser) {
    return NextResponse.redirect(new URL("/sign-up", url));
  }

  if (authPages.includes(url.pathname) && isAuthorizedUser) {
    return NextResponse.redirect(lastPageUrl || new URL("/quests", url));
  }
  return NextResponse.next();
}

export const config = {
   matcher: ["/((?!_next/*|main-bg.jpg|favicon.ico).*)"],
};
