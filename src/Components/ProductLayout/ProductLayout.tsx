import React from 'react';
import styled from 'styled-components';
import ProductCard from '../ProductCard/ProductCard';
import { Product } from '../../Types/Product';

const Container = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  padding: 20px;
`;

interface Props {
  products: Product[];
}

const ProductLayout = ({ products }: Props) => {
  return (
    <Container>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Container>
  );
};

export default ProductLayout;