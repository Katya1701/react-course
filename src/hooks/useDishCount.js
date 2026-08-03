import { useDispatch, useSelector } from 'react-redux';
import {
  addToCart,
  removeFromCart,
  selectCartItemAmountById,
} from '../redux/slices/cartSlice';

export function useDishCount(dishId) {
  const dispatch = useDispatch();
  const count = useSelector((state) => selectCartItemAmountById(state, dishId));

  const increment = () => {
    if (count >= 5) return;
    dispatch(addToCart(dishId));
  };

  const decrement = () => {
    if (count <= 0) return;
    dispatch(removeFromCart(dishId));
  };

  return { count, increment, decrement };
}
