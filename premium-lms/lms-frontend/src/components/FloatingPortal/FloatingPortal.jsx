import styles from "./FloatingPortal.module.css";

function FloatingPortal() {
  return (
    <div className={styles.portal}>

      <h4>Demo Portals</h4>

      <button className={styles.student}>
        Student Portal
      </button>

      <button className={styles.teacher}>
        Teacher Portal
      </button>

      <button className={styles.admin}>
        Admin Portal
      </button>

      <button className={styles.parent}>
        Parent Portal
      </button>

    </div>
  );
}

export default FloatingPortal;