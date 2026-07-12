import React, { useState } from 'react';
import styled from 'styled-components';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Receipt } from '../../Types/Receipt';

const Container = styled.div`
  border: 1px solid #eee;
  border-radius: 8px;
  margin-bottom: 15px;
  overflow: hidden;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  cursor: pointer;
  background-color: #fafafa;
`;

const HeaderInfo = styled.div`
  display: flex;
  flex-direction: column;
  gap: 4px;
`;

const OrderId = styled.span`
  font-size: 13px;
  color: gray;
`;

const Date = styled.span`
  font-size: 14px;
  font-weight: bold;
`;

const Total = styled.span`
  font-size: 16px;
  font-weight: bold;
  color: #1976d2;
`;

const Details = styled.div`
  padding: 15px 20px;
  border-top: 1px solid #eee;
`;

const ProductRow = styled.div`
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  padding: 6px 0;
`;

interface Props {
  receipt: Receipt;
}

const ReceiptCard = ({ receipt }: Props) => {
  const [open, setOpen] = useState(false);

  const formattedDate = new window.Date(receipt.date).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <Container>
      <Header onClick={() => setOpen(!open)}>
        <HeaderInfo>
          <OrderId>Pedido #{receipt.id}</OrderId>
          <Date>{formattedDate}</Date>
        </HeaderInfo>
        <Total>${receipt.total.toFixed(2)}</Total>
        {open ? <ExpandLessIcon /> : <ExpandMoreIcon />}
      </Header>
      {open && (
        <Details>
          {receipt.products.map((product) => (
            <ProductRow key={product.id}>
              <span>
                {product.name} x{product.quantity}
              </span>
              <span>${(product.price * (product.quantity ?? 0)).toFixed(2)}</span>
            </ProductRow>
          ))}
        </Details>
      )}
    </Container>
  );
};

export default ReceiptCard;