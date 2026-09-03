import { NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectRestaurantById } from '../redux/slices/restaurantSlice';

export default function RestaurantTab({ restaurantId }) {
  const restaurant = useSelector((state) =>
    selectRestaurantById(state, restaurantId)
  );

  if (!restaurant) {
    return null;
  }

  return <NavLink to={restaurantId}>{restaurant.name}</NavLink>;
}
