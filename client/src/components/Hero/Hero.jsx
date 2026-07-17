import styles from "./Hero.module.css";
import {
  FaPlay,
  FaBolt,
  FaGraduationCap,
} from "react-icons/fa";

import FloatingPortal from "../FloatingPortal/FloatingPortal";
import FloatingCart from "../FloatingCart/FloatingCart";

function Hero() {
  return (
    <section className={styles.hero}>

      <div className={styles.overlay}></div>

      <div className="container">

        <div className={styles.wrapper}>

          {/* LEFT */}

          <div className={styles.left}>

            <div className={styles.badge}>
              <FaBolt />
              AI-Powered Learning Platform
            </div>

            <h1>
              Step Into The
              <span> Future Of Learning</span>
            </h1>

            <p>
              Premium learning platform designed for students,
              trainers, parents and administrators.
              Launch your career with practical learning,
              AI guidance and 300+ hiring partners.
            </p>

          </div>

          {/* RIGHT */}

          <div className={styles.right}>

            <div className={styles.videoCard}>

              <div className={styles.videoHeader}>

                <div className={styles.avatar}>
                  PS
                </div>

                <div>

                  <h3>SEO Masterclass - Live Now</h3>

                  <span>
                    248 students watching
                  </span>

                </div>

              </div>

              <div className={styles.video}>

                <img
                  src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900"
                  alt="Classroom"
                />

                <button>
                  <FaPlay />
                </button>

              </div>

            </div>

            <div className={styles.placement}>
              <h2>98%</h2>
              <span>Placement Rate</span>
            </div>

          </div>

        </div>

      </div>

      <FloatingPortal />

      <FloatingCart />

    </section>
  );
}

export default Hero;