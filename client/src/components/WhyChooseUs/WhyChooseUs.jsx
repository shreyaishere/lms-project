import styles from "./WhyChooseUs.module.css";

import {
  FaChalkboardTeacher,
  FaUserGraduate,
  FaLaptopCode,
  FaCertificate,
  FaBriefcase,
  FaRobot,
} from "react-icons/fa";

const features = [
  {
    icon: <FaRobot />,
    title: "AI Learning Assistant",
    description:
      "Get personalized learning recommendations and instant doubt solving powered by AI.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Hands-on Projects",
    description:
      "Build real-world projects that strengthen your portfolio and practical skills.",
  },
  {
    icon: <FaChalkboardTeacher />,
    title: "Industry Mentors",
    description:
      "Learn directly from experienced professionals working in top companies.",
  },
  {
    icon: <FaCertificate />,
    title: "Recognized Certification",
    description:
      "Earn certificates after completing every course to showcase your achievements.",
  },
  {
    icon: <FaBriefcase />,
    title: "Placement Assistance",
    description:
      "Resume building, mock interviews, and hiring partner support for career growth.",
  },
  {
    icon: <FaUserGraduate />,
    title: "Lifetime Access",
    description:
      "Access course materials, updates, and recorded sessions anytime.",
  },
];

function WhyChooseUs() {
  return (
    <section className={styles.section}>
      <div className="container">
        <span className={styles.badge}>WHY CHOOSE US</span>

        <h2>
          Everything You Need
          <span> To Become Job Ready</span>
        </h2>

        <p className={styles.subtitle}>
          Learn through practical training, AI-powered guidance, live classes,
          and placement support—all in one platform.
        </p>

        <div className={styles.grid}>
          {features.map((feature, index) => (
            <div className={styles.card} key={index}>
              <div className={styles.icon}>{feature.icon}</div>

              <h3>{feature.title}</h3>

              <p>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <div>
            <h3>Ready to Begin Your Learning Journey?</h3>

            <p>
              Join thousands of learners already building successful careers.
            </p>
          </div>

          <button>Book Free Demo</button>
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;
