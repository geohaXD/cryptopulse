import React, { useMemo, useState } from 'react';
import styled from 'styled-components';
import { useCoins } from '../hooks/useCoins';
import { useFavorites } from '../context/FavoritesContext';
import CoinCard from '../components/CoinCard';
import SearchBar from '../components/SearchBar';

const PageContainer = styled.div`
  padding: 2rem 0;
  min-height: calc(100vh - 73px);
`;

const Title = styled.h1`
  font-size: 2.5rem;
  text-align: center;
  margin-bottom: 0.5rem;
  background: linear-gradient(90deg, #fbbf24, #f59e0b);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #94a3b8;
  margin-bottom: 2rem;
  font-size: 1.1rem;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 4rem 2rem;
  color: #94a3b8;
  max-width: 500px;
  margin: 0 auto;
  
  .icon {
    font-size: 4rem;
    margin-bottom: 1rem;
    opacity: 0.5;
  }
  
  h3 {
    color: #f1f5f9;
    margin-bottom: 0.5rem;
    font-size: 1.5rem;
  }
  
  p {
    line-height: 1.6;
    margin-bottom: 2rem;
  }
`;

const LoadingMessage = styled.div`
  text-align: center;
  padding: 3rem;
  color: #60a5fa;
`;

const Favorites = () => {
  const { coins, loading } = useCoins();
  const { favorites, toggleFavorite, isFavorite } = useFavorites();
  const [searchTerm, setSearchTerm] = useState('');

  const favoriteCoins = useMemo(() => {
    const favCoins = coins.filter(coin => favorites.includes(coin.id));
    
    if (!searchTerm.trim()) return favCoins;
    
    const term = searchTerm.toLowerCase();
    return favCoins.filter(coin => 
      coin.name.toLowerCase().includes(term) ||
      coin.symbol.toLowerCase().includes(term)
    );
  }, [coins, favorites, searchTerm]);

  if (loading) {
    return (
      <PageContainer>
        <LoadingMessage>Cargando criptomonedas...</LoadingMessage>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Title>⭐ Mis Favoritos</Title>
      <Subtitle>
        {favorites.length === 0 
          ? 'Añade criptomonedas a favoritos para verlas aquí'
          : `Tienes ${favorites.length} criptomoneda${favorites.length !== 1 ? 's' : ''} favorita${favorites.length !== 1 ? 's' : ''}`
        }
      </Subtitle>
      
      {favorites.length > 0 && (
        <SearchBar value={searchTerm} onChange={setSearchTerm} />
      )}
      
      {favorites.length === 0 ? (
        <EmptyState>
          <div className="icon" role="img" aria-label="star">☆</div>
          <h3>No tienes favoritos aún</h3>
          <p>Haz clic en la estrella de cualquier criptomoneda en la página principal para añadirla a tus favoritos.</p>
        </EmptyState>
      ) : favoriteCoins.length === 0 ? (
        <EmptyState>
          <div className="icon" role="img" aria-label="search">🔍</div>
          <h3>No se encontraron favoritos</h3>
          <p>No hay criptomonedas favoritas que coincidan con "{searchTerm}"</p>
        </EmptyState>
      ) : (
        <Grid>
          {favoriteCoins.map(coin => (
            <CoinCard
              key={coin.id}
              coin={coin}
              isFavorite={isFavorite(coin.id)}
              onToggleFavorite={() => toggleFavorite(coin.id)}
            />
          ))}
        </Grid>
      )}
    </PageContainer>
  );
};

export default Favorites;