import React from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import RemoveShoppingCartIcon from '@mui/icons-material/RemoveShoppingCart';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  color: gray;
`;

const Text = styled.p`
  font-size: 18px;
  margin: 15px 0;
`;

const Button = styled.button`
  padding: 10px 20px;
  background-color: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
`;

const EmptyCart = () => {
  const navigate = useNavigate();

  return (
    <Container>
      <RemoveShoppingCartIcon style={{ fontSize: 60 }} />
      <Text>Tu carrito está vacío</Text>
      <Button onClick={() => navigate('/shop')}>Ir a la tienda</Button>
    </Container>
  );
};

export default EmptyCart;