import React from 'react';
import styled from 'styled-components';
import PersonIcon from '@mui/icons-material/Person';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';

const Container = styled.div`
  width: 220px;
  border-right: 1px solid #eee;
  padding: 20px 0;
`;

const Item = styled.div<{ active: boolean }>`
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  cursor: pointer;
  color: ${(props) => (props.active ? '#1976d2' : 'black')};
  background-color: ${(props) => (props.active ? '#e3f2fd' : 'transparent')};
  border-left: 3px solid ${(props) => (props.active ? '#1976d2' : 'transparent')};

  &:hover {
    background-color: #f5f5f5;
  }
`;

interface Props {
  activeSection: string;
  setActiveSection: (section: string) => void;
}

const ProfileNav = ({ activeSection, setActiveSection }: Props) => {
  return (
    <Container>
      <Item active={activeSection === 'details'} onClick={() => setActiveSection('details')}>
        <PersonIcon fontSize="small" />
        Mis datos
      </Item>
      <Item active={activeSection === 'orders'} onClick={() => setActiveSection('orders')}>
        <ReceiptLongIcon fontSize="small" />
        Mis pedidos
      </Item>
    </Container>
  );
};

export default ProfileNav;