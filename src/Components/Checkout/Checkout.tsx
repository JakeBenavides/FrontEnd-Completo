import React, { useContext } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import Navbar from '../Navbar/Navbar';
import CheckoutForm from '../CheckoutForm/CheckoutForm';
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

const Summary = styled.div`
  flex: 1;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 20px;
`;

const ProductRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  padding: 8px 0;
  border-bottom: 1px solid #f0f0f0;
`;

const TotalRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 16px;
  font-weight: bold;
  margin-top: 15px;
  padding-top: 15px;
  border-top: 1px solid #eee;
`;

const EmptyMessage = styled.p`
  text-align: center;
  color: gray;
  padding: 40px 0;
`;

const Checkout = () => {
  const { products, getCartTotal } = useContext(ProductContextData);
  const navigate = useNavigate();

  if (products.length === 0) {
    return (
      <div>
        <Navbar />
        <Container>
          <EmptyMessage>
            Tu carrito está vacío, no hay nada que pagar.
          </EmptyMessage>
        </Container>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <Container>
        <Title>Finalizar compra</Title>
        <Wrapper>
          <CheckoutForm />
          <Summary>
            <h3>Tu pedido</h3>
            {products.map((product) => (
              <ProductRow key={product.id}>
                <span>
                  {product.name} x{product.quantity}
                </span>
                <span>${(product.price * (product.quantity ?? 0)).toFixed(2)}</span>
              </ProductRow>
            ))}
            <TotalRow>
              <span>Total</span>
              <span>${getCartTotal().toFixed(2)}</span>
            </TotalRow>
          </Summary>
        </Wrapper>
      </Container>
    </div>
  );
};

export default Checkout;