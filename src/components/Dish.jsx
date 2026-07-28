import { useDispatch, useSelector } from 'react-redux';
import { useUser } from '../contexts/UserContext';
import { addToCart, removeFromCart } from '../redux/slices/cartSlice';
import Counter from './Counter';
import styles from './Dish.module.css';

function Dish({ dishId }) {
  const dispatch = useDispatch();
  const { user } = useUser();
  const dish = useSelector((state) =>
    state.dishes.find((item) => item.id === dishId)
  );
  const count = useSelector((state) => state.cart[dish.id] || 0);

  if (!dish) return null;
  const decrement = () => {
    if (count <= 0) return;
    dispatch(removeFromCart(dishId));
  };

  const increment = () => {
    if (count >= 5) return;
    dispatch(addToCart(dishId));
  };

  return (
    <li className={styles.dish}>
      <span className={styles.name}>
        {dish.name} - <strong>{dish.price} руб.</strong>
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

export default Dish;
