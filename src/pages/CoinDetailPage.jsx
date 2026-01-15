import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useCoinDetail } from '../hooks/useCoinDetail';
import { useFavorites } from '../context/FavoritesContext';
import CoinDetail from '../components/CoinDetail';
import Chart from '../components/Chart';

const PageContainer = styled.div`
  padding: 2rem 0;
  min-height: calc(100vh - 73px);
`;

const BackButton = styled.button`
  background: rgba(59, 130, 246, 0.1);
  color: #60a5fa;
  border: 1px solid rgba(59, 130, 246, 0.3);
  padding: 0.7rem 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 2rem;
  transition: all 0.3s;
  font-size: 1rem;
  font-weight: 500;
  
  &:hover {
    background: rgba(59, 130, 246, 0.2);
    border-color: #3b82f6;
    transform: translateX(-2px);
  }
`;

const FavoriteButton = styled.button`
  background: ${props => props.$isFavorite ? '#fbbf24' : 'rgba(59, 130, 246, 0.1)'};
  color: ${props => props.$isFavorite ? '#1f2937' : '#60a5fa'};
  border: 1px solid ${props => props.$isFavorite ? '#fbbf24' : 'rgba(59, 130, 246, 0.3)'};
  padding: 0.7rem 1.2rem;
  border-radius: 8px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.3s;
  font-size: 1rem;
  font-weight: 500;
  
  &:hover {
    background: ${props => props.$isFavorite ? '#f59e0b' : 'rgba(59, 130, 246, 0.2)'};
    border-color: ${props => props.$isFavorite ? '#f59e0b' : '#3b82f6'};
    transform: translateY(-2px);
  }
`;

const HeaderActions = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  flex-wrap: wrap;
  gap: 1rem;
`;

const LoadingMessage = styled.div`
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

const ErrorMessage = styled.div`
  text-align: center;
  padding: 3rem;
  color: #ef4444;
  background: rgba(239, 68, 68, 0.1);
  border-radius: 12px;
  margin: 2rem 0;
  border: 1px solid rgba(239, 68, 68, 0.3);
`;

const CoinDetailPage = () => {
  const { coinId } = useParams();
  const navigate = useNavigate();
  const { coin, loading, error } = useCoinDetail(coinId);
  const { isFavorite, toggleFavorite } = useFavorites();

  if (loading) {
    return (
      <PageContainer>
        <LoadingMessage>
          <div className="spinner"></div>
          Cargando detalles de la criptomoneda...
        </LoadingMessage>
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <ErrorMessage>
          <h3>⚠️ Error al cargar los detalles</h3>
          <p>{error}</p>
          <BackButton onClick={() => navigate('/')}>
            ← Volver al listado
          </BackButton>
        </ErrorMessage>
      </PageContainer>
    );
  }

  if (!coin) {
    return (
      <PageContainer>
        <ErrorMessage>
          <h3>❌ Criptomoneda no encontrada</h3>
          <p>La criptomoneda que buscas no existe o ha sido eliminada.</p>
          <BackButton onClick={() => navigate('/')}>
            ← Volver al listado
          </BackButton>
        </ErrorMessage>
      </PageContainer>
    );
  }

  return (
    <PageContainer>
      <HeaderActions>
        <BackButton onClick={() => navigate(-1)}>
          ← Volver
        </BackButton>
        
        <FavoriteButton
          $isFavorite={isFavorite(coin.id)}
          onClick={() => toggleFavorite(coin.id)}
        >
          {isFavorite(coin.id) ? '★ Eliminar de favoritos' : '☆ Añadir a favoritos'}
        </FavoriteButton>
      </HeaderActions>
      
      <CoinDetail coin={coin} />
      
      <Chart coinId={coinId} />
    </PageContainer>
  );
};

export default CoinDetailPage;