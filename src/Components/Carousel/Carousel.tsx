import React, { useState } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import ArrowBackIosIcon from '@mui/icons-material/ArrowBackIos';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const sliderItems = [
  {
    id: 1,
    color: '#1976d2',
    title: 'NUEVA COLECCIÓN',
    desc: 'Descubre nuestros productos destacados',
  },
  {
    id: 2,
    color: '#9c27b0',
    title: 'HASTA 50% OFF',
    desc: 'Solo por tiempo limitado',
  },
  {
    id: 3,
    color: '#2e7d32',
    title: 'ENVÍO GRATIS',
    desc: 'En compras mayores a $50',
  },
];

const Container = styled.div`
  width: 100%;
  height: 400px;
  display: flex;
  position: relative;
  overflow: hidden;
`;

const Arrow = styled.div<{ direction: string }>`
  width: 50px;
  height: 50px;
  background-color: rgba(0, 0, 0, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: absolute;
  top: 0;
  bottom: 0;
  margin: auto;
  cursor: pointer;
  opacity: 0.5;
  z-index: 2;
  left: ${(props) => props.direction === 'left' && '10px'};
  right: ${(props) => props.direction === 'right' && '10px'};
`;

const Wrapper = styled.div<{ $slideIndex: number }>`
  height: 100%;
  display: flex;
  transition: all 1.5s ease;
  transform: translateX(${(props) => props.$slideIndex * -100}vw);
`;

const Slide = styled.div<{ bg: string }>`
  width: 100vw;
  height: 400px;
  display: flex;
  align-items: center;
  background-color: ${(props) => props.bg};
  color: white;
`;

const InfoContainer = styled.div`
  flex: 1;
  padding: 50px;
  text-align: center;
`;

const Title = styled.h1`
  font-size: 32px;
  letter-spacing: 2px;
`;

const Desc = styled.p`
  margin: 20px 0;
  font-size: 16px;
  letter-spacing: 1px;
`;

const Button = styled.button`
  padding: 10px 20px;
  border: 2px solid white;
  background-color: transparent;
  color: white;
  cursor: pointer;
  font-weight: bold;

  &:hover {
    background-color: white;
    color: black;
  }
`;

const Carousel = () => {
  const [slideIndex, setSlideIndex] = useState(0);
  const navigate = useNavigate();

  const handleClick = (direction: string) => {
    if (direction === 'left') {
      setSlideIndex(slideIndex > 0 ? slideIndex - 1 : sliderItems.length - 1);
    } else {
      setSlideIndex(slideIndex < sliderItems.length - 1 ? slideIndex + 1 : 0);
    }
  };

  const navigateToShop = () => {
    navigate('/shop');
    window.scrollTo(0, 0);
  };

  return (
    <Container>
      <Arrow direction="left" onClick={() => handleClick('left')}>
        <ArrowBackIosIcon />
      </Arrow>
      <Wrapper $slideIndex={slideIndex}>
        {sliderItems.map((item) => (
          <Slide key={item.id} bg={item.color}>
            <InfoContainer>
              <Title>{item.title}</Title>
              <Desc>{item.desc}</Desc>
              <Button onClick={navigateToShop}>VER MÁS</Button>
            </InfoContainer>
          </Slide>
        ))}
      </Wrapper>
      <Arrow direction="right" onClick={() => handleClick('right')}>
        <ArrowForwardIosIcon />
      </Arrow>
    </Container>
  );
};

export default Carousel;