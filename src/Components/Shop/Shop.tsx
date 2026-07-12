import React, { useContext } from 'react';
import Navbar from '../Navbar/Navbar';
import ProductLayout from '../ProductLayout/ProductLayout';
import { Context as ProductContextData } from '../../Context/ProductContext';

const Shop = () => {
  const { allProducts, search } = useContext(ProductContextData);

  const filteredProducts = search
    ? allProducts.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase())
      )
    : allProducts;

  return (
    <div>
      <Navbar />
      <h1 style={{ textAlign: 'center' }}>Tienda</h1>
      <ProductLayout products={filteredProducts} />
    </div>
  );
};

export default Shop;