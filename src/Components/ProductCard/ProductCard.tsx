import React, { useContext } from 'react';
import styled from 'styled-components';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Product } from '../../Types/Product';
import { Context as ProductContextData } from '../../Context/ProductContext';

const Container = styled.div`
  flex: 1;
  min-width: 220px;
  max-width: 250px;
  margin: 10px;
  display: flex;
  flex-direction: column;
  border: 1px solid #eee;
  border-radius: 8px;
  overflow: hidden;
  transition: all 0.3s ease;

  &:hover {
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
    transform: translateY(-3px);
  }
`;

const ImageContainer = styled.div`
  width: 100%;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #f8f8f8;
  padding: 10px;
`;

const Image = styled.img`
  max-height: 100%;
  max-width: 100%;
  object-fit: contain;
`;

const Info = styled.div`
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const Category = styled.span`
  font-size: 11px;
  color: gray;
  text-transform: uppercase;
`;

const Name = styled.h3`
  font-size: 14px;
  height: 40px;
  overflow: hidden;
  margin: 0;
`;

const Price = styled.span`
  font-size: 18px;
  font-weight: bold;
`;

const Button = styled.button`
  margin-top: 8px;
  padding: 8px;
  background-color: #1976d2;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;

  &:hover {
    background-color: #125a9c;
  }
`;

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const { addProductToCart } = useContext(ProductContextData);

  const handleAddToCart = () => {
    addProductToCart(product);
  };

  return (
    <Container>
      <ImageContainer>
        <Image src={product.image} alt={product.name} />
      </ImageContainer>
      <Info>
        <Category>{product.category}</Category>
        <Name>{product.name}</Name>
        <Price>${product.price.toFixed(2)}</Price>
        <Button onClick={handleAddToCart}>
          <ShoppingCartOutlinedIcon fontSize="small" />
          Agregar
        </Button>
      </Info>
    </Container>
  );
};

export default ProductCard;