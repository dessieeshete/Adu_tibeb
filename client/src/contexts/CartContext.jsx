import React, { useContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import { AuthContext } from "./AuthContext";
import { CartContext as _CartContext } from "./ContextObjects";

export const CartContext = _CartContext;

export const CartProvider = ({ children }) => {
  const { user, token } = useContext(AuthContext);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = "/api/cart";

  const fetchCart = useCallback(async () => {
    if (user && token) {
      setLoading(true);
      try {
        const res = await axios.get(API_URL);
        setCart(res.data);
      } catch (err) {
        console.error("Error fetching cart:", err);
        setCart([]);
      } finally {
        setLoading(false);
      }
    } else {
      const localCart = JSON.parse(localStorage.getItem("localCart")) || [];
      setCart(localCart);
      setLoading(false);
    }
  }, [user, token]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  useEffect(() => {
    if (!user) {
      localStorage.setItem("localCart", JSON.stringify(cart));
    }
  }, [cart, user]);

  const addToCart = async (productId, quantity, customSizes = {}) => {
    if (user && token) {
      try {
        const res = await axios.post(API_URL, {
          productId,
          quantity,
          customSizes,
        });
        setCart(res.data);
        alert("Product added to cart!");
      } catch (err) {
        console.error("Error adding to cart:", err);
        alert("Failed to add product to cart.");
      }
    } else {
      const existingItemIndex = cart.findIndex(
        (item) => item.productId === productId
      );
      if (existingItemIndex > -1) {
        const updatedCart = [...cart];
        updatedCart[existingItemIndex].quantity += quantity;
        setCart(updatedCart);
      } else {
        setCart((prevCart) => [
          ...prevCart,
          {
            productId,
            quantity,
            customSizes,
            name: "Unknown Product",
            price: 0,
          },
        ]);
      }
      alert("Product added to local cart! Login to save it.");
    }
  };

  const removeFromCart = async (cartItemId) => {
    if (user && token) {
      try {
        const res = await axios.delete(`${API_URL}/${cartItemId}`);
        setCart(res.data);
        alert("Product removed from cart!");
      } catch (err) {
        console.error("Error removing from cart:", err);
        alert("Failed to remove product from cart.");
      }
    } else {
      setCart((prevCart) =>
        prevCart.filter((item) => item.productId !== cartItemId)
      );
      alert("Product removed from local cart!");
    }
  };

  const updateCartItemQuantity = async (cartItemId, newQuantity) => {
    if (user && token) {
      try {
        const res = await axios.put(`${API_URL}/${cartItemId}`, {
          quantity: newQuantity,
        });
        setCart(res.data);
      } catch (err) {
        console.error("Error updating cart quantity:", err);
      }
    } else {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.productId === cartItemId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    }
  };

  const clearCart = async () => {
    if (user && token) {
      try {
        await axios.delete(`${API_URL}/clear`);
        setCart([]);
        alert("Cart cleared!");
      } catch (err) {
        console.error("Error clearing cart:", err);
      }
    } else {
      setCart([]);
      localStorage.removeItem("localCart");
      alert("Local cart cleared!");
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        removeFromCart,
        updateCartItemQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
