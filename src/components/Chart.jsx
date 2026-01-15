import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts';
import styled from 'styled-components';

const ChartContainer = styled.div`
  background: rgba(30, 41, 59, 0.8);
  border-radius: 12px;
  padding: 1.5rem;
  margin: 2rem 0;
  border: 1px solid #334155;
`;

const ChartHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
`;

const ChartTitle = styled.h3`
  color: #f1f5f9;
  font-size: 1.2rem;
  margin: 0;
`;

const DaysSelector = styled.div`
  display: flex;
  gap: 0.5rem;
`;

const DayButton = styled.button`
  background: ${props => props.$active ? '#3b82f6' : 'rgba(30, 41, 59, 0.6)'};
  color: ${props => props.$active ? '#ffffff' : '#94a3b8'};
  border: 1px solid ${props => props.$active ? '#3b82f6' : '#334155'};
  padding: 0.5rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.3s;
  
  &:hover {
    background: ${props => props.$active ? '#2563eb' : 'rgba(59, 130, 246, 0.1)'};
    border-color: #3b82f6;
  }
`;

const ErrorMessage = styled.div`
  color: #ef4444;
  text-align: center;
  padding: 2rem;
  background: rgba(239, 68, 68, 0.1);
  border-radius: 8px;
  margin: 1rem 0;
`;

const LoadingMessage = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 3rem;
  color: #60a5fa;
  
  .spinner {
    border: 2px solid rgba(59, 130, 246, 0.3);
    border-radius: 50%;
    border-top: 2px solid #3b82f6;
    width: 20px;
    height: 20px;
    animation: spin 1s linear infinite;
    margin-right: 10px;
  }
  
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }
`;

const CustomTooltip = styled.div`
  background: rgba(15, 23, 42, 0.95);
  border: 1px solid #334155;
  padding: 1rem;
  border-radius: 8px;
  color: #f1f5f9;
  
  .label {
    color: #94a3b8;
    font-size: 0.9rem;
    margin-bottom: 0.5rem;
  }
  
  .price {
    color: #60a5fa;
    font-size: 1.2rem;
    font-weight: bold;
  }
`;

const Chart = ({ coinId }) => {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [days, setDays] = useState(7);

  useEffect(() => {
    const fetchChartData = async () => {
      if (!coinId) return;

      try {
        setLoading(true);
        const response = await axios.get(
          `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart`,
          {
            params: {
              vs_currency: 'usd',
              days: days
            }
          }
        );

        const prices = response.data.prices || [];
        const formattedData = prices.map(([timestamp, price]) => ({
          date: new Date(timestamp).toLocaleDateString('es-ES', {
            day: 'numeric',
            month: 'short'
          }),
          timestamp: new Date(timestamp).getTime(),
          price: price
        }));

        setChartData(formattedData);
        setError(null);
      } catch (err) {
        setError('Error al cargar los datos del gráfico. Intente nuevamente.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchChartData();
  }, [coinId, days]);

  if (loading) {
    return (
      <ChartContainer>
        <LoadingMessage>
          <div className="spinner"></div>
          Cargando gráfico...
        </LoadingMessage>
      </ChartContainer>
    );
  }

  if (error) {
    return (
      <ChartContainer>
        <ErrorMessage>{error}</ErrorMessage>
      </ChartContainer>
    );
  }

  if (chartData.length === 0) {
    return (
      <ChartContainer>
        <ErrorMessage>No hay datos disponibles para el gráfico</ErrorMessage>
      </ChartContainer>
    );
  }

  const latestPrice = chartData[chartData.length - 1]?.price || 0;
  const firstPrice = chartData[0]?.price || 0;
  const priceChange = ((latestPrice - firstPrice) / firstPrice) * 100;

  const CustomTooltipComponent = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <CustomTooltip>
          <div className="label">{label}</div>
          <div className="price">${payload[0].value.toLocaleString('en-US', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
          })}</div>
        </CustomTooltip>
      );
    }
    return null;
  };

  return (
    <ChartContainer>
      <ChartHeader>
        <ChartTitle>
          📈 Tendencia de Precios ({days} días) 
          <span style={{ 
            color: priceChange >= 0 ? '#10b981' : '#ef4444',
            marginLeft: '10px',
            fontSize: '0.9rem'
          }}>
            {priceChange >= 0 ? '↗' : '↘'} {Math.abs(priceChange).toFixed(2)}%
          </span>
        </ChartTitle>
        <DaysSelector>
          <DayButton 
            $active={days === 1} 
            onClick={() => setDays(1)}
          >
            1D
          </DayButton>
          <DayButton 
            $active={days === 7} 
            onClick={() => setDays(7)}
          >
            7D
          </DayButton>
          <DayButton 
            $active={days === 30} 
            onClick={() => setDays(30)}
          >
            30D
          </DayButton>
        </DaysSelector>
      </ChartHeader>
      
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={chartData}>
          <CartesianGrid 
            strokeDasharray="3 3" 
            stroke="#334155" 
            vertical={false}
          />
          <XAxis 
            dataKey="date" 
            stroke="#94a3b8"
            fontSize={12}
          />
          <YAxis 
            stroke="#94a3b8"
            fontSize={12}
            tickFormatter={(value) => `$${value.toLocaleString('en-US', {
              minimumFractionDigits: 0,
              maximumFractionDigits: 0
            })}`}
          />
          <Tooltip content={<CustomTooltipComponent />} />
          <Area 
            type="monotone" 
            dataKey="price" 
            stroke="#3b82f6" 
            fill="url(#colorPrice)" 
            strokeWidth={2}
          />
          <defs>
            <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
            </linearGradient>
          </defs>
        </AreaChart>
      </ResponsiveContainer>
    </ChartContainer>
  );
};

export default Chart;