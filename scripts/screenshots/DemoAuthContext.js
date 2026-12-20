// Screenshot builds only (MENUDOCK_SCREENSHOTS=1, see metro.config.js): a signed-in
// demo customer, so store screenshots show the real app and the restaurant's live menu
// without creating an account in production. Never part of a store build.
import React, { createContext, useContext } from "react";

const AuthContext = createContext(null);

const user = {
  uid: "screenshot-demo",
  email: "alex@example.com",
  displayName: "Alex",
  emailVerified: true,
  getIdToken: async () => "demo",
};
const profile = { name: "Alex", email: user.email, points: 620, lifetimePoints: 1240 };
const noop = async () => {};

export function AuthProvider({ children }) {
  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        loading: false,
        emailVerified: true,
        signIn: noop,
        signUp: noop,
        signOutUser: noop,
        deleteAccount: noop,
        checkVerified: async () => true,
        resendVerification: noop,
        claimPoints: async () => ({ claimed: 0, orders: 0 }),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
