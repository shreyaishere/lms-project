import styles from "./Footer.module.css";
import {
 FaFacebookF,
 FaInstagram,
 FaLinkedinIn,
 FaYoutube
} from "react-icons/fa";

function Footer() {
  return (
    <footer className={styles.footer}>

      <div className="container">

        <div className={styles.grid}>

          <div>

            <h2>DMA Academy</h2>

            <p>
              Learn today's most in-demand skills through live classes,
              practical projects and AI-powered learning.
            </p>

          </div>

          <div>

            <h3>Quick Links</h3>

            <ul>

              <li>Home</li>
              <li>Courses</li>
              <li>Placements</li>
              <li>About</li>

            </ul>

          </div>

          <div>

            <h3>Support</h3>

            <ul>

              <li>Help Center</li>
              <li>Privacy Policy</li>
              <li>Terms</li>
              <li>Contact</li>

            </ul>

          </div>

          <div>

            <h3>Follow Us</h3>

            <div className={styles.social}>

              <FaFacebookF/>
              <FaInstagram/>
              <FaLinkedinIn/>
              <FaYoutube/>

            </div>

          </div>

        </div>

        <div className={styles.bottom}>
          © 2026 DMA Academy. All Rights Reserved.
        </div>

      </div>

    </footer>
  );
}

export default Footer;