import React, { useContext, useRef } from 'react';
import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import StorefrontIcon from '@mui/icons-material/Storefront';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import Badge from '@mui/material/Badge';
import { Context as ProductContextData } from '../../Context/ProductContext';

const Container = styled.div`
  height: 100px;
  background: white;
  color: black;
  position: sticky;
  top: 0;
  width: 100vw;
  border-bottom: 2px solid lightgray;
`;

const Wrapper = styled.div`
  height: 100%;
  padding: 10px 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Left = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
`;

const SearchContainer = styled.div`
  border: 1px solid lightgray;
  display: flex;
  align-items: center;
  margin-left: 25px;
  padding: 5px;
  border-radius: 5px;
`;

const Input = styled.input`
  border: none;
  background: transparent;
  &:focus {
    outline: none;
  }
`;

const Button = styled.button`
  border: none;
  background: transparent;
`;

const Center = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  height: 100%;
  align-items: center;
`;

const Logo = styled.p`
  letter-spacing: 6px;
  font-size: 2.2em;
  cursor: pointer;
`;

const Right = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
  align-items: center;
`;

const MenuItem = styled.div`
  font-size: 14px;
  cursor: pointer;
  margin-left: 24px;
`;

const Navbar = () => {
  const { products, cartNumber, itemSearch } = useContext(ProductContextData);
  const navigate = useNavigate();
  const ref = useRef<HTMLInputElement>(null);

  let searchedProduct: string;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    searchedProduct = e.target.value;
  };

  const handleSubmit = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    itemSearch(searchedProduct);
    if (ref.current !== null) {
      ref.current.value = '';
    }
    navigateToShop();
  };

  const navigateToHome = () => {
    navigate('/');
    window.scrollTo(0, 0);
  };

  const navigateToShop = () => {
    navigate('/shop');
    window.scrollTo(0, 0);
  };

  const navigateToCart = () => {
    navigate('/cart');
    window.scrollTo(0, 0);
  };

  const navigateToProfile = () => {
    const curUserL = localStorage.getItem('curUserL');
    if (curUserL === 'true') {
      navigate('/profile');
    } else {
      navigate('/login');
    }
    window.scrollTo(0, 0);
  };

  return (
    <Container>
      <Wrapper>
        <Left>
          <SearchContainer>
            <Input placeholder="Buscar" ref={ref} onChange={handleChange} />
            <Button onClick={handleSubmit}>
              <SearchIcon style={{ color: 'gray', fontSize: 16 }} />
            </Button>
          </SearchContainer>
        </Left>
        <Center onClick={navigateToHome}>
          <Logo>MITIENDA</Logo>
        </Center>
        <Right>
          <MenuItem onClick={navigateToShop}>
            <StorefrontIcon />
          </MenuItem>
          <MenuItem onClick={navigateToProfile}>
            <AccountCircleIcon />
          </MenuItem>
          <MenuItem onClick={navigateToCart}>
            <Badge badgeContent={cartNumber} color="primary">
              <ShoppingCartOutlinedIcon />
            </Badge>
          </MenuItem>
        </Right>
      </Wrapper>
    </Container>
  );
};

export default Navbar;