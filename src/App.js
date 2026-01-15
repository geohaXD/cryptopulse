import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import CoinDetailPage from './pages/CoinDetailPage';
import Favorites from './pages/Favorites';
import { useFavorites } from './context/FavoritesContext';
import styled from 'styled-components';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
`;

const MainContent = styled.main`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
`;

const AppContent = () => {
  const { favorites } = useFavorites();
  
  return (
    <AppContainer>
      <Router>
        <Navbar favoriteCount={favorites.length} />
        <MainContent>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/coin/:coinId" element={<CoinDetailPage />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </MainContent>
      </Router>
    </AppContainer>
  );
};

const App = () => {
  return (
    <FavoritesProvider>
      <AppContent />
    </FavoritesProvider>
  );
};

export default App;