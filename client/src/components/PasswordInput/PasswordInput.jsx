import { useState } from "react";

import { FaEye, FaEyeSlash, FaLock } from "react-icons/fa";

import styles from "./PasswordInput.module.css";

function PasswordInput({ label }) {
  const [show, setShow] = useState(false);

  return (
    <div className={styles.group}>
      <label>{label}</label>

      <div className={styles.wrapper}>
        <span className={styles.icon}>
          <FaLock />
        </span>

        <input type={show ? "text" : "password"} placeholder="Enter password" />

        <button type="button" onClick={() => setShow(!show)}>
          {show ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>
    </div>
  );
}

export default PasswordInput;
