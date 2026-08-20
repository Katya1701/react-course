import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useUser } from '../contexts/UserContext';
import { useDishCount } from '../hooks/useDishCount';
import { selectDishById } from '../redux/slices/dishSlice';
import Counter from './Counter';
import styles from './Dish.module.css';

export default function Dish({ dishId }) {
  const { user } = useUser();
  const dish = useSelector((state) => selectDishById(state, dishId));
  const { count, increment, decrement } = useDishCount(dishId);

  if (!dish) return null;

  return (
    <li className={styles.dish}>
      <span className={styles.name}>
        <Link to={`/dish/${dishId}`}>{dish.name}</Link> -{' '}
        <strong>{dish.price} руб.</strong>
      </span>

      {user && (
        <Counter
          value={count}
          onIncrement={increment}
          onDecrement={decrement}
          min={0}
          max={5}
        />
      )}
    </li>
  );
}
