import { create } from "zustand";

export const useStore = create((set) => ({
  products: [],
  isLoading: false,
  theme: "",
  setTheme: (value) => {
    set({ theme: value });
  },
  createProduct: async (product) => {
    try {
      if (!product.name || !product.price || !product.image) {
        return { success: false, message: "Please fill in all fields" };
      }
      const res = await fetch("/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });
      if (!res.ok) {
        console.log("failed");
      } else {
        console.log("success");
      }
    } catch (error) {
      console.log(error);
    }
  },
  fetchProducts: async () => {
    try {
      set({ isLoading: true });

      const res = await fetch("/api/products");

      if (!res.ok) {
        throw new Error(`HTTP error! status ${res.status}`);
      }

      const json = await res.json();
      set({ products: json.data });
    } catch (error) {
      console.error(error);
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
  deleteProduct: async (_id) => {
    try {
      const res = fetch(`/api/products/${_id}`, {
        method: "DELETE",
      });
      if (!(await res).ok) {
        return;
      }
    } catch (error) {
      console.error(error);
    }
  },
  updateProduct: async (_id, product) => {
    try {
      if (!product.name || !product.price || !product.image) {
        return { success: false, message: "Please fill in all fields" };
      }
      const res = await fetch(`/api/products/${_id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(product),
      });
      if (!res.ok) {
        throw new Error(`HTTP error! status ${res.status}`);
      }
    } catch (error) {
      console.log(error);
    }
  },
}));
