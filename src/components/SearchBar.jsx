import React from 'react';
import styled from 'styled-components';

const SearchContainer = styled.div`
  margin: 2rem auto;
  max-width: 600px;
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 1rem 1.5rem;
  font-size: 1rem;
  background: rgba(30, 41, 59, 0.8);
  border: 2px solid #334155;
  border-radius: 12px;
  color: #f1f5f9;
  transition: all 0.3s;
  
  &:focus {
    outline: none;
    border-color: #3b82f6;
    box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.3);
  }
  
  &::placeholder {
    color: #94a3b8;
  }
`;

const SearchBar = ({ value, onChange }) => {
  return (
    <SearchContainer>
      <SearchInput
        type="text"
        placeholder="🔍 Buscar criptomonedas por nombre o símbolo..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </SearchContainer>
  );
};

export default SearchBar;