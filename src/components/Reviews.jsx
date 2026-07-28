import { useUser } from '../contexts/UserContext';
import Review from './Review';
import ReviewForm from './ReviewForm';
import styles from './Reviews.module.css';

function Reviews({ reviews }) {
  const { user } = useUser();
  const hasReviews = reviews && reviews.length > 0;

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Отзывы</h3>

      {hasReviews ? (
        <ul className={styles.list}>
          {reviews.map((reviewId) => (
            <Review key={reviewId} reviewId={reviewId} />
          ))}
        </ul>
      ) : (
        <p className={styles.empty}>Отзывов пока нет.</p>
      )}

      {user && <ReviewForm />}
    </div>
  );
}

export default Reviews;
