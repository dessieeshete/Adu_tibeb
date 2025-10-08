import { createContext } from "react";

// Centralized context objects to avoid exporting non-component values from files
export const AuthContext = createContext(null);
export const CartContext = createContext(null);

export default {
  AuthContext,
  CartContext,
};
