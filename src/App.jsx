import { useSelector } from 'react-redux';
import { useState } from 'react';
import Restaurant from './components/Restaurant';
import Layout from './components/Layout.jsx';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import { UserProvider } from './contexts/UserContext.jsx';
import styles from './App.module.css';

function App() {
  const restaurants = useSelector((state) => state.restaurants);
  const [activeId, setActiveId] = useState(null);
  const activeRestaurant =
    restaurants.find((item) => item.id === activeId) ?? restaurants[0];

  return (
    <ThemeProvider>
      <UserProvider>
        <Layout>
          <div className={styles.container}>
            <div className={styles.tabs}>
              {restaurants.map((restaurant) => {
                const isActive = restaurant.id === activeRestaurant?.id;

                return (
                  <button
                    key={restaurant.id}
                    className={`${styles.tab} ${isActive ? styles.activeTab : ''}`}
                    onClick={() => setActiveId(restaurant.id)}
                  >
                    {restaurant.name}
                  </button>
                );
              })}
            </div>
            {activeRestaurant && <Restaurant restaurant={activeRestaurant} />}
          </div>
        </Layout>
      </UserProvider>
    </ThemeProvider>
  );
}

export default App;
