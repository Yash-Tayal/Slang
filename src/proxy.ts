
import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export default clerkMiddleware(async (auth, req) => {
  const { userId, orgId } = await auth();

  const pathname = req.nextUrl.pathname;

  // Allow public routes
  const isPublicRoute =
    pathname.startsWith("/sign-in") ||
    pathname.startsWith("/sign-up");

  if (isPublicRoute) {
    return NextResponse.next();
  }

  // Allow organization selection page
  const isOrgSelectionRoute =
    pathname.startsWith("/org-selection");

  if (isOrgSelectionRoute) {
    return NextResponse.next();
  }

  // Redirect users who haven't selected an organization
  if (userId && !orgId) {
    return NextResponse.redirect(
      new URL("/org-selection", req.url)
    );
  }

  return NextResponse.next();
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
    "/__clerk/(.*)",
  ],
};
