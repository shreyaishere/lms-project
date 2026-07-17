import styles from "./FeaturedCourses.module.css";
import CourseCard from "../CourseCard/CourseCard";

const courses = [

  {

    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900",

    title: "Digital Marketing Mastery",

    category: "Marketing",

    students: "8,250",

    duration: "6 Months",

    price: "₹24,999",

  },

  {

    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=900",

    title: "SEO Professional Program",

    category: "SEO",

    students: "5,300",

    duration: "4 Months",

    price: "₹18,999",

  },

  {

    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",

    title: "Full Stack Development",

    category: "Development",

    students: "9,400",

    duration: "8 Months",

    price: "₹39,999",

  },

];

function FeaturedCourses() {
  return (
    <section className={styles.section}>

      <div className="container">

        <span className={styles.tag}>
          Featured Programs
        </span>

        <h2>
          Learn From
          <span> Industry Experts</span>
        </h2>

        <p>
          Choose from our most popular professional courses.
        </p>

        <div className={styles.tabs}>

          <button className={styles.active}>All</button>
          <button>Marketing</button>
          <button>SEO</button>
          <button>Development</button>
          <button>AI</button>

        </div>

        <div className={styles.grid}>

          {courses.map((course, index) => (

            <CourseCard
              key={index}
              {...course}
            />

          ))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedCourses;