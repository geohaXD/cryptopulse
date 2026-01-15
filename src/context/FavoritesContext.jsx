import React, { createContext, useState, useContext, useEffect } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState([]);

  // Cargar favoritos desde localStorage al iniciar
  useEffect(() => {
    const savedFavorites = localStorage.getItem('cryptoFavorites');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // Guardar favoritos en localStorage cuando cambian
  useEffect(() => {
    localStorage.setItem('cryptoFavorites', JSON.stringify(favorites));
  }, [favorites]);

  const addFavorite = (coinId) => {
    if (!favorites.includes(coinId)) {
      setFavorites([...favorites, coinId]);
    }
  };

  const removeFavorite = (coinId) => {
    setFavorites(favorites.filter(id => id !== coinId));
  };

  const toggleFavorite = (coinId) => {
    if (favorites.includes(coinId)) {
      removeFavorite(coinId);
    } else {
      addFavorite(coinId);
    }
  };

  const isFavorite = (coinId) => {
    return favorites.includes(coinId);
  };

  return (
    <FavoritesContext.Provider value={{
      favorites,
      addFavorite,
      removeFavorite,
      toggleFavorite,
      isFavorite
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};