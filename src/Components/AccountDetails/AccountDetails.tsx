import React, { useContext } from 'react';
import styled from 'styled-components';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { Context as UserContextData } from '../../Context/UserContext';

const Container = styled.div`
  padding: 20px;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 25px;
`;

const Name = styled.h2`
  margin: 0;
`;

const Email = styled.p`
  margin: 0;
  color: gray;
  font-size: 14px;
`;

const InfoGrid = styled.div`
  display: flex;
  flex-direction: column;
  gap: 15px;
`;

const InfoRow = styled.div`
  display: flex;
  justify-content: space-between;
  border-bottom: 1px solid #eee;
  padding-bottom: 10px;
`;

const Label = styled.span`
  color: gray;
  font-size: 14px;
`;

const Value = styled.span`
  font-weight: bold;
  font-size: 14px;
`;

const LogoutButton = styled.button`
  margin-top: 25px;
  padding: 10px 20px;
  background-color: #d32f2f;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #b71c1c;
  }
`;

const AccountDetails = () => {
  const { currentUser, logout } = useContext(UserContextData);

  if (!currentUser) {
    return <p>No hay usuario logueado.</p>;
  }

  return (
    <Container>
      <Header>
        <AccountCircleIcon style={{ fontSize: 60, color: '#1976d2' }} />
        <div>
          <Name>
            {currentUser.name} {currentUser.lastName}
          </Name>
          <Email>{currentUser.email}</Email>
        </div>
      </Header>
      <InfoGrid>
        <InfoRow>
          <Label>Nombre</Label>
          <Value>{currentUser.name}</Value>
        </InfoRow>
        <InfoRow>
          <Label>Apellido</Label>
          <Value>{currentUser.lastName}</Value>
        </InfoRow>
        <InfoRow>
          <Label>Correo</Label>
          <Value>{currentUser.email}</Value>
        </InfoRow>
        <InfoRow>
          <Label>Teléfono</Label>
          <Value>{currentUser.phone || 'No registrado'}</Value>
        </InfoRow>
        <InfoRow>
          <Label>Dirección</Label>
          <Value>{currentUser.address || 'No registrada'}</Value>
        </InfoRow>
      </InfoGrid>
      <LogoutButton onClick={logout}>Cerrar sesión</LogoutButton>
    </Container>
  );
};

export default AccountDetails;