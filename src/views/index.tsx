import React from 'react';
import { useNavigate } from 'react-router-dom';
import routes from '../router/index';

const App: React.FC = () => {
  const navigate = useNavigate();

  return (
    <ul>
      {routes.map(route => (
        <li key={route.path}>
          <button onClick={() => navigate(route.path)}>
            {route.path}
          </button>
        </li>
      ))}
    </ul>
  );
};

export default App;