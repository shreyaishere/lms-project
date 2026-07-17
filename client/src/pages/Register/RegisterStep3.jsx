import { Link, useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaArrowLeft, FaShieldAlt } from "react-icons/fa";

import AuthCard from "../../components/AuthCard/AuthCard";
import ProgressStepper from "../../components/ProgressStepper/ProgressStepper";
import FormInput from "../../components/FormInput/FormInput";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";

import styles from "./RegisterStep3.module.css";

function RegisterStep3() {
  const navigate = useNavigate();

  const location = useLocation();

  const role = location.state?.role || "student";

  const [agree, setAgree] = useState(false);

  const backHandler = () => {
    navigate("/register/details", {
      state: {
        role,
      },
    });
  };

  const createAccount = () => {
    alert("Frontend Only - Account Created");
  };

  return (
    <div className={styles.wrapper}>
      <AuthCard>
        <button className={styles.back} onClick={backHandler}>
          <FaArrowLeft />
        </button>

        <h1>Create Account</h1>

        <p className={styles.step}>Step 3 of 3</p>

        <ProgressStepper step={3} />

        <div className={styles.roleBox}>
          <span>Selected Role</span>

          <strong>{role.charAt(0).toUpperCase() + role.slice(1)}</strong>
        </div>

        <div className={styles.icon}>
          <FaShieldAlt />
        </div>

        <h2>Email Verification</h2>

        <p className={styles.description}>
          Enter the verification code sent to your email.
        </p>

        <div className={styles.otpRow}>
          <FormInput label="Verification Code" placeholder="123456" />
        </div>

        <label className={styles.checkbox}>
          <input
            type="checkbox"
            checked={agree}
            onChange={() => setAgree(!agree)}
          />
          I agree to the Terms & Conditions and Privacy Policy
        </label>

        <div className={styles.buttons}>
          <button className={styles.secondary} onClick={backHandler}>
            Back
          </button>

          <PrimaryButton onClick={createAccount}>Create Account</PrimaryButton>
        </div>

        <p className={styles.login}>
          Already have an account?
          <Link to="/login">Login</Link>
        </p>
      </AuthCard>
    </div>
  );
}

export default RegisterStep3;
