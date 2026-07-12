import React, { createContext, useState, useEffect, ReactNode } from 'react';
import axios from 'axios';
import { Product } from '../Types/Product';

interface ProductContextState {
  allProducts: Product[];
  products: Product[];
  cartNumber: number;
  search: string;
  addProductToCart: (product: Product) => void;
  removeProductFromCart: (id: number) => void;
  updateProductQuantity: (id: number, quantity: number) => void;
  itemSearch: (term: string) => void;
  getCartTotal: () => number;
  clearCart: () => void;
}

export const Context = createContext<ProductContextState>({} as ProductContextState);

export const ProductProvider = ({ children }: { children: ReactNode }) => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState<string>('');
  const clearCart = () => {setProducts([]);};

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get('https://fakestoreapi.com/products');
        const mapped: Product[] = res.data.map((item: any) => ({
          id: item.id,
          name: item.title,
          price: item.price,
          description: item.description,
          image: item.image,
          category: item.category,
        }));
        setAllProducts(mapped);
      } catch (error) {
        console.error('Error al traer productos:', error);
      }
    };
    fetchProducts();
  }, []);

  const cartNumber = products.reduce((acc, p) => acc + (p.quantity ?? 0), 0);

  const addProductToCart = (product: Product) => {
    const existing = products.find((p) => p.id === product.id);
    if (existing) {
      setProducts(
        products.map((p) =>
          p.id === product.id ? { ...p, quantity: (p.quantity ?? 0) + 1 } : p
        )
      );
    } else {
      setProducts([...products, { ...product, quantity: 1 }]);
    }
  };

  const removeProductFromCart = (id: number) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const updateProductQuantity = (id: number, quantity: number) => {
    setProducts(products.map((p) => (p.id === id ? { ...p, quantity } : p)));
  };

  const itemSearch = (term: string) => {
    setSearch(term);
  };

  const getCartTotal = () => {
    return products.reduce((acc, p) => acc + p.price * (p.quantity ?? 0), 0);
  };

  return (
    <Context.Provider
      value={{
        allProducts,
        products,
        cartNumber,
        search,
        addProductToCart,
        removeProductFromCart,
        updateProductQuantity,
        itemSearch,
        getCartTotal,
        clearCart,
      }}
    >
      {children}
    </Context.Provider>
  );
};