import styles from "./CourseCard.module.css";
import {
  FaStar,
  FaClock,
  FaUserGraduate
} from "react-icons/fa";

function CourseCard({
  image,
  title,
  category,
  students,
  duration,
  price,
}) {
  return (

    <div className={styles.card}>

      <img
        src={image}
        alt={title}
      />

      <div className={styles.content}>

        <span className={styles.category}>
          {category}
        </span>

        <h3>{title}</h3>

        <div className={styles.rating}>

          <FaStar />

          <span>4.9 (2,350)</span>

        </div>

        <div className={styles.info}>

          <span>

            <FaUserGraduate />

            {students}

          </span>

          <span>

            <FaClock />

            {duration}

          </span>

        </div>

        <div className={styles.footer}>

          <h2>{price}</h2>

          <button>

            Enroll Now

          </button>

        </div>

      </div>

    </div>

  );
}

export default CourseCard;