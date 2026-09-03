import { Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import { UserProvider } from './contexts/UserContext.jsx';

import HomePage from './pages/HomePage.jsx';
import RestaurantsPage from './pages/RestaurantsPage.jsx';
import RestaurantPage from './pages/RestaurantPage.jsx';
import Menu from './components/Menu.jsx';
import Reviews from './components/Reviews.jsx';
import DishPage from './pages/DishPage.jsx';

function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />

            <Route path="/restaurants" element={<RestaurantsPage />}>
              <Route path=":restaurantId" element={<RestaurantPage />}>
                <Route index element={<Navigate to="menu" replace />} />

                <Route path="menu" element={<Menu />} />
                <Route path="reviews" element={<Reviews />} />
              </Route>
            </Route>

            <Route path="/dish/:dishId" element={<DishPage />} />
            <Route path="*" element={<h2>404 - Страница не найдена</h2>} />
          </Routes>
        </Layout>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
