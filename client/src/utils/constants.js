// client/src/utils/constants.js

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || ""; // Can be empty string and rely on proxy

export const PRODUCT_IMAGE_PLACEHOLDER = "https://via.placeholder.com/150"; // Placeholder for products without images

export const PAYMENT_METHODS = [
  { value: "telebirr", label: "Telebirr" },
  { value: "bank_transfer", label: "Bank Transfer" },
  { value: "cbe_birr", label: "CBE Birr" },
  { value: "other", label: "Other" },
];

// Add more constants as needed
