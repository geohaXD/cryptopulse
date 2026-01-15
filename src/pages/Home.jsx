import React, { useState, useMemo } from 'react';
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
  background: linear-gradient(90deg, #60a5fa, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

const Subtitle = styled.p`
  text-align: center;
  color: #94a3b8;
  margin-bottom: 2rem;
  font-size: 1.1rem;
  max-width: 600px;
  margin-left: auto;
  margin-right: auto;
  line-height: 1.6;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
`;

const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  color: #60a5fa;
  font-size: 1.2rem;
  
  .spinner {
    border: 3px solid rgba(59, 130, 246, 0.3);
    border-radius: 50%;
    border-top: 3px solid #3b82f6;
    width: 50px;
    height: 50px;
    animation: spin 1s linear infinite;
    margin-bottom: 1rem;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const ErrorContainer = styled.div`
  text-align: center;
  padding: 3rem;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
  border-radius: 12px;
  margin: 2rem 0;
  border: 1px solid rgba(239, 68, 68, 0.3);
  
  button {
    background: rgba(239, 68, 68, 0.2);
    color: #fca5a5;
    border: 1px solid rgba(239, 68, 68, 0.3);
    padding: 0.7rem 1.5rem;
    border-radius: 8px;
    cursor: pointer;
    margin-top: 1.5rem;
    font-size: 1rem;
    transition: all 0.3s;
    
    &:hover {
      background: rgba(239, 68, 68, 0.3);
    }
  }
`;

const NoResults = styled.div`
  text-align: center;
  padding: 3rem;
  color: #94a3b8;
  font-size: 1.1rem;
  
  .icon {
    font-size: 3rem;
    margin-bottom: 1rem;
    opacity: 0.5;
  }
`;

const StatsBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(30, 41, 59, 0.6);
  padding: 1rem 1.5rem;
  border-radius: 10px;
  margin: 1.5rem 0;
  border: 1px solid #334155;
`;

const Stat = styled.div`
  text-align: center;
`;

const StatValue = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  color: #60a5fa;
`;

const StatLabel = styled.div`
  font-size: 0.9rem;
  color: #94a3b8;
`;

const Home = () => {
  const { coins, loading, error, refetch } = useCoins();
  const { toggleFavorite, isFavorite } = useFavorites();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredCoins = useMemo(() => {
    if (!searchTerm.trim()) return coins;
    
    const term = searchTerm.toLowerCase();
    return coins.filter(coin => 
      coin.name.toLowerCase().includes(term) ||
      coin.symbol.toLowerCase().includes(term)
    );
  }, [coins, searchTerm]);

  // Calcular estadísticas
  const totalMarketCap = coins.reduce((sum, coin) => sum + (coin.market_cap || 0), 0);
  const averageChange = coins.length > 0 
    ? coins.reduce((sum, coin) => sum + (coin.price_change_percentage_24h || 0), 0) / coins.length
    : 0;

  if (loading) {
    return (
      <PageContainer>
        <LoadingContainer>
          <div className="spinner"></div>
          Cargando criptomonedas...
        </LoadingContainer>
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <ErrorContainer>
          <h3>⚠️ Error al cargar datos</h3>
          <p>{error}</p>
          <button onClick={refetch}>
            Reintentar
          </button>
        </ErrorContainer>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <Title>CryptoPulse</Title>
      <Subtitle>
        Monitorea las 20 criptomonedas con mayor capitalización de mercado en tiempo real. 
        Los datos se actualizan automáticamente cada 60 segundos.
      </Subtitle>
      
      <StatsBar>
        <Stat>
          <StatValue>{coins.length}</StatValue>
          <StatLabel>Criptomonedas</StatLabel>
        </Stat>
        <Stat>
          <StatValue>
            ${(totalMarketCap / 1e12).toFixed(2)}T
          </StatValue>
          <StatLabel>Cap. Total</StatLabel>
        </Stat>
        <Stat>
          <StatValue $positive={averageChange >= 0}>
            {averageChange >= 0 ? '+' : ''}{averageChange.toFixed(2)}%
          </StatValue>
          <StatLabel>Cambio Promedio 24h</StatLabel>
        </Stat>
      </StatsBar>
      
      <SearchBar value={searchTerm} onChange={setSearchTerm} />
      
      {filteredCoins.length === 0 ? (
        <NoResults>
          <div className="icon">🔍</div>
          <h3>No se encontraron criptomonedas</h3>
          <p>No hay resultados que coincidan con "{searchTerm}"</p>
        </NoResults>
      ) : (
        <Grid>
          {filteredCoins.map(coin => (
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

export default Home;