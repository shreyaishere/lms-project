import styles from "./AuthLayout.module.css";

function AuthLayout({ leftContent, rightContent }) {
  return (
    <div className={styles.wrapper}>
      <div className={styles.left}>{leftContent}</div>

      <div className={styles.right}>{rightContent}</div>
    </div>
  );
}

export default AuthLayout;
