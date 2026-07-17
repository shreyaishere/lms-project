import styles from "./AnnouncementBar.module.css";
import { IoClose } from "react-icons/io5";

function AnnouncementBar() {
  return (
    <div className={styles.bar}>
      <div className="container">

        <div className={styles.wrapper}>

          <p>
            Limited Seats Available! Batch starts in:
          </p>

          <div className={styles.countdown}>

            <div>
              <span>02</span>
              <small>DAYS</small>
            </div>

            <div>
              <span>14</span>
              <small>HRS</small>
            </div>

            <div>
              <span>37</span>
              <small>MINS</small>
            </div>

          </div>

          <button>
            Book My Free Demo Now!
          </button>

          <IoClose className={styles.close} />

        </div>

      </div>
    </div>
  );
}

export default AnnouncementBar;