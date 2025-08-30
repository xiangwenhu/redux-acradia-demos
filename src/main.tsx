import { StrictMode, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider, createBrowserRouter } from 'react-router-dom';
import routes from './router/index';
import './index.css';
import React from 'react';
import { Provider } from 'react-redux';
import configStore from './store'; // 引入你的 store

const router = createBrowserRouter(
  routes.map(route => ({
    path: route.path,
    element: (
      <Suspense fallback={<div>Loading...</div>}>
        {React.createElement(React.lazy(route.component as any))}
      </Suspense>
    ),
  }))
);

const store = configStore(); // 创建 store 实例
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);