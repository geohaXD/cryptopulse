import { useState, useEffect } from 'react';
import axios from 'axios';

const API_BASE = 'https://api.coingecko.com/api/v3';

export const useCoins = () => {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCoins = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${API_BASE}/coins/markets`,
        {
          params: {
            vs_currency: 'usd',
            order: 'market_cap_desc',
            per_page: 20,
            page: 1,
            sparkline: false
          }
        }
      );
      setCoins(response.data);
      setError(null);
    } catch (err) {
      setError('Error al cargar las criptomonedas. Por favor, intente nuevamente.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoins();
    // Actualizar cada 60 segundos
    const interval = setInterval(fetchCoins, 60000);
    return () => clearInterval(interval);
  }, []);

  return { coins, loading, error, refetch: fetchCoins };
};