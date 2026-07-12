import React, { useContext } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { Context as ProductContextData } from '../../Context/ProductContext';

const Container = styled.div`
  flex: 1;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 20px;
  height: fit-content;
`;

const Title = styled.h3`
  margin-top: 0;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 12px 0;
  font-size: 14px;
`;

const RowTotal = styled(Row)`
  font-size: 18px;
  font-weight: bold;
  border-top: 1px solid #eee;
  padding-top: 12px;
`;

const Button = styled.button`
  width: 100%;
  padding: 12px;
  margin-top: 15px;
  background-color: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;

  &:hover {
    background-color: #125a9c;
  }

  &:disabled {
    background-color: #ccc;
    cursor: not-allowed;
  }
`;

const CartBalance = () => {
  const { getCartTotal, products } = useContext(ProductContextData);
  const navigate = useNavigate();

  const subtotal = getCartTotal();
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 5;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <Container>
      <Title>Resumen</Title>
      <Row>
        <span>Subtotal</span>
        <span>${subtotal.toFixed(2)}</span>
      </Row>
      <Row>
        <span>Envío</span>
        <span>{shipping === 0 ? 'Gratis' : `$${shipping.toFixed(2)}`}</span>
      </Row>
      <RowTotal>
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </RowTotal>
      <Button onClick={handleCheckout} disabled={products.length === 0}>
        Ir a pagar
      </Button>
    </Container>
  );
};

export default CartBalance;