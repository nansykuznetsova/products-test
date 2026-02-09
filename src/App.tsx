import { Route, Routes } from 'react-router-dom';

import { LoginPage } from '@/pages';
import { ProductsPage } from '@/pages/ProductsPage';

import './App';

function App() {
  return (
    <>
      <Routes>
        <Route
          path='/'
          element={<LoginPage />}
        />
        <Route
          path='/products'
          element={<ProductsPage />}
        />
      </Routes>
    </>
  );
}

export default App;
