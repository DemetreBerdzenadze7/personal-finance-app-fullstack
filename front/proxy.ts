import withAuth from "next-auth/middleware";

export default withAuth({ pages: { signIn: "/sign-in" } });

export const config = {
  matcher: ["/", "/transactions", "/budgets", "/pots", "/recurring-bills"],
};
