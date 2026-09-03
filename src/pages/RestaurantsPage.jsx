import { useSelector } from 'react-redux';
import { Outlet } from 'react-router-dom';
import { selectRestaurantIds } from '../redux/slices/restaurantSlice';
import RestaurantTab from '../components/RestaurantTab';
import styles from '../App.module.css';

export default function RestaurantsPage() {
  const restaurantIds = useSelector(selectRestaurantIds);

  return (
    <div>
      <h2>Выбор ресторана</h2>
      <div className={styles.tabs}>
        {restaurantIds.map((id) => (
          <RestaurantTab key={id} restaurantId={id} />
        ))}
      </div>

      <Outlet />
    </div>
  );
}
