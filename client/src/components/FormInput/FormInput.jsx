import styles from "./FormInput.module.css";

function FormInput({ label, type = "text", placeholder, icon }) {
  return (
    <div className={styles.group}>
      <label>{label}</label>

      <div className={styles.inputWrapper}>
        {icon && <span className={styles.icon}>{icon}</span>}

        <input type={type} placeholder={placeholder} />
      </div>
    </div>
  );
}

export default FormInput;
