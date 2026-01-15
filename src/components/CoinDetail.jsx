import React from 'react';
import styled from 'styled-components';

const DetailContainer = styled.div`
  background: rgba(30, 41, 59, 0.8);
  border-radius: 16px;
  padding: 2rem;
  margin: 2rem 0;
  border: 1px solid #334155;
`;

const DetailHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 2rem;
`;

const DetailImage = styled.img`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 3px solid #3b82f6;
`;

const DetailTitle = styled.h1`
  font-size: 2.5rem;
  color: #f1f5f9;
  margin: 0;
`;

const DetailSymbol = styled.span`
  color: #60a5fa;
  font-size: 1.5rem;
  margin-left: 1rem;
  opacity: 0.8;
`;

const PriceSection = styled.div`
  background: rgba(15, 23, 42, 0.6);
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  text-align: center;
`;

const CurrentPrice = styled.div`
  font-size: 3.5rem;
  font-weight: bold;
  color: #60a5fa;
  margin-bottom: 0.5rem;
`;

const PriceChange = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${props => props.$positive ? '#10b981' : '#ef4444'};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 1rem;
  margin: 2rem 0;
`;

const StatCard = styled.div`
  background: rgba(15, 23, 42, 0.6);
  border-radius: 10px;
  padding: 1.5rem;
  border: 1px solid #334155;
  transition: all 0.3s;
  
  &:hover {
    border-color: #3b82f6;
    transform: translateY(-2px);
  }
`;

const StatLabel = styled.div`
  color: #94a3b8;
  font-size: 0.9rem;
  margin-bottom: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const StatValue = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: #f1f5f9;
`;

const Description = styled.div`
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid #334155;
  
  h3 {
    color: #f1f5f9;
    margin-bottom: 1rem;
    font-size: 1.5rem;
  }
  
  p {
    color: #cbd5e1;
    line-height: 1.8;
    font-size: 1.1rem;
  }
`;

const CoinDetail = ({ coin }) => {
  if (!coin) return null;

  const marketData = coin.market_data || {};
  
  const stats = [
    { 
      label: 'Precio Máximo 24h', 
      value: `$${marketData.high_24h?.usd?.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }) || 'N/A'}` 
    },
    { 
      label: 'Precio Mínimo 24h', 
      value: `$${marketData.low_24h?.usd?.toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }) || 'N/A'}` 
    },
    { 
      label: 'Cap. de Mercado', 
      value: `$${(marketData.market_cap?.usd || 0).toLocaleString('en-US')}` 
    },
    { 
      label: 'Volumen 24h', 
      value: `$${(marketData.total_volume?.usd || 0).toLocaleString('en-US')}` 
    },
    { 
      label: 'Suministro Circulante', 
      value: `${(marketData.circulating_supply || 0).toLocaleString('en-US')}` 
    },
    { 
      label: 'Suministro Total', 
      value: `${(marketData.total_supply || 0).toLocaleString('en-US')}` 
    },
  ];

  const priceChange24h = marketData.price_change_percentage_24h || 0;

  return (
    <DetailContainer>
      <DetailHeader>
        <DetailImage 
          src={coin.image?.large} 
          alt={coin.name}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://via.placeholder.com/80';
          }}
        />
        <div>
          <DetailTitle>
            {coin.name}
            <DetailSymbol>{coin.symbol?.toUpperCase()}</DetailSymbol>
          </DetailTitle>
        </div>
      </DetailHeader>

      <PriceSection>
        <CurrentPrice>
          ${(marketData.current_price?.usd || 0).toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}
        </CurrentPrice>
        <PriceChange $positive={priceChange24h >= 0}>
          {priceChange24h >= 0 ? '↗' : '↘'}
          {Math.abs(priceChange24h).toFixed(2)}% (24h)
        </PriceChange>
      </PriceSection>

      <StatsGrid>
        {stats.map((stat, index) => (
          <StatCard key={index}>
            <StatLabel>{stat.label}</StatLabel>
            <StatValue>{stat.value}</StatValue>
          </StatCard>
        ))}
      </StatsGrid>

      {coin.description?.en && (
        <Description>
          <h3>📖 Descripción</h3>
          <p dangerouslySetInnerHTML={{ 
            __html: coin.description.en.length > 500 
              ? coin.description.en.substring(0, 500) + '...' 
              : coin.description.en 
          }} />
        </Description>
      )}
    </DetailContainer>
  );
};

export default CoinDetail;