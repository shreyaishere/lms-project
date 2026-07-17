import styles from "./PrimaryButton.module.css";

function PrimaryButton({
  children,

  type = "button",

  onClick,
}) {
  return (
    <button type={type} onClick={onClick} className={styles.button}>
      {children}
    </button>
  );
}

export default PrimaryButton;
