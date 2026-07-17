import styles from "./Testimonials.module.css";
import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "Rahul Sharma",
    role: "SEO Executive",
    company: "Google",
    review:
      "The mentors were amazing. The practical projects helped me crack interviews with confidence.",
  },
  {
    name: "Priya Singh",
    role: "Digital Marketer",
    company: "Amazon",
    review:
      "This LMS completely transformed my career. The AI assistant made learning much easier.",
  },
  {
    name: "Aman Verma",
    role: "Full Stack Developer",
    company: "Infosys",
    review:
      "Excellent curriculum, live sessions, placement preparation and lifetime support.",
  },
];

function Testimonials() {
  return (
    <section className={styles.section}>
      <div className="container">

        <span className={styles.badge}>
          SUCCESS STORIES
        </span>

        <h2>What Our Students Say</h2>

        <div className={styles.grid}>
          {testimonials.map((item, index) => (
            <div className={styles.card} key={index}>

              <div className={styles.rating}>
                {[1,2,3,4,5].map((i)=>(
                  <FaStar key={i}/>
                ))}
              </div>

              <p>"{item.review}"</p>

              <div className={styles.user}>
                <div className={styles.avatar}>
                  {item.name.charAt(0)}
                </div>

                <div>
                  <h4>{item.name}</h4>
                  <span>{item.role} • {item.company}</span>
                </div>

              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Testimonials;