import styles from "./Logo.module.css";
import { PiGraduationCapFill } from "react-icons/pi";

function Logo() {
  return (
    <div className={styles.logo}>

      <div className={styles.icon}>
        <PiGraduationCapFill />
      </div>

      <div>

        <h2>DMA</h2>

        <span>Digital Marketing Academy</span>

      </div>

    </div>
  );
}

export default Logo;