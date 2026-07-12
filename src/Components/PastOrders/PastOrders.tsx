import React, { useContext, useEffect, useState } from 'react';
import styled from 'styled-components';
import ReceiptCard from '../ReceiptCard/ReceiptCard';
import NoPastOrder from '../NoPastOrder/NoPastOrder';
import { Receipt } from '../../Types/Receipt';
import { Context as UserContextData } from '../../Context/UserContext';

const Container = styled.div`
  padding: 20px;
`;

const Title = styled.h2`
  margin-bottom: 20px;
`;

const PastOrders = () => {
  const { currentUser } = useContext(UserContextData);
  const [receipts, setReceipts] = useState<Receipt[]>([]);

  useEffect(() => {
    const allReceipts: Receipt[] = JSON.parse(localStorage.getItem('receipts') || '[]');
    const userReceipts = allReceipts.filter((r) => r.userId === currentUser?.id);
    setReceipts(userReceipts.reverse());
  }, [currentUser]);

  return (
    <Container>
      <Title>Mis pedidos</Title>
      {receipts.length === 0 ? (
        <NoPastOrder />
      ) : (
        receipts.map((receipt) => <ReceiptCard key={receipt.id} receipt={receipt} />)
      )}
    </Container>
  );
};

export default PastOrders;