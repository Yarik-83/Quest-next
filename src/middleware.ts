import { NextResponse, NextRequest } from "next/server";

export async function middleware(request: NextRequest) {
  const url = request.nextUrl;
  const coocies = request.cookies;
  const isAuthorizedUser = coocies.has("access_token");
  const lastPageUrl = request.headers.get("referer");

  const authRegisterRoutes = ["/sign-up", "/sign-in"];
  const pudlicRoutes = ["/contacts"];  
  const protectRoutes = ["/quests","/tiro","/reviews","/promotions",] //-?

   if ( pudlicRoutes.includes(url.pathname)) {
    return NextResponse.next();
  }

  if (!isAuthorizedUser) {
   return authRegisterRoutes.includes(url.pathname)? NextResponse.next() : NextResponse.redirect(new URL("/sign-in", url));
  }

  if (authRegisterRoutes.includes(url.pathname) && isAuthorizedUser) {
    return NextResponse.redirect(lastPageUrl || new URL("/quests", url));
  }
  return NextResponse.next();
}

export const config = {
   matcher: ["/((?!_next/*|main-bg.jpg|favicon.ico).*)"],
};
