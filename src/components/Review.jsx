import { useSelector } from 'react-redux';
import { selectReviewById } from '../redux/slices/reviewSlice';
import { selectUserById } from '../redux/slices/userSlice';
import styles from './Reviews.module.css';

function Review({ reviewId }) {
  const review = useSelector((state) => selectReviewById(state, reviewId));

  const author = useSelector((state) =>
    selectUserById(state, review?.userId || review?.user)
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
