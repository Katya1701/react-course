import { Outlet, Link, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectRestaurantById } from '../redux/slices/restaurantSlice';

export default function RestaurantPage() {
  const { restaurantId } = useParams();
  const restaurant = useSelector((state) =>
    selectRestaurantById(state, restaurantId)
  );

  if (!restaurant) {
    return <div>Ресторан не найден</div>;
  }

  return (
    <div>
      <h2>{restaurant.name}</h2>

      <div style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
        <Link to="menu">Меню</Link>
        <Link to="reviews">Отзывы</Link>
      </div>

      <Outlet />
    </div>
  );
}
