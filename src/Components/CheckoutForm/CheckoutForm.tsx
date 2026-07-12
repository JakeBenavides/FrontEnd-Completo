import React, { useState, useContext } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import { Context as ProductContextData } from '../../Context/ProductContext';
import { Context as UserContextData } from '../../Context/UserContext';

const Container = styled.div`
  flex: 2;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 25px;
`;

const Title = styled.h3`
  margin-top: 0;
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const Row = styled.div`
  display: flex;
  gap: 15px;
`;

const Input = styled.input`
  flex: 1;
  padding: 12px;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;

  &:focus {
    outline: none;
    border-color: #1976d2;
  }
`;

const Button = styled.button`
  padding: 12px;
  background-color: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  margin-top: 10px;

  &:hover {
    background-color: #125a9c;
  }
`;

const CheckoutForm = () => {
const { products, getCartTotal, clearCart } = useContext(ProductContextData);
  const { currentUser } = useContext(UserContextData);
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const receipt = {
      id: Date.now(),
      userId: currentUser?.id ?? 0,
      products: products,
      total: getCartTotal(),
      date: new Date().toISOString(),
    };

    const pastReceipts = JSON.parse(localStorage.getItem('receipts') || '[]');
    localStorage.setItem('receipts', JSON.stringify([...pastReceipts, receipt]));

    clearCart();

    navigate('/profile');
  };

  return (
    <Container>
      <Title>Datos de envío y pago</Title>
      <Form onSubmit={handleSubmit}>
        <Input
          type="text"
          placeholder="Dirección"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          required
        />
        <Input
          type="text"
          placeholder="Ciudad"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required
        />
        <Row>
          <Input
            type="text"
            placeholder="Número de tarjeta"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            maxLength={16}
            required
          />
        </Row>
        <Input
          type="text"
          placeholder="Nombre en la tarjeta"
          value={cardName}
          onChange={(e) => setCardName(e.target.value)}
          required
        />
        <Button type="submit">Confirmar compra</Button>
      </Form>
    </Container>
  );
};

export default CheckoutForm;