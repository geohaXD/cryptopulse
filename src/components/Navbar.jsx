import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import styled from 'styled-components';

const Nav = styled.nav`
  background: rgba(15, 23, 42, 0.95);
  backdrop-filter: blur(10px);
  padding: 1rem 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  border-bottom: 1px solid rgba(51, 65, 85, 0.5);
`;

const NavContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const Logo = styled(Link)`
  font-size: 1.8rem;
  font-weight: bold;
  color: #60a5fa;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: color 0.3s;
  
  &:hover {
    color: #3b82f6;
  }
`;

const NavLinks = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const NavLink = styled(Link)`
  color: #cbd5e1;
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  &:hover {
    color: #ffffff;
    background: rgba(59, 130, 246, 0.1);
  }
  
  &.active {
    color: #60a5fa;
    background: rgba(59, 130, 246, 0.2);
  }
`;

const FavoriteCount = styled.span`
  background: #3b82f6;
  color: white;
  border-radius: 50%;
  width: 24px;
  height: 24px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8rem;
  font-weight: bold;
`;

const Navbar = ({ favoriteCount }) => {
  const location = useLocation();
  
  return (
    <Nav>
      <NavContainer>
        <Logo to="/">
          <span role="img" aria-label="pulse">💎</span>
          CryptoPulse
        </Logo>
        <NavLinks>
          <NavLink 
            to="/" 
            className={location.pathname === '/' ? 'active' : ''}
          >
            📊 Mercado
          </NavLink>
          <NavLink 
            to="/favorites"
            className={location.pathname === '/favorites' ? 'active' : ''}
          >
            ⭐ Favoritos
            {favoriteCount > 0 && (
              <FavoriteCount>{favoriteCount}</FavoriteCount>
            )}
          </NavLink>
        </NavLinks>
      </NavContainer>
    </Nav>
  );
};

export default Navbar;