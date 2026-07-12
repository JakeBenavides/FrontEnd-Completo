import React, { useState } from 'react';
import styled from 'styled-components';
import Navbar from '../Navbar/Navbar';
import ProfileNav from '../ProfileNav/ProfileNav';
import AccountDetails from '../AccountDetails/AccountDetails';
import PastOrders from '../PastOrders/PastOrders';

const Container = styled.div`
  display: flex;
  min-height: 70vh;
`;

const Content = styled.div`
  flex: 1;
`;

const UserProfile = () => {
  const [activeSection, setActiveSection] = useState('details');

  return (
    <div>
      <Navbar />
      <Container>
        <ProfileNav activeSection={activeSection} setActiveSection={setActiveSection} />
        <Content>
          {activeSection === 'details' && <AccountDetails />}
          {activeSection === 'orders' && <PastOrders />}
        </Content>
      </Container>
    </div>
  );
};

export default UserProfile;