import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export const Home: React.FC = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <div>Carregando...</div>;
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div>
      <h1>Hackathon Template</h1>
      <p>Bem-vindo ao template público. Você pode acessar a Home livremente sem estar autenticado.</p>
      <div>
        <Link to="/login">Login</Link>
        {' | '}
        <Link to="/signup">Cadastrar</Link>
      </div>
    </div>
  );
};
