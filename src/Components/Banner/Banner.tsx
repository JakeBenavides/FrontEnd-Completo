import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  height: 60px;
  background-color: #1976d2;
  color: white;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  font-size: 16px;
  letter-spacing: 1px;
`;

const Banner = () => {
  return (
    <Container>
      🎉 ¡Promoción especial! Envío gratis en compras mayores a $50 🎉
    </Container>
  );
};

export default Banner;