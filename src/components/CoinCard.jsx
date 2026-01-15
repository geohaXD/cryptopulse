import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Card = styled.div`
  background: rgba(30, 41, 59, 0.8);
  border: 1px solid #334155;
  border-radius: 12px;
  padding: 1.5rem;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
    border-color: #3b82f6;
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
`;

const CoinInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const CoinImage = styled.img`
  width: 40px;
  height: 40px;
  border-radius: 50%;
`;

const CoinName = styled.div`
  font-weight: bold;
  font-size: 1.1rem;
`;

const CoinSymbol = styled.span`
  color: #94a3b8;
  font-size: 0.9rem;
  margin-left: 0.5rem;
`;

const Price = styled.div`
  font-size: 1.3rem;
  font-weight: bold;
  color: #60a5fa;
  margin: 0.5rem 0;
`;

const MarketData = styled.div`
  display: flex;
  justify-content: space-between;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #334155;
`;

const MarketItem = styled.div`
  text-align: center;
  flex: 1;
`;

const MarketLabel = styled.div`
  font-size: 0.8rem;
  color: #94a3b8;
  margin-bottom: 0.2rem;
`;

const MarketValue = styled.div`
  font-weight: bold;
  font-size: 0.9rem;
  color: ${props => props.positive ? '#10b981' : '#ef4444'};
`;

const FavoriteButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.5rem;
  color: ${props => props.$isFavorite ? '#fbbf24' : '#475569'};
  transition: transform 0.2s;
  padding: 0.2rem;
  
  &:hover {
    transform: scale(1.2);
  }
`;

const ViewDetails = styled(Link)`
  display: block;
  text-align: center;
  margin-top: 1rem;
  padding: 0.5rem;
  background: rgba(59, 130, 246, 0.1);
  color: #60a5fa;
  text-decoration: none;
  border-radius: 6px;
  transition: all 0.3s;
  
  &:hover {
    background: rgba(59, 130, 246, 0.2);
    color: #3b82f6;
  }
`;

const CoinCard = ({ coin, isFavorite, onToggleFavorite }) => {
  const priceChange = coin.price_change_percentage_24h || 0;
  const marketCap = formatNumber(coin.market_cap);
  const volume = formatNumber(coin.total_volume);

  function formatNumber(num) {
    if (!num) return '$0.00';
    
    if (num >= 1e12) {
      return `$${(num / 1e12).toFixed(2)}T`;
    }
    if (num >= 1e9) {
      return `$${(num / 1e9).toFixed(2)}B`;
    }
    if (num >= 1e6) {
      return `$${(num / 1e6).toFixed(2)}M`;
    }
    return `$${num.toFixed(2)}`;
  }

  return (
    <Card>
      <CardHeader>
        <CoinInfo>
          <CoinImage src={coin.image} alt={coin.name} onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/40';
          }} />
          <div>
            <CoinName>
              {coin.name}
              <CoinSymbol>{coin.symbol?.toUpperCase()}</CoinSymbol>
            </CoinName>
          </div>
        </CoinInfo>
        <FavoriteButton
          $isFavorite={isFavorite}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleFavorite(coin.id);
          }}
          aria-label={isFavorite ? 'Eliminar de favoritos' : 'Añadir a favoritos'}
        >
          {isFavorite ? '★' : '☆'}
        </FavoriteButton>
      </CardHeader>
      
      <Price>
        ${coin.current_price?.toLocaleString('en-US', { 
          minimumFractionDigits: 2, 
          maximumFractionDigits: 2 
        })}
      </Price>
      
      <MarketData>
        <MarketItem>
          <MarketLabel>24h %</MarketLabel>
          <MarketValue positive={priceChange >= 0}>
            {priceChange >= 0 ? '↗' : '↘'} {Math.abs(priceChange).toFixed(2)}%
          </MarketValue>
        </MarketItem>
        
        <MarketItem>
          <MarketLabel>Cap. Mercado</MarketLabel>
          <MarketValue>{marketCap}</MarketValue>
        </MarketItem>
        
        <MarketItem>
          <MarketLabel>Volumen</MarketLabel>
          <MarketValue>{volume}</MarketValue>
        </MarketItem>
      </MarketData>
      
      <ViewDetails to={`/coin/${coin.id}`}>
        Ver Detalles →
      </ViewDetails>
    </Card>
  );
};

export default CoinCard;