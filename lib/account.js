// Deleting the customer's account (both app stores require it in the app). The
// server does the deleting (restaurant-site deleteMyAccount: profile, points, order
// details, and the login once no other restaurant's app uses it). It only accepts a
// fresh sign-in, so the customer confirms with their password first.
import { EmailAuthProvider, reauthenticateWithCredential, signOut } from "firebase/auth";
import { httpsCallable } from "firebase/functions";
import { auth, functions } from "../config/firebase";

export async function deleteAccount({ user, password, restaurantId }) {
  if (!password) throw new Error("Enter your password to confirm.");
  try {
    await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password));
  } catch (e) {
    if (["auth/wrong-password", "auth/invalid-credential", "auth/invalid-login-credentials"].includes(e.code)) {
      throw new Error("That password isn't right.");
    }
    if (e.code === "auth/too-many-requests") throw new Error("Too many attempts. Please wait a few minutes and try again.");
    throw new Error("We couldn't check your password. Please try again.");
  }
  // A new ID token carries the new sign-in time the server checks.
  await user.getIdToken(true);
  let result;
  try {
    ({ data: result } = await httpsCallable(functions, "deleteMyAccount")({ restaurantId }));
  } catch (e) {
    // The server's own message (e.g. an order still in progress) is written for customers.
    throw new Error(e.code === "functions/failed-precondition" && e.message ? e.message : "We couldn't delete your account. Please try again.");
  }
  await signOut(auth).catch(() => {});
  return result || {};
}
