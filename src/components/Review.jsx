import { useSelector } from 'react-redux';
import styles from './Reviews.module.css';

function Review({ reviewId }) {
  const review = useSelector((state) =>
    state.reviews?.find((item) => item.id === reviewId)
  );

  const author = useSelector((state) =>
    state.users?.find((u) => u.id === review?.userId || u.id === review?.user)
  );

  if (!review) return null;

  return (
    <li className={styles.reviewItem}>
      {author?.name && <strong>{author.name}: </strong>}
      {review.text}
    </li>
  );
}

export default Review;
