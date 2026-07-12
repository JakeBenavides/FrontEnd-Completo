import React, { useContext } from 'react';
import styled from 'styled-components';
import Navbar from '../Navbar/Navbar';
import Card from '../Card/Card';
import CartBalance from '../CartBalance/CartBalance';
import EmptyCart from '../EmptyCart/EmptyCart';
import { Context as ProductContextData } from '../../Context/ProductContext';

const Container = styled.div`
  padding: 20px 40px;
`;

const Title = styled.h1`
  margin-bottom: 20px;
`;

const Wrapper = styled.div`
  display: flex;
  gap: 30px;
  align-items: flex-start;
`;

const ProductsContainer = styled.div`
  flex: 2;
`;

const Cart = () => {
  const { products } = useContext(ProductContextData);

  return (
    <div>
      <Navbar />
      <Container>
        <Title>Carrito de Compras</Title>
        {products.length === 0 ? (
          <EmptyCart />
        ) : (
          <Wrapper>
            <ProductsContainer>
              {products.map((product) => (
                <Card key={product.id} product={product} />
              ))}
            </ProductsContainer>
            <CartBalance />
          </Wrapper>
        )}
      </Container>
    </div>
  );
};

export default Cart;