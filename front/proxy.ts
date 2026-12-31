import withAuth from "next-auth/middleware";

export default withAuth({
  pages: { signIn: "/sign-in" },
  callbacks: {
    authorized: ({ token }) => !!token && Date.now() < token.expiresAt,
  },
});

export const config = {
  matcher: ["/", "/transactions", "/budgets", "/pots", "/recurring-bills"],
};
