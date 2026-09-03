import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectRestaurantById } from '../redux/slices/restaurantSlice';
import Dish from './Dish';
import styles from './Menu.module.css';

export default function Menu() {
  const { restaurantId } = useParams();

  const restaurant = useSelector((state) =>
    selectRestaurantById(state, restaurantId)
  );
  const menu = restaurant?.menu;

  if (!menu || menu.length === 0) {
    return <p>Меню пока недоступно</p>;
  }

  return (
    <div>
      <h3 className={styles.title}>Меню</h3>
      <ul className={styles.list}>
        {menu.map((dishId) => (
          <Dish key={dishId} dishId={dishId} />
        ))}
      </ul>
    </div>
  );
}
