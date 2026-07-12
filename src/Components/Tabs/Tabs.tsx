import React from 'react';
import styled from 'styled-components';

const Container = styled.div`
  display: flex;
  margin-bottom: 20px;
  border-bottom: 1px solid #eee;
`;

const Tab = styled.div<{ active: boolean }>`
  flex: 1;
  text-align: center;
  padding: 12px;
  cursor: pointer;
  font-weight: bold;
  color: ${(props) => (props.active ? '#1976d2' : 'gray')};
  border-bottom: 3px solid ${(props) => (props.active ? '#1976d2' : 'transparent')};
`;

interface Props {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
}

const Tabs = ({ currentTab, setCurrentTab }: Props) => {
  return (
    <Container>
      <Tab active={currentTab === 'login'} onClick={() => setCurrentTab('login')}>
        Iniciar sesión
      </Tab>
      <Tab active={currentTab === 'register'} onClick={() => setCurrentTab('register')}>
        Registrarse
      </Tab>
    </Container>
  );
};

export default Tabs;