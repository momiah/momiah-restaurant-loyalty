// Screenshot builds only: the real restaurant, live menu and theme from Firestore,
// shown as open for orders, so the screenshots don't carry a "not taking orders"
// notice while the restaurant is still being onboarded.
import React, { createContext, useContext } from "react";
import * as Real from "../../context/RestaurantContext.js";

const Ctx = createContext(null);

function Open({ children }) {
  const state = Real.useRestaurant();
  const restaurant = state.restaurant ? { ...state.restaurant, status: "active" } : state.restaurant;
  return <Ctx.Provider value={{ ...state, restaurant }}>{children}</Ctx.Provider>;
}

export const restaurantSlug = Real.restaurantSlug;
export function RestaurantProvider({ children }) {
  return (
    <Real.RestaurantProvider>
      <Open>{children}</Open>
    </Real.RestaurantProvider>
  );
}
export const useRestaurant = () => useContext(Ctx);
