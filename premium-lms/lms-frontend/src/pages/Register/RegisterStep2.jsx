import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

import AuthCard from "../../components/AuthCard/AuthCard";
import ProgressStepper from "../../components/ProgressStepper/ProgressStepper";
import FormInput from "../../components/FormInput/FormInput";
import PasswordInput from "../../components/PasswordInput/PasswordInput";
import PrimaryButton from "../../components/PrimaryButton/PrimaryButton";

import styles from "./RegisterStep2.module.css";

function RegisterStep2() {
  const navigate = useNavigate();
  const location = useLocation();

  const role = location.state?.role || "student";

  const nextHandler = () => {
    navigate("/register/verification", {
      state: {
        role,
      },
    });
  };

  const backHandler = () => {
    navigate("/register", {
      state: {
        role,
      },
    });
  };

  return (
    <div className={styles.wrapper}>
      <AuthCard>
        <button
          className={styles.back}
          onClick={backHandler}
        >
          <FaArrowLeft />
        </button>

        <h1>Create Account</h1>

        <p className={styles.step}>
          Step 2 of 3
        </p>

        <ProgressStepper step={2} />

        <div className={styles.role}>
          Selected Role

          <span>
            {role.charAt(0).toUpperCase() + role.slice(1)}
          </span>
        </div>

        <div className={styles.form}>

          <FormInput
            label="Full Name"
            placeholder="Enter your full name"
          />

          <FormInput
            label="Email Address"
            type="email"
            placeholder="example@email.com"
          />

          <FormInput
            label="Mobile Number"
            placeholder="+91 9876543210"
          />

          <PasswordInput
            label="Create Password"
          />

          <PasswordInput
            label="Confirm Password"
          />

        </div>

        <div className={styles.buttons}>

          <button
            className={styles.secondary}
            onClick={backHandler}
          >
            Back
          </button>

          <PrimaryButton
            onClick={nextHandler}
          >
            Continue
          </PrimaryButton>

        </div>

        <div className={styles.login}>
          Already have an account?

          <Link to="/login">
            Sign In
          </Link>
        </div>

      </AuthCard>
    </div>
  );
}

export default RegisterStep2;