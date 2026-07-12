import React, { useContext } from 'react';
import styled from 'styled-components';
import Navbar from '../Navbar/Navbar';
import Tabs from '../Tabs/Tabs';
import LoginForm from '../Forms/LoginForm';
import RegisterForm from '../Forms/RegisterForm';
import { Context as UserContextData } from '../../Context/UserContext';

const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
`;

const Box = styled.div`
  width: 100%;
  max-width: 350px;
  border: 1px solid #eee;
  border-radius: 8px;
  padding: 30px;
`;

const LoginRegister = () => {
  const { currentTab, setCurrentTab } = useContext(UserContextData);

  return (
    <div>
      <Navbar />
      <Container>
        <Box>
          <Tabs currentTab={currentTab} setCurrentTab={setCurrentTab} />
          {currentTab === 'login' ? <LoginForm /> : <RegisterForm />}
        </Box>
      </Container>
    </div>
  );
};

export default LoginRegister;