import { useSelector } from 'react-redux';
import { Link, Outlet } from 'react-router-dom';
import styles from '../App.module.css';

export default function RestaurantsPage() {
  const restaurantIds = useSelector((state) => state.restaurants.ids);
  const restaurantsEntities = useSelector(
    (state) => state.restaurants.entities
  );

  if (!restaurantIds) {
    return null;
  }

  return (
    <div>
      <h2>Выбор ресторана</h2>
      <div className={styles.tabs}>
        {restaurantIds.map((id) => {
          const restaurant = restaurantsEntities[id];

          return (
            <Link key={id} to={`/restaurants/${id}`} className={styles.tab}>
              {restaurant.name}
            </Link>
          );
        })}
      </div>

      <Outlet />
    </div>
  );
}
