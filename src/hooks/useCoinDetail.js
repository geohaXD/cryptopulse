import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'https://api.coingecko.com/api/v3';

export const useCoinDetail = (coinId) => {
  const [coin, setCoin] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCoinDetail = async () => {
      if (!coinId) return;

      try {
        setLoading(true);
        const response = await axios.get(
          `${API_BASE}/coins/${coinId}`,
          {
            params: {
              localization: false,
              tickers: false,
              market_data: true,
              community_data: false,
              developer_data: false,
              sparkline: false
            }
          }
        );
        setCoin(response.data);
        setError(null);
      } catch (err) {
        setError('Error al cargar los detalles de la moneda');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchCoinDetail();
  }, [coinId]);

  return { coin, loading, error };
};