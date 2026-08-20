import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectDishById } from '../redux/slices/dishSlice';

export default function DishPage() {
  const { dishId } = useParams();
  const dish = useSelector((state) => selectDishById(state, dishId));

  if (!dish) {
    return <div>Блюдо не найдено</div>;
  }

  return (
    <div>
      <h2>{dish.name}</h2>
      <p>Цена: {dish.price} ₽</p>
      {dish.ingredients && <p>Ингредиенты: {dish.ingredients.join(', ')}</p>}
    </div>
  );
}
