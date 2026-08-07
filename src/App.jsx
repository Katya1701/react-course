import { useSelector } from 'react-redux';
import { useState } from 'react';
import Restaurant from './components/Restaurant';
import Layout from './components/Layout.jsx';
import { ThemeProvider } from './contexts/ThemeContext.jsx';
import { UserProvider } from './contexts/UserContext.jsx';
import styles from './App.module.css';

function App() {
  const restaurantIds = useSelector((state) => state.restaurants.ids);
  const restaurantsEntites = useSelector((state) => state.restaurants.entities);

  console.log('restaurantIds:', restaurantIds);
  console.log('restaurantsEntites:', restaurantsEntites);

  const [activeId, setActiveId] = useState(null);
  const activeIdValue = activeId ?? restaurantIds?.[0];
  const activeRestaurant = activeIdValue
    ? restaurantsEntites[activeIdValue]
    : null;

  if (!restaurantIds) {
    return null;
  }

  return (
    <ThemeProvider>
      <UserProvider>
        <Layout>
          <div className={styles.container}>
            <div className={styles.tabs}>
              {restaurantIds.map((id) => {
                const restaurant = restaurantsEntites[id];
                const isActive = id === activeIdValue;

                return (
                  <button
                    key={id}
                    className={`${styles.tab} ${isActive ? styles.activeTab : ''}`}
                    onClick={() => setActiveId(id)}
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
