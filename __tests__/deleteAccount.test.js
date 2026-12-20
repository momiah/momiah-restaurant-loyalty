import React from "react";
import { fireEvent, render, screen, waitFor } from "@testing-library/react-native";
import { ThemeProvider } from "styled-components/native";
import DeleteAccount from "../components/DeleteAccount";
import { buildTheme } from "../theme/defaultTheme";

const mockReauth = jest.fn();
const mockCall = jest.fn();
const mockSignOut = jest.fn(() => Promise.resolve());
jest.mock("firebase/auth", () => ({
  EmailAuthProvider: { credential: (email, password) => ({ email, password }) },
  reauthenticateWithCredential: (...a) => mockReauth(...a),
  signOut: (...a) => mockSignOut(...a),
}));
jest.mock("firebase/functions", () => ({ httpsCallable: (_f, name) => (data) => mockCall(name, data) }));
jest.mock("../config/firebase", () => ({ auth: { name: "auth" }, functions: {} }));

const { deleteAccount } = require("../lib/account");
const user = { email: "ann@example.com", getIdToken: jest.fn(() => Promise.resolve("t")) };

beforeEach(() => {
  mockReauth.mockReset().mockResolvedValue({});
  mockCall.mockReset().mockResolvedValue({ data: { loginDeleted: true, ordersAnonymised: 2 } });
  mockSignOut.mockClear();
});

it("confirms the password, refreshes the sign-in, deletes on the server and signs out", async () => {
  const res = await deleteAccount({ user, password: "pw", restaurantId: "taco-monster" });
  expect(mockReauth).toHaveBeenCalledWith(user, { email: "ann@example.com", password: "pw" });
  expect(user.getIdToken).toHaveBeenCalledWith(true);
  expect(mockCall).toHaveBeenCalledWith("deleteMyAccount", { restaurantId: "taco-monster" });
  expect(mockSignOut).toHaveBeenCalled();
  expect(res).toEqual({ loginDeleted: true, ordersAnonymised: 2 });
});

it("stops at a wrong password without touching the account", async () => {
  mockReauth.mockRejectedValue({ code: "auth/invalid-credential" });
  await expect(deleteAccount({ user, password: "nope", restaurantId: "taco-monster" })).rejects.toThrow("That password isn't right.");
  expect(mockCall).not.toHaveBeenCalled();
  expect(mockSignOut).not.toHaveBeenCalled();
});

it("passes on the server's reason, e.g. an order still in progress", async () => {
  mockCall.mockRejectedValue({ code: "functions/failed-precondition", message: "You have an order in progress." });
  await expect(deleteAccount({ user, password: "pw", restaurantId: "taco-monster" })).rejects.toThrow("You have an order in progress.");
  expect(mockSignOut).not.toHaveBeenCalled();
});

it("asks for the password in the app before deleting", async () => {
  const onDelete = jest.fn().mockRejectedValueOnce(new Error("That password isn't right.")).mockResolvedValueOnce();
  await render(
    <ThemeProvider theme={buildTheme({})}>
      <DeleteAccount restaurantName="Taco Monster" email="ann@example.com" onDelete={onDelete} />
    </ThemeProvider>
  );
  await fireEvent.press(screen.getByText("Delete account"));
  expect(screen.getByText(/permanently deletes your Taco Monster rewards account/)).toBeTruthy();

  await fireEvent.changeText(screen.getByTestId("delete-password"), "nope");
  await fireEvent.press(screen.getByText("Delete my account"));
  await waitFor(() => expect(screen.getByTestId("delete-error")).toHaveTextContent("That password isn't right."));

  await fireEvent.changeText(screen.getByTestId("delete-password"), "pw");
  await fireEvent.press(screen.getByText("Delete my account"));
  await waitFor(() => expect(onDelete).toHaveBeenLastCalledWith("pw"));
});
