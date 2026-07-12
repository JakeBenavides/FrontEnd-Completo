import React, { useContext } from 'react';
import styled from 'styled-components';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutlined';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { Product } from '../../Types/Product';
import { Context as ProductContextData } from '../../Context/ProductContext';

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 0;
  border-bottom: 1px solid #eee;
`;

const ImageContainer = styled.div`
  width: 80px;
  height: 80px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f8f8;
  border-radius: 6px;
`;

const Image = styled.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
`;

const InfoContainer = styled.div`
  flex: 2;
  padding: 0 15px;
`;

const Name = styled.h4`
  margin: 0 0 5px 0;
  font-size: 14px;
`;

const Category = styled.p`
  margin: 0;
  font-size: 12px;
  color: gray;
`;

const QuantityContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const QuantityButton = styled.button`
  width: 28px;
  height: 28px;
  border: 1px solid #ccc;
  background-color: white;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background-color: #f0f0f0;
  }
`;

const Quantity = styled.span`
  font-size: 14px;
  min-width: 20px;
  text-align: center;
`;

const PriceContainer = styled.div`
  flex: 1;
  text-align: right;
  font-weight: bold;
`;

const DeleteButton = styled.button`
  border: none;
  background: transparent;
  cursor: pointer;
  margin-left: 15px;
  color: #d32f2f;

  &:hover {
    color: #b71c1c;
  }
`;

interface Props {
  product: Product;
}

const Card = ({ product }: Props) => {
  const { removeProductFromCart, updateProductQuantity } = useContext(ProductContextData);

  const handleIncrease = () => {
    updateProductQuantity(product.id, (product.quantity ?? 0) + 1);
  };

  const handleDecrease = () => {
    if ((product.quantity ?? 0) > 1) {
      updateProductQuantity(product.id, (product.quantity ?? 0) - 1);
    }
  };

  const handleDelete = () => {
    removeProductFromCart(product.id);
  };

  return (
    <Container>
      <ImageContainer>
        <Image src={product.image} alt={product.name} />
      </ImageContainer>
      <InfoContainer>
        <Name>{product.name}</Name>
        <Category>{product.category}</Category>
      </InfoContainer>
      <QuantityContainer>
        <QuantityButton onClick={handleDecrease}>
          <RemoveIcon fontSize="small" />
        </QuantityButton>
        <Quantity>{product.quantity}</Quantity>
        <QuantityButton onClick={handleIncrease}>
          <AddIcon fontSize="small" />
        </QuantityButton>
      </QuantityContainer>
      <PriceContainer>
        ${((product.quantity ?? 0) * product.price).toFixed(2)}
      </PriceContainer>
      <DeleteButton onClick={handleDelete}>
        <DeleteOutlineIcon />
      </DeleteButton>
    </Container>
  );
};

export default Card;