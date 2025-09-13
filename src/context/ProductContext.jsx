import { createContext, useState, useEffect, useContext } from "react";

export const ProductContext = createContext();

export function ProductProvider({ children }) {
  //usf
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        if (!res.ok) {
          throw new Error("❌Failed to fetch products");
        }
        const data = await res.json();
        setProducts(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProducts();
  }, []);

  return (
    <ProductContext.Provider value={{products, isLoading, error}}>
        {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
    return useContext(ProductContext);
}