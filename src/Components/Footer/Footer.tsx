import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  justify-content: space-around;
  flex-wrap: wrap;
  padding: 40px 20px;
  background-color: #222;
  color: white;
  margin-top: 40px;
`;

const Section = styled.div`
  flex: 1;
  min-width: 200px;
  margin: 10px;
`;

const Title = styled.h4`
  margin-bottom: 15px;
`;

const Text = styled.p`
  font-size: 13px;
  color: #ccc;
  line-height: 1.6;
`;

const Footer = () => {
  return (
    <Container>
      <Section>
        <Title>MITIENDA</Title>
        <Text>
          Tu tienda en línea de confianza. Productos de calidad al mejor precio.
        </Text>
      </Section>
      <Section>
        <Title>Enlaces</Title>
        <Text>Inicio</Text>
        <Text>Tienda</Text>
        <Text>Mi cuenta</Text>
      </Section>
      <Section>
        <Title>Contacto</Title>
        <Text>correo@mitienda.com</Text>
        <Text>+593 999 999 999</Text>
      </Section>
    </Container>
  );
};

export default Footer;